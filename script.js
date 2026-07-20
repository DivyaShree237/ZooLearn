
const footerHTML = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">

        <div class="footer-about">
          <div class="footer-logo">🦅 ZooLearn</div>
          <p>Empowering students with skills, experience and opportunities to build successful careers.</p>
          <div class="social-icons">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Instagram">ig</a>
            <a href="#" aria-label="YouTube">yt</a>
          </div>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="roles.html">Roles</a></li>
            <li><a href="benefits.html">Benefits</a></li>
            <li><a href="eligibility.html">Eligibility</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="#">Apply Now</a></li>
          </ul>
        </div>

        <div>
          <h4>Roles</h4>
          <ul>
            <li><a href="roles.html">UI/UX Designer</a></li>
            <li><a href="roles.html">Front-end Developer</a></li>
            <li><a href="roles.html">Back-end Developer</a></li>
          </ul>
        </div>

        <div>
          <h4>Contact Us</h4>
          <ul>
            <li>✉️ zoolearn.hr@gmail.com</li>
            <li>📞 +91 12345 67890</li>
            <li>📍 Chennai, India</li>
          </ul>
        </div>

      </div>

      <div class="footer-bottom">
        &copy; 2026 ZooLearn. All rights reserved.
      </div>
    </div>
  </footer>
`;


document.addEventListener("DOMContentLoaded", () => {
  const placeholder = document.getElementById("footer-placeholder");
  if (placeholder) {
    placeholder.innerHTML = footerHTML;
  }


  const navToggle = document.getElementById("navToggle");
  const navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      
      if (navLinks.style.display === "flex") {
        navLinks.style.display = "none";
      } else {
        navLinks.style.display = "flex";
        navLinks.style.position = "absolute";
        navLinks.style.top = "70px";
        navLinks.style.left = "0";
        navLinks.style.right = "0";
        navLinks.style.background = "#ffffff";
        navLinks.style.flexDirection = "column";
        navLinks.style.padding = "20px 24px";
        navLinks.style.gap = "16px";
        navLinks.style.boxShadow = "0 4px 10px rgba(0,0,0,0.08)";
      }
    });
  }
});
