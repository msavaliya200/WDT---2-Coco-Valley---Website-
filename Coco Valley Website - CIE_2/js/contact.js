// contact.js - validation for the Contact form (journal page) and the Newsletter form (home page)

const emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobileRule = /^[0-9]{10}$/;

// ---------- CONTACT FORM ----------
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("cName").value.trim();
        const email = document.getElementById("cEmail").value.trim();
        const mobile = document.getElementById("cMobile").value.trim();
        const message = document.getElementById("cMessage").value.trim();
        let isValid = true;

        // clear old errors first
        document.getElementById("cNameError").textContent = "";
        document.getElementById("cEmailError").textContent = "";
        document.getElementById("cMobileError").textContent = "";
        document.getElementById("cMessageError").textContent = "";

        if (name === "") {
            document.getElementById("cNameError").textContent = "Name is required.";
            isValid = false;
        }

        if (email === "") {
            document.getElementById("cEmailError").textContent = "Email is required.";
            isValid = false;
        } else if (!emailRule.test(email)) {
            document.getElementById("cEmailError").textContent = "Enter a valid email address.";
            isValid = false;
        }

        if (mobile === "") {
            document.getElementById("cMobileError").textContent = "Mobile number is required.";
            isValid = false;
        } else if (!mobileRule.test(mobile)) {
            document.getElementById("cMobileError").textContent = "Mobile number must be exactly 10 digits.";
            isValid = false;
        }

        if (message === "") {
            document.getElementById("cMessageError").textContent = "Please write a message.";
            isValid = false;
        } else if (message.length < 10) {
            document.getElementById("cMessageError").textContent = "Message must be at least 10 characters.";
            isValid = false;
        }

        if (isValid) {
            alert("Thank you " + name + "! Your message has been sent.");
            contactForm.reset();
        }
    });
}

// ---------- NEWSLETTER FORM (home page) ----------
const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const newsEmail = newsletterForm.querySelector("input").value.trim();
        const newsError = document.getElementById("newsError");
        newsError.textContent = "";

        if (newsEmail === "") {
            newsError.textContent = "Email is required.";
        } else if (!emailRule.test(newsEmail)) {
            newsError.textContent = "Enter a valid email address.";
        } else {
            alert("Thanks for subscribing!");
            newsletterForm.reset();
        }
    });
}
