// ============================================================
//  FRONTEND SETTINGS
//  Brand name, WhatsApp number, socials etc. now live in the
//  BACKEND admin panel (Site settings). Only two URLs live here.
// ============================================================

export const site = {
  // Where the Django backend runs.
  // Local development: http://127.0.0.1:8000
  // After deploying:    https://yourusername.pythonanywhere.com
  // (Can also be set with the NEXT_PUBLIC_API_URL environment
  //  variable on Vercel — that overrides this value.)
  apiUrl: "http://127.0.0.1:8000",

  // The public URL of THIS site (used inside WhatsApp messages so
  // buyers send you a link to the product). Update after deploying.
  siteUrl: "https://polyghar.vercel.app",
};
