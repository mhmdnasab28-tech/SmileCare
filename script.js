// ---------- Footer year ----------
const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}


// ---------- About page: show / hide more info ----------
function showMoreAbout() {
    const info = document.getElementById("more-about");
    if (!info) return;
    info.hidden = !info.hidden;
}


// ---------- Dentists page: load from JSON ----------
async function loadDentists() {
    const container = document.querySelector("#dentist-profile");
    if (!container) return;

    try {
        const res = await fetch("data/dentists.json");
        if (!res.ok) throw new Error("Could not load dentists.json");
        const dentists = await res.json();

        container.innerHTML = dentists.map(d => `
            <div class="dentist">
                <h3>${d.name}</h3>
                <p class="specialty">${d.specialty}</p>
                <img src="${d.photo}" alt="${d.name}">
                <p>${d.bio}</p>
            </div>`).join("");
    } catch (error) {
        container.innerHTML = "<p>Sorry, our dentists list is unavailable right now.</p>";
        console.error("Error loading dentists:", error);
    }
}
loadDentists();


// ---------- Appointments: load / save / render ----------
function loadAppointments() {
    try {
        const raw = localStorage.getItem("appointments");
        if (raw === null) return [];
        const data = JSON.parse(raw);
        if (!Array.isArray(data)) return [];

        return data.filter(function (item) {
            return item !== null &&
                typeof item === "object" &&
                !Array.isArray(item) &&
                typeof item.id === "number" &&
                typeof item.firstName === "string" &&
                typeof item.lastName === "string" &&
                typeof item.email === "string" &&
                typeof item.phone === "string" &&
                typeof item.date === "string" &&
                typeof item.time === "string";
        });
    } catch (error) {
        console.error("Error loading appointments:", error);
        return [];
    }
}

let appointments = loadAppointments();

function saveAppointments() {
    try {
        localStorage.setItem("appointments", JSON.stringify(appointments));
        return true;
    } catch (error) {
        console.error("Error saving appointments:", error);
        return false;
    }
}

// Exists only on admin.html
const list = document.getElementById("appointments-list");

function renderAppointments() {
    if (!list) return;

    list.replaceChildren();

    if (appointments.length === 0) {
        const empty = document.createElement("li");
        empty.textContent = "There are no appointments yet.";
        list.appendChild(empty);
        return;
    }

    appointments.forEach(function (appointment) {
        const li = document.createElement("li");

        const text = document.createElement("span");
        text.textContent =
            appointment.firstName + " " + appointment.lastName +
            " | " + appointment.service +
            " | " + appointment.dentist +
            " | " + appointment.date + " at " + appointment.time;

        const cancelButton = document.createElement("button");
        cancelButton.type = "button";
        cancelButton.textContent = "Cancel";
        cancelButton.addEventListener("click", function () {
            appointments = appointments.filter(function (a) {
                return a.id !== appointment.id;
            });
            saveAppointments();
            renderAppointments();
        });

        li.append(text, cancelButton);
        list.appendChild(li);
    });
}


// ---------- Booking form ----------
const form = document.querySelector(".appointment-form");

if (form) {
    const firstNameInput = document.getElementById("patient-name");
    const lastNameInput = document.getElementById("patient-last-name");
    const emailInput = document.getElementById("patient-email");
    const phoneInput = document.getElementById("patient-phone");
    const serviceSelect = document.getElementById("service-select");
    const dentistSelect = document.getElementById("dentist-select");
    const dateInput = document.getElementById("appointment-date");
    const timeInput = document.getElementById("appointment-time");
    const notesInput = document.getElementById("notes");

    // block past dates
    dateInput.min = new Date().toISOString().split("T")[0];

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const firstName = firstNameInput.value.trim();
        const lastName = lastNameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();
        const service = serviceSelect.value;
        const date = dateInput.value;
        const time = timeInput.value;

        if (!firstName || !lastName || !email || !phone || !service || !date || !time) {
            alert("Please fill in all required fields.");
            return;
        }

        const newAppointment = {
            id: Date.now(),
            firstName: firstName,
            lastName: lastName,
            email: email,
            phone: phone,
            service: serviceSelect.options[serviceSelect.selectedIndex].text,
            dentist: dentistSelect.options[dentistSelect.selectedIndex].text.trim(),
            date: date,
            time: time,
            notes: notesInput.value.trim()
        };

        appointments.push(newAppointment);

        if (saveAppointments()) {
            alert("Your appointment is confirmed, " + firstName + "!");
            form.reset();
        } else {
            alert("Sorry, we could not save your appointment.");
        }
    });
}


// ---------- Admin access (PIN) ----------
const ADMIN_PIN = "1234";

function checkAdminAccess() {
    if (!list) return false;
    if (sessionStorage.getItem("isAdmin") === "yes") return true;

    const pin = prompt("Enter admin PIN:");
    if (pin === ADMIN_PIN) {
        sessionStorage.setItem("isAdmin", "yes");
        return true;
    }

    window.location.href = "index.html";
    return false;
}

if (checkAdminAccess()) {
    renderAppointments();
}

// =================================
// HOME PAGE - SERVICE EXPLORER
// =================================

let serviceButton = document.getElementById("service-button");

if (serviceButton != null) {
    serviceButton.addEventListener("click", showService);
}

function showService() {

    let service = document.getElementById("home-service").value;
    let result = document.getElementById("service-result");

    result.style.color = "#074f68";

    if (service === "cleaning") {

        result.textContent =
            "Teeth cleaning helps remove plaque, tartar and surface stains.";

    } else if (service === "whitening") {

        result.textContent =
            "Teeth whitening helps reduce stains and brighten your smile.";

    } else if (service === "braces") {

        result.textContent =
            "Orthodontic treatment helps improve teeth alignment.";

    } else if (service === "fillings") {

        result.textContent =
            "Dental fillings repair teeth affected by cavities.";

    } else {

        result.textContent = "Please select a dental service.";
        result.style.color = "red";

    }
}


// =================================
// ABOUT PAGE - READ MORE
// =================================

let readMoreButton = document.getElementById("read-more-button");

if (readMoreButton != null) {
    readMoreButton.addEventListener("click", showMoreAbout);
}

function showMoreAbout() {

    let info = document.getElementById("more-about");
    let button = document.getElementById("read-more-button");

    if (info.hidden === true) {

        info.hidden = false;
        button.textContent = "Read Less";
        button.setAttribute("aria-expanded", "true");

    } else {

        info.hidden = true;
        button.textContent = "Read More";
        button.setAttribute("aria-expanded", "false");

    }
}

const appointmentForm = document.querySelector('.appointment-form');
const firstNameInput  = document.getElementById('patient-name');
const lastNameInput   = document.getElementById('patient-last-name');
const emailInput      = document.getElementById('patient-email');
const phoneInput      = document.getElementById('patient-phone');
const serviceSelect   = document.getElementById('service-select');
const dentistSelect   = document.getElementById('dentist-select');
const dateInput       = document.getElementById('appointment-date');
const timeInput       = document.getElementById('appointment-time');
const notesInput      = document.getElementById('notes');
const messageBox      = document.getElementById('appointment-message');
const appointmentList = document.getElementById('appointment-list');

function isValidPhone(phone) {
    let digits = 0;

    for (let i = 0; i < phone.length; i++) {
        const n = phone[i];

        if (n >= '0' && n <= '9') {
            digits++;
        } else if (n !== ' ' && n !== '+') {
            return false;
        }
    }

    return digits >= 8;
}
function isValidEmail(email) {
    let atCount = 0;
    let atPosition = -1;
    let dotAfterAt = false;

    for (let i = 0; i < email.length; i++) {
        const c = email[i];

        if (c === ' ') {
            return false;
        }

        if (c === '@') {
            atCount++;
            atPosition = i;
        } else if (c === '.' && atCount === 1 &&
                   i > atPosition + 1 && i < email.length - 1) {
            dotAfterAt = true;
        }
    }

    return atCount === 1 && atPosition > 0 && dotAfterAt;
}

if (appointmentForm) {
    const confirmButton = document.querySelector('.appointment-form button.appointment');
    confirmButton.addEventListener('click', function (event) {
        const phone = phoneInput.value.trim();
        const time = timeInput.value;   // always "HH:MM" (24-hour)

        const email = emailInput.value.trim();

        if (email !== '' && !isValidEmail(email)) {
            alert('Please enter a valid email address (it must contain @ and a dot, like name@mail.com).');
            emailInput.style.borderColor = '#d9534f';
            event.preventDefault();
            return;
        }

        if (phone !== '' && !isValidPhone(phone)) {
            alert('Please enter a valid phone number (at least 8 digits, only numbers, spaces and +).');
            phoneInput.style.borderColor = '#d9534f';
            event.preventDefault();
            return;
        }

        if (time !== '' && (time < '09:00' || time >= '18:00')) {
            alert('We are open from 9:00 AM to 6:00 PM. Please choose a time in that range.');
            timeInput.style.borderColor = '#d9534f';
            event.preventDefault();
            return;
        }
    });
}

// red for the empty required fields
const requiredFields = document.querySelectorAll('.appointment-form [required], .contact-form [required]');

for (let i = 0; i < requiredFields.length; i++) {
    requiredFields[i].addEventListener('blur', function () {
        if (requiredFields[i].value.trim() === '') {
            requiredFields[i].style.borderColor = '#d9534f';
        } else {
            requiredFields[i].style.borderColor = '';
        }
    });
}


// Contact page
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    const contactName = document.getElementById('contact-name');
    const contactEmail = document.getElementById('contact-email');
    const contactMessage = document.getElementById('contact-message');

    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const name = contactName.value.trim();
        const email = contactEmail.value.trim();
        const message = contactMessage.value.trim();

        if (name === '' || email === '' || message === '') {
            alert('Please fill in all fields before sending.');
            return;
        }

        console.log('New message from ' + name + ' (' + email + '): ' + message);
        alert('Thank you, ' + name + '! We received your message and will reply to ' + email + ' soon.');
        contactForm.reset();
    });
}