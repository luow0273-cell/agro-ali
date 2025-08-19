// ======== CONFIGURATION ========
// Remplacez par votre numéro WhatsApp (format international sans '+')
const WHATSAPP_NUMBER = '261346909429'; // ex: 26134XXXXXXX

// Message d'introduction envoyé lors d'une commande
const MESSAGE_INTRO = "Bonjour, je souhaite commander le e‑book :";

// =================================

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

// Mise à jour de l'année dans le footer
document.getElementById('year').textContent = new Date().getFullYear();

// Lien contact WhatsApp
const contactBtn = document.getElementById('whatsapp-contact');
if (contactBtn) {
  contactBtn.href = `https://wa.me/${WHATSAPP_NUMBER}`;
}

// Gestion des boutons « Commander sur WhatsApp »
$$('[data-buy]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const product = btn.getAttribute('data-product') || 'Produit';
    const price = btn.getAttribute('data-price') || '';
    const text = `${MESSAGE_INTRO} ${product}%0A*Prix:* ${price} Ar%0A` +
                 `Merci de m'indiquer le mode de paiement (MVola / Orange Money / Airtel Money) et la procédure.`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
    window.open(url, '_blank', 'noopener');
  });
});
