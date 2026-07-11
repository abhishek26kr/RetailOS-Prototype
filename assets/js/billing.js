/* ==========================================
   RetailOS
   Billing Module
   Sprint 2.0.2
========================================== */

const medicines = [

    {
        id: 1,
        name: "Paracetamol 650",
        unit: "Strip",
        price: 35,
        stock: 120
    },

    {
        id: 2,
        name: "Dolo 650",
        unit: "Strip",
        price: 38,
        stock: 90
    },

    {
        id: 3,
        name: "PCM 650",
        unit: "Strip",
        price: 36,
        stock: 60
    }

];

let selectedMedicine = null;

let billItems = [];

// Search State

let filteredMedicines = [];

let selectedIndex = 0;

console.log("✅ Billing Module Loaded");

/* ==========================================
   Quick Add Engine - Live Search
========================================== */

function initializeBilling() {

    const searchInput = document.getElementById("medicine-search");

    if (!searchInput) return;

    searchInput.addEventListener("input", handleMedicineSearch);

    console.log("✅ Billing Initialized");

}

function handleMedicineSearch(event) {

    const keyword = event.target.value.trim().toLowerCase();

    const resultsContainer = document.getElementById("search-results");

    if (keyword === "") {

        resultsContainer.classList.add("hidden");

        return;
    }

   filteredMedicines = medicines.filter(medicine =>
    medicine.name.toLowerCase().includes(keyword)
);

// Always select first result
selectedIndex = 0;

renderSearchResults(filteredMedicines);

}

function renderSearchResults(results) {

    const container = document.getElementById("search-results");

    if (!container) return;

    if (results.length === 0) {

        container.innerHTML = `
            <div class="p-4 text-slate-500">
                No medicine found.
            </div>
        `;

        container.classList.remove("hidden");

        return;
    }

    container.innerHTML = results.map((medicine, index) => `

        <div
            class="p-4 border-b cursor-pointer ${
                index === selectedIndex
                    ? "bg-blue-100"
                    : "hover:bg-slate-50"
            }">

            <div class="flex justify-between">

                <div>

                    <h3 class="font-semibold">
                        ${medicine.name}
                    </h3>

                    <p class="text-sm text-slate-500">

                        ${medicine.unit} • Stock ${medicine.stock}

                    </p>

                </div>

                <div class="font-semibold">

                    ₹${medicine.price}

                </div>

            </div>

        </div>

    `).join("");

    container.classList.remove("hidden");

}