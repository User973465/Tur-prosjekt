async function visSide(side) {
    const innhold = document.getElementById("ramme");

    if (side === "planlegg") {
            
    // const kart = L.map("kart").setView([61.636,8.312], 13);
    // L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    //     attribution:"openstreetmap"
    // }).addTo(kart);
    // L.marker([61.636, 8.312]).addTo(kart).bindPopup("Galdhøpiggen");

        //   innhold.innerHTML = "<h1>Logg tur</h1>";
        // const response = await fetch("planleggtur.html");
        //  innhold.innerHTML = await response.text();
        ramme.src = "planleggtur.html"
    }

    else if (side === "logg") {
        innhold.innerHTML = "<h1>Logg tur</h1>";
    }

    else if (side === "statistikk") {
        innhold.innerHTML = "<h1>Se statistikk</h1>";
    }

    else if (side === "utfordringer") {
        innhold.innerHTML = "<h1>Utfordringer</h1>";
    }
}