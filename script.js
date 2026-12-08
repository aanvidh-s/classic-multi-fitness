// Run code only after the HTML document is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    // 0. Light Mode / Dark Mode Toggle with Sun & Moon Symbols + Saved Preference
    const themeToggle = document.getElementById("theme-toggle");

    function applyTheme(theme) {
        if (theme === "dark") {
            document.body.classList.add("dark-mode");
            if (themeToggle) {
                themeToggle.textContent = "\u2600\uFE0F Light";
            }
        } else {
            document.body.classList.remove("dark-mode");
            if (themeToggle) {
                themeToggle.textContent = "\uD83C\uDF19 Dark";
            }
        }
    }

    const savedTheme = localStorage.getItem("cmfTheme");
    applyTheme(savedTheme === "light" ? "light" : "dark");

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            const isDarkNow = document.body.classList.contains("dark-mode");
            const nextTheme = isDarkNow ? "light" : "dark";
            applyTheme(nextTheme);
            localStorage.setItem("cmfTheme", nextTheme);
        });
    }

    // 1. Mobile Navigation Toggle (runs on all pages)
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("open");

            if (navLinks.classList.contains("open")) {
                menuToggle.textContent = "Close";
            } else {
                menuToggle.textContent = "Menu";
            }
        });
    }

    // 2. Interactive Photo Gallery on about.html
    const mainGalleryImg = document.getElementById("gallery-main-img");
    const galleryCaption = document.getElementById("gallery-caption");
    const galleryThumbs = document.querySelectorAll(".gallery-thumb");

    if (mainGalleryImg && galleryCaption && galleryThumbs.length > 0) {
        for (const thumb of galleryThumbs) {
            thumb.addEventListener("click", function (e) {
                const clickedImg = e.currentTarget;
                const newSrc = clickedImg.getAttribute("src");
                const newAlt = clickedImg.getAttribute("alt");

                mainGalleryImg.setAttribute("src", newSrc);
                mainGalleryImg.setAttribute("alt", newAlt);
                galleryCaption.textContent = newAlt;

                for (const item of galleryThumbs) {
                    item.classList.remove("active-thumb");
                }
                clickedImg.classList.add("active-thumb");
            });
        }
    }

    // 2b. Interactive Goal Finder on gym-spotlight.html
    const goalButtons = document.querySelectorAll(".goal-btn");
    const goalTitle = document.getElementById("goal-result-title");
    const goalPrograms = document.getElementById("goal-result-programs");
    const goalPlan = document.getElementById("goal-result-plan");

    if (goalButtons.length > 0 && goalTitle && goalPrograms && goalPlan) {
        for (const btn of goalButtons) {
            btn.addEventListener("click", function (e) {
                const chosenGoal = e.currentTarget.getAttribute("data-goal");

                for (const item of goalButtons) {
                    item.classList.remove("btn-primary");
                    item.classList.add("btn-secondary");
                }
                e.currentTarget.classList.remove("btn-secondary");
                e.currentTarget.classList.add("btn-primary");

                if (chosenGoal === "strength") {
                    goalTitle.textContent = "Build Strength & Muscle";
                    goalPrograms.textContent = "Recommended Programs: Weightlifting, Powerlifting, Bodybuilding, and Weight Gain.";
                    goalPlan.textContent = "Suggested Plan: Annual Plan (Rs. 10,000 / year) or Monthly Plan (Rs. 1,000 / month) — Zero Entry Fees.";
                } else if (chosenGoal === "fatloss") {
                    goalTitle.textContent = "Weight Loss & Stamina";
                    goalPrograms.textContent = "Recommended Programs: Weight Loss, Cardio Exercises, Zumba Dance, and Fitness Training.";
                    goalPlan.textContent = "Suggested Plan: Monthly Plan (Rs. 1,000 / month) or Student / Couples Plan (Rs. 800 / month) — Zero Entry Fees.";
                } else {
                    goalTitle.textContent = "Flexibility & Group Fitness";
                    goalPrograms.textContent = "Recommended Programs: Yoga, Zumba Dance, and Fitness Training.";
                    goalPlan.textContent = "Suggested Plan: Student / Couples Plan (Rs. 800 / month) or Monthly Plan (Rs. 1,000 / month) — Zero Entry Fees.";
                }
            });
        }
    }

    // 3. Contact Query Form (Email & WhatsApp) on contact.html
    const contactForm = document.getElementById("contact-form");
    const waQueryBtn = document.getElementById("wa-query-btn");
    const formStatus = document.getElementById("form-status");

    function getQueryDetails() {
        const nameInput = document.getElementById("full-name");
        const phoneInput = document.getElementById("phone-number");
        const emailInput = document.getElementById("email-address");
        const planSelect = document.getElementById("gym-plan");
        const programSelect = document.getElementById("training-program");
        const tourCheckbox = document.getElementById("gym-tour");
        const messageInput = document.getElementById("inquiry-message");
        const timingRadios = document.querySelectorAll("input[name='preferredTiming']");

        let selectedTiming = "Morning";
        for (const radio of timingRadios) {
            if (radio.checked) {
                selectedTiming = radio.value;
            }
        }

        return {
            name: nameInput ? nameInput.value.trim() : "",
            phone: phoneInput ? phoneInput.value.trim() : "",
            email: emailInput ? emailInput.value.trim() : "",
            plan: planSelect ? planSelect.value : "",
            program: programSelect ? programSelect.value : "",
            timing: selectedTiming,
            tour: tourCheckbox && tourCheckbox.checked ? "Yes" : "No",
            message: messageInput ? messageInput.value.trim() : ""
        };
    }

    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", function () {
            const details = getQueryDetails();

            if (details.name.length >= 2 && details.phone.length >= 10 && details.email.indexOf("@") !== -1) {
                formStatus.textContent = `Thank you, ${details.name}! Opening your email app with your ${details.plan || "gym"} query.`;
            } else {
                formStatus.textContent = "Please fill in your name, 10-digit mobile number, and valid email address.";
            }
        });
    }

    if (waQueryBtn && formStatus) {
        waQueryBtn.addEventListener("click", function () {
            const details = getQueryDetails();

            if (details.name.length < 2 || details.phone.length < 10 || details.email.indexOf("@") === -1 || details.plan === "") {
                formStatus.textContent = "Please enter your Name, 10-digit Mobile Number, Email ID, and select a Gym Plan first.";
                return;
            }

            const waText =
                `Hi Classic Multi Fitness, I have a query:\n` +
                `Name: ${details.name}\n` +
                `Mobile: ${details.phone}\n` +
                `Email: ${details.email}\n` +
                `Selected Plan: ${details.plan}\n` +
                `Program: ${details.program}\n` +
                `Preferred Timing: ${details.timing}\n` +
                `Gym Tour: ${details.tour}\n` +
                `Message: ${details.message || "Please share membership details."}`;

            formStatus.textContent = `Opening WhatsApp to send your query for ${details.plan}...`;
            window.open(`https://wa.me/918289866910?text=${encodeURIComponent(waText)}`, "_blank");
        });
    }
});
