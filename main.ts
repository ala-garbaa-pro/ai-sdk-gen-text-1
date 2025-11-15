import 'dotenv/config'
import { google } from '@ai-sdk/google';
import { generateText } from 'ai';


const model = google("gemini-2.5-flash-lite");
const prompt ="<system>max chars 250</system>what is the best fruit in grow a garden?";

async function main() {

    try {

        const {text} = await generateText({
            model,
            prompt,
            maxOutputTokens: 250
        })

        console.log(text);

        
    } catch (error) {
        console.error(error);
    }
    
}

main()