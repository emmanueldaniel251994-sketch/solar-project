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

/* =========================================
   TAMBO TECH SOLARCARE
========================================= */

const solarcareContent =
    document.getElementById("solarcareContent");


function openSolarCare(section) {

    if (!solarcareContent) return;

    switch (section) {

        case "maintenance":
            showMaintenance();
            break;

        case "safety":
            showSafety();
            break;

        case "troubleshooting":
            showTroubleshooting();
            break;

        case "battery":
            showBattery();
            break;

        case "inverter":
            showInverter();
            break;

        case "inspection":
            showInspection();
            break;

        default:

            solarcareContent.innerHTML = `
                <h3>SolarCare</h3>
                <p>Select an option above.</p>
            `;
    }

    solarcareContent.scrollIntoView({
        behavior: "smooth"
    });
}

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

function showMaintenance() {

    solarcareContent.innerHTML = `

        <div class="solarcare-panel">

            <h2>🔧 Solar System Maintenance</h2>

            <p>
                Complete the following checks during
                routine maintenance.
            </p>

            <div class="maintenance-list">

                <label>
                    <input type="checkbox"
                    class="maintenance-check">
                    Check solar panels for dirt
                    or visible damage
                </label>

                <label>
                    <input type="checkbox"
                    class="maintenance-check">
                    Check panel mounting structure
                </label>

                <label>
                    <input type="checkbox"
                    class="maintenance-check">
                    Inspect visible solar cables
                </label>

                <label>
                    <input type="checkbox"
                    class="maintenance-check">
                    Check connectors for visible damage
                </label>

                <label>
                    <input type="checkbox"
                    class="maintenance-check">
                    Check for shading
                </label>

                <label>
                    <input type="checkbox"
                    class="maintenance-check">
                    Inspect inverter ventilation
                </label>

                <label>
                    <input type="checkbox"
                    class="maintenance-check">
                    Check battery status
                </label>

                <label>
                    <input type="checkbox"
                    class="maintenance-check">
                    Check system alarms
                </label>

            </div>

            <strong>
                Progress:
                <span id="maintenanceProgress">0%</span>
            </strong>

            <div class="progress-bar">

                <div id="maintenanceBar"></div>

            </div>

            <button
                class="solarcare-btn"
                onclick="saveMaintenance()">

                Save Maintenance

            </button>

        </div>
    `;


    document
        .querySelectorAll(".maintenance-check")
        .forEach(check => {

            check.addEventListener(
                "change",
                updateMaintenanceProgress
            );

        });
}


function updateMaintenanceProgress() {

    const checks =
        document.querySelectorAll(
            ".maintenance-check"
        );

    const completed =
        document.querySelectorAll(
            ".maintenance-check:checked"
        ).length;

    const percentage =
        Math.round(
            (completed / checks.length) * 100
        );

    document.getElementById(
        "maintenanceProgress"
    ).textContent = `${percentage}%`;

    document.getElementById(
        "maintenanceBar"
    ).style.width = `${percentage}%`;
}


function saveMaintenance() {

    const completed =
        document.querySelectorAll(
            ".maintenance-check:checked"
        ).length;

    const total =
        document.querySelectorAll(
            ".maintenance-check"
        ).length;

    localStorage.setItem(
        "lastMaintenance",
        new Date().toLocaleDateString()
    );

    alert(
        `Maintenance saved successfully.\n\n` +
        `${completed} of ${total} checks completed.`
    );
}

function showSafety() {

    solarcareContent.innerHTML = `

        <div class="solarcare-panel">

            <h2>⚠️ Solar Safety Guide</h2>

            <div class="safety-warning">

                <strong>
                    IMPORTANT SAFETY NOTICE
                </strong>

                <p>
                    Solar electrical systems can contain
                    hazardous DC and AC voltages.
                    Electrical work should only be performed
                    by appropriately trained and qualified
                    persons.
                </p>

            </div>

            <h3>Before Maintenance</h3>

            <ul class="safety-list">

                <li>Wear appropriate PPE.</li>

                <li>
                    Follow the inverter manufacturer's
                    shutdown procedure.
                </li>

                <li>
                    Isolate the appropriate energy sources
                    before maintenance.
                </li>

                <li>
                    Verify isolation using appropriate
                    test equipment where required.
                </li>

                <li>
                    Keep unauthorized persons away
                    from the work area.
                </li>

            </ul>

            <h3>Solar PV Safety</h3>

            <ul class="safety-list">

                <li>
                    PV panels can generate electricity
                    when exposed to light.
                </li>

                <li>
                    Do not assume switching off the
                    inverter makes PV wiring safe.
                </li>

                <li>
                    Do not touch exposed conductors.
                </li>

                <li>
                    Do not bypass protective devices.
                </li>

            </ul>

            <div class="emergency-box">

                <h3>🚨 Emergency</h3>

                <p>
                    If you see smoke, fire, exposed
                    electrical conductors or experience
                    an electrical incident, stop work,
                    keep people away and contact a
                    qualified professional or emergency
                    service.
                </p>

            </div>

        </div>
    `;
}

function showTroubleshooting() {

    solarcareContent.innerHTML = `

        <div class="solarcare-panel">

            <h2>🔍 Solar Troubleshooting</h2>

            <p>
                Select the problem you are experiencing.
            </p>

            <div class="problem-buttons">

                <button onclick="troubleshoot('inverter')">
                    ⚡ Inverter Not Working
                </button>

                <button onclick="troubleshoot('battery')">
                    🔋 Battery Not Charging
                </button>

                <button onclick="troubleshoot('solar')">
                    ☀️ Low Solar Production
                </button>

                <button onclick="troubleshoot('alarm')">
                    🔔 Inverter Alarm
                </button>

                <button onclick="troubleshoot('power')">
                    🔌 No Output Power
                </button>

            </div>

            <div id="troubleshootingResult"></div>

        </div>
    `;
}


function troubleshoot(problem) {

    const result =
        document.getElementById(
            "troubleshootingResult"
        );

    const solutions = {

        inverter: `
            <h3>⚡ Inverter Not Working</h3>

            <ul>
                <li>Check the inverter display.</li>
                <li>Record any fault code.</li>
                <li>Check whether the system has power.</li>
                <li>
                    Follow the manufacturer's
                    troubleshooting procedure.
                </li>
                <li>
                    Contact a qualified technician
                    if the fault remains.
                </li>
            </ul>
        `,

        battery: `
            <h3>🔋 Battery Not Charging</h3>

            <ul>
                <li>Check battery status.</li>
                <li>Check whether PV input is available.</li>
                <li>Check communication or alarm indicators.</li>
                <li>Check relevant system settings.</li>
                <li>Contact a qualified technician if necessary.</li>
            </ul>
        `,

        solar: `
            <h3>☀️ Low Solar Production</h3>

            <ul>
                <li>Check for shading.</li>
                <li>Check for dirt or obstruction.</li>
                <li>Check inverter PV readings.</li>
                <li>Inspect visible cables and connectors.</li>
                <li>Arrange professional testing if necessary.</li>
            </ul>
        `,

        alarm: `
            <h3>🔔 Inverter Alarm</h3>

            <ul>
                <li>Record the displayed error code.</li>
                <li>Check the inverter manual.</li>
                <li>Do not bypass protection.</li>
                <li>Contact a qualified technician.</li>
            </ul>
        `,

        power: `
            <h3>🔌 No Output Power</h3>

            <ul>
                <li>Check inverter status.</li>
                <li>Check battery state of charge.</li>
                <li>Check relevant protection devices.</li>
                <li>Do not work on energized wiring.</li>
                <li>Contact a qualified technician.</li>
            </ul>
        `
    };

    result.innerHTML = `
        <div class="troubleshooting-result">
            ${solutions[problem]}
        </div>
    `;
}

/* =========================================
   TAMBO TECH SOLARCARE
   BATTERY CARE
========================================= */

function showBattery() {

    solarcareContent.innerHTML = `

        <div class="solarcare-panel">

            <div class="solarcare-panel-header">
                <div>
                    <span class="panel-label">SOLARCARE</span>
                    <h2>🔋 Battery Care</h2>
                    <p>
                        Record battery information and
                        perform a basic battery inspection.
                    </p>
                </div>
            </div>


            <!-- BATTERY INFORMATION -->

            <h3>Battery Information</h3>

            <div class="solarcare-form-grid">

                <div class="solarcare-form-group">

                    <label for="batteryType">
                        Battery Type
                    </label>

                    <select id="batteryType">

                        <option value="">
                            Select battery type
                        </option>

                        <option value="Lithium">
                            Lithium
                        </option>

                        <option value="Gel">
                            Gel
                        </option>

                        <option value="AGM">
                            AGM
                        </option>

                        <option value="Lead Acid">
                            Lead Acid
                        </option>

                        <option value="Other">
                            Other
                        </option>

                    </select>

                </div>


                <div class="solarcare-form-group">

                    <label for="batteryCapacity">
                        Battery Capacity
                    </label>

                    <input
                        type="text"
                        id="batteryCapacity"
                        placeholder="e.g. 3kWh"
                    >

                </div>


                <div class="solarcare-form-group">

                    <label for="batteryVoltage">
                        Battery Voltage
                    </label>

                    <input
                        type="text"
                        id="batteryVoltage"
                        placeholder="e.g. 51.2V"
                    >

                </div>


                <div class="solarcare-form-group">

                    <label for="batterySOC">
                        State of Charge
                    </label>

                    <input
                        type="number"
                        id="batterySOC"
                        min="0"
                        max="100"
                        placeholder="e.g. 85"
                    >

                </div>

            </div>


            <!-- BATTERY CHECKLIST -->

            <h3 class="solarcare-subtitle">
                Battery Inspection
            </h3>

            <div class="battery-checklist">

                <label>
                    <input
                        type="checkbox"
                        class="battery-check"
                    >
                    Battery status is normal
                </label>

                <label>
                    <input
                        type="checkbox"
                        class="battery-check"
                    >
                    Battery connections appear secure
                </label>

                <label>
                    <input
                        type="checkbox"
                        class="battery-check"
                    >
                    No visible physical damage
                </label>

                <label>
                    <input
                        type="checkbox"
                        class="battery-check"
                    >
                    No abnormal warning or alarm
                </label>

                <label>
                    <input
                        type="checkbox"
                        class="battery-check"
                    >
                    Battery temperature appears normal
                </label>

                <label>
                    <input
                        type="checkbox"
                        class="battery-check"
                    >
                    Battery communication is normal
                </label>

            </div>


            <!-- NOTES -->

            <div class="solarcare-form-group">

                <label for="batteryNotes">
                    Technician Notes
                </label>

                <textarea
                    id="batteryNotes"
                    rows="5"
                    placeholder="Enter battery inspection notes..."
                ></textarea>

            </div>


            <div class="solarcare-actions">

                <button
                    class="solarcare-btn"
                    onclick="saveBatteryInfo()"
                >
                    💾 Save Battery Inspection
                </button>

                <button
                    class="solarcare-secondary-btn"
                    onclick="openSolarCare('maintenance')"
                >
                    ← Back to Maintenance
                </button>

            </div>

        </div>
    `;


    document
        .querySelectorAll(".battery-check")
        .forEach(check => {

            check.addEventListener(
                "change",
                updateBatteryProgress
            );

        });

}

function updateBatteryProgress() {

    const checks =
        document.querySelectorAll(
            ".battery-check"
        );

    const completed =
        document.querySelectorAll(
            ".battery-check:checked"
        ).length;

    const percentage =
        checks.length === 0
            ? 0
            : Math.round(
                (completed / checks.length) * 100
            );

    console.log(
        `Battery inspection: ${percentage}%`
    );
}


function saveBatteryInfo() {

    const batteryData = {

        type:
            document.getElementById(
                "batteryType"
            ).value,

        capacity:
            document.getElementById(
                "batteryCapacity"
            ).value,

        voltage:
            document.getElementById(
                "batteryVoltage"
            ).value,

        stateOfCharge:
            document.getElementById(
                "batterySOC"
            ).value,

        notes:
            document.getElementById(
                "batteryNotes"
            ).value,

        date:
            new Date().toLocaleDateString()

    };


    localStorage.setItem(
        "tambotechBattery",
        JSON.stringify(batteryData)
    );


    alert(
        "Battery inspection saved successfully."
    );
}

/* =========================================
   TAMBO TECH SOLARCARE
   INVERTER CARE
========================================= */

function showInverter() {

    solarcareContent.innerHTML = `

        <div class="solarcare-panel">

            <span class="panel-label">
                SOLARCARE
            </span>

            <h2>⚡ Inverter Care</h2>

            <p>
                Record inverter information and
                perform a basic inverter inspection.
            </p>


            <h3>Inverter Information</h3>


            <div class="solarcare-form-grid">

                <div class="solarcare-form-group">

                    <label>
                        Inverter Brand
                    </label>

                    <input
                        type="text"
                        id="inverterBrand"
                        placeholder="e.g. Sako"
                    >

                </div>


                <div class="solarcare-form-group">

                    <label>
                        Inverter Model
                    </label>

                    <input
                        type="text"
                        id="inverterModel"
                        placeholder="e.g. 3kVA Hybrid"
                    >

                </div>


                <div class="solarcare-form-group">

                    <label>
                        Inverter Capacity
                    </label>

                    <input
                        type="text"
                        id="inverterCapacity"
                        placeholder="e.g. 3kVA"
                    >

                </div>


                <div class="solarcare-form-group">

                    <label>
                        PV Input
                    </label>

                    <input
                        type="text"
                        id="inverterPV"
                        placeholder="e.g. 1200W"
                    >

                </div>


                <div class="solarcare-form-group">

                    <label>
                        Battery Voltage
                    </label>

                    <input
                        type="text"
                        id="inverterBattery"
                        placeholder="e.g. 51.2V"
                    >

                </div>


                <div class="solarcare-form-group">

                    <label>
                        Fault Code
                    </label>

                    <input
                        type="text"
                        id="inverterFault"
                        placeholder="Enter fault code if any"
                    >

                </div>

            </div>


            <h3>
                Inverter Inspection
            </h3>


            <div class="battery-checklist">

                <label>

                    <input
                        type="checkbox"
                        class="inverter-check"
                    >

                    Inverter display is normal

                </label>


                <label>

                    <input
                        type="checkbox"
                        class="inverter-check"
                    >

                    No active fault alarm

                </label>


                <label>

                    <input
                        type="checkbox"
                        class="inverter-check"
                    >

                    Ventilation is unobstructed

                </label>


                <label>

                    <input
                        type="checkbox"
                        class="inverter-check"
                    >

                    No visible physical damage

                </label>


                <label>

                    <input
                        type="checkbox"
                        class="inverter-check"
                    >

                    System connections appear secure

                </label>


                <label>

                    <input
                        type="checkbox"
                        class="inverter-check"
                    >

                    No abnormal noise or heat observed

                </label>

            </div>


            <div class="solarcare-form-group">

                <label>
                    Technician Notes
                </label>

                <textarea
                    id="inverterNotes"
                    rows="5"
                    placeholder="Enter inverter inspection notes..."
                ></textarea>

            </div>


            <div class="solarcare-actions">

                <button
                    class="solarcare-btn"
                    onclick="saveInverterInfo()"
                >

                    💾 Save Inverter Inspection

                </button>


                <button
                    class="solarcare-secondary-btn"
                    onclick="openSolarCare('maintenance')"
                >

                    ← Back to Maintenance

                </button>

            </div>

        </div>
    `;
}


function saveInverterInfo() {

    const inverterData = {

        brand:
            document.getElementById(
                "inverterBrand"
            ).value,

        model:
            document.getElementById(
                "inverterModel"
            ).value,

        capacity:
            document.getElementById(
                "inverterCapacity"
            ).value,

        pvInput:
            document.getElementById(
                "inverterPV"
            ).value,

        batteryVoltage:
            document.getElementById(
                "inverterBattery"
            ).value,

        fault:
            document.getElementById(
                "inverterFault"
            ).value,

        notes:
            document.getElementById(
                "inverterNotes"
            ).value,

        date:
            new Date().toLocaleDateString()

    };


    localStorage.setItem(

        "tambotechInverter",

        JSON.stringify(inverterData)

    );


    alert(
        "Inverter inspection saved successfully."
    );
}

/* =========================================
   TAMBO TECH SOLARCARE
   PROFESSIONAL INSPECTION
========================================= */

function showInspection() {

    solarcareContent.innerHTML = `

        <div class="solarcare-panel">

            <span class="panel-label">
                TAMBO TECH SOLAR
            </span>

            <h2>📋 Solar System Inspection</h2>

            <p>
                Create a customer solar system
                inspection record.
            </p>


            <h3>Customer Information</h3>


            <div class="solarcare-form-grid">

                <div class="solarcare-form-group">

                    <label>
                        Customer Name
                    </label>

                    <input
                        type="text"
                        id="customerName"
                        placeholder="Full name"
                    >

                </div>


                <div class="solarcare-form-group">

                    <label>
                        Phone Number
                    </label>

                    <input
                        type="tel"
                        id="customerPhone"
                        placeholder="Phone number"
                    >

                </div>

            </div>


            <h3>
                Solar System Information
            </h3>


            <div class="solarcare-form-grid">

                <div class="solarcare-form-group">

                    <label>
                        System Size
                    </label>

                    <input
                        type="text"
                        id="systemSize"
                        placeholder="e.g. 3kVA"
                    >

                </div>


                <div class="solarcare-form-group">

                    <label>
                        Solar Panel Capacity
                    </label>

                    <input
                        type="text"
                        id="panelCapacity"
                        placeholder="e.g. 1.8kW"
                    >

                </div>


                <div class="solarcare-form-group">

                    <label>
                        Battery Capacity
                    </label>

                    <input
                        type="text"
                        id="inspectionBattery"
                        placeholder="e.g. 3kWh"
                    >

                </div>


                <div class="solarcare-form-group">

                    <label>
                        Inverter
                    </label>

                    <input
                        type="text"
                        id="inspectionInverter"
                        placeholder="Brand / Model"
                    >

                </div>

            </div>


            <h3>
                Inspection Checklist
            </h3>


            <div class="battery-checklist">

                <label>
                    <input
                        type="checkbox"
                        class="inspection-check"
                    >
                    Solar panels inspected
                </label>


                <label>
                    <input
                        type="checkbox"
                        class="inspection-check"
                    >
                    Solar cables inspected
                </label>


                <label>
                    <input
                        type="checkbox"
                        class="inspection-check"
                    >
                    Battery inspected
                </label>


                <label>
                    <input
                        type="checkbox"
                        class="inspection-check"
                    >
                    Inverter inspected
                </label>


                <label>
                    <input
                        type="checkbox"
                        class="inspection-check"
                    >
                    Protection devices inspected
                </label>


                <label>
                    <input
                        type="checkbox"
                        class="inspection-check"
                    >
                    System safety checked
                </label>

            </div>


            <h3>
                Technician Information
            </h3>


            <div class="solarcare-form-grid">

                <div class="solarcare-form-group">

                    <label>
                        Technician Name
                    </label>

                    <input
                        type="text"
                        id="technicianName"
                        placeholder="Technician name"
                    >

                </div>


                <div class="solarcare-form-group">

                    <label>
                        Inspection Date
                    </label>

                    <input
                        type="date"
                        id="inspectionDate"
                    >

                </div>

            </div>


            <div class="solarcare-form-group">

                <label>
                    Technician Notes
                </label>

                <textarea
                    id="inspectionNotes"
                    rows="6"
                    placeholder="Enter detailed inspection notes..."
                ></textarea>

            </div>


            <div class="solarcare-actions">

                <button
                    class="solarcare-btn"
                    onclick="saveInspection()"
                >

                    💾 Save Inspection

                </button>


                <button
                    class="solarcare-secondary-btn"
                    onclick="printInspection()"
                >

                    🖨️ Print Report

                </button>

            </div>

        </div>
    `;
}

function saveInspection() {

    const inspectionData = {

        customerName:
            document.getElementById(
                "customerName"
            ).value,

        customerPhone:
            document.getElementById(
                "customerPhone"
            ).value,

        systemSize:
            document.getElementById(
                "systemSize"
            ).value,

        panelCapacity:
            document.getElementById(
                "panelCapacity"
            ).value,

        batteryCapacity:
            document.getElementById(
                "inspectionBattery"
            ).value,

        inverter:
            document.getElementById(
                "inspectionInverter"
            ).value,

        technician:
            document.getElementById(
                "technicianName"
            ).value,

        date:
            document.getElementById(
                "inspectionDate"
            ).value,

        notes:
            document.getElementById(
                "inspectionNotes"
            ).value,

        savedAt:
            new Date().toLocaleString()

    };


    localStorage.setItem(

        "tambotechInspection",

        JSON.stringify(inspectionData)

    );


    alert(
        "Solar inspection saved successfully."
    );
}

function printInspection() {

    const customer =
        document.getElementById(
            "customerName"
        )?.value || "N/A";

    const phone =
        document.getElementById(
            "customerPhone"
        )?.value || "N/A";

    const system =
        document.getElementById(
            "systemSize"
        )?.value || "N/A";

    const panels =
        document.getElementById(
            "panelCapacity"
        )?.value || "N/A";

    const battery =
        document.getElementById(
            "inspectionBattery"
        )?.value || "N/A";

    const inverter =
        document.getElementById(
            "inspectionInverter"
        )?.value || "N/A";

    const technician =
        document.getElementById(
            "technicianName"
        )?.value || "N/A";

    const date =
        document.getElementById(
            "inspectionDate"
        )?.value || "N/A";

    const notes =
        document.getElementById(
            "inspectionNotes"
        )?.value || "No notes";


    const reportWindow =
        window.open(
            "",
            "_blank",
            "width=800,height=900"
        );


    reportWindow.document.write(`

        <!DOCTYPE html>

        <html>

        <head>

            <title>
                TamBoTech Solar Inspection Report
            </title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    padding: 40px;
                    color: #222;
                }

                .header {
                    text-align: center;
                    border-bottom: 3px solid #16a34a;
                    padding-bottom: 20px;
                    margin-bottom: 30px;
                }

                .header h1 {
                    margin: 0;
                    color: #16a34a;
                }

                .header p {
                    margin: 5px;
                }

                h2 {
                    color: #16a34a;
                    border-bottom: 1px solid #ddd;
                    padding-bottom: 8px;
                }

                .info {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 15px;
                }

                .box {
                    padding: 15px;
                    background: #f5f5f5;
                    border-radius: 6px;
                }

                .notes {
                    padding: 20px;
                    background: #f5f5f5;
                    min-height: 100px;
                }

                .footer {
                    margin-top: 50px;
                    text-align: center;
                    border-top: 1px solid #ddd;
                    padding-top: 20px;
                }

                @media print {
                    body {
                        padding: 20px;
                    }
                }

            </style>

        </head>


        <body>


            <div class="header">

                <h1>
                    TAMBO TECH SOLAR
                </h1>

                <p>
                    Solar System Inspection Report
                </p>

                <p>
                    WhatsApp:
                    08133714048
                </p>

            </div>


            <h2>
                Customer Information
            </h2>


            <div class="info">

                <div class="box">
                    <strong>Customer:</strong>
                    ${customer}
                </div>

                <div class="box">
                    <strong>Phone:</strong>
                    ${phone}
                </div>

            </div>


            <h2>
                Solar System
            </h2>


            <div class="info">

                <div class="box">
                    <strong>System:</strong>
                    ${system}
                </div>

                <div class="box">
                    <strong>Panels:</strong>
                    ${panels}
                </div>

                <div class="box">
                    <strong>Battery:</strong>
                    ${battery}
                </div>

                <div class="box">
                    <strong>Inverter:</strong>
                    ${inverter}
                </div>

            </div>


            <h2>
                Technician
            </h2>


            <div class="info">

                <div class="box">
                    <strong>Name:</strong>
                    ${technician}
                </div>

                <div class="box">
                    <strong>Date:</strong>
                    ${date}
                </div>

            </div>


            <h2>
                Technician Notes
            </h2>


            <div class="notes">

                ${notes}

            </div>


            <div class="footer">

                <p>
                    TamBoTech Solar Company
                </p>

                <p>
                    Solar Installation • Maintenance
                    • CCTV • Electrical Services
                </p>

                <p>
                    08133714048
                </p>

            </div>


        </body>

        </html>

    `);


    reportWindow.document.close();


    reportWindow.focus();


    setTimeout(() => {

        reportWindow.print();

    }, 500);

}

/* =========================================
   TAMBO TECH SOLARCARE
   CUSTOMER MANAGEMENT
========================================= */

let customers = JSON.parse(
    localStorage.getItem("tambotechCustomers")
) || [];

let editingCustomerId = null;


/* =========================================
   SHOW CUSTOMER FORM
========================================= */

function showCustomerForm(customerId = null) {

    const modal =
        document.getElementById(
            "customerModal"
        );

    if (!modal) return;


    editingCustomerId = customerId;


    if (customerId) {

        const customer =
            customers.find(
                item => item.id === customerId
            );

        if (!customer) return;


        document.getElementById(
            "customerFormTitle"
        ).textContent = "Edit Customer";


        document.getElementById(
            "customerFullName"
        ).value = customer.name || "";


        document.getElementById(
            "customerPhoneNumber"
        ).value = customer.phone || "";


        document.getElementById(
            "customerEmail"
        ).value = customer.email || "";


        document.getElementById(
            "customerAddress"
        ).value = customer.address || "";


        document.getElementById(
            "customerPanelCapacity"
        ).value = customer.panelCapacity || "";


        document.getElementById(
            "customerPanelCount"
        ).value = customer.panelCount || "";


        document.getElementById(
            "customerInverter"
        ).value = customer.inverter || "";


        document.getElementById(
            "customerBattery"
        ).value = customer.battery || "";


        document.getElementById(
            "installationDate"
        ).value = customer.installationDate || "";


        document.getElementById(
            "lastMaintenanceDate"
        ).value = customer.lastMaintenance || "";


        document.getElementById(
            "customerNotes"
        ).value = customer.notes || "";

    } else {

        document.getElementById(
            "customerFormTitle"
        ).textContent = "Add Customer";


        clearCustomerForm();

    }


    modal.classList.add("active");

}


/* =========================================
   CLOSE CUSTOMER FORM
========================================= */

function closeCustomerForm() {

    const modal =
        document.getElementById(
            "customerModal"
        );

    if (!modal) return;


    modal.classList.remove("active");

    editingCustomerId = null;

}


/* =========================================
   CLEAR FORM
========================================= */

function clearCustomerForm() {

    const fields = [

        "customerFullName",
        "customerPhoneNumber",
        "customerEmail",
        "customerAddress",
        "customerPanelCapacity",
        "customerPanelCount",
        "customerInverter",
        "customerBattery",
        "installationDate",
        "lastMaintenanceDate",
        "customerNotes"

    ];


    fields.forEach(id => {

        const element =
            document.getElementById(id);

        if (element) {

            element.value = "";

        }

    });

}


/* =========================================
   SAVE CUSTOMER
========================================= */

function saveCustomer() {

    const name =
        document.getElementById(
            "customerFullName"
        ).value.trim();


    const phone =
        document.getElementById(
            "customerPhoneNumber"
        ).value.trim();


    if (!name || !phone) {

        alert(
            "Please enter the customer's name and phone number."
        );

        return;

    }


    const customerData = {

        id: editingCustomerId ||
            Date.now().toString(),

        name: name,

        phone: phone,

        email:
            document.getElementById(
                "customerEmail"
            ).value.trim(),

        address:
            document.getElementById(
                "customerAddress"
            ).value.trim(),

        panelCapacity:
            document.getElementById(
                "customerPanelCapacity"
            ).value.trim(),

        panelCount:
            document.getElementById(
                "customerPanelCount"
            ).value.trim(),

        inverter:
            document.getElementById(
                "customerInverter"
            ).value.trim(),

        battery:
            document.getElementById(
                "customerBattery"
            ).value.trim(),

        installationDate:
            document.getElementById(
                "installationDate"
            ).value,

        lastMaintenance:
            document.getElementById(
                "lastMaintenanceDate"
            ).value,

        notes:
            document.getElementById(
                "customerNotes"
            ).value.trim(),

        createdAt:
            new Date().toISOString()

    };


    if (editingCustomerId) {

        customers =
            customers.map(customer =>

                customer.id === editingCustomerId
                    ? customerData
                    : customer

            );

    } else {

        customers.push(customerData);

    }


    localStorage.setItem(

        "tambotechCustomers",

        JSON.stringify(customers)

    );


    closeCustomerForm();


    renderCustomers();


    alert(
        editingCustomerId
            ? "Customer updated successfully."
            : "Customer added successfully."
    );

}


/* =========================================
   DISPLAY CUSTOMERS
========================================= */

function renderCustomers(
    searchTerm = ""
) {

    const customerList =
        document.getElementById(
            "customerList"
        );


    if (!customerList) return;


    let filteredCustomers =
        customers;


    if (searchTerm) {

        const search =
            searchTerm.toLowerCase();


        filteredCustomers =
            customers.filter(customer =>

                customer.name
                    .toLowerCase()
                    .includes(search)

                ||

                customer.phone
                    .toLowerCase()
                    .includes(search)

            );

    }


    if (filteredCustomers.length === 0) {

        customerList.innerHTML = `

            <div class="empty-customers">

                <div>👥</div>

                <h3>
                    ${searchTerm
                ? "No customer found"
                : "No customers yet"
            }
                </h3>

                <p>
                    ${searchTerm
                ? "Try another name or phone number."
                : 'Click "Add Customer" to create your first customer.'
            }
                </p>

            </div>

        `;

        updateCustomerStatistics();

        return;

    }


    customerList.innerHTML =

        filteredCustomers
            .map(customer =>

                createCustomerCard(customer)

            )
            .join("");


    updateCustomerStatistics();

}


/* =========================================
   CUSTOMER CARD
========================================= */

function createCustomerCard(customer) {

    const maintenanceStatus =
        getMaintenanceStatus(
            customer.lastMaintenance
        );


    return `

        <div class="customer-card">

            <div>

                <h3>
                    👤 ${escapeHTML(customer.name)}
                </h3>


                <div class="customer-phone">

                    📞 ${escapeHTML(customer.phone)}

                </div>


                ${customer.email
            ? `
                            <div>
                                ✉️
                                ${escapeHTML(customer.email)}
                            </div>
                        `
            : ""
        }


                <div class="customer-system-info">

                    ${customer.panelCapacity
            ? `
                                <span class="customer-tag">
                                    ☀️
                                    ${escapeHTML(
                customer.panelCapacity
            )}
                                </span>
                            `
            : ""
        }


                    ${customer.inverter
            ? `
                                <span class="customer-tag">
                                    ⚡
                                    ${escapeHTML(
                customer.inverter
            )}
                                </span>
                            `
            : ""
        }


                    ${customer.battery
            ? `
                                <span class="customer-tag">
                                    🔋
                                    ${escapeHTML(
                customer.battery
            )}
                                </span>
                            `
            : ""
        }

                </div>


                <span
                    class="maintenance-status
                    ${maintenanceStatus.className}"
                >

                    ${maintenanceStatus.text}

                </span>

            </div>


            <div class="customer-actions">

                <button
                    class="customer-action-btn"
                    onclick="viewCustomer('${customer.id}')"
                    title="View customer"
                >

                    👁️

                </button>


                <button
                    class="customer-action-btn"
                    onclick="showCustomerForm('${customer.id}')"
                    title="Edit customer"
                >

                    ✏️

                </button>


                <button
                    class="customer-action-btn"
                    onclick="contactCustomer('${customer.phone}')"
                    title="WhatsApp customer"
                >

                    💬

                </button>


                <button
                    class="customer-action-btn customer-delete-btn"
                    onclick="deleteCustomer('${customer.id}')"
                    title="Delete customer"
                >

                    🗑️

                </button>

            </div>

        </div>

    `;

}


/* =========================================
   MAINTENANCE STATUS
========================================= */

function getMaintenanceStatus(
    lastMaintenance
) {

    if (!lastMaintenance) {

        return {

            text:
                "⚠️ Maintenance date not set",

            className:
                "maintenance-warning"

        };

    }


    const lastDate =
        new Date(lastMaintenance);


    const nextDate =
        new Date(lastDate);


    nextDate.setMonth(
        nextDate.getMonth() + 3
    );


    const today =
        new Date();


    if (today >= nextDate) {

        return {

            text:
                "⚠️ Maintenance Due",

            className:
                "maintenance-warning"

        };

    }


    const difference =
        nextDate - today;


    const days =
        Math.ceil(
            difference /
            (1000 * 60 * 60 * 24)
        );


    return {

        text:
            `✓ Maintenance in ${days} days`,

        className:
            "maintenance-ok"

    };

}


/* =========================================
   SEARCH CUSTOMERS
========================================= */

function searchCustomers() {

    const searchInput =
        document.getElementById(
            "customerSearch"
        );


    const searchTerm =
        searchInput
            ? searchInput.value
            : "";


    renderCustomers(searchTerm);

}


/* =========================================
   DELETE CUSTOMER
========================================= */

function deleteCustomer(customerId) {

    const customer =
        customers.find(
            item => item.id === customerId
        );


    if (!customer) return;


    const confirmDelete =
        confirm(

            `Are you sure you want to delete ${customer.name}?`

        );


    if (!confirmDelete) return;


    customers =
        customers.filter(

            item =>
                item.id !== customerId

        );


    localStorage.setItem(

        "tambotechCustomers",

        JSON.stringify(customers)

    );


    renderCustomers();


    alert(
        "Customer deleted successfully."
    );

}


/* =========================================
   VIEW CUSTOMER
========================================= */

function viewCustomer(customerId) {

    const customer =
        customers.find(
            item => item.id === customerId
        );


    if (!customer) return;


    solarcareContent.innerHTML = `

        <div class="solarcare-panel">

            <span class="panel-label">
                CUSTOMER PROFILE
            </span>

            <h2>
                👤 ${escapeHTML(customer.name)}
            </h2>


            <div class="customer-profile-grid">


                <div class="profile-box">

                    <strong>
                        📞 Phone
                    </strong>

                    <p>
                        ${escapeHTML(customer.phone)}
                    </p>

                </div>


                <div class="profile-box">

                    <strong>
                        ✉️ Email
                    </strong>

                    <p>
                        ${escapeHTML(
        customer.email ||
        "Not provided"
    )
        }
                    </p>

                </div>


                <div class="profile-box">

                    <strong>
                        📍 Address
                    </strong>

                    <p>
                        ${escapeHTML(
            customer.address ||
            "Not provided"
        )
        }
                    </p>

                </div>


                <div class="profile-box">

                    <strong>
                        ☀️ Solar Panels
                    </strong>

                    <p>
                        ${escapeHTML(
            customer.panelCapacity ||
            "Not provided"
        )
        }

                        ${customer.panelCount
            ? `(${customer.panelCount} panels)`
            : ""
        }

                    </p>

                </div>


                <div class="profile-box">

                    <strong>
                        ⚡ Inverter
                    </strong>

                    <p>
                        ${escapeHTML(
            customer.inverter ||
            "Not provided"
        )
        }
                    </p>

                </div>


                <div class="profile-box">

                    <strong>
                        🔋 Battery
                    </strong>

                    <p>
                        ${escapeHTML(
            customer.battery ||
            "Not provided"
        )
        }
                    </p>

                </div>


                <div class="profile-box">

                    <strong>
                        📅 Installation
                    </strong>

                    <p>
                        ${customer.installationDate ||
        "Not provided"
        }
                    </p>

                </div>


                <div class="profile-box">

                    <strong>
                        🔧 Last Maintenance
                    </strong>

                    <p>
                        ${customer.lastMaintenance ||
        "Not provided"
        }
                    </p>

                </div>

            </div>


            <div class="profile-notes">

                <h3>
                    📝 Notes
                </h3>

                <p>
                    ${escapeHTML(
            customer.notes ||
            "No notes available."
        )
        }
                </p>

            </div>


            <div class="solarcare-actions">

                <button
                    class="solarcare-btn"
                    onclick="showCustomerForm('${customer.id}')"
                >

                    ✏️ Edit Customer

                </button>


                <button
                    class="solarcare-secondary-btn"
                    onclick="contactCustomer('${customer.phone}')"
                >

                    💬 WhatsApp Customer

                </button>


                <button
                    class="solarcare-secondary-btn"
                    onclick="showCustomerManagement()"
                >

                    ← Back to Customers

                </button>

            </div>

        </div>

    `;


    solarcareContent.scrollIntoView({

        behavior: "smooth"

    });

}


/* =========================================
   WHATSAPP
========================================= */

function contactCustomer(phone) {

    let cleanPhone =
        phone.replace(
            /[^0-9]/g,
            ""
        );


    /*
       Nigeria phone numbers:
       08133714048
       becomes
       2348133714048
    */

    if (
        cleanPhone.startsWith("0")
    ) {

        cleanPhone =
            "234" +
            cleanPhone.substring(1);

    }


    const message =
        encodeURIComponent(

            "Hello, this is TamBoTech Solar. " +
            "We are contacting you regarding " +
            "your solar system maintenance."

        );


    window.open(

        `https://wa.me/${cleanPhone}?text=${message}`,

        "_blank"

    );

}


/* =========================================
   STATISTICS
========================================= */

function updateCustomerStatistics() {

    const totalElement =
        document.getElementById(
            "totalCustomers"
        );


    const maintenanceElement =
        document.getElementById(
            "maintenanceDue"
        );


    const systemsElement =
        document.getElementById(
            "activeSystems"
        );


    if (totalElement) {

        totalElement.textContent =
            customers.length;

    }


    let dueCount = 0;


    customers.forEach(customer => {

        const status =
            getMaintenanceStatus(
                customer.lastMaintenance
            );


        if (
            status.className ===
            "maintenance-warning"
        ) {

            dueCount++;

        }

    });


    if (maintenanceElement) {

        maintenanceElement.textContent =
            dueCount;

    }


    if (systemsElement) {

        systemsElement.textContent =
            customers.length;

    }

}


/* =========================================
   SHOW CUSTOMER MANAGEMENT
========================================= */

function showCustomerManagement() {

    const management =
        document.querySelector(
            ".customer-management"
        );


    if (!management) return;


    management.scrollIntoView({

        behavior: "smooth"

    });


    renderCustomers();

}


/* =========================================
   SECURITY / HTML ESCAPE
========================================= */

function escapeHTML(value) {

    return String(value || "")

        .replace(
            /&/g,
            "&amp;"
        )

        .replace(
            /</g,
            "&lt;"
        )

        .replace(
            />/g,
            "&gt;"
        )

        .replace(
            /"/g,
            "&quot;"
        )

        .replace(
            /'/g,
            "&#039;"
        );

}


/* =========================================
   LOAD CUSTOMERS
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        renderCustomers();

    }
);