// admission.js

function validateForm() {
    let name = document.getElementById("name").value;

    if (name == "") {
        alert("Please enter your name");
        return false;
    } else {
        alert("Application Submitted Successfully!");
        return true;
    }
}