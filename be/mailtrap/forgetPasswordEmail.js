// export const sendPasswordResetEmailGoogle = async (email, username, token, client_URL) => {
//     const scriptURL = "https://script.google.com/macros/s/AKfycbxEmJgxaklYjjDbXJ4g4wQJ06PwKSLXGqfAmJ3gJ6SXNZDKWb4s5SHKeswbMADtj3QzVA/exec";

//     // We return the fetch promise directly without 'awaiting' the text() result
//     return fetch(scriptURL, {
//         method: "POST",
//         redirect: "follow",
//         headers: {
//             "Content-Type": "text/plain;charset=utf-8", 
//         },
//         body: JSON.stringify({ email, username, token, client_URL }),
//     });
// };

export const sendPasswordResetEmailGoogle = async (email, username, token, client_URL) => {
    const scriptURL = "https://script.google.com/macros/s/AKfycbxEmJgxaklYjjDbXJ4g4wQJ06PwKSLXGqfAmJ3gJ6SXNZDKWb4s5SHKeswbMADtj3QzVA/exec";
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), 8000); // Cancel after 8 seconds

    try {
        const response = await fetch(scriptURL, {
            method: "POST",
            signal: controller.signal,
            headers: { "Content-Type": "text/plain" },
            body: JSON.stringify({ email, username, token, client_URL }),
        });
        clearTimeout(id);
        return response;
    } catch (err) {
        console.error("Fetch aborted or failed:", err.message);
    }
};