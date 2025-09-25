const navButtons = document.querySelectorAll(".admin-nav-btn");

const currentPath = window.location.pathname;  

navButtons.forEach((btn) => {
  const page = btn.textContent.trim().toLowerCase().replace(/\s+/g, "");
  if (currentPath.includes(page)) {
    btn.classList.add("active");
  }
});

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    navButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});
