/* script.js - shared by every page of the K.K United Timber*/
/* FEATURE 1: MOBILE MENU  */

// Find the menu button (☰) on the page using its id and store it in a variable
var menuToggle = document.getElementById("menuToggle");

// Find the navigation links box using its id and store it in a variable
var mainNav = document.getElementById("mainNav");

// Only run this code if both elements exist (stops errors on pages that lack them)
if (menuToggle && mainNav) {

    // When the button is clicked, run the function below
    menuToggle.addEventListener("click", function () {

        // Add the class "open" if it is missing, remove it if it is there.
        // The CSS shows the menu when it has the class "open".
        mainNav.classList.toggle("open");

        // Check if the menu is now open (true or false) and keep it in a variable
        var isOpen = mainNav.classList.contains("open");

        // Tell screen readers whether the menu is open ("true") or closed ("false")
        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}


/* ---------- FEATURE 2: PROJECT PLANNING GUIDE (services.html) ---------- */

// Find the "Show what to prepare" button
var estimateBtn = document.getElementById("estimateBtn");

// Find the drop-down list where the customer picks a project
var projectType = document.getElementById("projectType");

// Find the paragraph where the answer will be shown
var estimateResult = document.getElementById("estimateResult");

// Only run if these elements exist (they are only on the services page)
if (estimateBtn && projectType && estimateResult) {

    // Function that shows the right advice for the chosen project
    function showGuide() {

        // Read the option the customer picked (its value text)
        var choice = projectType.value;

        // A variable that will hold the advice message
        var advice = "";

        // if / else if / else: pick a message that matches the choice
        if (choice === "") {
            // Nothing was chosen, so ask the customer to choose
            advice = "Please choose a project type first.";
        } else if (choice === "Cabinet") {
            advice = "Cabinet: prepare the height, width and depth, the number of shelves or doors, and your preferred finish (glass doors, drawers, colour).";
        } else if (choice === "Dining set") {
            advice = "Dining set: prepare the number of people it should seat, the space available in your room, and the wood colour or polish you like.";
        } else if (choice === "Door") {
            advice = "Door: measure the door frame (height and width), choose the panel style, and say if you need a lock, handles or hinges.";
        } else if (choice === "Bed") {
            advice = "Bed: prepare the mattress size, the type (single, double or bunk) and the colour or finish you want.";
        } else if (choice === "Kitchen unit") {
            advice = "Kitchen unit: prepare the wall space measurements, the number of doors and shelves, and whether you need a sink space.";
        } else {
            // Any other option (Other woodwork)
            advice = "Other woodwork: describe the item, give approximate measurements and bring a picture of your idea if you have one.";
        }

        // Change the page: put the advice text inside the result paragraph
        estimateResult.textContent = advice;
    }

    // When the button is clicked, run the showGuide function
    estimateBtn.addEventListener("click", showGuide);
}


/* ---------- FEATURE 3: GALLERY FILTER (gallery.html) - SIGNATURE FEATURE ----------
   Customers want to see one kind of furniture quickly (only doors, only
   cabinets...). These buttons show or hide pictures by category. */

// Get ALL the filter buttons (querySelectorAll returns a list of elements)
var filterButtons = document.querySelectorAll(".filter-btn");

// Get ALL the gallery pictures (each <figure> inside the gallery grid)
var galleryItems = document.querySelectorAll(".gallery-grid figure");

// Find the paragraph that tells the visitor how many designs are showing
var galleryCount = document.getElementById("galleryCount");

// Only run if the page has filter buttons (so other pages are not affected)
if (filterButtons.length > 0) {

    // Function that shows only the pictures of the chosen category
    function filterGallery(category) {

        // A counter variable: how many pictures are visible
        var visible = 0;

        // Loop through every picture, one at a time
        for (var i = 0; i < galleryItems.length; i++) {

            // Read this picture's category from its data-category attribute
            var itemCategory = galleryItems[i].getAttribute("data-category");

            // if the visitor chose "all" OR the picture matches the chosen category...
            if (category === "all" || itemCategory === category) {
                // ...show it by removing the "hidden" class
                galleryItems[i].classList.remove("hidden");
                // ...and add 1 to the counter
                visible = visible + 1;
            } else {
                // ...otherwise hide it by adding the "hidden" class
                galleryItems[i].classList.add("hidden");
            }
        }

        // Change the page: tell the visitor how many designs are showing
        galleryCount.textContent = "Showing " + visible + " design(s)";
    }
    // Loop through every button and tell it what to do when clicked
    for (var b = 0; b < filterButtons.length; b++) {

        filterButtons[b].addEventListener("click", function () {

            // "this" is the button that was clicked; read its data-filter value
            var chosen = this.getAttribute("data-filter");

            // Remove the "active" look from every button first
            for (var j = 0; j < filterButtons.length; j++) {
                filterButtons[j].classList.remove("active");
            }

            // Give the "active" look to the button that was clicked
            this.classList.add("active");

            // Run the filter function with the chosen category
            filterGallery(chosen);
        });
    }
}
/* FEATURE 4: WHATSAPP ENQUIRY FORM (contact.html)  */

// Find the contact form
var contactForm = document.getElementById("contactForm");

// Find the paragraph that shows a message after the form is used
var formMessage = document.getElementById("formMessage");

// The workshop WhatsApp number in international format (no + and no spaces)
// CHANGE THIS if the owner uses a different WhatsApp number
var whatsappNumber = "256708740866";

// Only run if the form exists (it is only on the contact page)
if (contactForm && formMessage) {

    // When the form is submitted, run the function below
    contactForm.addEventListener("submit", function (event) {

        // Stop the page from reloading (the default behaviour of a form)
        event.preventDefault();

        // Read what the customer typed; trim() removes extra spaces at the ends
        var name = document.getElementById("customerName").value.trim();
        var phone = document.getElementById("customerPhone").value.trim();
        var details = document.getElementById("message").value.trim();

        // if: check that nothing is empty
        if (name === "" || phone === "" || details === "") {
            // Show an error on the page and stop here with return
            formMessage.textContent = "Please fill in all the fields before sending.";
            return;
        }

        // Join the details into one readable WhatsApp message
        var text = "Hello, my name is " + name + ". My phone number is " + phone + ". I would like to enquire about: " + details;

        // encodeURIComponent makes the text safe to put inside a web link
        // (for example, spaces become %20)
        var link = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(text);

        // Tell the customer what will happen next
        formMessage.textContent = "Opening WhatsApp... press Send there to deliver your message.";

        // Open WhatsApp with the message ready in a new tab
        window.open(link, "_blank");
    });
}
