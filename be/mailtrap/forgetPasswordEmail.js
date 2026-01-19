export const sendPasswordResetEmailGoogle = async (email, username, token, client_URL) => {
    const scriptURL = "https://script.google.com/macros/s/AKfycbxEmJgxaklYjjDbXJ4g4wQJ06PwKSLXGqfAmJ3gJ6SXNZDKWb4s5SHKeswbMADtj3QzVA/exec";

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

// sendPasswordResetEmailGoogle('s20444@sci.pdn.ac.lk', 'Test User', 'reset-token', 'https://example.com/reset-password');