# Base de données clients (Google Sheets, export Excel)

Chaque demande envoyée depuis le formulaire du site est ajoutée automatiquement
à une feuille de calcul Google. Vous pouvez la télécharger en Excel à tout moment.

## 1. Créer la feuille
1. Ouvrez https://sheets.new (connecté avec votre compte Google).
2. Renommez le fichier : **Clients Dar Clean**.

## 2. Installer le script
1. Dans la feuille, cliquez sur **Extensions → Apps Script**.
2. Supprimez le code affiché, puis collez le contenu de `apps-script/Code.gs`.
3. Cliquez sur l'icône **Enregistrer** (disquette).
4. Dans la liste des fonctions, choisissez **testerEnregistrement**, puis cliquez sur **Exécuter**.
   Autorisez l'accès quand Google le demande. Une ligne « Test » doit apparaître dans la feuille **Clients**. Supprimez-la ensuite.

## 3. Publier le script comme application web
1. Cliquez sur **Déployer → Nouveau déploiement**.
2. Type : **Application web**.
3. **Exécuter en tant que** : Moi. **Qui a accès** : Tout le monde.
4. Cliquez sur **Déployer**, puis copiez l'**URL de l'application web** (elle se termine par `/exec`).

Cette URL est à envoyer au développeur, qui la place dans `data/site.json` (champ `formEndpoint`).
Elle est aussi modifiable depuis l'administration, dans *Coordonnées*.

## 4. Télécharger en Excel
Dans la feuille : **Fichier → Télécharger → Microsoft Excel (.xlsx)**.

## Remarques
- Les clients ne voient pas cette feuille : seul votre compte Google y a accès.
- Ne partagez pas la feuille avec des personnes non autorisées.
- Les photos envoyées ne sont pas stockées dans la feuille : seul leur nombre est enregistré.
- Le formulaire demande au client d'accepter l'enregistrement de ses données. Au Maroc, la loi 09-08 sur la protection des données personnelles s'applique : vérifiez avec un conseiller juridique ou la CNDP si une déclaration est nécessaire.
