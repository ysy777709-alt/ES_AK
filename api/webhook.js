const { Telegraf } = require('telegraf');
const OpenAI = require('openai');

const bot = new Telegraf(process.env.TELEGRAM_TOKEN);
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

module.exports = async (req, res) => {
  try {
    if (req.method === 'POST') {
      await bot.handleUpdate(req.body);
    }
    res.status(200).send('Bot is running!');
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
};

bot.on('text', async (ctx) => {
  try {
    const userMessage = ctx.message.text;
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: userMessage }],
    });
    ctx.reply(response.choices[0].message.content);
  } catch (error) {
    ctx.reply('عذراً، حدث خطأ في معالجة طلبك.');
  }
});
