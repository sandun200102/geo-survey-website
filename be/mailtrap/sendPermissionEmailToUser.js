export const sendPermissionEmailGoogleToUser = async (name, email, projectName) => {
    const scriptURL = "https://script.google.com/macros/s/AKfycbwInciBoRYAuMFRLhUAm8LVv0K1FxstxcjPAPyqn-N2_l64Kr83G8D-EClmuq7ioCLCbQ/exec";

    try {
        const response = await fetch(scriptURL, {
            method: "POST",
            redirect: "follow", // Mandatory for Node.js to handle Google redirects
            headers: {
                "Content-Type": "text/plain;charset=utf-8", // Bypasses some CORS/Preflight issues
            },
            body: JSON.stringify({ name, email, projectName }),
        });

        const result = await response.text();
        console.log("Permission Email Status:", response.status);
        console.log("Server response:", result);
    } catch (err) {
        console.error("Failed to connect to Google Script:", err.message);
    }
};

// Test it:
// sendPermissionEmailGoogleToUser("Sandun", "test@example.com", "Central Province Survey");