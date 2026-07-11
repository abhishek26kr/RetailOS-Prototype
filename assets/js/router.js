/* ==========================================
   RetailOS Router
========================================== */

async function loadPage(pageName) {

    const container = document.getElementById("page-content");

    try {

        const response = await fetch(`pages/${pageName}.html`);

        if (!response.ok) {
            throw new Error("Page not found");
        }

        const html = await response.text();

        container.innerHTML = html;
        if (pageName === "billing") {
    initializeBilling();
}

        if (typeof lucide !== "undefined") {
            lucide.createIcons();
        }

    } catch (error) {

        container.innerHTML = `
            <div class="h-full flex items-center justify-center">

                <div class="text-center">

                    <h1 class="text-3xl font-bold">
                        ${pageName}
                    </h1>

                    <p class="text-slate-500 mt-3">

                        Module Coming Soon 🚀

                    </p>

                </div>

            </div>
        `;

    }

}