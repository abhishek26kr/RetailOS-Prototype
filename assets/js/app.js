/* ==========================================================
   RetailOS
   Sprint 1.1
   app.js
========================================================== */

console.log("🚀 RetailOS Prototype Started");

// ----------------------------------------------------------
// Initialize Application
// ----------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {

    console.log("✅ DOM Loaded");

    // Load Lucide Icons
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    // Initialize Navigation
    initNavigation();

    // Initialize Search
    initSearch();

    // Initialize Notifications
    initNotifications();

    console.log("✅ RetailOS Ready");

    loadPage("dashboard");

});


// ----------------------------------------------------------
// Navigation
// ----------------------------------------------------------

function initNavigation() {

    const menuItems = document.querySelectorAll(".menu-item");

    menuItems.forEach(item => {

        item.addEventListener("click", function (e) {

            e.preventDefault();

            // Remove active class
            menuItems.forEach(menu => {
                menu.classList.remove("active-menu");
            });

            // Add active class
            this.classList.add("active-menu");

            // Get page name
            const page = this.dataset.page;

            console.log("Loading:", page);

            // Load page
            loadPage(page);

        });

    });

}


// ----------------------------------------------------------
// Search Box
// ----------------------------------------------------------

function initSearch() {

    const search = document.querySelector("input");

    if (!search) return;

    search.addEventListener("keyup", function () {

        console.log("Searching:", this.value);

    });

}


// ----------------------------------------------------------
// Notification Button
// ----------------------------------------------------------

function initNotifications() {

    const bell = document.querySelector("button");

    if (!bell) return;

    bell.addEventListener("click", () => {

        alert("🔔 No new notifications");

    });

}


// ----------------------------------------------------------
// Future Functions
// ----------------------------------------------------------

// Dashboard

async function loadDashboard() {

    const container = document.getElementById("page-content");

    const response = await fetch("pages/dashboard.html");

    const html = await response.text();

    container.innerHTML = html;

}

// Billing

function loadBilling() {

    console.log("Billing Coming Soon");

}

// Products

function loadProducts() {

    console.log("Products Coming Soon");

}

// Inventory

function loadInventory() {

    console.log("Inventory Coming Soon");

}

// Purchases

function loadPurchases() {

    console.log("Purchases Coming Soon");

}

// Customers

function loadCustomers() {

    console.log("Customers Coming Soon");

}

// Hold Orders

function loadHoldOrders() {

    console.log("Hold Orders Coming Soon");

}

// Reports

function loadReports() {

    console.log("Reports Coming Soon");

}

// Settings

function loadSettings() {

    console.log("Settings Coming Soon");

}