export const resetPasswordSuccessEmailGoogle = async (email, username) => {
    const scriptURL = "https://script.google.com/macros/s/AKfycbxNmex0pwlfw5gcZEWNYEOZVA7NpGc_xSMbq7Qpz1mYyn9z_OzVbEN0Z_QobgSoIJ667A/exec";

    try {
        const response = await fetch(scriptURL, {
            method: "POST",
            redirect: "follow", // Essential for Google Apps Script redirects
            headers: {
                "Content-Type": "text/plain;charset=utf-8", 
            },
            body: JSON.stringify({ email, username }),
        });

        const result = await response.text();
        console.log("Password Reset Email Status:", result);
    } catch (err) {
        console.error("Connection Error:", err.message);
    }
};

// Test call:
// resetPasswordSuccessEmailGoogle("sandun@example.com", "Sandun");