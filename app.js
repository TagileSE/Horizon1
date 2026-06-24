// Hotspot data structure
const hotspotData = {
    "1": {
        badge: "Hotspot 1",
        title: "Inbox",
        subtitle: "Inbox ersätter Taskbars",
        description: "Nuvarande Taskbars blir en signal-inbox där användaren arbetar igenom möjligheter, förändringar och viktiga händelser.",
        benefits: [
            "Bekant arbetssätt",
            "Snabb scanning",
            "Fungerar för hundratals signaler",
            "Lätt att förstå för nya användare"
        ]
    },
    "2": {
        badge: "Hotspot 2",
        title: "Filtrering",
        subtitle: "Filtrering ersätter kategorier",
        description: "Nuvarande kategorier flyttas till lätta filterchips högst upp för att maximera den vertikala arbetsytan.",
        benefits: [
            "Mindre navigation",
            "Färre klick",
            "Snabbare filtrering",
            "Skalar bättre när fler signaltyper tillkommer"
        ]
    },
    "3": {
        badge: "Hotspot 3",
        title: "Signalkort",
        subtitle: "Signalkort ersätter chatten som primär vy",
        description: "Mittenkolumnen blir produktens absolut viktigaste arbetsyta. Användaren kommer hit för att förstå vad som hänt, varför det är viktigt och vad nästa steg bör vara.",
        benefits: [
            "Vad som hänt",
            "Varför det är viktigt",
            "Vad nästa steg bör vara"
        ]
    },
    "4": {
        badge: "Hotspot 4",
        title: "Kontext & Samarbete",
        subtitle: "Signal först. Diskussion därefter.",
        description: "Högerpanelen återintroduceras men får en stödjande roll för att fokusera på handlingsbarhet framför evig diskussion.",
        benefits: [
            "Postpone & Archive lättillgängligt",
            "Kontextbaserad diskussion",
            "Delad kontext underlättar beslut",
            "Signal behåller fokus med mindre brus",
            "Tydligare och snabbare beslutsstöd"
        ]
    },
    "5": {
        badge: "Hotspot 5",
        title: "Fast navigation",
        subtitle: "Samma navigation på desktop och mobil",
        description: "Navigeringen flyttas till en fast och konsekvent position längst ned för ökad igenkänning och enhetlighet.",
        benefits: [
            "Samma mentala modell överallt",
            "Mobil först-tänk",
            "Förbereder appen för framtida funktioner"
        ]
    },
    "6": {
        badge: "Hotspot 6",
        title: "Människor före data",
        subtitle: "Profilbilder gör signalerna mänskliga",
        description: "Relationship Intelligence handlar i grunden om människor, inte poster i en databas. Genom att visa ansikten direkt i signalflödet blir det enklare att:",
        benefits: [
            "Känna igen personer",
            "Minnas tidigare interaktioner",
            "Skapa en emotionell koppling",
            "Snabbare förstå vem signalen handlar om"
        ]
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const hotspots = document.querySelectorAll(".hotspot");
    const overlays = document.querySelectorAll(".highlight-overlay");
    const imageWrapper = document.getElementById("imageWrapper");
    const placeholder = document.getElementById("panelPlaceholder");
    const content = document.getElementById("panelContent");

    const badgeEl = document.getElementById("contentBadge");
    const titleEl = document.getElementById("contentTitle");
    const subtitleEl = document.getElementById("contentSubtitle");
    const descEl = document.getElementById("contentDescription");
    const benefitsEl = document.getElementById("contentBenefits");

    // Click handler for hotspots
    hotspots.forEach(hotspot => {
        hotspot.addEventListener("click", (e) => {
            e.stopPropagation(); // Prevent immediate document click listener trigger
            const targetId = hotspot.getAttribute("data-target");
            
            // Check if already active
            if (hotspot.classList.contains("active")) {
                deactivateAll();
                return;
            }

            activateHotspot(targetId);
        });
    });

    const detailsPanel = document.getElementById("detailsPanel");

    // Deactivate when clicking outside the mockup image wrapper or details panel
    document.addEventListener("click", (event) => {
        const isClickInsideWorkspace = imageWrapper.contains(event.target);
        const isClickInsideDetails = detailsPanel.contains(event.target);
        
        if (!isClickInsideWorkspace && !isClickInsideDetails) {
            deactivateAll();
        }
    });

    // Helper to deactivate all active elements
    function deactivateAll() {
        hotspots.forEach(h => h.classList.remove("active"));
        overlays.forEach(o => o.classList.remove("active"));
        imageWrapper.classList.remove("has-active");

        // Show placeholder, hide content
        content.classList.add("hidden");
        placeholder.style.display = "flex";
    }

    // Helper to activate a specific hotspot
    function activateHotspot(id) {
        deactivateAll();

        const activeHotspot = document.querySelector(`.hotspot[data-target="${id}"]`);
        const activeOverlays = document.querySelectorAll(`.overlay-${id}`);

        if (activeHotspot && activeOverlays.length > 0) {
            activeHotspot.classList.add("active");
            activeOverlays.forEach(overlay => overlay.classList.add("active"));
            imageWrapper.classList.add("has-active");

            // Render content
            renderDetails(id);

            // Hide placeholder, show content
            placeholder.style.display = "none";
            content.classList.remove("hidden");
        }
    }

    // Function to render hotspot details inside the panel
    function renderDetails(id) {
        const data = hotspotData[id];
        if (!data) return;

        badgeEl.textContent = data.badge;
        titleEl.textContent = data.title;
        subtitleEl.textContent = data.subtitle;
        descEl.textContent = data.description;

        // Render benefits
        benefitsEl.innerHTML = "";
        data.benefits.forEach(benefit => {
            const li = document.createElement("li");
            li.textContent = benefit;
            benefitsEl.appendChild(li);
        });
    }
});
