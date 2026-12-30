// Base de données clients : chaque demande du formulaire est ajoutée à la feuille « Clients ».
// Installation : voir GUIDE-CLIENTS.md

const NOM_FEUILLE = "Clients";
const ENTETES = [
  "Date", "Nom et prénom", "Téléphone", "Ville", "Adresse", "Type de nettoyage",
  "Places du canapé", "Surface", "Date souhaitée", "Message", "Nb photos", "Langue"
];

function doPost(e) {
  try {
    const d = e.parameter || {};
    const feuille = obtenirFeuille();
    feuille.appendRow([
      new Date(),
      d.nom || "",
      d.telephone || "",
      d.ville || "",
      d.adresse || "",
      d.type || "",
      d.places || "",
      d.surface || "",
      d.date || "",
      d.message || "",
      d.photosCount || "0",
      d.langue || ""
    ]);
    return reponse({ ok: true });
  } catch (err) {
    return reponse({ ok: false, erreur: String(err) });
  }
}

// Test rapide depuis l'éditeur : exécuter cette fonction une fois.
function testerEnregistrement() {
  const feuille = obtenirFeuille();
  feuille.appendRow([new Date(), "Test", "0600000000", "Casablanca", "Adresse test", "Nettoyage canapé", "", "", "", "Ligne de test", "0", "fr"]);
}

function obtenirFeuille() {
  const classeur = SpreadsheetApp.getActiveSpreadsheet();
  let feuille = classeur.getSheetByName(NOM_FEUILLE);
  if (!feuille) {
    feuille = classeur.insertSheet(NOM_FEUILLE);
    feuille.appendRow(ENTETES);
    feuille.getRange(1, 1, 1, ENTETES.length).setFontWeight("bold");
    feuille.getRange("C:C").setNumberFormat("@"); // garder les numéros de téléphone tels quels
    feuille.setFrozenRows(1);
  }
  return feuille;
}

function reponse(objet) {
  return ContentService.createTextOutput(JSON.stringify(objet)).setMimeType(ContentService.MimeType.JSON);
}
