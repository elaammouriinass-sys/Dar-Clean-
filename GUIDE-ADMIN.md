# Guide : modifier les prix, les photos et les avis

Le site lit ses contenus dans le dossier `data/` :

| Fichier | Contenu |
|---|---|
| `data/tarifs.json` | Tarifs (français et arabe) |
| `data/avis.json` | Avis clients (français et arabe) |
| `data/site.json` | Nom, téléphone, WhatsApp, e-mail, réseaux, zone |
| `data/photos.json` | Photos du site (accueil, services, avant/après) |

Les photos sont dans le dossier `images/`.

## Mise en place (une seule fois)

1. **GitHub** : créez un dépôt (privé ou public) et envoyez-y le contenu du dossier `nettoyage-site`.
2. **Netlify** : créez un compte sur netlify.com, cliquez sur *Add new site → Import an existing project*, choisissez le dépôt GitHub. Aucune commande de build n'est nécessaire.
3. **Netlify Identity** : dans le site Netlify, allez dans *Integrations → Identity*, cliquez sur *Enable Identity*. Puis dans *Identity → Services → Git Gateway*, cliquez sur *Enable Git Gateway*.
4. **Inscription** : dans *Identity*, cliquez sur *Invite users* et invitez votre adresse e-mail. Ouvrez le lien reçu et créez votre mot de passe.
5. **Rien à modifier dans `admin/config.yml`** : il utilise déjà `git-gateway`.

## Utiliser l'administration

1. Ouvrez `https://VOTRE-SITE.netlify.app/admin/`.
2. Connectez-vous avec votre e-mail et votre mot de passe.
3. Choisissez ce que vous voulez modifier :
   - **Tarifs** : ajoutez, supprimez ou changez un prix, une catégorie ou une ligne de prix.
   - **Avis clients** : ajoutez un avis, changez la note ou le texte.
   - **Photos du site** : remplacez une photo en la téléchargeant depuis votre téléphone.
   - **Coordonnées** : téléphone, WhatsApp, e-mail, réseaux, zone.
4. Cliquez sur **Publier**. Le site se met à jour automatiquement en 1 à 2 minutes.

## Conseils pour les photos

- Format JPG ou PNG, de préférence moins de 1 Mo.
- Pour un comparatif avant/après, utilisez deux photos du **même** textile, prises sous le **même** angle.
- Les photos avant/après doivent être vos propres photos de chantier.

## Numéro WhatsApp

Dans *Coordonnées*, le champ « Numéro WhatsApp » s'écrit sans `+` ni espaces : par exemple `4915566400945`.
