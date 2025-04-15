window.onscroll = function() { scrollFunction() };

function scrollFunction() {
    const topBtn = document.getElementById("topBtn");
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            window.scrollTo({
                top: target.offsetTop,
                behavior: "smooth"
            });
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("feedback-form");
    const formMessage = document.getElementById("form-message");
    const messageInput = document.getElementById("message");
    const charCount = document.getElementById("char-count");

    if (form && formMessage && messageInput && charCount) {
        // Character count update with max limit enforcement
        messageInput.addEventListener("input", function () {
            let currentLength = messageInput.value.length;

            if (currentLength > 500) {
                messageInput.value = messageInput.value.substring(0, 500); // Trim excess characters
                currentLength = 500; // Enforce max length
            }

            charCount.textContent = `${currentLength} / 500 characters`;

            if (currentLength >= 450) {
                charCount.style.color = "#e74c3c"; // Turns red when close to limit
            } else {
                charCount.style.color = "#666";
            }
        });

        // Form Submission Logic
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = messageInput.value.trim();

            if (!name || !email || !message) {
                showMessage("Please fill out all fields.", "error");
                return;
            }

            // Submit the form data
            fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: { "Accept": "application/json" }
            })
            .then(response => {
                if (response.ok) {
                    showMessage("Thank you for your feedback! I'll get back to you soon.", "success");
                    form.reset();
                    charCount.textContent = "0 / 500 characters"; // Reset character count
                } else {
                    showMessage("Oops! Something went wrong. Please try again.", "error");
                }
            })
            .catch(() => {
                showMessage("Network error. Please check your internet connection.", "error");
            });
        });

        // Function to display messages
        function showMessage(message, type) {
            formMessage.textContent = message;
            formMessage.className = type; // 'success' or 'error'
            formMessage.classList.remove("hidden");

            setTimeout(() => {
                formMessage.classList.add("hidden");
            }, 5000);
        }
    }
});

const form = document.getElementById('feedbackForm');
const responseDiv = document.getElementById('formResponse');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);

    try {
        const response = await fetch(form.action, {
            method: form.method,
            body: formData,
        });

        if (response.ok) {
            responseDiv.textContent = 'Thank you for your feedback!';
            responseDiv.style.color = 'green';
            form.reset();
        } else {
            responseDiv.textContent = 'Oops something went wrong. Please try again.';
            responseDiv.style.color = 'red';
        }
    } catch (error) {
        console.error('Error:', error);
        responseDiv.textContent = 'Oops something went wrong. Please try again.';
        responseDiv.style.color = 'red';
    }
});