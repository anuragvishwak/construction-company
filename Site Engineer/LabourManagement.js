const navbarBtns = document.querySelectorAll('.navbar-btn');
const contentDivs = document.querySelectorAll('.labour-content-div > div');

navbarBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    navbarBtns.forEach(b => b.classList.remove('active-tab'));
    contentDivs.forEach(div => div.style.display = 'none');

    btn.classList.add('active-tab');
    const targetId = btn.getAttribute('data-target');
    document.getElementById(targetId).style.display = 'block';
  });
});
