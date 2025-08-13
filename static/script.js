document.getElementById("theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
});

async function sendMessage() {
    const userInput = document.getElementById("user-input").value;
    if (!userInput.trim()) return;

    addMessage(userInput, "user");

    const typingIndicator = addTypingIndicator();

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: userInput }),
        });

        if (!response.ok) throw new Error("Server error");

        const data = await response.json();
        removeTypingIndicator();
        addMessage(data.bot_response, "bot");

    } catch (error) {
        removeTypingIndicator();
        addMessage("Error: Unable to reach chatbot.", "bot");
    }

    document.getElementById("user-input").value = "";
}

function addMessage(text, sender) {
    const chatBox = document.getElementById("chat-box");
    const message = document.createElement("div");
    message.classList.add(sender === "user" ? "user-message" : "bot-message");
    message.innerHTML = `<span>${text}</span><small>${new Date().toLocaleTimeString()}</small>`;
    chatBox.appendChild(message);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function addTypingIndicator() {
    const chatBox = document.getElementById("chat-box");
    const typing = document.createElement("div");
    typing.classList.add("typing");
    typing.innerHTML = `<span></span><span></span><span></span>`;
    chatBox.appendChild(typing);
    return typing;
}

function removeTypingIndicator() {
    const typing = document.querySelector(".typing");
    if (typing) typing.remove();
}

document.getElementById("emoji-btn").addEventListener("click", () => {
    document.getElementById("user-input").value += "😊";
});

function startVoiceInput() {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = "en-US";
    recognition.onresult = function (event) {
        document.getElementById("user-input").value = event.results[0][0].transcript;
        sendMessage();
    };
    recognition.start();
}
