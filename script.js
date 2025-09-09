// Smooth scroll for navigation links
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 60,
        behavior: "smooth"
      });
    }
  });
});

// Add hover animation to buttons
const buttons = document.querySelectorAll('.btn');
buttons.forEach(btn => {
  btn.addEventListener('mouseover', () => {
    btn.style.transform = "scale(1.05)";
    btn.style.transition = "transform 0.2s ease";
  });

  btn.addEventListener('mouseout', () => {
    btn.style.transform = "scale(1)";
  });
});

// Optional: Show alert when clicking contact button
const contactBtn = document.querySelector('a[href="#contact"]');
if (contactBtn) {
  contactBtn.addEventListener('click', () => {
    alert("Thanks for reaching out! 🚀");
  });
}
