/* =========================================================
   DarClean — script principal
   Modifiez les informations ci-dessous pour adapter le site.
   ========================================================= */

const CONFIG = {
  entreprise: "DarClean",
  // Numéro au format international, sans espaces ni "+" pour WhatsApp (ex. 212600000000)
  whatsappNumero: "212600000000",
  telephoneAffiche: "+212 6 00 00 00 00",
  emailContact: "contact@votre-domaine.com",
  instagramUrl: "https://www.instagram.com/votre-compte",
  facebookUrl: "https://www.facebook.com/votre-page",
  zone: "Votre ville et environs",

  // Endpoint de réception du formulaire (ex. Formspree, Getform, votre API).
  // Laissez vide "" pour ouvrir WhatsApp avec le récapitulatif pré-rempli.
  formEndpoint: "",

  devise: "DH",

  // Tarifs modifiables facilement : ajoutez, retirez ou changez les lignes.
  tarifs: [
    {
      nom: "Canapé & salon",
      description: "Nettoyage en profondeur par injection-extraction",
      prix: "À partir de 300",
      unite: "DH",
      vedette: false,
      lignes: [
        { label: "Canapé 2 places", prix: "300 DH" },
        { label: "Canapé 3 places", prix: "400 DH" },
        { label: "Canapé 4 places et plus", prix: "500 DH" },
        { label: "Canapé d'angle", prix: "600 DH" },
        { label: "Fauteuil", prix: "120 DH" }
      ]
    },
    {
      nom: "Tapis & moquette",
      description: "Injection-extraction, traitement des taches",
      prix: "À partir de 40",
      unite: "DH / m²",
      vedette: true,
      lignes: [
        { label: "Tapis (moins de 4 m²)", prix: "150 DH" },
        { label: "Tapis (4 à 8 m²)", prix: "250 DH" },
        { label: "Moquette (le m²)", prix: "40 DH" },
        { label: "Tapis berbère / laine", prix: "sur devis" }
      ]
    },
    {
      nom: "Matelas & chaises",
      description: "Assainissement et hygiène du sommeil",
      prix: "À partir de 150",
      unite: "DH",
      vedette: false,
      lignes: [
        { label: "Matelas 1 place", prix: "200 DH" },
        { label: "Matelas 2 places", prix: "300 DH" },
        { label: "Chaise", prix: "50 DH" },
        { label: "Lot de 4 chaises", prix: "180 DH" }
      ]
    }
  ],

  // Avis clients : ajoutez un objet à chaque nouvel avis.
  avis: [
    {
      texte: "Mon canapé en tissu avait des taches anciennes. Le résultat est impressionnant et l'équipe a été très ponctuelle.",
      nom: "Sara B.",
      ville: "Cliente à domicile",
      note: 5
    },
    {
      texte: "Un tapis berbère remis à neuf. Ils ont pris le temps d'expliquer la méthode et le séchage a été rapide.",
      nom: "Youssef A.",
      ville: "Cliente à domicile",
      note: 5
    },
    {
      texte: "Matelas assaini et odeurs parties. Service sérieux, propre et professionnel du début à la fin.",
      nom: "Imane K.",
      ville: "Cliente à domicile",
      note: 5
    }
  ],

  // Version arabe (page ar.html)
  entrepriseAr: "دار كلين | DarClean",
  zoneAr: "المدينة والضواحي",
  tarifsAr: [
    {
      nom: "الأرائك والصالون",
      description: "تنظيف عميق بالحقن والاستخراج",
      prix: "ابتداءً من 300",
      unite: "DH",
      vedette: false,
      lignes: [
        { label: "أريكة مقعدان", prix: "300 DH" },
        { label: "أريكة 3 مقاعد", prix: "400 DH" },
        { label: "أريكة 4 مقاعد فأكثر", prix: "500 DH" },
        { label: "أريكة زاوية", prix: "600 DH" },
        { label: "مقعد", prix: "120 DH" }
      ]
    },
    {
      nom: "السجاد والموكيت",
      description: "حقن-استخراج ومعالجة البقع",
      prix: "ابتداءً من 40",
      unite: "DH / م²",
      vedette: true,
      lignes: [
        { label: "سجادة (أقل من 4 م²)", prix: "150 DH" },
        { label: "سجادة (من 4 إلى 8 م²)", prix: "250 DH" },
        { label: "موكيت (للمتر المربع)", prix: "40 DH" },
        { label: "سجاد أمازيغي / صوف", prix: "حسب العرض" }
      ]
    },
    {
      nom: "المراتب والكراسي",
      description: "تعقيم وتنظيف لنوم أصح",
      prix: "ابتداءً من 150",
      unite: "DH",
      vedette: false,
      lignes: [
        { label: "مرتبة فردية", prix: "200 DH" },
        { label: "مرتبة مزدوجة", prix: "300 DH" },
        { label: "كرسي", prix: "50 DH" },
        { label: "مجموعة من 4 كراسي", prix: "180 DH" }
      ]
    }
  ],
  avisAr: [
    {
      texte: "كانت أريكتي من القماش مليئة ببقع قديمة. النتيجة مذهلة والفريق كان في الموعد تماماً.",
      nom: "سارة ب.",
      ville: "عميلة في منزلها",
      note: 5
    },
    {
      texte: "سجادة أمازيغية أعادوا إليها بريقها. شرحوا الطريقة بوضوح وجفّت السجادة بسرعة.",
      nom: "يوسف ع.",
      ville: "عميل في منزله",
      note: 5
    },
    {
      texte: "المرتبة أصبحت نظيفة والروائح اختفت. خدمة جادة ونظيفة من البداية إلى النهاية.",
      nom: "إيمان ك.",
      ville: "عميلة في منزلها",
      note: 5
    }
  ]
};

/* ---------- Langue & textes de l'interface ---------- */
const LANG = document.documentElement.lang === "ar" ? "ar" : "fr";
const TXT = {
  fr: {
    plus: "Le plus demandé",
    demander: "Demander ce devis",
    envoi: "Envoi en cours…",
    erreur: "Une erreur est survenue. Réessayez ou contactez-nous directement sur WhatsApp.",
    toastPhotos: "Pensez à joindre vos photos dans la conversation WhatsApp.",
    maxPhotos: (n) => `Vous pouvez envoyer jusqu'à ${n} photos.`,
    tropGros: (nom, n) => `« ${nom} » dépasse ${n} Mo.`,
    eNom: "Indiquez votre nom et prénom.",
    eTel: "Indiquez un numéro de téléphone valide.",
    eVille: "Indiquez votre ville.",
    eAdresse: "Indiquez votre adresse.",
    eType: "Choisissez un type de nettoyage.",
    eDate: "Choisissez une date à partir d'aujourd'hui.",
    menuOuvrir: "Ouvrir le menu",
    menuFermer: "Fermer le menu",
    waMsg: (nom) => `Bonjour ${nom}, je souhaite un devis de nettoyage à domicile.`,
    etoiles: (n) => `${n} étoiles sur 5`
  },
  ar: {
    plus: "الأكثر طلباً",
    demander: "اطلب عرض السعر",
    envoi: "جاري الإرسال…",
    erreur: "حدث خطأ. أعيدوا المحاولة أو تواصلوا معنا مباشرة عبر واتساب.",
    toastPhotos: "لا تنسوا إرفاق صوركم في محادثة واتساب.",
    maxPhotos: (n) => `يمكنكم إرسال ${n} صور كحد أقصى.`,
    tropGros: (nom, n) => `« ${nom} » يتجاوز ${n} ميغابايت.`,
    eNom: "أدخلوا الاسم الكامل.",
    eTel: "أدخلوا رقم هاتف صالحاً.",
    eVille: "أدخلوا المدينة.",
    eAdresse: "أدخلوا العنوان.",
    eType: "اختاروا نوع التنظيف.",
    eDate: "اختاروا تاريخاً ابتداءً من اليوم.",
    menuOuvrir: "فتح القائمة",
    menuFermer: "إغلاق القائمة",
    waMsg: (nom) => `مرحباً ${nom}، أرغب في الحصول على عرض سعر لتنظيف المنزل.`,
    etoiles: (n) => `${n} من 5 نجوم`
  }
}[LANG];

/* ---------- Utilitaires ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

function echapperHtml(texte) {
  const div = document.createElement("div");
  div.textContent = texte;
  return div.innerHTML;
}

function afficherToast(message, type = "ok") {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.toggle("error", type === "error");
  toast.classList.add("show");
  clearTimeout(afficherToast._t);
  afficherToast._t = setTimeout(() => toast.classList.remove("show"), 4200);
}

/* ---------- Rendu dynamique : tarifs & avis ---------- */
function rendreTarifs() {
  const grille = $("#pricing-grid");
  if (!grille) return;
  grille.innerHTML = (LANG === "ar" ? CONFIG.tarifsAr : CONFIG.tarifs).map((t, i) => `
    <article class="price-card reveal ${t.vedette ? "featured" : ""}" style="transition-delay:${i * 0.1}s">
      ${t.vedette ? '<span class="price-tag">${TXT.plus}</span>' : ""}
      <h3>${echapperHtml(t.nom)}</h3>
      <p class="price-desc">${echapperHtml(t.description)}</p>
      <div class="price-value">${echapperHtml(t.prix)} <small>${echapperHtml(t.unite)}</small></div>
      <ul class="price-list">
        ${t.lignes.map(l => `<li><span>${echapperHtml(l.label)}</span><span>${echapperHtml(l.prix)}</span></li>`).join("")}
      </ul>
      <a href="#reservation" class="btn ${t.vedette ? "btn-primary" : "btn-outline-dark"}">${TXT.demander}</a>
    </article>
  `).join("");
}

function rendreAvis() {
  const grille = $("#reviews-grid");
  if (!grille) return;
  grille.innerHTML = (LANG === "ar" ? CONFIG.avisAr : CONFIG.avis).map((a, i) => {
    const initiales = a.nom.split(/\s+/).map(m => m[0]).join("").slice(0, 2).toUpperCase();
    const etoiles = "★".repeat(a.note) + "☆".repeat(5 - a.note);
    return `
      <figure class="review-card reveal" style="transition-delay:${i * 0.1}s; margin:0">
        <div class="review-stars" aria-label="${TXT.etoiles(a.note)}">${etoiles}</div>
        <blockquote class="review-text">« ${echapperHtml(a.texte)} »</blockquote>
        <figcaption class="review-author">
          <span class="review-avatar" aria-hidden="true">${initiales}</span>
          <span><strong>${echapperHtml(a.nom)}</strong><span>${echapperHtml(a.ville)}</span></span>
        </figcaption>
      </article>`;
  }).join("");
}

/* ---------- Infos entreprise (liens, footer) ---------- */
function appliquerConfig() {
  $$("[data-wa-link]").forEach(el => {
    const nom = LANG === "ar" ? CONFIG.entrepriseAr : CONFIG.entreprise;
    const message = encodeURIComponent(TXT.waMsg(nom));
    el.setAttribute("href", `https://wa.me/${CONFIG.whatsappNumero}?text=${message}`);
  });
  $$("[data-social='instagram']").forEach(el => el.setAttribute("href", CONFIG.instagramUrl));
  $$("[data-social='facebook']").forEach(el => el.setAttribute("href", CONFIG.facebookUrl));
  $$("[data-info='adresse']").forEach(el => el.textContent = LANG === "ar" ? CONFIG.zoneAr : CONFIG.zone);
  $$("a[href^='tel:']").forEach(el => {
    el.setAttribute("href", "tel:" + CONFIG.telephoneAffiche.replace(/\s/g, ""));
    if (el.textContent.trim()) el.textContent = CONFIG.telephoneAffiche;
  });
  $$("a[href^='mailto:']").forEach(el => {
    el.setAttribute("href", "mailto:" + CONFIG.emailContact);
    el.textContent = CONFIG.emailContact;
  });
  const annee = $("#year");
  if (annee) annee.textContent = new Date().getFullYear();
}

/* ---------- Header : effet au scroll + menu mobile ---------- */
function initHeader() {
  const header = $("#header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = $("#menu-toggle");
  const nav = $("#main-nav");
  const setMenu = (ouvert) => {
    nav.classList.toggle("open", ouvert);
    toggle.setAttribute("aria-expanded", String(ouvert));
    toggle.setAttribute("aria-label", ouvert ? TXT.menuFermer : TXT.menuOuvrir);
    document.body.style.overflow = ouvert ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  $$("a", nav).forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
}

/* ---------- Animations au scroll ---------- */
function initReveal() {
  const elements = $$(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach(el => el.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  elements.forEach(el => observer.observe(el));
}

/* ---------- Comparateurs avant / après + agrandissement ---------- */
function initAvantApres() {
  // Chaque comparateur : le curseur révèle la photo "avant" sur la gauche
  $$(".ba-slider").forEach(slider => {
    const range = $(".ba-range", slider);
    if (!range) return;
    range.addEventListener("input", () => slider.style.setProperty("--pos", `${range.value}%`));
  });

  // Lightbox : agrandissement avec navigation et zoom au clic
  const dlg = $("#lightbox");
  if (!dlg || typeof dlg.showModal !== "function") return;
  const triggers = $$(".zoom-trigger");
  const img = $("#lb-img", dlg);
  const caption = $("#lb-caption", dlg);
  let index = 0;

  const afficher = (i) => {
    index = (i + triggers.length) % triggers.length;
    const t = triggers[index];
    img.src = t.dataset.src;
    img.alt = t.dataset.alt;
    caption.textContent = t.dataset.alt;
    img.classList.remove("zoomed");
  };

  triggers.forEach((t, i) => t.addEventListener("click", (e) => {
    e.preventDefault();
    afficher(i);
    dlg.showModal();
  }));

  $(".lb-prev", dlg).addEventListener("click", () => afficher(index - 1));
  $(".lb-next", dlg).addEventListener("click", () => afficher(index + 1));
  $(".lb-close", dlg).addEventListener("click", () => dlg.close());
  img.addEventListener("click", () => img.classList.toggle("zoomed"));
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  document.addEventListener("keydown", (e) => {
    if (!dlg.open) return;
    if (e.key === "ArrowLeft") afficher(index - 1);
    if (e.key === "ArrowRight") afficher(index + 1);
  });
}

/* ---------- Formulaire : validation, photos, envoi ---------- */
const MAX_PHOTOS = 5;
const MAX_TAILLE_MO = 5;
let fichiersSelectionnes = [];

function initPhotos() {
  const input = $("#photos");
  const zone = $("#upload-zone");
  const liste = $("#preview-list");
  if (!input) return;

  const rafraichir = () => {
    liste.innerHTML = "";
    fichiersSelectionnes.forEach((f, index) => {
      const url = URL.createObjectURL(f);
      const item = document.createElement("div");
      item.className = "preview-item";
      item.innerHTML = `<img src="${url}" alt="Aperçu de la photo ${index + 1}"><button type="button" class="preview-remove" aria-label="Retirer la photo ${index + 1}">×</button>`;
      item.querySelector("button").addEventListener("click", (e) => {
        e.preventDefault();
        fichiersSelectionnes.splice(index, 1);
        rafraichir();
      });
      liste.appendChild(item);
    });
  };

  const ajouter = (fichiers) => {
    const erreurEl = input.closest(".field").querySelector(".error");
    erreurEl.textContent = "";
    for (const f of fichiers) {
      if (!f.type.startsWith("image/")) continue;
      if (f.size > MAX_TAILLE_MO * 1024 * 1024) {
        erreurEl.textContent = TXT.tropGros(f.name, MAX_TAILLE_MO);
        continue;
      }
      if (fichiersSelectionnes.length >= MAX_PHOTOS) {
        erreurEl.textContent = TXT.maxPhotos(MAX_PHOTOS);
        break;
      }
      fichiersSelectionnes.push(f);
    }
    rafraichir();
  };

  input.addEventListener("change", () => {
    ajouter(Array.from(input.files));
    input.value = "";
  });

  ["dragenter", "dragover"].forEach(ev => zone.addEventListener(ev, e => {
    e.preventDefault(); zone.classList.add("is-dragover");
  }));
  ["dragleave", "drop"].forEach(ev => zone.addEventListener(ev, e => {
    e.preventDefault(); zone.classList.remove("is-dragover");
  }));
  zone.addEventListener("drop", e => ajouter(Array.from(e.dataTransfer.files)));
}

const REGLES = {
  nom: { test: v => v.trim().length >= 3, msg: TXT.eNom },
  telephone: { test: v => /^(\+?\d[\d\s.-]{7,})$/.test(v.trim()), msg: TXT.eTel },
  ville: { test: v => v.trim().length >= 2, msg: TXT.eVille },
  adresse: { test: v => v.trim().length >= 5, msg: TXT.eAdresse },
  type: { test: v => v !== "", msg: TXT.eType },
  date: { test: v => v !== "" && new Date(v + "T00:00:00") >= new Date(new Date().toDateString()), msg: TXT.eDate }
};

function validerChamp(champ) {
  const regle = REGLES[champ.name];
  if (!regle) return true;
  const groupe = champ.closest(".field");
  const ok = regle.test(champ.value);
  groupe.classList.toggle("has-error", !ok);
  groupe.querySelector(".error").textContent = ok ? "" : regle.msg;
  return ok;
}

function construireMessage(data) {
  const lignes = [
    `*Nouvelle demande de devis – ${CONFIG.entreprise}*`,
    "",
    `Nom : ${data.nom}`,
    `Téléphone : ${data.telephone}`,
    `Ville : ${data.ville}`,
    data.adresse ? `Adresse : ${data.adresse}` : null,
    `Service : ${data.type}`,
    data.places ? `Canapé : ${data.places}` : null,
    data.surface ? `Surface : ${data.surface}` : null,
    data.date ? `Date souhaitée : ${data.date}` : null,
    data.photosCount ? `Photos jointes au formulaire : ${data.photosCount}` : null,
    data.message ? `Message : ${data.message}` : null
  ];
  return lignes.filter(Boolean).join("\n");
}

function initFormulaire() {
  const form = $("#booking-form");
  if (!form) return;
  const bouton = $("#submit-btn");
  const succes = $("#form-success");

  form.querySelectorAll("input, select, textarea").forEach(champ => {
    champ.addEventListener("blur", () => { if (champ.value) validerChamp(champ); });
    champ.addEventListener("input", () => {
      if (champ.closest(".field").classList.contains("has-error")) validerChamp(champ);
    });
  });

  // Date minimale = aujourd'hui
  const dateInput = $("#date");
  const aujourdhui = new Date();
  dateInput.min = `${aujourdhui.getFullYear()}-${String(aujourdhui.getMonth() + 1).padStart(2, "0")}-${String(aujourdhui.getDate()).padStart(2, "0")}`;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const champs = $$("input[required], select[required]", form);
    const valides = champs.map(validerChamp).every(Boolean);
    if (!valides) {
      const premier = champs.find(c => c.closest(".field").classList.contains("has-error"));
      premier?.focus();
      return;
    }

    const formData = new FormData(form);
    const data = Object.fromEntries(["nom", "telephone", "ville", "adresse", "type", "places", "surface", "date", "message"]
      .map(k => [k, (formData.get(k) || "").toString().trim()]));
    data.photosCount = fichiersSelectionnes.length;

    bouton.disabled = true;
    const texteInitial = bouton.textContent;
    bouton.textContent = TXT.envoi;

    try {
      if (CONFIG.formEndpoint) {
        const envoi = new FormData();
        Object.entries(data).forEach(([k, v]) => envoi.append(k, v));
        envoi.append("_sujet", `Nouvelle demande – ${CONFIG.entreprise}`);
        fichiersSelectionnes.forEach(f => envoi.append("photos", f, f.name));
        const rep = await fetch(CONFIG.formEndpoint, { method: "POST", body: envoi, headers: { Accept: "application/json" } });
        if (!rep.ok) throw new Error("Réponse serveur invalide");
      } else {
        // Sans serveur : on ouvre WhatsApp avec le récapitulatif pré-rempli
        const url = `https://wa.me/${CONFIG.whatsappNumero}?text=${encodeURIComponent(construireMessage(data))}`;
        window.open(url, "_blank", "noopener");
        if (fichiersSelectionnes.length) {
          afficherToast(TXT.toastPhotos);
        }
      }

      form.reset();
      fichiersSelectionnes = [];
      $("#preview-list").innerHTML = "";
      succes.hidden = false;
      succes.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => { succes.hidden = true; }, 9000);
    } catch (err) {
      afficherToast(TXT.erreur, "error");
    } finally {
      bouton.disabled = false;
      bouton.textContent = texteInitial;
    }
  });
}

/* ---------- Données éditables (data/*.json, modifiables via /admin) ---------- */
async function chargerDonnees() {
  const lire = async (fichier) => {
    try {
      const rep = await fetch(fichier, { cache: "no-store" });
      if (!rep.ok) throw new Error(rep.status);
      return await rep.json();
    } catch (err) {
      return null; // valeurs par défaut de CONFIG conservées
    }
  };
  const [site, tarifs, avis, photos] = await Promise.all([
    lire("data/site.json"), lire("data/tarifs.json"), lire("data/avis.json"), lire("data/photos.json")
  ]);

  if (site) {
    CONFIG.entreprise = site.entreprise || CONFIG.entreprise;
    CONFIG.entrepriseAr = site.entrepriseAr || CONFIG.entrepriseAr;
    CONFIG.telephoneAffiche = site.telephone || CONFIG.telephoneAffiche;
    CONFIG.whatsappNumero = site.whatsapp || CONFIG.whatsappNumero;
    CONFIG.emailContact = site.email || CONFIG.emailContact;
    CONFIG.instagramUrl = site.instagram || CONFIG.instagramUrl;
    CONFIG.facebookUrl = site.facebook || CONFIG.facebookUrl;
    CONFIG.zone = site.zone || CONFIG.zone;
    CONFIG.zoneAr = site.zoneAr || CONFIG.zoneAr;
  }
  if (tarifs) {
    if (Array.isArray(tarifs.fr)) CONFIG.tarifs = tarifs.fr;
    if (Array.isArray(tarifs.ar)) CONFIG.tarifsAr = tarifs.ar;
  }
  if (avis) {
    if (Array.isArray(avis.fr)) CONFIG.avis = avis.fr;
    if (Array.isArray(avis.ar)) CONFIG.avisAr = avis.ar;
  }
  if (photos) appliquerPhotos(photos);
}

function appliquerPhotos(photos) {
  const valeur = (chemin) => chemin.split(".").reduce((obj, cle) => (obj ? obj[cle] : undefined), photos);
  $$("[data-photo]").forEach(img => {
    const src = valeur(img.dataset.photo);
    if (src) { img.src = src; img.classList.remove("img-missing"); }
  });
  $$("[data-photo-src]").forEach(el => {
    const src = valeur(el.dataset.photoSrc);
    if (src) el.dataset.src = src;
  });
}

/* ---------- Démarrage ---------- */
document.addEventListener("DOMContentLoaded", async () => {
  await chargerDonnees();
  appliquerConfig();
  rendreTarifs();
  rendreAvis();
  initHeader();
  initReveal();
  initAvantApres();
  initPhotos();
  initFormulaire();
  initChoixService();
  initDetailsServices();
});

function initChoixService() {
  const select = $("#type");
  if (!select) return;
  $$(".service-link[data-service]").forEach(lien => {
    lien.addEventListener("click", () => {
      const option = Array.from(select.options).find(item => item.dataset.service === lien.dataset.service);
      if (!option) return;
      select.value = option.value;
      select.dispatchEvent(new Event("input", { bubbles: true }));
      select.dispatchEvent(new Event("change", { bubbles: true }));
    });
  });
}

function initDetailsServices() {
  const dialogue = $("#service-dialog");
  if (!dialogue || typeof dialogue.showModal !== "function") return;
  const details = {
    fr: {
      canape: ["Nettoyage canapé", "Nous nettoyons les assises, dossiers et accoudoirs avec une méthode adaptée au tissu.", ["Nombre de places et forme du canapé", "Type de tissu et taches visibles", "Une photo du canapé entier"]],
      tapis: ["Nettoyage tapis", "Le nettoyage tient compte des fibres, des couleurs et des dimensions du tapis.", ["Longueur et largeur", "Matière du tapis si vous la connaissez", "Photos des zones à traiter"]],
      moquette: ["Nettoyage moquette", "Nous adaptons le nettoyage à la surface et à l’état de la moquette.", ["Surface approximative en m²", "Nombre de pièces concernées", "Zones particulièrement sales"]],
      fauteuil: ["Nettoyage fauteuils et chaises", "Nous prenons soin des assises et des dossiers en tenant compte du revêtement.", ["Nombre de fauteuils ou de chaises", "Type de revêtement", "Photos des sièges et des taches"]]
    },
    ar: {
      canape: ["تنظيف الأريكة", "ننظف المقاعد والظهر والمساند بطريقة تناسب نوع القماش.", ["عدد المقاعد وشكل الأريكة", "نوع القماش والبقع الظاهرة", "صورة كاملة للأريكة"]],
      tapis: ["تنظيف السجاد", "نراعي الألياف والألوان وأبعاد السجاد أثناء التنظيف.", ["الطول والعرض", "نوع السجاد إن كنتم تعرفونه", "صور المناطق التي تحتاج للتنظيف"]],
      moquette: ["تنظيف الموكيت", "نكيّف التنظيف حسب مساحة الموكيت وحالته.", ["المساحة التقريبية بالمتر المربع", "عدد الغرف", "المناطق الأكثر اتساخاً"]],
      fauteuil: ["تنظيف المقاعد والكراسي", "نعتني بالمقاعد وظهورها مع مراعاة نوع الغطاء.", ["عدد الكراسي أو المقاعد", "نوع القماش", "صور المقاعد والبقع"]]
    }
  };
  let service = "";
  $$(".service-details-btn").forEach(bouton => bouton.addEventListener("click", () => {
    service = bouton.dataset.detail;
    const contenu = details[LANG][service];
    if (!contenu) return;
    const photo = bouton.closest(".service-card")?.querySelector("img");
    const image = $("#service-dialog-image");
    image.src = photo?.currentSrc || photo?.src || "";
    image.alt = photo?.alt || "";
    $("#service-dialog-title").textContent = contenu[0];
    $("#service-dialog-description").textContent = contenu[1];
    $("#service-dialog-list").replaceChildren(...contenu[2].map(texte => {
      const item = document.createElement("li");
      item.textContent = texte;
      return item;
    }));
    dialogue.showModal();
  }));
  $(".service-dialog-close", dialogue).addEventListener("click", () => dialogue.close());
  dialogue.addEventListener("click", e => { if (e.target === dialogue) dialogue.close(); });
  $("#service-dialog-quote").addEventListener("click", () => {
    const select = $("#type");
    const option = Array.from(select.options).find(item => item.dataset.service === service);
    if (option) {
      select.value = option.value;
      select.dispatchEvent(new Event("input", { bubbles: true }));
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
    dialogue.close();
  });
}
