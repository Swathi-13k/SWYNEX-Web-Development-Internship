
// Get HTML elements
const serviceList = document.getElementById("service-list");
const serviceLoading = document.getElementById("service-loading");
const serviceSelect = document.getElementById("service-id");
const bookingForm = document.getElementById("booking-form");
const bookingSlot = document.getElementById("booking-slot");
const bookingLoading = document.getElementById("booking-loading");
const bookingResult = document.getElementById("booking-result");

// Store loaded services
let allServices = [];

// Load services from Mock API
async function loadServices() {
    serviceLoading.textContent = "Loading services...";
    serviceList.innerHTML = "";

    try {
        allServices = await mockAPI.getServices();

        serviceLoading.textContent =
            allServices.length + " services loaded successfully.";

        allServices.forEach(service => {

            const card = document.createElement("div");
            card.className = "service-card";

            card.innerHTML = `
                <h3>${service.name}</h3>
                <p>Service ID: ${service.service_id}</p>
                <p>Duration: ${service.duration_min ?? "Missing"} minutes</p>
                <p>Price: ${service.price ?? "Missing"}</p>
                <p>Available Slot: ${service.available_slot || "Missing"}</p>
            `;

            serviceList.appendChild(card);

            const option = document.createElement("option");
            option.value = service.service_id;
            option.textContent =
                service.name + " - " + service.service_id;

            serviceSelect.appendChild(option);
        });

    } catch (error) {
        serviceLoading.textContent = error.message;
    }
}

// Update available slot when service is selected
serviceSelect.addEventListener("change", function () {
    const selectedService = allServices.find(
        service => service.service_id === this.value
    );

    bookingSlot.innerHTML = '<option value="">Choose a slot</option>';

    if (selectedService && selectedService.available_slot) {
        const option = document.createElement("option");
        option.value = selectedService.available_slot;
        option.textContent = selectedService.available_slot;
        bookingSlot.appendChild(option);
    }
});

// Handle booking form submission
bookingForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    bookingLoading.textContent = "Processing booking...";
    bookingResult.textContent = "";

    const booking = {
        serviceId: serviceSelect.value,
        customerName: document.getElementById("customer-name").value,
        slot: bookingSlot.value
    };

    try {
        const result = await mockAPI.createBooking(booking);

        bookingResult.textContent =
            result.message + " Booking ID: " + result.bookingId;

        bookingResult.style.color = "green";

    } catch (error) {
        bookingResult.textContent = error.message;
        bookingResult.style.color = "red";

    } finally {
        bookingLoading.textContent = "";
    }
});

// Start loading services
loadServices();
