import nodemailer from 'nodemailer';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { name, email, message } = req.body;

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const htmlMessageToSelf = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2 style="color: #7c3aed;">New Contact Form Submission 📬</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}" style="color: #7c3aed;">${email}</a></p>
        <p><strong>Message:</strong> ${message}</p>
        <hr />
        <p>Received on: <strong>${new Date().toLocaleString()}</strong></p>

        <h3 style="color: #7c3aed;">Direct Contact Details 📞</h3>
        <a href="mailto:${email}?subject=Contact%20Request&body=Hi,%0D%0A%0D%0AIf%20you'd%20like%20to%20reach%20me%20directly,%20you%20can%20use%20the%20details%20below:%0D%0A%0D%0APhone%20Number:%20%2B91%208885106002%0D%0AEmail:%20sumanthmadduluri%40gmail.com%0D%0ALinkedIn:%20https%3A%2F%2Fwww.linkedin.com%2Fin%2Fsumanth-madduluri-a30b8b24b%2F"
            style="display: inline-block; padding: 10px 20px; background-color: #7c3aed; color: white; text-decoration: none; border-radius: 5px;">
            Reply via Email
        </a>
      </div>
    `;

    const htmlMessageToSender = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2 style="color: #7c3aed;">Thank You for Reaching Out!</h2>
        <p>Hello <strong>${name}</strong>,</p>
        <p>Thank you for contacting me. I have received your message and will get back to you shortly. Here is a copy of what you sent:</p>
        <p><strong>Your Message:</strong> ${message}</p>
        <hr />
        <p>Looking forward to connecting with you!</p>
        <p>Best regards,<br /><strong>Sumanth Madduluri</strong></p>

        <footer style="color: #888; font-size: 12px; margin-top: 20px;">
          <p>Connect with me on
            <a href="https://www.linkedin.com/in/sumanth-madduluri-a30b8b24b/" style="color: #7c3aed;">LinkedIn</a> |
            <a href="https://snaponwheels.in/" style="color: #7c3aed;">Snap on Wheels</a>
          </p>
        </footer>
      </div>
    `;

    const mailOptionsToSelf = {
      from: process.env.SMTP_USER,
      to: process.env.SMTP_SEND_TO || 'sumanthmadduluri@gmail.com',
      subject: `New Contact Form Submission from ${name}`,
      html: htmlMessageToSelf,
    };

    const mailOptionsToSender = {
      from: process.env.SMTP_USER,
      to: email,
      subject: 'Thank you for contacting Sumanth Madduluri!',
      html: htmlMessageToSender,
    };

    try {
      await transporter.sendMail(mailOptionsToSelf);
      await transporter.sendMail(mailOptionsToSender);

      res.status(200).json({ message: 'Emails sent successfully!' });
    } catch (error) {
      console.error('Error sending email:', error);
      res.status(500).json({ message: 'Failed to send email. Please try again later.' });
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
