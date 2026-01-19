export const sendWelcomeEmailGoogle = async (email, username) => {
    const scriptURL = "https://script.google.com/macros/s/AKfycbzi5YvZsHSU9c2ajGRKUdBWvfnagZq1xcRg7kvFv43wG9kHzWnVY6XtlPJebTyWErLA/exec";

    try {
        const response = await fetch(scriptURL, {
            method: "POST",
            mode: "no-cors", // Use this if calling from a browser to avoid CORS errors
            redirect: "follow", // Essential for Google Apps Script
            headers: {
                "Content-Type": "text/plain;charset=utf-8",
            },
            body: JSON.stringify({ email, username }),
        });

        // Note: If using "no-cors", the response body will be opaque (empty)
        console.log("Welcome email request sent for:", email);
    } catch (err) {
        console.error("Error sending welcome email:", err.message);
    }
};

