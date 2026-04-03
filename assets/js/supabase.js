// ============================================================
// ELITE GYM ABIDJAN — Client Supabase
// ============================================================

const SUPABASE_URL  = 'https://wvykiuvxusvxodedmppb.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2eWtpdXZ4dXN2eG9kZWRtcHBiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ5ODczNTcsImV4cCI6MjA5MDU2MzM1N30.0uGtQ0HtzmChfYV6xKWJzXVMKXTQcxzvuJYcMU0hBpc';

// Client Supabase (CDN via ESM shim — compatible script classique)
const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_ANON);

// ─────────────────────────────────────────────
// Helpers UI
// ─────────────────────────────────────────────
function showToast(message, type = 'success') {
  // Supprimer un toast existant
  const old = document.getElementById('gym-toast');
  if (old) old.remove();

  const toast = document.createElement('div');
  toast.id = 'gym-toast';
  toast.style.cssText = `
    position: fixed; bottom: 100px; left: 50%; transform: translateX(-50%);
    background: ${type === 'success' ? '#C9A84C' : '#e05c5c'};
    color: ${type === 'success' ? '#000' : '#fff'};
    font-family: 'Urbanist', sans-serif; font-weight: 700;
    font-size: 0.9rem; letter-spacing: 1px;
    padding: 14px 28px; border-radius: 4px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
    z-index: 9999; animation: fadeInUp 0.3s ease;
    max-width: 90vw; text-align: center;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 4500);
}

function setLoading(btn, loading) {
  if (loading) {
    btn.dataset.originalText = btn.textContent;
    btn.textContent = 'Envoi en cours…';
    btn.disabled = true;
    btn.style.opacity = '0.7';
  } else {
    btn.textContent = btn.dataset.originalText || btn.textContent;
    btn.disabled = false;
    btn.style.opacity = '1';
  }
}

// ─────────────────────────────────────────────
// Soumettre un essai gratuit
// ─────────────────────────────────────────────
async function soumettreEssai(data) {
  const { error } = await db.from('essais_gratuits').insert([data]);
  if (error) throw error;
}

// ─────────────────────────────────────────────
// Soumettre un message de contact
// ─────────────────────────────────────────────
async function soumettreContact(data) {
  const { error } = await db.from('contact_messages').insert([data]);
  if (error) throw error;
}

// ─────────────────────────────────────────────
// Inscrire un nouveau membre
// ─────────────────────────────────────────────
async function inscrireMembre(data) {
  // Vérifier si l'email existe déjà
  const { data: existing } = await db
    .from('membres')
    .select('id, email')
    .eq('email', data.email)
    .maybeSingle();

  if (existing) {
    throw new Error('Un membre avec cet email existe déjà.');
  }

  const { error } = await db.from('membres').insert([data]);
  if (error) throw error;
}

// Animation fade-in-up pour les toasts
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translate(-50%, 20px); }
    to   { opacity: 1; transform: translate(-50%, 0);    }
  }
`;
document.head.appendChild(style);
