import { NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import { extractText } from 'unpdf';
import { createServerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { checkUsageLimit, recordScan } from '@/lib/usage';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value;
          },
          set(name: string, value: string, options: any) {
            cookieStore.set({ name, value, ...options });
          },
          remove(name: string, options: any) {
            cookieStore.set({ name, value: '', ...options });
          },
        },
      }
    );
    
    const { data: { user } } = await supabase.auth.getUser();

    // 1. Check Usage Limit (if logged in)
    if (user) {
      const { isLimited } = await checkUsageLimit(user.id);
      if (isLimited) {
        return NextResponse.json({ 
          error: 'Limit Reached', 
          details: 'You have reached your daily limit of 3 scans. Please upgrade to Pro for unlimited access.' 
        }, { status: 429 });
      }
    }

    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(arrayBuffer);

    let resumeText = "";

    if (file.type === 'application/pdf') {
      try {
        const result = await extractText(uint8Array, { mergePages: true });
        // Fix: Ensure we handle both string and array-of-strings correctly
        const textData = result.text as any;
        resumeText = typeof textData === 'string' ? textData : (Array.isArray(textData) ? textData.join('\n') : "");
      } catch (err: any) {
        console.error("PDF Parse Error:", err);
        return NextResponse.json({ error: 'PDF Error', details: 'The PDF file is corrupted or protected.' }, { status: 500 });
      }
    } else {
      resumeText = new TextDecoder().decode(uint8Array);
    }

    if (!resumeText || resumeText.length < 20) {
      return NextResponse.json({ error: 'Empty Content', details: 'Could not find enough text in the document.' }, { status: 400 });
    }

    console.log("Analyzing resume with Llama 3.3...");
    
    let completion;
    try {
      // Primary attempt with Llama 3.3 70B
      completion = await groq.chat.completions.create({
        messages: [
          {
            role: "system",
            content: "You are a professional ATS scanner. Analyze the resume text and return ONLY a valid JSON object with: score (number), summary (string), strengths (array), and improvements (array)."
          },
          {
            role: "user",
            content: `Resume content: ${resumeText.substring(0, 12000)}` // Increased context window
          }
        ],
        model: "llama-3.3-70b-versatile",
        response_format: { type: "json_object" },
        temperature: 0.1, // Lower temperature for more consistent JSON
      });
    } catch (primaryError: any) {
      console.warn("Primary model failed, attempting fallback:", primaryError.message);
      
      // Fallback attempt with Llama 3.1 8B (more stable/available)
      completion = await groq.chat.completions.create({
        messages: [
          {
            role: "system",
            content: "You are a professional ATS scanner. Analyze the resume text and return ONLY a valid JSON object with: score (number), summary (string), strengths (array), and improvements (array)."
          },
          {
            role: "user",
            content: `Resume content: ${resumeText.substring(0, 8000)}`
          }
        ],
        model: "llama-3.1-8b-instant",
        response_format: { type: "json_object" },
      });
    }

    const content = completion.choices[0]?.message?.content;
    if (!content) throw new Error("AI service returned an empty response.");

    // Parse the JSON safely
    try {
      const responseData = JSON.parse(content);
      // Validate required fields
      if (typeof responseData.score !== 'number') throw new Error("Invalid score format");
      // 2. Record successful scan (if logged in)
      if (user) {
        await recordScan(user.id);
      }

      return NextResponse.json(responseData);
    } catch (parseErr) {
      console.error("AI JSON Error:", content);
      throw new Error("The AI provided data in an incompatible format. Please try again.");
    }

  } catch (error: any) {
    console.error('SYSTEM ERROR:', error);
    return NextResponse.json({ 
      error: 'Analysis Failed', 
      details: error.message || 'The AI service is temporarily busy.'
    }, { status: 500 });
  }
}
