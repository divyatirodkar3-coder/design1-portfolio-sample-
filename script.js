// =====================================
// 1. MOBILE NAVIGATION MENU
// =====================================

// Get the menu button and navigation links.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Open or close the menu when clicked.
menuToggle.addEventListener("click", function () {

    // Add or remove the "show" class.
    navLinks.classList.toggle("show");

    // Check whether the menu is open.
    const menuIsOpen = navLinks.classList.contains("show");

    // Update the accessibility attribute.
    menuToggle.setAttribute("aria-expanded", menuIsOpen);

});


// Close the menu after clicking a navigation link.

const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// =====================================
// 2. AUTOMATIC FOOTER YEAR
// =====================================

// Get the year element from HTML.
const currentYear = document.getElementById("currentYear");

// Display the current year automatically.
currentYear.textContent = new Date().getFullYear();


// =====================================
// 3. CONTACT FORM
// =====================================

// Get the contact form and feedback message.
const contactForm = document.getElementById("contactForm");

const formFeedback = document.getElementById("formFeedback");


// Run this function when the visitor submits the form.

contactForm.addEventListener("submit", function (event) {

    // Stop the browser from refreshing the page.
    event.preventDefault();


    // Check whether all required fields are filled.
    if (!contactForm.checkValidity()) {

        contactForm.reportValidity();

        return;

    }


    // Display a success-style demo message.
    formFeedback.textContent =
        "Thank you! The demo form is working. Connect a backend to receive messages.";


    // Clear the form after submission.
    contactForm.reset();

});