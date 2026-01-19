export const sendContactEmailGoogle = async (name, email, phone, company, projectType, message) => {
    const scriptURL = "https://script.google.com/macros/s/AKfycby2kE9PgJU_zDsyNRsKa3UkDClQwB5-FEeQyGCpqc1KMCYu2dTYkpxzgMCeXISD3DW-ww/exec";

    try {
        const response = await fetch(scriptURL, {
            method: "POST",
            redirect: "follow", // Crucial for Google Apps Script stability
            headers: {
                "Content-Type": "text/plain;charset=utf-8", 
            },
            body: JSON.stringify({ name, email, phone, company, projectType, message }),
        });

        const result = await response.text();
        console.log("Contact Email Status:", response.status);
        console.log("Server response:", result);
    } catch (err) {
        console.error("Network Error (Check your connection/ISP):", err.message);
    }
};

// Test call:
// sendContactEmailGoogle("Sandun", "test@example.com", "0771234567", "SM Web Devs", "Web App", "I need a quote.");