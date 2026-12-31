// Base de données clients : chaque demande du formulaire est ajoutée à la feuille « Clients »,
// et ses photos sont enregistrées dans le dossier Google Drive « Photos Clients ».
// Installation : voir GUIDE-CLIENTS.md

const NOM_FEUILLE = "Clients";
const ID_DOSSIER_PHOTOS = "1mL98pE-KyvlQr3rP-K-a1JbDwOmIxHLg";
const ENTETES = [
  "Date", "Nom et prénom", "Téléphone", "Ville", "Adresse", "Type de nettoyage",
  "Places du canapé", "Surface", "Date souhaitée", "Message", "Nb photos", "Langue", "Liens photos"
];

function doPost(e) {
  try {
    const d = e.parameter || {};
    const maintenant = new Date();
    const liens = enregistrerPhotos(d, maintenant);
    const feuille = obtenirFeuille();
    feuille.appendRow([
      maintenant,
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
      d.langue || "",
      liens.join("\n")
    ]);
    return reponse({ ok: true });
  } catch (err) {
    return reponse({ ok: false, erreur: String(err) });
  }
}

// Enregistre les photos envoyées (photo1 à photo5, en base64) dans Drive et renvoie leurs liens.
function enregistrerPhotos(d, date) {
  const liens = [];
  const dossier = DriveApp.getFolderById(ID_DOSSIER_PHOTOS);
  const horodatage = Utilities.formatDate(date, "Africa/Casablanca", "yyyyMMdd_HHmmss");
  const nom = (d.nom || "client").replace(/[^\p{L}\p{N}]+/gu, "_").slice(0, 40);
  for (let i = 1; i <= 5; i++) {
    const contenu = d["photo" + i];
    if (!contenu) continue;
    const blob = Utilities.newBlob(Utilities.base64Decode(contenu), "image/jpeg", horodatage + "_" + nom + "_" + i + ".jpg");
    const fichier = dossier.createFile(blob);
    liens.push(fichier.getUrl());
  }
  return liens;
}

// Test rapide depuis l'éditeur : exécuter cette fonction une fois.
function testerEnregistrement() {
  const feuille = obtenirFeuille();
  feuille.appendRow([new Date(), "Test", "0600000000", "Casablanca", "Adresse test", "Nettoyage canapé", "", "", "", "Ligne de test", "0", "fr", ""]);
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
