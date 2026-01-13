// Simple active link switching
const sections = document.querySelectorAll("section");
const navLi = document.querySelectorAll(".nav-menu li");

let isScrolling = false;

function updateActiveSection() {
    var current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 150) {
            current = section.getAttribute("id");
        }
    });

    // Specific check for bottom of page
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 10) {
        current = "contact";
    }

    navLi.forEach((li) => {
        li.classList.remove("active");
        if (current && li.querySelector('a').getAttribute("href").includes(current)) {
            li.classList.add("active");
        }
    });
}

window.addEventListener('scroll', () => {
    if (!isScrolling) {
        window.requestAnimationFrame(() => {
            updateActiveSection();
            isScrolling = false;
        });
        isScrolling = true;
    }
});

// Theme Toggle Logic
const toggleButton = document.getElementById('theme-toggle');
const html = document.documentElement;
const icon = toggleButton.querySelector('i');

// Check local storage on load
if (localStorage.getItem('theme') === 'dark') {
    html.setAttribute('data-theme', 'dark');
    icon.classList.replace('fa-moon', 'fa-sun');
}

toggleButton.addEventListener('click', () => {
    if (html.getAttribute('data-theme') === 'dark') {
        html.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        icon.classList.replace('fa-sun', 'fa-moon');
    } else {
        html.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        icon.classList.replace('fa-moon', 'fa-sun');
    }
});