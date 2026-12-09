
(function () {
    emailjs.init({
        publicKey: "YOUR_PUBLIC_KEY",
    });
})();

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    emailjs.sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        form
    ).then(function() {
        alert("Message sent successfully!");
        form.reset();
    }).catch(function(error) {
        console.log("Email Error:", error);
        alert("Message could not be sent. Please try again.");
    });
});
