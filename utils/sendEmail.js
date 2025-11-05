const nodemailer = require('nodemailer');
const { senderEamil, emailPassword } = require('../config/keys');

const sendEmail = async({emailTo, subject, code, content}) => {
    const transporter = nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure: false,
        auth: {
            user: senderEamil,
            pass: emailPassword
        }
    });

    const message = {
        from: 'Pallavi '+ senderEamil,
        to: emailTo,
        subject,
        html: `
            <div>
                <p>${content}</p>
                <h5><strong>Code: ${code}</strong></h5>
            </div>
        `,
    };

    await transporter.sendMail(message);
}
module.exports = sendEmail;