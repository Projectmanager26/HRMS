// Vercel Serverless Function: POST /api/send-mail
// Sends real emails via SMTP using the App Password configured in Admin Panel -> Mail Vault
const nodemailer = require('nodemailer');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed. Use POST.' });
  }

  try {
    const { smtp_host, smtp_port, from_email, app_password, to_email, subject, html, text } = req.body || {};
    if (!from_email || !app_password || !to_email || !subject) {
      return res.status(400).json({ error: 'Missing required SMTP or mail fields.' });
    }

    const transporter = nodemailer.createTransport({
      host: smtp_host || process.env.DEFAULT_SMTP_HOST || 'smtp.gmail.com',
      port: Number(smtp_port || process.env.DEFAULT_SMTP_PORT || 465),
      secure: Number(smtp_port || 465) === 465,
      auth: {
        user: from_email,
        pass: app_password
      }
    });

    const info = await transporter.sendMail({
      from: from_email,
      to: to_email,
      subject,
      text: text || '',
      html: html || `<p>${(text || '').replace(/\n/g, '<br>')}</p>`
    });

    return res.status(200).json({ ok: true, messageId: info.messageId });
  } catch (err) {
    console.error('SMTP dispatch error:', err);
    return res.status(500).json({ error: err.message || 'SMTP Error' });
  }
};
