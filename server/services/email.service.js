const nodemailer = require('nodemailer');
const mailgen = require('mailgen');
require('dotenv').config();

let transporter = nodemailer.createTransport({
    service: 'gmail',
    secure: true,

    auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD
    }
});

const generateMail = async (useremail, user,) => {
    try {
        const emailToken = await user.generateVerificationToken();
        let mailGenerator = new mailgen({
            theme: 'default',
            product: {
                name: 'FlickBase',
                link: `${process.env.EMAIL_MAIN_URL}/verify/${emailToken}`
            }
        });

        const email = mailGenerator.generate({
            body: {
                name: 'FlickBase',
                intro: 'You have successfully registered for FlickBase',
                action: {
                    instructions: 'Click the button below to verify your email address',
                    button: {
                        color: '#22BC66',
                        text: 'Verify Email',
                        link: `${process.env.EMAIL_MAIN_URL}/verify/${emailToken}`
                    }
                },
                outro: 'Thank you for using FlickBase'
            }
        });
        let emailBody = email;
        let message = {
            from: process.env.EMAIL,
            to: useremail,
            subject: 'Welcome to FlickBase',
            html: emailBody,
        };

        await transporter.sendMail(message, (err, data) => {
            if (err) {
                console.log(err);
            } else {
                console.log(data);
            }
        });

    } catch (err) {
        console.log(err);
        throw err;
    }

}

module.exports = { generateMail, transporter };