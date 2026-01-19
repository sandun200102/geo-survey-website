export const sendPasswordResetEmailGoogle = async (email, username, token, client_URL) => {
    const scriptURL = "https://script.google.com/macros/s/AKfycbytzTkXq1dXdo2OzlX6010hK21p7bYm4WaoQoZ23Mb3fEp_nMz9hXuwZXGb6VCC2L9d/exec";

    try {
        const response = await fetch(scriptURL, {
            method: "POST",
            redirect: "follow", // Crucial: Allows Node to follow Google's internal redirection
            headers: {
                "Content-Type": "text/plain;charset=utf-8", 
            },
            body: JSON.stringify({ email, username, token, client_URL }),
        });

        const result = await response.text();
        console.log("Password Reset Link Status:", result);
    } catch (err) {
        console.error("Failed to send reset email:", err.message);
    }
};

// Quick Test Call:
// sendPasswordResetEmailGoogle("sandun@example.com", "Sandun", "abc-123-token", "https://your-site.com/reset-password");