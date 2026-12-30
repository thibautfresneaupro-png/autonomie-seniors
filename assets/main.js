// Formulaire de devis — démo tant que la clé Web3Forms n'est pas branchée.
document.addEventListener('submit', function (e) {
  var form = e.target;
  if (form.id !== 'leadForm') return;
  var key = form.querySelector('[name="access_key"]');
  if (key && key.value === 'VOTRE_CLE_WEB3FORMS') {
    e.preventDefault();
    var note = document.createElement('div');
    note.style.cssText = 'background:#DCE7DD;color:#115E59;border-radius:12px;padding:18px;text-align:center;font-weight:600;margin-top:8px';
    note.textContent = '✓ Demande bien reçue (démo). Branchez votre clé Web3Forms pour activer l’envoi réel des leads.';
    form.replaceWith(note);
  }
});
