export const sendVerificationEmailGoogle = async (email, token) => {
    const scriptURL = "https://script.google.com/macros/s/AKfycbw5poJWjFkwfybCB79d3XjZ0shr1Gj0ClITSfmIE4WTbP6sv2gKQy-ufOA-FrkN-daMqw/exec";

    try {
        const response = await fetch(scriptURL, {
            method: "POST",
            redirect: "follow", // Crucial for Google Apps Script redirects
            headers: {
                "Content-Type": "text/plain;charset=utf-8", 
            },
            body: JSON.stringify({ email, token }),
        });

        const result = await response.text();
        console.log("Status:", response.status);
        console.log("Server response:", result);
    } catch (err) {
        console.error("Connection Error:", err.message);
    }
};

// To run a quick test, uncomment the line below:
// sendVerificationEmailGoogle("test@example.com", "123456");