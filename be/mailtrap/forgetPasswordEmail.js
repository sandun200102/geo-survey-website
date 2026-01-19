export const sendPasswordResetEmailGoogle = async (email, username, token, client_URL) => {
    const scriptURL = "https://script.google.com/macros/s/AKfycbxEmJgxaklYjjDbXJ4g4wQJ06PwKSLXGqfAmJ3gJ6SXNZDKWb4s5SHKeswbMADtj3QzVA/exec";

    // We return the fetch promise directly without 'awaiting' the text() result
    return fetch(scriptURL, {
        method: "POST",
        redirect: "follow",
        headers: {
            "Content-Type": "text/plain;charset=utf-8", 
        },
        body: JSON.stringify({ email, username, token, client_URL }),
    });
};

sendPasswordResetEmailGoogle("sandunms2001@gmail.com", "sandun", "234657658", "eefsfsgd");