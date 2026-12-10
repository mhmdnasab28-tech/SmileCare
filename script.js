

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
