// alert('Welcome to Color Scheme!');
const menuSvg = document.getElementById('my-svg-menu');
console.log(menuSvg);
// Select the nav-links element
const navLinks = document.querySelector('.nav-links');
console.log(navLinks);

menuSvg.addEventListener('click', () => {
    console.log("Menu is clicked");
        navLinks.classList.toggle('show');
});
