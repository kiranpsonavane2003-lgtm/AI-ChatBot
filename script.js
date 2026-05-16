async function sendMessage() {

    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");

    const userText = input.value.trim();

    if(userText === "") return;

    // User Message
    const userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.innerText = userText;

    chatBox.appendChild(userMessage);

    input.value = "";

    // API Call
    const response = await fetch("http://localhost:8080/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: userText
        })
    });

    const data = await response.json();

    // Bot Message
    const botMessage = document.createElement("div");
    botMessage.className = "bot-message";
    botMessage.innerText = data.reply;

    chatBox.appendChild(botMessage);

    chatBox.scrollTop = chatBox.scrollHeight;
}