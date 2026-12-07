function visSide(side) {

    const ramme = document.getElementById("ramme");

    if (side === "planlegg") {
        ramme.src = "planleggtur.html";
    }

    else if (side === "logg") {
        ramme.src = "loggtur.html";
    }

    else if (side === "statistikk") {
        ramme.src = "statistikk.html";
    }

    else if (side === "utfordringer") {
        ramme.src = "utfordringer.html";
    }

}