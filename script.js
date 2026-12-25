
async function loadServices() {
    const serviceList = document.getElementById("service-list");

    try {
        const response = await fetch("data/working-services.csv");

        if (!response.ok) {
            throw new Error("Could not load the service data.");
        }

        const csvText = await response.text();

        const rows = csvText.trim().split(/\r?\n/);
        const headers = rows[0].split(",");

        const services = rows.slice(1).map(row => {
            const values = row.split(",");
            const service = {};

            headers.forEach((header, index) => {
                service[header.trim()] = values[index]?.trim();
            });

            return service;
        });

        // Validate service records
        const validServices = services.filter(service => {
            const duration = Number(service.duration_min);
            const price = Number(service.price);

            return (
                service.service_id &&
                service.name &&
                Number.isInteger(duration) &&
                duration > 0 &&
                Number.isFinite(price) &&
                price >= 0 &&
                service.available_slot
            );
        });

        serviceList.innerHTML = "";

        if (validServices.length === 0) {
            serviceList.textContent = "No services available.";
            return;
        }

        validServices.forEach(service => {
            const card = document.createElement("article");
            card.className = "service-card";

            card.innerHTML = `
                <h3>${service.name}</h3>
                <p>Service ID: ${service.service_id}</p>
                <p>Duration: ${service.duration_min} minutes</p>
                <p>Price: ${service.price}</p>
                <p>Available Slot: ${formatTime(service.available_slot)}</p>
            `;

            serviceList.appendChild(card);
        });

        console.log("Total records:", services.length);
        console.log("Valid records:", validServices.length);
        console.log("Rejected records:", services.length - validServices.length);

    } catch (error) {
        serviceList.textContent = error.message;
    }
}

function formatTime(time) {
    if (time && time.length === 4) {
        return "0" + time;
    }

    return time;
}

loadServices();
