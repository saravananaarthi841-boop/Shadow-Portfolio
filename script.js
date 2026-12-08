// Mobile navigation menu
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    menuBtn.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("show");
      menuBtn.setAttribute("aria-expanded", isOpen);
    });

    // Close the mobile menu after selecting a section
    document.querySelectorAll(".nav-links a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Contact form validation
    const form = document.getElementById("contactForm");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      document.getElementById("nameError").textContent = "";
      document.getElementById("emailError").textContent = "";
      document.getElementById("messageError").textContent = "";
      document.getElementById("formStatus").textContent = "";

      let isValid = true;
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (name.length < 2) {
        document.getElementById("nameError").textContent = "Please enter a name with at least 2 characters.";
        isValid = false;
      }
      if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent = "Please enter a valid email address.";
        isValid = false;
      }
      if (message.length < 10) {
        document.getElementById("messageError").textContent = "Message must contain at least 10 characters.";
        isValid = false;
      }

      if (isValid) {
        document.getElementById("formStatus").textContent =
          "Form validated successfully! Connect a backend or form service to receive messages.";
        form.reset();
      }
    });

    document.getElementById("year").textContent = new Date().getFullYear();
