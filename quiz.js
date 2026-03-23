const quizData = [
    { q: "Was umfasst der Begriff der öffentlichen Finanzwirtschaft NICHT?", a: ["Private Gewinnmaximierung", "Beschaffung öffentlicher Mittel", "Verwendung öffentlicher Mittel", "Verwaltung öffentlicher Mittel"], c: 0 },
    { q: "Welche gehören zu öffentlichen Einnahmen?", a: ["Alle genannten", "Steuern", "Gebühren", "Kredite"], c: 0 },
    { q: "Welche Funktion zählt zu den Grundfunktionen der öffentlichen Finanzwirtschaft?", a: ["Ausgaben", "Bilanzierung", "Schuldenregulierung", "Rechnungswesen"], c: 0 },
    { q: "Öffentliche Ausgaben dienen der Bereitstellung von …", a: ["öffentlichen Leistungen", "Luxusgütern", "rein privaten Gütern", "Exportgütern"], c: 0 },

    { q: "Was ist ein Ziel der Daseinsvorsorge?", a: ["Bereitstellung öffentlicher Güter", "Preisermittlung", "Maximierung privater Gewinne", "Exportförderung"], c: 0 },
    { q: "Das Allokationsziel bedeutet …", a: ["Ressourcen optimal nutzen", "Schuldenabbau", "Konjunkturstabilisierung", "Einkommensverteilung"], c: 0 },
    { q: "In welchem Gesetz steht das Magische Viereck?", a: ["StabG", "HGrG", "BHO", "GG Art. 104a"], c: 0 },
    { q: "Das Distributionsziel verfolgt …", a: ["sozialen Ausgleich", "Exportsteigerung", "Steuererhöhung", "Inflationskontrolle"], c: 0 },

    { q: "Die Finanzverfassung im Grundgesetz umfasst …", a: ["Art. 104a–115 GG", "Art. 50–70 GG", "Art. 1–20 GG", "Art. 120–140 GG"], c: 0 },
    { q: "Das HGrG gilt für …", a: ["Bund und Länder", "Kommunen", "EU", "Privatwirtschaft"], c: 0 },
    { q: "Welche Vorschrift regelt die Haushaltsführung des Bundes?", a: ["BHO", "LHO", "StabG", "AO"], c: 0 },
    { q: "Haushaltsgesetze dienen …", a: ["Feststellung des Haushaltsplans", "EZB-Regulierung", "EU-Finanzen", "Steuersatzbestimmung"], c: 0 },

    { q: "Kommunen besitzen …", a: ["eigene Finanzhoheit", "keine Steuern", "keine Selbstverwaltung", "Unterordnung unter Bund"], c: 0 },
    { q: "Die kommunale Selbstverwaltung ist verankert in …", a: ["Art. 28 GG", "Art. 20 GG", "Art. 104 GG", "StabG"], c: 0 },
    { q: "Wer genehmigt kommunale Kredite?", a: ["Rechtsaufsicht", "Bund", "EU", "Bürger"], c: 0 },
    { q: "Welche Steuer erheben Kommunen über Hebesätze?", a: ["Gewerbesteuer", "Umsatzsteuer", "Energiesteuer", "Einkommensteuer"], c: 0 },

    { q: "Was gehört NICHT zum Haushaltsplan?", a: ["Bruttoinlandsprodukt", "Einzelpläne", "Gesamtplan", "Stellenplan"], c: 0 },
    { q: "Verwaltungs- vs. Vermögenshaushalt unterscheiden sich durch …", a: ["laufend vs. investiv", "Steuerarten", "Haushaltsjahr", "Personal"], c: 0 },
    { q: "Baumaßnahmen werden unterschieden in …", a: ["Erhaltung/Herstellung", "Miete/Leasing", "Tilgung/Kredit", "Personal/Material"], c: 0 },
    { q: "Der Haushaltsplan dient primär …", a: ["Umsetzung politischer Ziele", "Inflationskontrolle", "Steuererhebung", "Gewinnmaximierung"], c: 0 },

    { q: "Steuern sind …", a: ["Gegenleistungsfrei", "zweckgebunden", "freiwillig", "nur für Unternehmen"], c: 0 },
    { q: "Gebühren sind …", a: ["Gegenleistungen", "freiwillig", "Verbrauchsteuern", "Zwangsabgaben"], c: 0 },
    { q: "Welche ist eine Besitzsteuer?", a: ["Grundsteuer", "Umsatzsteuer", "Energiesteuer", "Kfz-Steuer"], c: 0 },
    { q: "Wem stehen die Einnahmen aus der Einkommensteuer zu?", a: ["Bund & Länder gemeinsam", "Kommunen", "nur Bund", "nur Länder"], c: 0 },
    { q: "Das Leistungsfähigkeitsprinzip fordert …", a: ["Besteuerung nach Fähigkeit", "jeder zahlt gleich", "pauschale Steuern", "höhere Unternehmensteuern"], c: 0 },
    { q: "Kredite sind …", a: ["außerordentliche Einnahmen", "laufende Einnahmen", "Gebühren", "Umlagen"], c: 0 },

    { q: "Die Schuldenbremse gilt seit …", a: ["2009", "1990", "1970", "2018"], c: 0 },
    { q: "Die 60%-Schuldenquote stammt aus den …", a: ["Maastricht-Kriterien", "BHO", "StabG", "Fiskalpakt"], c: 0 },
    { q: "Konjunkturprogramme sollen …", a: ["Wirtschaft stabilisieren", "Inflation erhöhen", "Steuern senken", "Importe steigern"], c: 0 },
    { q: "Staatsschulden sind legitim, wenn sie …", a: ["generationengerecht eingesetzt werden", "immer steigen", "nie getilgt werden", "Inflation fördern"], c: 0 },

    { q: "Steuerkompetenzen regelt …", a: ["Art. 105 GG", "Art. 20 GG", "StabG", "HGrG"], c: 0 },
    { q: "Ertragshoheiten regeln …", a: ["wer Steuern erhält", "wer Steuern erhebt", "wie viele Steuern existieren", "wer Steuern kontrolliert"], c: 0 },
    { q: "Kommunale Steuerrechte umfassen …", a: ["Gewerbesteuer-Hebesätze", "USt-Bestimmung", "ESt-Hebesätze", "Energiesteuer"], c: 0 },
    { q: "Deutschland ist ein …", a: ["Föderalstaat", "Einheitsstaat", "Zentralstaat", "Staatenbund"], c: 0 },

    { q: "Haushaltsautonomie bedeutet …", a: ["eigene Haushaltsplanung", "Unabhängigkeit vom GG", "Steuersatzfreiheit", "keine Kreditgrenzen"], c: 0 },
    { q: "Art. 109 GG verpflichtet zu …", a: ["gesamtwirtschaftlichem Gleichgewicht", "Steuersenkungen", "Exportwachstum", "EZB-Kontrolle"], c: 0 },
    { q: "Ein Haushaltsgesetz gilt für …", a: ["ein Haushaltsjahr", "ein Jahrzehnt", "bis zur Aufhebung", "nur für EU"], c: 0 },
    { q: "Das HGrG enthält …", a: ["Haushaltsgrundsätze", "Steuerrecht", "Tarifrecht", "EU-Finanzen"], c: 0 },

    { q: "Der Haushalt hat eine …", a: ["interne Ermächtigungswirkung", "externe Verbindlichkeit", "völkerrechtliche Wirkung", "keine Wirkung"], c: 0 },
    { q: "Welche ist KEINE Haushaltsfunktion?", a: ["Außenpolitikfunktion", "Bedarfsdeckung", "Kontrollfunktion", "Programmfunktion"], c: 0 },
    { q: "Der Haushalt ist …", a: ["öffentlich", "geheim", "nur politisch sichtbar", "EU-vertraulich"], c: 0 },
    { q: "Der Haushaltsplan erlaubt …", a: ["Ausgaben", "Steuergesetze", "internationales Handeln", "Zollgesetze"], c: 0 },

    { q: "Pflichtaufgaben sind …", a: ["staatlich vorgegeben", "freiwillig", "abschaffbar", "privat"], c: 0 },
    { q: "Welche ist eine freiwillige Aufgabe?", a: ["Schwimmbad", "Schule", "Feuerwehr", "Müllabfuhr"], c: 0 },
    { q: "Kommunen handeln auf Grundlage ihres …", a: ["Satzungsrechts", "EU-Rechts", "Bundesrechts", "Privatrechts"], c: 0 },
    { q: "Kommunale Haushalte sind besonders …", a: ["bürgernah", "zentralistisch", "marktfern", "abstrakt"], c: 0 },

    { q: "Wirtschaftlichkeit bedeutet …", a: ["sparsame Mittelverwendung", "hohe Ausgaben", "wenig Kontrolle", "Steuersenkungen"], c: 0 },
    { q: "Gesamtdeckung bedeutet …", a: ["Einnahmen für alle Ausgaben", "zweckgebunden", "nicht ausgeben", "nur investiv"], c: 0 },
    { q: "Bruttoprinzip bedeutet …", a: ["keine Verrechnung", "Verrechnung möglich", "Nettobudget", "nur Schulden sichtbar"], c: 0 },
    { q: "Haushaltsausgleich bedeutet …", a: ["Einnahmen = Ausgaben", "Ausgaben > Einnahmen", "Einnahmen > Ausgaben", "keine Tilgung"], c: 0 },

    { q: "Erste Phase des Haushaltskreislaufs …", a: ["Aufstellung", "Ausführung", "Kontrolle", "Feststellung"], c: 0 },
    { q: "Welche Phase folgt auf die Feststellung?", a: ["Ausführung", "Kontrolle", "Aufstellung", "Revision"], c: 0 },
    { q: "Der Haushaltskreislauf ist …", a: ["jährlich", "einmalig", "alle 5 Jahre", "unregelmäßig"], c: 0 },
    { q: "Kontrollinstanz ist …", a: ["Rechnungshöfe", "Bürgerinitiativen", "private Banken", "EU-Parlament"], c: 0 },

    { q: "Die Doppik bildet ab …", a: ["Ressourcenverbrauch", "nur Zahlungsflüsse", "nur Schulden", "nur Personal"], c: 0 },
    { q: "Nicht Teil der Drei-Komponenten-Rechnung …", a: ["Wahlbilanz", "Bilanz", "Finanzrechnung", "Ergebnisrechnung"], c: 0 },
    { q: "Die Kameralistik wird genutzt von …", a: ["Bund & Ländern", "Kommunen", "Privatwirtschaft", "EU"], c: 0 },
    { q: "Nebenbücher dienen …", a: ["detaillierter Erfassung", "Steuerberechnung", "Schuldenaufnahme", "Tarifberechnung"], c: 0 },

    { q: "Operatives Controlling ist …", a: ["kurzfristig", "langfristig", "nicht erlaubt", "unwirtschaftlich"], c: 0 },
    { q: "Eigenkapitalrentabilität misst …", a: ["Verzinsung des Eigenkapitals", "Steuerquote", "Kreditwürdigkeit", "Personalquote"], c: 0 }
];

// --- Spiellogik ---
let questionCounter = 0;
let score = 0;

function loadQuestion() {
    if (questionCounter >= quizData.length) {
        document.getElementById("quiz-container").classList.add("hidden");
        document.getElementById("result").classList.remove("hidden");
        document.getElementById("result").innerHTML =
            `<h2>Ergebnis: ${score} von ${quizData.length} Punkten</h2>`;
        return;
    }

    const qObj = quizData[questionCounter];
    document.getElementById("question").innerText = qObj.q;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    qObj.a.forEach((ans, i) => {
        const btn = document.createElement("button");
        btn.classList.add("answerBtn");
        btn.innerText = ans;
        btn.onclick = () => selectAnswer(i);
        answersDiv.appendChild(btn);
    });

    updateProgress();

    document.getElementById("nextBtn").disabled = true;
}

function selectAnswer(i) {
    const correct = quizData[questionCounter].c;
    const buttons = document.querySelectorAll(".answerBtn");

    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === correct) btn.classList.add("correct");
        if (i === index && i !== correct) btn.classList.add("wrong");
    });

    if (i === correct) {
        score++;
        document.getElementById("correctSound").play();
    } else {
        document.getElementById("wrongSound").play();
    }

    document.getElementById("nextBtn").disabled = false;
}

function updateProgress() {
    const percent = (questionCounter / quizData.length) * 100;
    document.getElementById("progress-bar").style.width = percent + "%";
}

document.getElementById("nextBtn").onclick = () => {
    questionCounter++;
    loadQuestion();
};

loadQuestion();