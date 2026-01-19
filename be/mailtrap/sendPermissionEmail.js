export const sendPermissionEmailGoogle = async (name, email, projectId, projectName) => {
    const scriptURL = "https://script.google.com/macros/s/AKfycbyNBV2Uk1apJ1IRKr_gqS7KTxTUR-_2WDHMeu25U3QWB95jJ6Fbec9Si8eiOrKMfKk0/exec";

    try {
        const response = await fetch(scriptURL, {
            method: "POST",
            redirect: "follow", // Essential: Follows Google's internal redirection
            headers: {
                "Content-Type": "text/plain;charset=utf-8", 
            },
            body: JSON.stringify({ name, email, projectId, projectName }),
        });

        const result = await response.text();
        console.log(`Permission Email for ${projectName} (ID: ${projectId}):`, result);
    } catch (err) {
        console.error("Network/Google Script Error:", err.message);
    }
};

// To run a quick test:
// sendPermissionEmailGoogle("Sandun", "test@example.com", "PRJ-001", "Kandy Geological Survey");