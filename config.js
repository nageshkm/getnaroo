// getnaroo.com settings.
// The Supabase "anon" key is designed to be public: what it can do is limited
// by the security rules set up in the Supabase project (see supabase/setup.sql).
window.NAROO = {
  SUPABASE_URL: "https://dzdfrgfxuahzcxyojpbk.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_S3_FWCwq_LTCTjMIo32TVw_LoeAhHtP", // public by design
  BUCKET: "memories",
  // The wall opens to everyone at this moment (Naroo's 50th, IST).
  REVEAL_AT: "2026-11-16T00:00:00+05:30",
  MAX_VIDEO_MB: 50,
  MAX_FILES: 6,
  // Naroo's WhatsApp number with country code, digits only (e.g. "919812345678").
  // The tennis / grab-time buttons stay hidden while this is empty.
  WHATSAPP: "",
};
