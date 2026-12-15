(function () {
    if (!document.getElementById("leasio-hover-dropdown-styles")) {
        const style = document.createElement("style");
        style.id = "leasio-hover-dropdown-styles";
        style.textContent = `
            /* Base closed state (overrides Tailwind's .hidden so open/close can animate) */
            .leasio-nav-container > .leasio-mega-menu,
            .leasio-nav-container > .leasio-mega-menu.hidden {
            display: block !important;
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transform: translateY(-6px) scale(0.985);
            transform-origin: top left;
            transition:
                opacity 0.18s cubic-bezier(0.22, 1, 0.36, 1),
                transform 0.18s cubic-bezier(0.22, 1, 0.36, 1),
                visibility 0s linear 0.18s;
            }

            /* Invisible bridge across the gap between button and menu so hover doesn't drop */
            .leasio-nav-container > .leasio-mega-menu::before {
            content: "";
            position: absolute;
            top: -12px;
            left: 0;
            right: 0;
            height: 12px;
            }

            /* Open state on hover (desktop) or .is-open (click/touch) */
            .leasio-nav-container:hover > .leasio-mega-menu,
            .leasio-nav-container.is-open > .leasio-mega-menu {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateY(0) scale(1);
            transition:
                opacity 0.2s cubic-bezier(0.22, 1, 0.36, 1),
                transform 0.2s cubic-bezier(0.22, 1, 0.36, 1),
                visibility 0s linear 0s;
            }

            /* Keep parent button highlighted and flip chevron while open */
            .leasio-nav-container:hover > button,
            .leasio-nav-container.is-open > button {
            background-color: #00859b !important;
            color: #ffffff !important;
            }

            .leasio-nav-container > button svg {
            transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
            }

            .leasio-nav-container:hover > button svg,
            .leasio-nav-container.is-open > button svg {
            transform: rotate(180deg);
            }
        `;
        document.head.appendChild(style);
    }

    // 1. Inject shared header & hover-dropdown CSS once into <head>
    if (!document.getElementById("leasio-header-styles")) {
        const style = document.createElement("style");
        style.id = "leasio-header-styles";
        style.textContent = `
        header,
        header .leasio-mega-menu,
        header #mobile-nav-drawer {
            background-color: #ffffff !important;
        }
        .leasio-nav-container > button,
        header nav > a {
            border-radius: 10px;
            line-height: 1.2;
            white-space: nowrap;
            transition: background-color 0.2s ease, color 0.2s ease;
        }
        .leasio-nav-container > button:hover,
        header nav > a:hover,
        .leasio-nav-container:hover > button,
        .leasio-nav-container.is-open > button {
            background-color: #00859b !important;
            color: #ffffff !important;
        }
        .leasio-mega-menu a {
            display: inline-block;
            padding: 6px 10px;
            margin: -6px -10px;
            border-radius: 8px;
            transition: background-color 0.2s ease, color 0.2s ease;
        }
        .leasio-mega-menu a:hover {
            background-color: #00859b !important;
            color: #ffffff !important;
        }
        .leasio-nav-container > .leasio-mega-menu,
        .leasio-nav-container > .leasio-mega-menu.hidden {
            display: block !important;
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transform: translateY(-6px) scale(0.985);
            transform-origin: top left;
            transition:
            opacity 0.18s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.18s cubic-bezier(0.22, 1, 0.36, 1),
            visibility 0s linear 0.18s;
        }
        .leasio-nav-container > .leasio-mega-menu::before {
            content: "";
            position: absolute;
            top: -12px;
            left: 0;
            right: 0;
            height: 12px;
        }
        .leasio-nav-container:hover > .leasio-mega-menu,
        .leasio-nav-container.is-open > .leasio-mega-menu {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateY(0) scale(1);
            transition:
            opacity 0.2s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.2s cubic-bezier(0.22, 1, 0.36, 1),
            visibility 0s linear 0s;
        }
        .leasio-nav-container > button svg {
            transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .leasio-nav-container:hover > button svg,
        .leasio-nav-container.is-open > button svg {
            transform: rotate(180deg);
        }
        label:has(.vat-toggle-input) > div::after,
        label:has(.vat-toggle-input) > div:checked::after {
            background-color: #ffffff !important;
        }
        @media (min-width: 768px) {
            #mobile-menu-btn,
            #mobile-nav-drawer {
            display: none !important;
            }
        }
        @media (max-width: 640px) {
            header img[alt="Leasio Logo"] {
            height: 44px !important;
            max-height: 44px !important;
            }
        }
        @media (prefers-reduced-motion: reduce) {
            .leasio-nav-container > .leasio-mega-menu,
            .leasio-nav-container:hover > .leasio-mega-menu,
            .leasio-nav-container.is-open > .leasio-mega-menu,
            .leasio-nav-container > button svg {
            transition: none;
            transform: none;
            }
        }
        `;
        document.head.appendChild(style);
    }

    // 2. Manufacturer & Guide link lists (edit once here to update the whole site)
    const carMakes = [
        "Abarth", "Aion", "Alfa Romeo", "Alpine", "Audi", "BMW", "BYD", "Cadillac",
        "Changen", "Chery", "Chevrolet", "Citroen", "Cupra", "Dacia", "Denza",
        "DS Automobiles", "Fiat", "Ford", "Geely", "Genesis", "GWM ORA", "Honda",
        "Hyundai", "Ineos", "Jaecoo", "Jeep", "KG Mobility", "Kia", "Land Rover",
        "Leapmotor", "Lepas", "Lexus", "Lotus", "Maserati", "Mazda", "Mercedes",
        "MG Motor UK", "Mini", "Mitsubishi", "Nissan", "Omoda", "Peugeot",
        "Polestar", "Porsche", "Raipiar", "Renault", "Seat", "Skoda", "Smart",
        "Subaru", "Suzuki", "Tesla", "Toyota", "Vauxhall", "Volkswagen", "Volvo",
        "Xpeng"
    ];

    const vanMakes = [
        "BYD", "Citroen", "Dacia", "Farizon", "Fiat", "Ford", "GWM ORA", "Ineos",
        "Isuzu", "Isuzu Trucks", "Iveco", "KG Mobility", "Kia", "Land Rover", "MAN",
        "Mercedes", "Mitsubishi", "Nissan", "Peugeot", "Renault", "Renault Trucks",
        "Skoda", "Toyota", "Vauxhall", "Volkswagen", "Volvo"
    ];

    const carLinksHtml = carMakes
        .map(m => {
            const label = m === "Seat" ? "SEAT" : m === "Smart" ? "SMART" : m;
            return `<a href="/search.html?make=${encodeURIComponent(m)}" class="hover:text-blue-600 transition-colors">${label}</a>`;
        })
        .join("");

    const vanLinksHtml = vanMakes
        .map(m => {
            const label = m === "Kia" ? "KIA" : m;
            return `<a href="/search.html?make=${encodeURIComponent(m)}&type=vans" class="hover:text-blue-600 transition-colors">${label}</a>`;
        })
        .join("");

    const headerHTML = `
    <header class="relative z-50 sticky top-0 bg-white border-b border-slate-200/70">
        <!-- Top Contact Bar -->
        <div style="background-color: #f4f6f8; border-bottom: 1px solid #e2e8f0;">
        <div class="l-wrap" style="height: 38px; display: flex; align-items: center; justify-content: flex-end;">
            <a href="tel:+443701863553"
            style="display: inline-flex; align-items: center; gap: 7px; font-size: 15px; font-weight: 700; color: #363732; text-decoration: none; white-space: nowrap; transition: color 0.15s ease;"
            onmouseover="this.style.color = '#00859b'" onmouseout="this.style.color = '#363732'">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00859b" stroke-width="2.2"
                stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span>Contact Us: 03701 863553</span>
            </a>
        </div>
        </div>

        <div class="l-wrap flex items-center justify-between gap-4 relative" style="height: 78px;">
        <!-- Left Side: Logo & Navigation -->
        <div class="flex items-center gap-4 lg:gap-8">
            <button type="button" id="mobile-menu-btn" onclick="toggleMobileMenu()" aria-label="Toggle navigation menu"
            class="md:hidden inline-flex items-center justify-center p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-blue-600 hover:text-white transition-colors">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
            </button>

            <a aria-label="Leasio home" class="min-w-0 shrink-0 block" href="/main.html">
            <img src="/images/base_logo_transparent_background.png" alt="Leasio Logo" width="260" height="80"
                loading="eager" class="block w-auto object-contain" style="height: 66px; max-height: 66px; filter: none;">
            </a>

            <nav aria-label="Main navigation"
            class="hidden md:flex items-center gap-1 text-[15px] font-medium text-slate-700">
            <!-- Cars Menu -->
            <div class="relative inline-block leasio-nav-container">
                <button type="button" onclick="toggleMegaMenu('cars-mega')"
                class="flex items-center gap-1 px-3 py-2 text-[15px] font-medium text-slate-700 transition-colors hover:text-blue-600 focus:outline-none">
                <span>Cars</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="m6 9 6 6 6-6"></path>
                </svg>
                </button>
                <div id="cars-mega"
                class="leasio-mega-menu absolute top-full left-0 mt-2 bg-white border border-slate-200 p-8 hidden shadow-2xl rounded-2xl z-50"
                style="width: 750px;">
                <h3 class="text-xs text-blue-600 mb-5 font-bold">Cars Manufacturers</h3>
                <div class="grid text-slate-800"
                    style="grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 16px 24px; font-size: 14px;">
                    ${carLinksHtml}
                </div>
                <div class="mt-8 border-t border-slate-100 pt-4">
                    <a href="/search.html?type=car"
                    class="font-bold text-sm text-blue-600 hover:text-blue-700 transition-colors">Browse all cars &rarr;</a>
                </div>
                </div>
            </div>

            <!-- Vans Menu -->
            <div class="relative inline-block leasio-nav-container">
                <button type="button" onclick="toggleMegaMenu('vans-mega')"
                class="flex items-center gap-1 px-3 py-2 text-[15px] font-medium text-slate-700 transition-colors hover:text-blue-600 focus:outline-none">
                <span>Vans</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="m6 9 6 6 6-6"></path>
                </svg>
                </button>
                <div id="vans-mega"
                class="leasio-mega-menu absolute top-full left-0 mt-2 bg-white border border-slate-200 p-8 hidden shadow-2xl rounded-2xl z-50"
                style="width: 400px;">
                <h3 class="text-xs text-blue-600 mb-5 font-bold">Vans Manufacturers</h3>
                <div class="grid text-slate-800"
                    style="grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 24px; font-size: 14px;">
                    ${vanLinksHtml}
                </div>
                <div class="mt-8 border-t border-slate-100 pt-4">
                    <a href="/search.html?type=vans"
                    class="font-bold text-sm text-blue-600 hover:text-blue-700 transition-colors">Browse all vans &rarr;</a>
                </div>
                </div>
            </div>

            <a class="px-3 py-2 text-[15px] font-medium text-slate-700 transition-colors hover:text-blue-600"
                href="/main.html#best-offers-section">Offers</a>

            <!-- Guides Menu -->
            <div class="relative inline-block leasio-nav-container">
                <button type="button" onclick="toggleMegaMenu('guides-mega')"
                class="flex items-center gap-1 px-3 py-2 text-[15px] font-medium text-slate-700 transition-colors hover:text-blue-600 focus:outline-none">
                <span>Guides</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="m6 9 6 6 6-6"></path>
                </svg>
                </button>
                <div id="guides-mega"
                class="leasio-mega-menu absolute top-full left-0 mt-2 bg-white border border-slate-200 p-6 hidden shadow-2xl rounded-2xl z-50"
                style="width: 280px;">
                <h3 class="text-xs text-blue-600 mb-4 font-bold">Leasing Guides</h3>
                <div class="flex flex-col gap-3 text-sm text-slate-800">
                    <a href="/guides/personal-contract-hire" class="hover:text-blue-600 transition-colors">Personal Contract Hire</a>
                    <a href="/guides/business-contract-hire" class="hover:text-blue-600 transition-colors">Business Contract Hire</a>
                    <a href="/guides/car-leasing" class="hover:text-blue-600 transition-colors">Car Leasing</a>
                    <a href="/guides/van-leasing" class="hover:text-blue-600 transition-colors">Van Leasing</a>
                    <a href="/guides/hybrid-phev-vehicles" class="hover:text-blue-600 transition-colors">Hybrid/PHEV Vehicles</a>
                    <a href="/guides/electric-vehicles" class="hover:text-blue-600 transition-colors">Electric Vehicles</a>
                    <a href="/guides/leasing-faqs" class="hover:text-blue-600 transition-colors">Leasing FAQs</a>
                </div>
                <div class="mt-5 border-t border-slate-100 pt-3">
                    <a href="/guides.html" class="font-bold text-sm text-blue-600 hover:text-blue-700 transition-colors">
                    View all guides &rarr;
                    </a>
                </div>
                </div>
            </div>

            <a class="px-3 py-2 text-[15px] font-medium text-slate-700 transition-colors hover:text-blue-600"
                href="/about-us.html">About Us</a>
            <a class="px-3 py-2 text-[15px] font-medium text-slate-700 transition-colors hover:text-blue-600"
                href="/login.html">Login</a>
            </nav>
        </div>

        <!-- Right Side: Global VAT Toggle + Primary CTA -->
        <div class="flex items-center gap-3 shrink-0">
            <div class="flex items-center gap-2 shrink-0 whitespace-nowrap">
            <span class="text-xs font-semibold leading-none transition-colors text-blue-600" id="label-personal">Personal</span>

            <label class="relative inline-flex items-center cursor-pointer shrink-0">
                <input type="checkbox" class="sr-only peer vat-toggle-input">
                <div class="w-11 h-6 bg-blue-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-200 after:border after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
            </label>

            <span class="text-xs font-semibold leading-none transition-colors text-slate-400" id="label-business">Business</span>
            </div>

            <a class="l-btn l-btn-pri shrink-0" style="min-height: 42px; height: 42px; padding: 0 22px; font-size: 14px;"
            href="/search.html">Search deals</a>
        </div>
        </div>

        <!-- Mobile Navigation Drawer -->
        <div id="mobile-nav-drawer" class="hidden md:hidden border-t border-slate-200 bg-white px-5 py-4 space-y-3">
        <div class="flex flex-col gap-1 text-base font-semibold text-slate-800">
            <a href="/search.html?type=car" class="px-3 py-2.5 rounded-xl hover:bg-blue-600 hover:text-white transition-colors">Cars</a>
            <a href="/search.html?type=vans" class="px-3 py-2.5 rounded-xl hover:bg-blue-600 hover:text-white transition-colors">Vans</a>
            <a href="/main.html#best-offers-section" class="px-3 py-2.5 rounded-xl hover:bg-blue-600 hover:text-white transition-colors">Offers</a>
            <a href="/guides.html" class="px-3 py-2.5 rounded-xl hover:bg-blue-600 hover:text-white transition-colors">Guides</a>
            <a href="/about-us.html" class="px-3 py-2.5 rounded-xl hover:bg-blue-600 hover:text-white transition-colors">About Us</a>
            <a href="/login.html" class="px-3 py-2.5 rounded-xl hover:bg-blue-600 hover:text-white transition-colors">Login</a>
        </div>
        </div>
    </header>`;

    // 3. Replace the placeholder with the real <header>
    const mount = document.getElementById("site-header");
    if (mount) {
        mount.outerHTML = headerHTML;
    }

    // 4. Shared menu toggles (click/touch + outside click)
    window.toggleMegaMenu = function (id) {
        const target = document.getElementById(id);
        const targetContainer = target ? target.closest(".leasio-nav-container") : null;
        document.querySelectorAll(".leasio-nav-container").forEach(c => {
            if (c !== targetContainer) c.classList.remove("is-open");
        });
        if (targetContainer) targetContainer.classList.toggle("is-open");
    };

    window.toggleMobileMenu = function () {
        const drawer = document.getElementById("mobile-nav-drawer");
        if (drawer) drawer.classList.toggle("hidden");
    };

    document.addEventListener("click", function (event) {
        if (!event.target.closest(".leasio-nav-container")) {
            document.querySelectorAll(".leasio-nav-container").forEach(c => c.classList.remove("is-open"));
        }
    });

    // 5. Auth Nav Swap (Login -> Account)
    const userJson = localStorage.getItem("leasio_user");
    if (userJson) {
        try {
            JSON.parse(userJson);
            document.querySelectorAll('header a[href="/login.html"]').forEach(link => {
                link.textContent = "Account";
                link.setAttribute("href", "/dashboard.html");
            });
        } catch (e) {
            localStorage.removeItem("leasio_user");
        }
    }

    // 6. Sync VAT Toggle visuals immediately (page scripts handle price updates)
    const isBusiness = localStorage.getItem("leasio_vat_mode") === "business";
    const vatInputs = document.querySelectorAll(".vat-toggle-input");
    const syncVatLabels = (businessMode) => {
        vatInputs.forEach(input => (input.checked = businessMode));
        const lblPersonal = document.getElementById("label-personal");
        const lblBusiness = document.getElementById("label-business");
        if (lblPersonal && lblBusiness) {
            lblPersonal.style.color = businessMode ? "#989990" : "#00859b";
            lblBusiness.style.color = businessMode ? "#00859b" : "#989990";
        }
    };
    syncVatLabels(isBusiness);
    vatInputs.forEach(input => {
        input.addEventListener("change", (e) => {
            const next = e.target.checked;
            localStorage.setItem("leasio_vat_mode", next ? "business" : "personal");
            syncVatLabels(next);
        });
    });
    window.toggleMegaMenu = function (id) {
        const target = document.getElementById(id);
        const targetContainer = target ? target.closest(".leasio-nav-container") : null;
        document.querySelectorAll(".leasio-nav-container").forEach(c => {
            if (c !== targetContainer) c.classList.remove("is-open");
        });
        if (targetContainer) targetContainer.classList.toggle("is-open");
    };

    document.addEventListener("click", function (event) {
        if (!event.target.closest(".leasio-nav-container")) {
            document.querySelectorAll(".leasio-nav-container").forEach(c => c.classList.remove("is-open"));
        }
    });
})();
