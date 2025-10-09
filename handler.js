const nodemailer = require("nodemailer");

module.exports.sendEmail = async (event) => {
  try {
    const body = JSON.parse(event.body);

    const { receiver_email, subject, body_text } = body;

    if (!receiver_email || !subject || !body_text) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "Missing required fields: receiver_email, subject, or body_text",
        }),
      };
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Send email
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: receiver_email,
      subject: subject,
      text: body_text,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: `Email successfully sent to ${receiver_email}`,
      }),
    };
  } catch (error) {
    console.error("Email sending failed:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Internal Server Error: Unable to send email.",
        error: error.message,
      }),
    };
  }
};
