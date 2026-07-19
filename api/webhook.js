import { OpenAI } from 'openai';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(200).send('Bot is running...');
  }

  const client = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.GEMINI_API_KEY,
  });

  try {
    const { message } = req.body;
    if (!message || !message.text) return res.status(200).send('OK');

    const completion = await client.chat.completions.create({
      model: "google/gemini-flash-1.5-exp",
      messages: [{ role: "user", content: message.text }],
    });

    const reply = completion.choices[0].message.content;

    await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: message.chat.id, text: reply }),
    });

    return res.status(200).json({ status: 'ok' });
  } catch (error) {
    console.error("خطأ:", error);
    return res.status(200).send('OK'); // نرسل OK لتليجرام حتى لا يكرر الطلب
  }
}
export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { message } = req.body;
    
    // محاولة للرد المباشر على تليجرام لتأكيد الاستلام
    await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        chat_id: message.chat.id, 
        text: "تم استلام رسالتك بنجاح!" 
      }),
    });
    
    return res.status(200).send('OK');
  }
  return res.status(200).send('Bot is active');
}
export default async function handler(req, res) {
  const TELEGRAM_TOKEN = "8238445630:AAHnYX-NhjK3jBsu_bTmjetTmwxHRoE3D-Q";
  
  // التأكد من أن الطلب من تليجرام
  if (req.method === 'POST') {
    const update = req.body;
    
    if (update.message && update.message.text) {
      const chatId = update.message.chat.id;
      
      // إرسال رد فوري للتأكد من أن الكود يعمل
      await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: "البوت يعمل الآن بنجاح!"
        }),
      });
    }
    return res.status(200).send('OK');
  }
  
  return res.status(200).send('Bot is active');
}
