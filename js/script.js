
// ==========================================
// 1. SELECT HTML ELEMENTS
// ==========================================

const serviceContainer = document.getElementById("service-container");
const serviceCount = document.getElementById("service-count");
const searchInput = document.getElementById("search-input");
const slotFilter = document.getElementById("slot-filter");

let allServices = [];


// ==========================================
// 2. VALIDATE SERVICE DATA
// ==========================================

function isValidService(service) {

    return (
        service &&
        typeof service.service_id === "string" &&
        service.service_id.trim() !== "" &&
        typeof service.name === "string" &&
        service.name.trim() !== "" &&
        Number.isFinite(service.duration_min) &&
        service.duration_min > 0 &&
        Number.isFinite(service.price) &&
        service.price >= 0 &&
        typeof service.available_slot === "string" &&
        /^\d{2}:\d{2}$/.test(service.available_slot)
    );
}


// ==========================================
// 3. LOAD JSON DATA
// ==========================================

async function loadServices() {

    try {

        const response = await fetch("data/mock-input.json");

        if (!response.ok) {
            throw new Error("Unable to load service data.");
        }

        const services = await response.json();

        if (!Array.isArray(services)) {
            throw new Error("Invalid data format. Expected a JSON array.");
        }

        allServices = services.filter(isValidService);

        displayServices(allServices);

    }

    catch (error) {

        serviceContainer.innerHTML = `
            <p class="error-message">
                Unable to load services.
                Please check the JSON file and try again.
            </p>
        `;

        serviceCount.textContent = "Unable to load services";

        console.error("Error:", error);

    }

}


// ==========================================
// 4. DISPLAY SERVICE CARDS
// ==========================================

function displayServices(services) {

    serviceContainer.innerHTML = "";

    serviceCount.textContent =
        `Showing ${services.length} of ${allServices.length} services`;

    if (services.length === 0) {

        serviceContainer.innerHTML = `
            <p class="empty-message">
                No services found. Try another search.
            </p>
        `;

        return;
    }

    services.forEach(service => {

        const card = document.createElement("article");

        card.className = "service-card";

        const detailsLink =
            `service-details.html?id=${encodeURIComponent(service.service_id)}`;

        card.innerHTML = `

            <h3>${escapeHTML(service.name)}</h3>

            <p class="service-id">
                ID: ${escapeHTML(service.service_id)}
            </p>

            <div class="service-info">
                <span>Duration</span>
                <strong>${service.duration_min} minutes</strong>
            </div>

            <div class="service-info">
                <span>Price</span>
                <strong class="price">${service.price}</strong>
            </div>

            <div class="service-info">
                <span>Available Slot</span>
                <strong>${escapeHTML(service.available_slot)}</strong>
            </div>

            <a href="${detailsLink}" class="details-button">
                View Details
            </a>

        `;

        serviceContainer.appendChild(card);

    });

}


// ==========================================
// 5. SAFELY DISPLAY TEXT
// ==========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];

    });

}


// ==========================================
// 6. SEARCH AND FILTER SERVICES
// ==========================================

function filterServices() {

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedSlot = slotFilter.value;

    const filteredServices = allServices.filter(service => {

        const matchesSearch =
            service.name.toLowerCase().includes(searchText) ||
            service.service_id.toLowerCase().includes(searchText);

        const matchesSlot =
            selectedSlot === "all" ||
            service.available_slot === selectedSlot;

        return matchesSearch && matchesSlot;

    });

    displayServices(filteredServices);

}


// ==========================================
// 7. EVENT LISTENERS
// ==========================================

searchInput.addEventListener("input", filterServices);

slotFilter.addEventListener("change", filterServices);


// ==========================================
// 8. START THE WEBSITE
// ==========================================

loadServices();
