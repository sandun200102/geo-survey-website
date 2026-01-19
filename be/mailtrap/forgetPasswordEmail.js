export const sendPasswordResetEmailGoogle = async (email, username, token, client_URL) => {
    const scriptURL = "https://script.google.com/macros/s/AKfycbwGYj3oylxqt40_0yRp5ochs-LUmAE30Cl8hQreR0RwHykoyIRvxJHvFETe-sqBq2DSKA/exec";

    try {
        const response = await fetch(scriptURL, {
            method: "POST",
            redirect: "follow", // Essential for Google Apps Script to work with Node.js
            headers: {
                "Content-Type": "text/plain;charset=utf-8", 
            },
            body: JSON.stringify({ email, username, token, client_URL }),
        });

        const result = await response.text();
        console.log("Password Reset Email Response:", result);
    } catch (err) {
        console.error("Failed to send reset email:", err.message);
    }
};