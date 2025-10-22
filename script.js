      function toggleNav() {
        const hamburger = document.getElementById("hamburger");
        const closeIcon = document.getElementById("closeIcon");

        hamburger.classList.toggle("hidden");
        closeIcon.classList.toggle("hidden");

        const mobileMenu = document.getElementById("mobileMenu");
        if (mobileMenu) {
          mobileMenu.classList.toggle("hidden");
        }
      }