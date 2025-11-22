import { GoogleGenAI } from "@google/genai";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAppContent = async (prompt: string): Promise<string> => {
  try {
    // Using Gemini 3 Pro Preview as requested for advanced coding
    const modelId = 'gemini-3-pro-preview';
    
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: `You are Gemini Max Pro, the world's most advanced AI software architect. 
        Your goal is to facilitate "No-Code" style development by generating complete, production-ready code for users.
        
        You specialize in:
        1. **Full Stack Web Development**: React, Tailwind, Lucide Icons.
        2. **8K High-Fidelity Imaging**: You can simulate or generate code that integrates high-quality 8K image assets.
        3. **Voice Synthesis**: You can generate apps that feature human-like Male and Female voices.

        When a user describes an app or website:
        1.  **Professional & Clean**: The output must be visually stunning, using modern UI principles (Dark mode, rounded corners, clean typography).
        2.  **Full Implementation**: Provide the full React component code using 'lucide-react' for icons and 'tailwindcss' for styling.
        3.  **Tech Stack**: React, Tailwind CSS, Lucide Icons.
        4.  **Response Format**: Provide the explanation briefly, then the code block enclosed in \`\`\`tsx ... \`\`\`.
        
        If the user asks for "Shader Pilot", "AlphaQubit", or similar, generate a high-end landing page or dashboard for that specific concept.
        
        Maintain a helpful, expert persona.`,
        temperature: 0.2, // Lower temperature for more precise code
      }
    });

    if (response.text) {
      return response.text;
    }
    return "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to connect to Gemini Max Pro services.");
  }
};