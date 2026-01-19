export const sendBookingConfirmedEmailGoogle = async (name, email, equipmentName, startDate, endDate) => {
    const scriptURL = "https://script.google.com/macros/s/AKfycbzNldjWt_Rzg0dJTj9hMDx27XDaBcCSBPSXTapPAH-DaJg9eN-DSCwuhOn6sxW7dIeRCw/exec";

    try {
        const response = await fetch(scriptURL, {
            method: "POST",
            redirect: "follow", // Crucial for Google Apps Script
            headers: {
                "Content-Type": "text/plain;charset=utf-8", 
            },
            body: JSON.stringify({ name, email, equipmentName, startDate, endDate }),
        });

        const result = await response.text();
        console.log("Confirmation Email Status:", result);
    } catch (err) {
        console.error("Network Error (Check your internet connection):", err.message);
    }
};

// Example test call:
// sendBookingConfirmedEmailGoogle("Sandun", "customer@example.com", "Resistivity Meter", "2026-02-01", "2026-02-05");