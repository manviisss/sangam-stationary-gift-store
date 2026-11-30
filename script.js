// script.js - all the interactive features of the website
// Every page uses this one file. Code for a feature runs only if
// that feature's HTML exists on the page (we check for null).

// Start only after the whole HTML page has loaded
document.addEventListener("DOMContentLoaded", function () {

    // ----- Helper: show one slide and hide the others -----
    function showSlide(slides, number) {
        for (let i = 0; i < slides.length; i++) {
            slides[i].classList.remove("active");
        }
        slides[number].classList.add("active");
    }

    // ----- 1. Mobile menu toggle (all pages) -----
    const menuButton = document.getElementById("menu-button");
    const navLinks = document.getElementById("nav-links");

    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });

    // ----- 2. Dark / light mode switch (all pages) -----
    const modeButton = document.getElementById("mode-button");
    const pageBody = document.querySelector("body");

    modeButton.addEventListener("click", function () {
        pageBody.classList.toggle("darkmode");
        if (pageBody.classList.contains("darkmode")) {
            modeButton.textContent = "Light mode";
        } else {
            modeButton.textContent = "Dark mode";
        }
    });

    // ----- 3. Shop highlights slider (home page) -----
    const slider = document.getElementById("slider");

    if (slider !== null) {
        const slides = document.getElementsByClassName("slide");
        const previousButton = document.getElementById("previous-slide");
        const nextButton = document.getElementById("next-slide");
        let currentSlide = 0;

        showSlide(slides, currentSlide);

        nextButton.addEventListener("click", function () {
            // % brings the number back to 0 after the last slide
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(slides, currentSlide);
        });

        previousButton.addEventListener("click", function () {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(slides, currentSlide);
        });

        // Change the slide by itself every 5 seconds
        setInterval(function () {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(slides, currentSlide);
        }, 5000);
    }

    // ----- 4. Product filter buttons (products page) -----
    const filterBox = document.getElementById("filter-buttons");

    if (filterBox !== null) {
        const filterButtons = document.getElementsByClassName("filter-button");
        const productCards = document.getElementsByClassName("product-card");

        // One listener on the box handles every button (event delegation)
        filterBox.addEventListener("click", function (e) {
            const chosenCategory = e.target.getAttribute("data-category");

            // If the click was not on a button, do nothing
            if (chosenCategory === null) {
                return;
            }

            // Mark only the clicked button as active
            for (let i = 0; i < filterButtons.length; i++) {
                filterButtons[i].classList.remove("active");
            }
            e.target.classList.add("active");

            // Show matching cards and hide the others
            for (let j = 0; j < productCards.length; j++) {
                const cardCategory = productCards[j].getAttribute("data-category");
                if (chosenCategory === "all" || chosenCategory === cardCategory) {
                    productCards[j].classList.remove("hidden");
                } else {
                    productCards[j].classList.add("hidden");
                }
            }
        });
    }

    // ----- 5. Order list (products page) -----
    const productGrid = document.getElementById("product-grid");

    if (productGrid !== null) {
        const orderList = document.getElementById("order-list");
        const orderEmpty = document.getElementById("order-empty");
        const orderTotal = document.getElementById("order-total");
        const orderForm = document.getElementById("order-form");
        const orderText = document.getElementById("order-text");

        // Each item in this array is an object: name, min price, max price, quantity
        const orderItems = [];

        // Draws the order list on the page again
        const showOrder = function () {
            orderList.textContent = "";
            let totalMin = 0;
            let totalMax = 0;

            for (let i = 0; i < orderItems.length; i++) {
                const item = orderItems[i];
                totalMin += item.min * item.qty;
                totalMax += item.max * item.qty;

                const row = document.createElement("li");
                const rowText = document.createElement("span");
                rowText.textContent = `${item.name} x ${item.qty}`;

                const removeButton = document.createElement("button");
                removeButton.textContent = "Remove";
                removeButton.classList.add("remove-button");
                removeButton.setAttribute("type", "button");
                removeButton.setAttribute("data-index", i);

                row.append(rowText);
                row.append(removeButton);
                orderList.append(row);
            }

            if (orderItems.length === 0) {
                orderEmpty.classList.remove("hidden");
                orderTotal.classList.add("hidden");
                orderForm.classList.add("hidden");
            } else {
                orderEmpty.classList.add("hidden");
                orderTotal.classList.remove("hidden");
                orderForm.classList.remove("hidden");
                if (totalMin === totalMax) {
                    orderTotal.textContent = `Estimated total: Rs. ${totalMin}`;
                } else {
                    orderTotal.textContent = `Estimated total: Rs. ${totalMin} to Rs. ${totalMax}`;
                }
            }
        };

        // Clicking "Add to Order" on any card
        productGrid.addEventListener("click", function (e) {
            if (!e.target.classList.contains("add-button")) {
                return;
            }

            const card = e.target.parentElement;
            const name = card.firstElementChild.textContent;
            const minPrice = parseInt(card.getAttribute("data-min"));
            const maxPrice = parseInt(card.getAttribute("data-max"));

            // If the item is already in the list, increase its quantity
            let found = false;
            for (let i = 0; i < orderItems.length; i++) {
                if (orderItems[i].name === name) {
                    orderItems[i].qty += 1;
                    found = true;
                    break;
                }
            }

            // Otherwise add it as a new item
            if (found === false) {
                orderItems.push({ name: name, min: minPrice, max: maxPrice, qty: 1 });
            }

            showOrder();

            // Show "Added!" for one second
            const clickedButton = e.target;
            clickedButton.textContent = "Added!";
            setTimeout(function () {
                clickedButton.textContent = "Add to Order";
            }, 1000);
        });

        // Clicking "Remove" on any order line
        orderList.addEventListener("click", function (e) {
            if (e.target.classList.contains("remove-button")) {
                const index = parseInt(e.target.getAttribute("data-index"));
                orderItems.splice(index, 1);
                showOrder();
            }
        });

        // When the order form is sent, write the order text into the hidden box
        orderForm.addEventListener("submit", function () {
            let message = "Hello! I would like to order:\n";
            for (const item of orderItems) {
                message += `- ${item.name} x ${item.qty}\n`;
            }
            message += "Please tell me the final price. Thank you!";
            orderText.value = message;
        });

        showOrder();
    }

    // ----- 6. Contact form (contact page) -----
    const contactForm = document.getElementById("contact-form");

    if (contactForm !== null) {
        const visitorName = document.getElementById("visitor-name");
        const visitorMessage = document.getElementById("visitor-message");
        const callBack = document.getElementById("call-back");
        const topics = document.getElementsByClassName("topic-radio");
        const contactText = document.getElementById("contact-text");
        const sendButton = document.getElementById("send-inquiry");

        // The browser checks required, minlength and maxlength first.
        // This code runs only when those checks pass.
        contactForm.addEventListener("submit", function () {
            let topic = "General inquiry";
            for (const radio of topics) {
                if (radio.checked) {
                    topic = radio.value;
                }
            }

            let text = `Hello! My name is ${visitorName.value.trim()}.\nTopic: ${topic}\nMessage: ${visitorMessage.value.trim()}`;
            if (callBack.checked) {
                text += "\nPlease call me back.";
            }

            contactText.value = text;
            sendButton.textContent = "Opening WhatsApp...";
        });
    }
});
