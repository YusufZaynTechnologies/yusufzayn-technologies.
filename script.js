
emailjs.init({
    publicKey: "YD6N_1-feExx7auma"
});

async function welcomeVisitor() {
    const name = document.getElementById("visitorInput").value.trim();
    const email = document.getElementById("visitorEmail").value.trim();
    const message = document.getElementById("visitorMessage").value.trim();

    const messageBox = document.getElementById("visitorMessage");
    const characterCount = document.getElementById("characterCount");
    const sendButton = document.getElementById("sendButton");
    const formStatus = document.getElementById("formStatus");
    const website = document.getElementById("website").value;

    if (website !== "") return;

    if (name === "" || email === "" || message === "") {
        alert("Please complete all fields.");
        return;
    }

    if (name.length < 2 || name.length > 80) {
        alert("Name must contain 2 to 80 characters.");
        return;
    }

    if (message.length > 1000) {
        alert("Your message is too long. Maximum 1000 characters.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    sendButton.disabled = true;
    sendButton.textContent = "Sending...";
    formStatus.textContent = "Sending your message...";

    try {
        await emailjs.send(
            "service_l29g171",
            "template_p7l2mdb",
            {
                name: name,
                email: email,
                message: message
            }
        );

        formStatus.textContent =
            "Thank you, " + name + "! Your message has been sent successfully.";

        document.getElementById("visitorInput").value = "";
        document.getElementById("visitorEmail").value = "";
        messageBox.value = "";

        characterCount.textContent =
            "0 words | 0 / 1000 characters";

        sendButton.textContent = "Message Sent ✓";

    } catch (error) {
        console.error("EmailJS error:", error);

        formStatus.textContent =
            "Email error: " + (error.text || error.message || String(error));

        sendButton.disabled = false;
        sendButton.textContent = "Send Message";
    }
}

// Live word and character counter

document.getElementById("visitorMessage").addEventListener("input", function () {

    const message = this.value.trim();

    const wordCount = message === ""
        ? 0
        : message.split(/\s+/).length;

    const characterCount = this.value.length;

    document.getElementById("characterCount").textContent =
        wordCount + " words | " +
        characterCount + " / 1000 characters";

});

