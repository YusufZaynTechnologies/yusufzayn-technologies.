
function welcomeVisitor() {
    const name = document.getElementById("visitorInput").value.trim();
    const email = document.getElementById("visitorEmail").value.trim();
    const message = document.getElementById("visitorMessage").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please complete all fields.");
        return;
    }

    alert(
        "Thank you, " + name + 
        "! Our contact channels are being set up. Your message has not been sent yet."
    );
}
