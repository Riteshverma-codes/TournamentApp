const nodemailer = require("nodemailer");
const bcryptjs = require("bcryptjs");
const User = require("../models/user-model");

 const sendEmail = async ({ email, emailType, userId }) => {
    try {

        const hashedToken = await bcryptjs.hash(userId.toString(), 10)

        if (emailType === "VERIFY") {
            await User.findByIdAndUpdate(userId, {
                verifyToken: hashedToken, verifyTokenExpiry: Date.now() + 3600000
            })
        } else if (emailType === "RESET") {
            await User.findByIdAndUpdate(userId, {
                forgotPasswordToken: hashedToken, forgotPasswordTokenExpiry: Date.now() + 3600000
            })
        }


        const transporter = nodemailer.createTransport({
            host: "sandbox.smtp.mailtrap.io",
            port: 2525,
            auth: {
                user: "3a3e3d18a649b4",
                pass: "8f3e6820275860"
            }
        })

        const mailOption = {
            from: "manish3456@gmail.com",
            to: email,
            subject: emailType === "VERIFY" ? "Verify your email" : "Reset your password",
            html: `<p>Click <a href="${process.env.DOMAIN}/verifyemail?token=${hashedToken}">here </a>
            to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}
            or copy and paste the link below in your browsers.
            <br> ${process.env.DOMAIN}/verifyemail?token=${hashedToken}
            </p>`,
        };

        const mailResponse = await transporter.sendMail(mailOption);
        return mailResponse;

    } catch (error) {
        throw new Error(error.message);
    }
}

module.exports = sendEmail