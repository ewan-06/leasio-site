(function () {
    // Inject cookie banner animation, compact mobile styling & hidden-by-default CSS into <head>
    if (!document.getElementById("leasio-cookie-banner-styles")) {
        const style = document.createElement("style");
        style.id = "leasio-cookie-banner-styles";
        style.textContent = `
            #leasio-cookie-banner {
                opacity: 0;
                transform: translateY(18px) scale(0.985);
                visibility: hidden;
                pointer-events: none;
                transition:
                    opacity 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                    visibility 0s linear 0.32s;
            }
            #leasio-cookie-banner.is-open {
                opacity: 1;
                transform: translateY(0) scale(1);
                visibility: visible;
                pointer-events: auto;
                transition:
                    opacity 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                    transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                    visibility 0s linear 0s;
            }
            @media (max-width: 640px) {
                #leasio-cookie-banner {
                    left: 10px !important;
                    right: 10px !important;
                    bottom: 10px !important;
                    padding: 12px 14px !important;
                    border-radius: 14px !important;
                    max-height: 36vh !important;
                    overflow-y: auto !important;
                    box-shadow: 0 12px 28px rgba(54, 55, 50, 0.18) !important;
                }
                #leasio-cookie-banner .leasio-cookie-row {
                    gap: 10px !important;
                }
                #leasio-cookie-banner .leasio-cookie-copy {
                    flex: 1 1 100% !important;
                    min-width: 0 !important;
                }
                #leasio-cookie-banner .leasio-cookie-title {
                    font-size: 14px !important;
                    margin: 0 0 3px !important;
                }
                #leasio-cookie-banner .leasio-cookie-text {
                    font-size: 12px !important;
                    line-height: 1.4 !important;
                }
                #leasio-cookie-banner .leasio-cookie-actions {
                    display: grid !important;
                    grid-template-columns: 1fr 1fr !important;
                    gap: 8px !important;
                    width: 100% !important;
                }
                #leasio-cookie-banner #cookie-reject-btn,
                #leasio-cookie-banner #cookie-accept-btn {
                    min-height: 36px !important;
                    padding: 6px 10px !important;
                    font-size: 12.5px !important;
                    width: 100% !important;
                    white-space: nowrap !important;
                }
                footer .leasio-footer-links {
                    gap: 10px 16px !important;
                    font-size: 13px !important;
                }
            }
            @media (prefers-reduced-motion: reduce) {
                #leasio-cookie-banner,
                #leasio-cookie-banner.is-open {
                    transition: none;
                    transform: none;
                }
            }
        `;
        document.head.appendChild(style);
    }

    const footerHTML = `
    <footer style="background: #363732; color: #ffffff; margin-top: auto;">
        <div class="l-wrap" style="padding-top: 28px; padding-bottom: 24px;">
            <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 16px; font-size: 14px;">
                <span class="text-slate-300">&copy; 2026 Leasio. Car &amp; van leasing made simple.</span>
                <span class="leasio-footer-links text-slate-300" style="display: flex; gap: 20px; flex-wrap: wrap;">
                <a href="/about-us.html" class="hover:text-white transition-colors">About Us</a>
                <a href="/guides.html" class="hover:text-white transition-colors">Guides</a>
                <a href="/initial-disclosure.html" class="hover:text-white transition-colors">Initial Disclosure</a>
                <a href="/complaints.html" class="hover:text-white transition-colors">Complaints</a>
                <a href="/terms.html" class="hover:text-white transition-colors">Terms &amp; Conditions</a>
                <a href="/privacy.html" class="hover:text-white transition-colors">Privacy Notice</a>
                <a href="/cookies.html" class="hover:text-white transition-colors">Cookies</a>
                <button type="button" onclick="window.openCookiePreferences && window.openCookiePreferences()"
                    style="background: none; border: none; padding: 0; color: inherit; font: inherit; cursor: pointer;"
                    class="hover:text-white transition-colors">Cookie Settings</button>
                <a href="/login.html" class="hover:text-white transition-colors">Login</a>
                <a href="/contact-us.html" class="hover:text-white transition-colors">Contact Us</a>
                </span>
            </div>
        <div
            style="margin-top: 18px; padding-top: 16px; border-top: 1px solid rgba(255, 255, 255, 0.14); font-size: 12.5px; line-height: 1.6; color: #cbd5e1;">
            <p style="margin: 0 0 6px;">
            Leasio is a trading name of <strong>[Legal Company Name Ltd]</strong> (Company No.
            <strong>[XXXXXXXX]</strong>, Registered Office: 61 Bridge Street, Kington, Hereford, HR5 3DJ).
            We are a credit broker and not a lender. We work with a selected panel of finance
            providers and may receive a commission from the funder for introducing you, which may affect the
            amount you pay.
            </p>
            <p style="margin: 0;">
            <strong>[Legal Company Name Ltd]</strong> is an Appointed Representative of <strong>[Principal Firm
            Name Ltd]</strong> (FRN: [<strong>XXXXXX</strong>]), which is authorised and regulated by the
            Financial Conduct Authority. You can check these details on the Financial Services Register at
            <a href="https://register.fca.org.uk" target="_blank" rel="noopener"
                style="color: #7fc1cc; text-decoration: underline;">register.fca.org.uk</a>.
            </p>
        </div>
    </div>
    </footer>`;

    const mount = document.getElementById("site-footer");
    if (mount) {
        mount.outerHTML = footerHTML;
    }

    if (!document.getElementById("leasio-cookie-banner")) {
        const bannerHTML = `
        <div id="leasio-cookie-banner" role="dialog" aria-label="Cookie consent" aria-live="polite" style="
            display: block;
            position: fixed;
            left: 16px;
            right: 16px;
            bottom: 16px;
            z-index: 9999;
            max-width: 960px;
            margin: 0 auto;
            background: #ffffff;
            border: 1.5px solid #cfd5df;
            border-radius: 18px;
            padding: 18px 22px;
            box-shadow: 0 18px 42px rgba(54, 55, 50, 0.16);
            font-family: 'Source Sans 3', -apple-system, BlinkMacSystemFont, sans-serif;
            color: #363732;
            box-sizing: border-box;
        ">
            <div class="leasio-cookie-row" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px;">
            <div class="leasio-cookie-copy" style="flex: 1 1 380px; min-width: 240px;">
                <p class="leasio-cookie-title" style="margin: 0 0 4px; font-family: 'DM Sans', sans-serif; font-size: 16px; font-weight: 700; color: #363732;">
                We use cookies on Leasio
                </p>
                <p class="leasio-cookie-text" style="margin: 0; font-size: 14px; line-height: 1.5; color: #5c5d56;">
                We use essential storage for sign-in and pricing, plus optional HubSpot analytics with your consent.
                <a href="/cookies.html" style="color: #00859b; font-weight: 600; text-decoration: underline;">Cookie Policy</a>.
                </p>
            </div>

            <div class="leasio-cookie-actions" style="display: flex; flex-wrap: wrap; gap: 10px; align-items: center; flex-shrink: 0;">
                <button type="button" id="cookie-reject-btn" style="
                min-height: 42px;
                padding: 0 18px;
                border-radius: 999px;
                border: 2px solid #00859b;
                background: #ffffff;
                color: #00859b;
                font-family: 'DM Sans', sans-serif;
                font-size: 14px;
                font-weight: 700;
                cursor: pointer;
                ">
                Reject non-essential
                </button>
                <button type="button" id="cookie-accept-btn" style="
                min-height: 42px;
                padding: 0 20px;
                border-radius: 999px;
                border: 2px solid #00859b;
                background: #00859b;
                color: #ffffff;
                font-family: 'DM Sans', sans-serif;
                font-size: 14px;
                font-weight: 700;
                cursor: pointer;
                ">
                Accept analytics
                </button>
            </div>
            </div>
        </div>`;

        document.body.insertAdjacentHTML("beforeend", bannerHTML);
    }

    // 4. Cookie Consent & HubSpot Blocking Logic
    const CONSENT_KEY = "leasio_cookie_consent";
    const CONSENT_AT_KEY = "leasio_cookie_consent_at";
    const HUBSPOT_SRC = "https://js-eu1.hs-scripts.com/149894181.js";

    function loadHubSpot() {
        if (document.getElementById("hs-script-loader")) return;
        const s = document.createElement("script");
        s.type = "text/javascript";
        s.id = "hs-script-loader";
        s.async = true;
        s.defer = true;
        s.src = HUBSPOT_SRC;
        document.body.appendChild(s);
    }

    function getBanner() {
        return document.getElementById("leasio-cookie-banner");
    }

    function showBannerAnimated() {
        const banner = getBanner();
        if (!banner) return;
        banner.style.display = "block";
        banner.classList.remove("is-open");
        void banner.offsetWidth;
        // Double rAF + short delay guarantees the browser paints opacity: 0 first on new page loads
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                setTimeout(() => {
                    banner.classList.add("is-open");
                }, 60);
            });
        });
    }

    function hideBannerAnimated() {
        const banner = getBanner();
        if (!banner) return;
        banner.classList.remove("is-open");
    }

    function setConsent(choice) {
        localStorage.setItem(CONSENT_KEY, choice);
        localStorage.setItem(CONSENT_AT_KEY, new Date().toISOString());
        hideBannerAnimated();
        if (choice === "accepted") {
            loadHubSpot();
        }
    }

    window.openCookiePreferences = function () {
        showBannerAnimated();
    };

    if (!window.__leasioCookieClickBound) {
        window.__leasioCookieClickBound = true;

        document.addEventListener("click", function (e) {
            if (e.target.closest("#cookie-accept-btn")) {
                setConsent("accepted");
                return;
            }
            if (e.target.closest("#cookie-reject-btn")) {
                setConsent("rejected");
                return;
            }

            // Fade the banner out before navigating to another internal page/subpage
            const link = e.target.closest("a[href]");
            const banner = getBanner();
            if (
                !link ||
                !banner ||
                !banner.classList.contains("is-open") ||
                e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 ||
                link.target === "_blank" ||
                link.hasAttribute("download")
            ) {
                return;
            }

            const rawHref = link.getAttribute("href") || "";
            if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("tel:") || rawHref.startsWith("mailto:") || rawHref.startsWith("javascript:")) {
                return;
            }

            const targetUrl = new URL(link.href, window.location.href);
            if (targetUrl.origin !== window.location.origin || targetUrl.href === window.location.href) {
                return;
            }

            e.preventDefault();
            hideBannerAnimated();
            setTimeout(() => {
                window.location.href = targetUrl.href;
            }, 220);
        });

        // Re-animate cleanly if the user navigates back/forward via browser cache
        window.addEventListener("pageshow", function (e) {
            if (!e.persisted) return;
            const current = localStorage.getItem(CONSENT_KEY);
            if (current !== "accepted" && current !== "rejected") {
                showBannerAnimated();
            } else {
                hideBannerAnimated();
            }
        });
    }

    const saved = localStorage.getItem(CONSENT_KEY);
    if (saved === "accepted") {
        loadHubSpot();
    } else if (saved !== "rejected") {
        showBannerAnimated();
    }
})();
