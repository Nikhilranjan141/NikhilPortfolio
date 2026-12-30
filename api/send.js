// Vercel serverless function: sends the contact form through your Gmail.
// Set GMAIL_USER, GMAIL_APP_PASSWORD and SEND_KEY in Vercel > Settings > Environment Variables.
const nodemailer = require("nodemailer");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { name = "", to = "", message = "", key = "" } = req.body || {};
  const recipient = String(to).trim().toLowerCase();
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(recipient) || !String(message).trim() || String(message).length > 5000) {
    return res.status(400).json({ error: "Invalid input" });
  }
  const { GMAIL_USER, GMAIL_APP_PASSWORD, SEND_KEY } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) return res.status(500).json({ error: "Mail is not configured" });
  // Anyone may message the site owner; sending to other addresses needs the owner's key,
  // so strangers cannot use this site to send spam from your Gmail.
  if (recipient !== GMAIL_USER.toLowerCase() && (!SEND_KEY || key !== SEND_KEY)) {
    return res.status(401).json({ error: "Key required" });
  }
  try {
    const mail = nodemailer.createTransport({ service: "gmail", auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD } });
    const clean = String(name).replace(/[\r\n]+/g, " ").slice(0, 100);
    await mail.sendMail({ from: GMAIL_USER, to: recipient, subject: `Message from ${clean}`, text: `${message}\n\n${clean}` });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(502).json({ error: "Sending failed" });
  }
};
