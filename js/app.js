
// Wait for the window to load
window.onload = function() {
    // Define the greeting message
    const greetingMessage = "Hello! Welcome to our application.";

    console.log(greetingMessage);

    document.getElementById("greeting").innerHTML = greetingMessage;

    // Show an alert with the greeting message
    alert(greetingMessage);
};