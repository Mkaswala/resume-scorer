import { extractText } from 'unpdf';
import fs from 'fs';

async function test() {
  try {
    const data = fs.readFileSync('package.json');
    const result = await extractText(new Uint8Array(data));
    console.log("SUCCESS:", result);
  } catch (error) {
    console.error("FAILURE:", error);
  }
}

test();
