const nodemailer = require("nodemailer");

async function sendInquiryEmail(inquiryData) {
  const transporter = nodemailer.createTransport({
    host: "smtp.example.com",  // your SMTP host
    port: 587,                 // or 465 for secure
    secure: false,             // true for 465, false for others
    auth: {
      user: "your-email@example.com",
      pass: "your-email-password",
    },
  });

  const info = await transporter.sendMail({
    from: '"Website Inquiry" <your-email@example.com>',
    to: "admin@example.com",
    subject: "New Inquiry Submitted",
    html: `
      <h3>New Inquiry</h3>
      <p><strong>Name:</strong> ${inquiryData.name}</p>
      <p><strong>Email:</strong> ${inquiryData.email}</p>
      <p><strong>Message:</strong> ${inquiryData.message}</p>
    `,
  });

  console.log("Email sent: %s", info.messageId);
}
