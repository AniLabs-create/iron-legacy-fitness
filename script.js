// ===============================
// IRON LEGACY PREMIUM EFFECTS
// ===============================


// 1. Navbar background on scroll

const navbar = document.querySelector(".navbar");


window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.style.background = "rgba(0, 0, 0, 0.85)";
    }

    else {
        navbar.style.background = "transparent";
    }

});




// 2. Scroll Reveal Animation

const sections = document.querySelectorAll(
    ".about, .stats, .plans, .trainers, .contact"
);


const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});


sections.forEach((section) => {

    observer.observe(section);

});




// 3. Animated Counter

const counters = document.querySelectorAll(".stat-box h2");


counters.forEach(counter => {

    const target = counter.innerText;


    let number = parseInt(target);

    let count = 0;


    const update = () => {

        const speed = number / 100;


        if (count < number) {

            count += speed;

            counter.innerText =
                Math.ceil(count) +
                target.replace(/[0-9]/g, "");

            requestAnimationFrame(update);

        }

        else {

            counter.innerText = target;

        }

    };


    update();

});