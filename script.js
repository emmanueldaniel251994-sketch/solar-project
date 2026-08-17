/* =====================================
   TAMBO TECH SOLAR COMPANY
   JAVASCRIPT
===================================== */


/* =====================================
   MOBILE MENU
===================================== */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    if (navbar.classList.contains("show")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});


/* Close mobile menu after clicking link */

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("show");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* =====================================
   ACTIVE NAVIGATION
===================================== */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${current}`) {

            link.classList.add("active");

        }

    });

});


/* =====================================
   STATISTICS COUNTER
===================================== */

const counters = document.querySelectorAll(
    ".stat strong[data-target]"
);

let counterStarted = false;


function startCounters() {

    if (counterStarted) return;

    counterStarted = true;

    counters.forEach(counter => {

        const target =
            Number(counter.getAttribute("data-target"));

        let current = 0;

        const increment = Math.ceil(target / 80);

        const updateCounter = () => {

            current += increment;

            if (current >= target) {

                counter.textContent = target + "+";

            } else {

                counter.textContent = current;

                requestAnimationFrame(updateCounter);

            }

        };

        updateCounter();

    });

}


window.addEventListener("scroll", () => {

    const stats =
        document.querySelector(".stats");

    const position =
        stats.getBoundingClientRect().top;

    if (position < window.innerHeight - 100) {

        startCounters();

    }

});


/* =====================================
   PROJECT FILTER
===================================== */

const projectFilters =
    document.querySelectorAll(".project-filter");

const projectCards =
    document.querySelectorAll(".project-card");


projectFilters.forEach(filter => {

    filter.addEventListener("click", () => {

        projectFilters.forEach(button => {

            button.classList.remove("active");

        });

        filter.classList.add("active");


        const category =
            filter.getAttribute("data-category");


        projectCards.forEach(card => {

            const cardCategory =
                card.getAttribute("data-category");


            if (
                category === "all" ||
                category === cardCategory
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});


/* =====================================
   TESTIMONIAL SLIDER
===================================== */

const testimonials =
    document.querySelectorAll(".testimonial");

const nextTestimonial =
    document.getElementById("nextTestimonial");

const prevTestimonial =
    document.getElementById("prevTestimonial");

let testimonialIndex = 0;


function showTestimonial(index) {

    testimonials.forEach(testimonial => {

        testimonial.classList.remove("active");

    });

    testimonials[index].classList.add("active");

}


nextTestimonial.addEventListener("click", () => {

    testimonialIndex++;

    if (testimonialIndex >= testimonials.length) {

        testimonialIndex = 0;

    }

    showTestimonial(testimonialIndex);

});


prevTestimonial.addEventListener("click", () => {

    testimonialIndex--;

    if (testimonialIndex < 0) {

        testimonialIndex =
            testimonials.length - 1;

    }

    showTestimonial(testimonialIndex);

});


/* Automatic slider */

setInterval(() => {

    testimonialIndex++;

    if (testimonialIndex >= testimonials.length) {

        testimonialIndex = 0;

    }

    showTestimonial(testimonialIndex);

}, 6000);


/* =====================================
   FAQ ACCORDION
===================================== */

const faqItems =
    document.querySelectorAll(".faq-item");


faqItems.forEach(item => {

    const question =
        item.querySelector(".faq-question");


    question.addEventListener("click", () => {

        faqItems.forEach(otherItem => {

            if (otherItem !== item) {

                otherItem.classList.remove("open");

            }

        });


        item.classList.toggle("open");

    });

});


/* =====================================
   PRODUCT REQUEST
===================================== */

const productButtons =
    document.querySelectorAll(".product-btn");

const serviceSelect =
    document.getElementById("service");

const messageBox =
    document.getElementById("message");


productButtons.forEach(button => {

    button.addEventListener("click", () => {

        const product =
            button.getAttribute("data-product");


        document
            .getElementById("contact")
            .scrollIntoView({
                behavior: "smooth"
            });


        messageBox.value =
            `Hello TamBoTech Solar Company, I am interested in your ${product}. Please send me the available options and price.`;

    });

});


/* =====================================
   CONTACT FORM
===================================== */

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");


contactForm.addEventListener("submit", event => {

    event.preventDefault();


    const name =
        document.getElementById("name").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const service =
        serviceSelect.value;

    const message =
        messageBox.value.trim();


    if (
        !name ||
        !phone ||
        !email ||
        !service ||
        !message
    ) {

        formMessage.textContent =
            "Please complete all fields.";

        formMessage.style.color = "red";

        return;

    }


    formMessage.textContent =
        "Your request has been prepared successfully.";

    formMessage.style.color = "#16a34a";


    /*
       Create WhatsApp message
    */

    const whatsappMessage =

        `Hello TamBoTech Solar Company.%0A%0A` +

        `Name: ${name}%0A` +

        `Phone: ${phone}%0A` +

        `Email: ${email}%0A` +

        `Service: ${service}%0A` +

        `Message: ${message}`;


    /*
       Change this number to your
       real WhatsApp business number.
    */

    const whatsappNumber =
        "2348133714048";


    setTimeout(() => {

        window.open(
            `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
            "_blank"
        );

    }, 800);

});


/* =====================================
   BACK TO TOP
===================================== */

const backToTop =
    document.getElementById("backToTop");


window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* =====================================
   CURRENT YEAR
===================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =====================================
   SCROLL REVEAL
===================================== */

const revealElements = document.querySelectorAll(
    ".service-card, .why-card, .product-card, .project-card, .process-card"
);


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.1
        }
    );


revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(25px)";

    element.style.transition =
        "all 0.6s ease";

    revealObserver.observe(element);

});