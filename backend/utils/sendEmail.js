const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async ({ to, subject, html }) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    });
  } catch (err) {
    console.error('Email send error:', err.message);
    // Don't throw – email failures shouldn't break the flow
  }
};

const bookingConfirmationEmail = (user, request) => ({
  to: user.email,
  subject: `ByteFix – Service Request Received [${request.ticketId}]`,
  html: `
    <div style="font-family:sans-serif;max-width:600px;margin:auto;padding:20px;border:1px solid #e0e0e0;border-radius:10px;">
      <div style="background:linear-gradient(135deg,#1e3a5f,#4f9cf9);padding:20px;border-radius:8px 8px 0 0;text-align:center;">
        <h1 style="color:#fff;margin:0;">ByteFix</h1>
        <p style="color:#d0e8ff;margin:4px 0 0;">Laptop Service Management</p>
      </div>
      <div style="padding:20px;">
        <p>Hi <strong>${user.name}</strong>,</p>
        <p>We've received your service request. Here are your details:</p>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px;background:#f5f8ff;font-weight:bold;">Ticket ID</td><td style="padding:8px;">${request.ticketId}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;">Laptop</td><td style="padding:8px;">${request.laptopBrand} ${request.laptopModel}</td></tr>
          <tr><td style="padding:8px;background:#f5f8ff;font-weight:bold;">Issue</td><td style="padding:8px;">${request.issueType}</td></tr>
          <tr><td style="padding:8px;font-weight:bold;">Status</td><td style="padding:8px;"><span style="background:#fef3c7;color:#92400e;padding:2px 8px;border-radius:9999px;">${request.status}</span></td></tr>
        </table>
        <p style="margin-top:16px;">Our team will review your request shortly. You'll receive updates as we progress.</p>
        <p style="color:#888;font-size:12px;margin-top:20px;">ByteFix Laptop Service &bull; support@bytefix.com</p>
      </div>
    </div>
  `,
});

const statusUpdateEmail = (user, request) => ({
  to: user.email,
  subject: `ByteFix – Service Update [${request.ticketId}] – ${request.status}`,
  html: `
    <div style="font-family:sans-serif;max-width:600px;margin:auto;padding:20px;border:1px solid #e0e0e0;border-radius:10px;">
      <div style="background:linear-gradient(135deg,#1e3a5f,#4f9cf9);padding:20px;border-radius:8px 8px 0 0;text-align:center;">
        <h1 style="color:#fff;margin:0;">ByteFix</h1>
      </div>
      <div style="padding:20px;">
        <p>Hi <strong>${user.name}</strong>,</p>
        <p>Your service request <strong>${request.ticketId}</strong> has been updated:</p>
        <div style="background:#f0f7ff;border-left:4px solid #4f9cf9;padding:12px;border-radius:4px;margin:12px 0;">
          <p style="margin:0;font-size:18px;font-weight:bold;">Status: ${request.status}</p>
          ${request.technicianNotes ? `<p style="margin:8px 0 0;color:#555;">Note: ${request.technicianNotes}</p>` : ''}
          ${request.estimatedCost ? `<p style="margin:4px 0 0;color:#555;">Estimated Cost: ₹${request.estimatedCost}</p>` : ''}
          ${request.estimatedDays ? `<p style="margin:4px 0 0;color:#555;">Estimated Days: ${request.estimatedDays}</p>` : ''}
        </div>
        <p style="color:#888;font-size:12px;margin-top:20px;">ByteFix Laptop Service &bull; support@bytefix.com</p>
      </div>
    </div>
  `,
});

module.exports = { sendEmail, bookingConfirmationEmail, statusUpdateEmail };
