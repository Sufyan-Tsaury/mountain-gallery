/**
- MOUNTAIN GALLERY - CLOUD CONFIGURATION
- Konfigurasi API Supabase Database, Cloudflare R2 Storage, dan Admin
 */

const CLOUD_CONFIG = {
  // Masukkan Supabase Project URL & Anon Key Anda di sini
  // (Bisa juga diisi langsung melalui menu Pengaturan di Dashboard Admin)
  SUPABASE_URL: "https://jrvbhcbivqymlmcthara.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpydmJoY2JpdnF5bWxtY3RoYXJhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc4MjM0MzYsImV4cCI6MjExMzM5OTQzNn0.auQ8xpPYk9By_537f9zuQJB2XhZCieeddKzkwf4JpTE",

  // URL Publik Bucket Cloudflare R2 / Supabase Storage
  STORAGE_BUCKET: "mountain-photos",
  R2_PUBLIC_URL: "",

  // Kredensial Login Admin
  ADMIN_USER: "piantsa",
  ADMIN_PASS: "150205"
};

// Helper untuk membaca konfigurasi (Mendukung override via LocalStorage jika diubah dari UI Admin)
function getActiveCloudConfig() {
  try {
    const custom = localStorage.getItem("mg_cloud_config_override");
    if (custom) {
      return { ...CLOUD_CONFIG, ...JSON.parse(custom) };
    }
  } catch (e) {}
  return { ...CLOUD_CONFIG };
}

function saveCloudConfigOverride(cfg) {
  try {
    localStorage.setItem("mg_cloud_config_override", JSON.stringify(cfg));
    return true;
  } catch (e) {
    return false;
  }
}