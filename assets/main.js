// Header : fond au scroll
var header = document.getElementById('header');
function onScroll() {
  if (!header) return;
  if (window.scrollY > 40) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Formulaire de devis — démo tant que la clé Web3Forms n'est pas branchée.
document.addEventListener('submit', function (e) {
  var form = e.target;
  if (form.id !== 'leadForm') return;
  var key = form.querySelector('[name="access_key"]');
  if (key && key.value === 'VOTRE_CLE_WEB3FORMS') {
    e.preventDefault();
    var note = document.createElement('div');
    note.style.cssText = 'background:#E4EDE6;color:#1E4D3B;border-radius:14px;padding:22px;text-align:center;font-weight:600';
    note.textContent = '✓ Demande bien reçue (démo). Branchez votre clé Web3Forms pour activer l’envoi réel des leads.';
    form.replaceWith(note);
  }
});
