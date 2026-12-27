
const bookingForm = document.getElementById("bookingForm");

const serviceSelect = document.getElementById("service");
const customerName = document.getElementById("customerName");
const email = document.getElementById("email");

const serviceId = document.getElementById("serviceId");
const duration = document.getElementById("duration");
const price = document.getElementById("price");
const availableSlot = document.getElementById("availableSlot");

const serviceError = document.getElementById("serviceError");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const successMessage = document.getElementById("successMessage");

let services = [];

// Load service data
async function loadServices() {
    try {
        const response = await fetch("services.json");

        if (!response.ok) {
            throw new Error("Unable to load service data.");
        }

        services = await response.json();

        services.forEach((service) => {
            const option = document.createElement("option");

            option.value = service.service_id;
            option.textContent =
                `${service.name} - ${service.service_id}`;

            serviceSelect.appendChild(option);
        });

    } catch (error) {
        serviceError.textContent =
            "Unable to load services. Please run the project using Live Server.";
        console.error(error);
    }
}

// Display selected service details
serviceSelect.addEventListener("change", function () {

    const selectedService = services.find(
        (service) => service.service_id === serviceSelect.value
    );

    serviceError.textContent = "";
    successMessage.textContent = "";

    if (selectedService) {
        serviceId.textContent = selectedService.service_id;
        duration.textContent = selectedService.duration_min + " minutes";
        price.textContent = selectedService.price;
        availableSlot.textContent =
            selectedService.available_slot;
    } else {
        serviceId.textContent = "-";
        duration.textContent = "-";
        price.textContent = "-";
        availableSlot.textContent = "-";
    }
});

// Email validation
function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// Booking form validation
bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    serviceError.textContent = "";
    nameError.textContent = "";
    emailError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    // Check service selection
    if (!serviceSelect.value) {
        serviceError.textContent = "Please select a service.";
        isValid = false;
    }

    // Check customer name
    if (!customerName.value.trim()) {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    } else if (customerName.value.trim().length < 2) {
        nameError.textContent =
            "Name must contain at least 2 characters.";
        isValid = false;
    }

    // Check email
    if (!email.value.trim()) {
        emailError.textContent = "Please enter your email address.";
        isValid = false;
    } else if (!isValidEmail(email.value.trim())) {
        emailError.textContent =
            "Please enter a valid email address.";
        isValid = false;
    }

    // Stop if validation fails
    if (!isValid) {
        return;
    }

    const selectedService = services.find(
        (service) => service.service_id === serviceSelect.value
    );

    if (!selectedService) {
        serviceError.textContent =
            "Please select a valid available service.";
        return;
    }

    // Display booking confirmation
    successMessage.textContent =
        `Booking confirmed for ${customerName.value.trim()}! ` +
        `Service: ${selectedService.name}, ` +
        `Time: ${selectedService.available_slot}.`;

    bookingForm.reset();

    serviceId.textContent = "-";
    duration.textContent = "-";
    price.textContent = "-";
    availableSlot.textContent = "-";
});

// Start loading services
loadServices();
