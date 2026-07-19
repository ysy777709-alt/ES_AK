import { OpenAI } from 'openai';

export default async function handler(req, res) {
  // إعداد OpenAI (الذي يتصل بـ OpenRouter)
  const client = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.GEMINI_API_KEY, 
  });

  if (req.method === 'POST') {
    const { message } = req.body;
    
    try {
      // 1. إرسال الرسالة للنموذج (Gemini عبر OpenRouter)
      const completion = await client.chat.completions.create({
        model: "google/gemini-flash-1.5-exp",
        messages: [{ role: "user", content: message.text }],
      });

      const reply = completion.choices[0].message.content;
      
      // 2. إرسال الرد لتليجرام
      await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: message.chat.id, text: reply }),
      });

      return res.status(200).send('OK');
    } catch (error) {
      console.error("خطأ:", error);
      return res.status(500).send('Error');
    }
  }
  return res.status(200).send('Bot is running');
}

