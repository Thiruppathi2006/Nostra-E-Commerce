var sidebar = document.querySelector(".side-bar");

function showsidebar(){
sidebar.style.left="0"
}

function closesidebar(){
sidebar.style.left="-60%" 
}
var searchInput = document.querySelector(".searchbar");

searchInput.addEventListener("keyup", function (event) {

    var enteredText = event.target.value.toLowerCase();
    var products = document.querySelectorAll(".onetwo");

    for (var i = 0; i < products.length; i++) {

        var productName = products[i]
            .querySelector("h3")
            .textContent
            .toLowerCase();

        if (productName.indexOf(enteredText)) {
            products[i].style.display = "none";
        } else {
            products[i].style.display = "flex";
        }
    }
});
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("userForm");
    const nameInput = document.getElementById("name");
    const ageInput = document.getElementById("age");
    const contactInput = document.getElementById("contact");

    form.addEventListener("submit", function (event) {
        event.preventDefault(); // Stop page reload

        const name = nameInput.value.trim();
        const age = ageInput.value.trim();
        const contact = contactInput.value.trim();

        // Validation
        if (name === "" || age === "" || contact === "") {
            alert("All fields are required!");
            return;
        }

        if (isNaN(age) || age <= 0) {
            alert("Please enter a valid age.");
            return;
        }

        if (!/^\d{10}$/.test(contact)) {
            alert("Contact number must be 10 digits.");
            return;
        }

        alert("Form submitted successfully!");

        form.reset(); // Clear form
    });

});


