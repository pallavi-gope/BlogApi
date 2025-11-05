const {APP_NAME, APP_URL, PORT, CONNECTION_URL, JWT_SECRET, SENDER_EMAIL, EMAIL_PASSWORD} = process.env;

module.exports = {
    app_name: APP_NAME,
    app_url: APP_URL,
    port: PORT, 
    connectURL: CONNECTION_URL, 
    jwtSecret: JWT_SECRET,
    senderEamil: SENDER_EMAIL,
    emailPassword: EMAIL_PASSWORD
}