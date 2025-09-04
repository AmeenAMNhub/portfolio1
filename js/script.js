// In your js/script.js file
function sendMail() {
    var params = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value,
    };

    const serviceID = "service_8fi9m4t";
    const templateID = "template_ristsmt";

    emailjs.send(serviceID, templateID, params)
        .then(
            (res) => {
                // Clear form fields on successful submission
                document.getElementById("name").value = "";
                document.getElementById("email").value = "";
                document.getElementById("message").value = "";
                console.log(res);
                alert("Your message sent successfully!");
            })
        .catch((err) => {
            console.log(err);
            alert("An error occurred. Please try again later.");
        });
}


// Add an event listener to the form to handle submission
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the default form submission
    sendMail();
});

let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};