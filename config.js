const SITE_NAME = "ViewAndEarn";
const SUPABASE_URL = "https://ckokyugvljsatvcekbao.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Y1hIsnL9gUpgUVINLVWc3A_ReYwe8OY";

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

function formatFCFA(amount) {
  return new Intl.NumberFormat("fr-FR").format(amount || 0) + " FCFA";
}

function applyBranding() {
  document.querySelectorAll(".site-name").forEach((el) => {
    el.textContent = SITE_NAME;
  });
}

document.addEventListener("DOMContentLoaded", applyBranding);
const COUNTRY_PAYOUT_METHODS = {
  "Bénin": {
    placeholder: "+229 01 90 00 00 00",
    methods: ["MTN MoMo", "Moov Money", "Celtiis Cash", "Autre"]
  },
  "Burkina Faso": {
    placeholder: "+226 70 00 00 00",
    methods: ["Orange Money", "Moov Money", "Wave", "Coris Money", "Autre"]
  },
  "Côte d'Ivoire": {
    placeholder: "+225 07 00 00 00 00",
    methods: ["Wave", "Orange Money", "MTN MoMo", "Moov Money", "Autre"]
  },
  "Togo": {
    placeholder: "+228 90 00 00 00",
    methods: ["Mixx by Yas (TMoney)", "Moov Money (Flooz)", "Autre"]
  },
  "Sénégal": {
    placeholder: "+221 77 000 00 00",
    methods: ["Wave", "Orange Money", "Mixx by Yas (Free Money)", "Autre"]
  },
  "Mali": {
    placeholder: "+223 70 00 00 00",
    methods: ["Orange Money", "Moov Money (Malitel)", "Wave", "Autre"]
  },
  "Niger": {
    placeholder: "+227 90 00 00 00",
    methods: ["Airtel Money", "Moov Money", "Zamani Cash", "Autre"]
  },
  "Cameroun": {
    placeholder: "+237 6 70 00 00 00",
    methods: ["MTN MoMo", "Orange Money", "Autre"]
  },
  "Autre": {
    placeholder: "Numéro Mobile Money ou compte (ex: +241..., USDT, Payeer)",
    methods: ["Mobile Money", "Wave", "Orange Money", "Crypto (USDT)", "Autre"]
  }
};

function getCountryPayoutConfig(country) {
  return COUNTRY_PAYOUT_METHODS[country] || COUNTRY_PAYOUT_METHODS["Autre"];
}

function parseSavedPayout(savedValue, methods) {
  const raw = (savedValue || "").trim();
  if (!raw.includes(" - ")) return { method: methods[0], customMethod: "", number: raw };
  const idx = raw.indexOf(" - ");
  const method = raw.slice(0, idx).trim();
  const number = raw.slice(idx + 3).trim();
  if (methods.includes(method) && method !== "Autre") {
    return { method, customMethod: "", number };
  }
  return { method: "Autre", customMethod: method, number };
}