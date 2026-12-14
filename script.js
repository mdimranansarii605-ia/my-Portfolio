let menuIcon = document.querySelector('#menu-icon')
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    navbar.classList.toggle('bx-x');
    navbar.classList.toggle('active')
};

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');

};

document.querySelectorAll('.navbar a').forEach(link => {
    link.onclick = () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    };
});

const typed = new Typed('.multiple-text', {
    strings: [
        'Python Full-Stack Developer',
        'Backend Developer',
        'Web Developer'
    ],
    typeSpeed: 100,
    backSpeed: 60,
    backDelay: 1000,
    loop: true
});
