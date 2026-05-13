const { GoogleGenerativeAI } = require("@google/generative-ai");

async function listModels() {
  const apiKey = "AIzaSyDsltI5Y7WasClvDGkWLc9co4DpuvhOLhM";
  const genAI = new GoogleGenerativeAI(apiKey);
  
  try {
    // There isn't a direct listModels in the simple SDK, 
    // but we can try to fetch a known one or check the error.
    console.log("Checking API access...");
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("test");
    console.log("Access OK");
  } catch (error) {
    console.error("Error details:", error);
  }
}

listModels();
