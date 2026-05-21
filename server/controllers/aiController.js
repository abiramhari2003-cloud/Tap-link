import { GoogleGenerativeAI } from '@google/generative-ai';

// Feature 1: Bio Generator
export const generateBio = async (req, res) => {
  try {
    const { username, keywords } = req.body;
    
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
      return res.status(503).json({ message: 'Gemini API not configured.' });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = `Write a compelling bio for ${username}. They are defined by these keywords: ${keywords}. Write 1 to 2 sentences that sound natural, confident, and professional yet modern. Do not use quotes, hashtags, or placeholders. Just write the bio itself. Maximum 120 characters.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.json({ text });
  } catch (err) {
    console.error('AI Error:', err);
    res.status(500).json({ message: 'Error generating AI bio' });
  }
};

// Feature 2: Link Suggestion (Optional as per prompt, but included)
export const suggestLinkInfo = async (req, res) => {
  try {
    const { url } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({ message: 'Gemini API not configured.' });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const prompt = `Given this URL: ${url}, suggest a short engaging link card title (max 4 words) and the best lucide icon name for it. Respond strictly in JSON format with keys "title" and "icon".`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    
    // Parse JSON safely from markdown codeblock if generated
    let text = response.text();
    text = text.replace(/```json/g, '').replace(/```/g, '');
    const data = JSON.parse(text);

    res.json(data);
  } catch (err) {
    console.error('AI Error:', err);
    res.status(500).json({ message: 'Error generating AI suggestions' });
  }
};
