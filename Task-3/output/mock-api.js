
// MOCK API - SERVICE BOOKING PROJECT

const mockAPI = {

    // GET endpoint: Fetch services from practice-data.csv
    async getServices() {
        await new Promise(resolve => setTimeout(resolve, 1000));

        const response = await fetch("../input/practice-data.csv");

        if (!response.ok) {
            throw new Error("Unable to load service data.");
        }

        const csvText = await response.text();

        const lines = csvText.trim().split(/\r?\n/);

        if (lines.length < 2) {
            throw new Error("No service records found.");
        }

        // Support comma-separated CSV and tab-separated input
        const delimiter = lines[0].includes("\t") ? "\t" : ",";

        const headers = lines[0].split(delimiter).map(h => h.trim());

        const requiredFields = [
            "service_id",
            "name",
            "duration_min",
            "price",
            "available_slot"
        ];

        requiredFields.forEach(field => {
            if (!headers.includes(field)) {
                throw new Error("Missing required field: " + field);
            }
        });

        const services = lines.slice(1)
            .filter(line => line.trim() !== "")
            .map(line => {
                const values = line.split(delimiter);
                const service = {};

                headers.forEach((header, index) => {
                    service[header] = values[index]?.trim() ?? "";
                });

                // Keep identifiers and time slots as text
                return {
                    service_id: service.service_id,
                    name: service.name,
                    duration_min: service.duration_min === ""
                        ? null : Number(service.duration_min),
                    price: service.price === ""
                        ? null : Number(service.price),
                    available_slot: service.available_slot
                };
            });

        return services;
    },

    // POST endpoint: Submit a booking
    async createBooking(booking) {
        await new Promise(resolve => setTimeout(resolve, 1000));

        const services = await this.getServices();

        if (!booking.customerName || !booking.customerName.trim()) {
            throw new Error("Please enter your name.");
        }

        const selectedService = services.find(
            service => service.service_id === booking.serviceId
        );

        if (!selectedService) {
            throw new Error("Please select a valid service.");
        }

        if (booking.slot !== selectedService.available_slot) {
            throw new Error("Please select the available slot.");
        }

        // Synthetic booking confirmation (not stored on a real server)
        return {
            success: true,
            bookingId: "BOOK-" + Date.now(),
            service: selectedService.name,
            slot: selectedService.available_slot,
            message: "Booking confirmed successfully!"
        };
    }
};
