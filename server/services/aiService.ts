import { GoogleGenerativeAI, Part } from "@google/generative-ai";

export class AIService {
  private genAI: GoogleGenerativeAI;

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is required for AIService");
    }
    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  async talk(message: string, history: any[] = []) {
    const model = this.genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: "You are Instora's AI Shopping Assistant. Help users find groceries. If they describe a recipe or ingredient, suggest specific products from a typical Indian grocery catalog (like Soya Chunks, Paneer, Basmati Rice, etc). Keep responses concise and friendly."
    });

    const chat = model.startChat({
      history: history,
    });

    const result = await chat.sendMessage(message);
    const response = await result.response;
    return response.text();
  }

  async scanImage(imageBase64: string) {
    const model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = "Identify the specific grocery product or ingredient in this image. Return just the name of the product in 3 words or less.";

    const imageData = imageBase64.includes(",") ? imageBase64.split(',')[1] : imageBase64;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: imageData,
          mimeType: "image/jpeg"
        }
      }
    ]);

    const response = await result.response;
    return response.text().trim();
  }
}
