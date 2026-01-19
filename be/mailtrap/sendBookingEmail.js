export const sendBookingEmailGoogle = async (name, email, phone, startDate, endDate, notes, equipmentId, equipmentName) => {
    const scriptURL = "https://script.google.com/macros/s/AKfycbwvgvHXIhRcBym-opXotiJbDDeBLrWqZ2bng2JX3FTeO5-UsjcQvUETWVfTACRSeL4/exec";

    try {
        const response = await fetch(scriptURL, {
            method: "POST",
            redirect: "follow", // Essential for Google Apps Script redirects
            headers: {
                "Content-Type": "text/plain;charset=utf-8", 
            },
            body: JSON.stringify({ 
                name, email, phone, startDate, endDate, notes, equipmentId, equipmentName 
            }),
        });

        const result = await response.text();
        console.log("Booking Email Response:", result);
    } catch (err) {
        console.error("Booking System Network Error:", err.message);
    }
};

// Quick Test Call:
// sendBookingEmailGoogle("Sandun", "test@example.com", "0771234567", "2026-02-01", "2026-02-05", "Need for survey", "EQ-99", "Resistivity Meter");