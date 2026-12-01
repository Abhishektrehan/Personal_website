
// DARK MODE
const darkButton = document.getElementById("darkButton");

if (darkButton) {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        darkButton.textContent = "Light Mode";
    }

    darkButton.addEventListener("click", function () {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
            darkButton.textContent = "Light Mode";
        } else {
            localStorage.setItem("theme", "light");
            darkButton.textContent = "Dark Mode";
        }
    });
}

// RANDOM FACT BUTTON
const factButton = document.getElementById("factButton");
const factText = document.getElementById("factText");

const facts = [
    "I enjoy playing video games!",
    "I love discovering new places.",
    "Reading is one of my favourite hobbies.",
    "I enjoy learning new coding skills.",
    "I like listening to music.",
    "I enjoy exploring new technologies."
];

if (factButton && factText) {
    factButton.addEventListener("click", function () {
        const randomNumber = Math.floor(Math.random() * facts.length);
        factText.textContent = facts[randomNumber];
    });
}

// WELCOME BUTTON
const welcomeButton = document.getElementById("welcomeButton");

if (welcomeButton) {
    welcomeButton.addEventListener("click", function () {
        alert("Welcome to my personal website!");
    });
}

// CURRENT YEAR
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        const subject = encodeURIComponent("Website Contact");
        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\nMessage: " + message
        );

        window.location.href =
            "mailto:YOUR_EMAIL@example.com?subject=" +
            subject + "&body=" + body;
    });
}
