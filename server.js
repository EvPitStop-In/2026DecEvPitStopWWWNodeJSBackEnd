import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

// Gmail SMTP
const GMAIL_USER =  process.env.GMAIL_USER ?? 'evpitstop.in@gmail.com';
const GMAIL_APP_PASSWORD =  process.env.GMAIL_APP_PASSWORD ?? 'wranynhxtybgbuay';


app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: 'gmail',
  // auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
  auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
});

transporter.verify((error) => {
  if (error) console.error("SMTP Connection Error:", error);
  else console.log("SMTP Server is ready to take our messages");
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ success: false, message: 'All fields are required' });




  try {


const mailOptions = {
  from: GMAIL_USER,
  replyTo: GMAIL_USER,
  to: email, // <-- Must be a valid, non-empty string or array
  subject: 'Enquiry from ' + email,
  text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
};


await transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log('Error sending email:', error);
  }
  console.log('Your Enquiry is submitted. Thanks. ', info.response);
});


    // await transporter.sendMail({
    //   from: `"${name} (Website Form)" <${process.env.GMAIL_USER}>`,
    //   replyTo: email,
    //   to: process.env.GMAIL_USER,
    //   subject: `New Contact Form Submission from ${name}`,
    //   text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    // });
    
    res.status(200).json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ success: false, message: 'Failed to send email' });
  }
});

app.listen(port, () => console.log(`Backend server running on port ${port}`));
