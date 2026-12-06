const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Prevent placeholder social links from jumping to the top of the page.
document.querySelectorAll("[data-placeholder]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    alert(`Add your real ${link.dataset.placeholder} profile URL in index.html.`);
  });
});


// Open Gmail Compose when the visitor clicks the Contact button.
const sendEmailButton = document.getElementById("send-email-button");
if (sendEmailButton) {
  sendEmailButton.addEventListener("click", () => {
    const gmailComposeUrl = "https://mail.google.com/mail/?view=cm&fs=1&to=Shujaithussain417%40gmail.com";
    window.location.assign(gmailComposeUrl);
  });
}
