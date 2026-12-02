function visSide(side) {
    const innhold = document.getElementById("innhold");

    if (side === "planlegg") {
        innhold.innerHTML = "<h1>Planlegg tur</h1>";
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