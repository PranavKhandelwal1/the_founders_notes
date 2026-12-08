/* ============================================================================
   SITE SETTINGS: your name, contact details and links.
   Change a value, save, refresh the page. Everything on the site updates.
   ============================================================================ */

const CONFIG = {
  brand: "The Founders Notes",
  owner: "Pranav Khandelwal",
  email: "hello@thefoundersnotes.com",
  instagram: "@the_founders.notes",                 // e.g. "@foundersnotes"
  replyTime: "within 2 working days",      // shown on the Apply page and confirmation. Only promise what you can keep.
  ownerPhoto: "images/pranav.jpg",                          // optional: path to your photo, e.g. "images/pranav.jpg". Shown on the About page instead of the logo. Leave empty to keep the logo.
  facebook: "https://www.facebook.com/people/The-Founders-Notes/61597018437045/",   // Facebook page shown in the footer. Leave empty to hide.
  x: "https://x.com/thefounders_n",   // X (Twitter) profile shown in the footer. Leave empty to hide.
  linkedin: "https://www.linkedin.com/in/pranav-khandelwal-57a25b1b1/",   // your personal LinkedIn profile (shown on About page and footer). Leave empty to hide.
  whatsapp: "+919928490213",          // with country code, e.g. "+91 98765 43210"
  calendly: "https://calendly.com/thefoundersnotes/founders-notes-chat",            // e.g. "https://calendly.com/yourname/20min"
  photoUpload: { cloudName: "aziuvklv", uploadPreset: "founders-notes" },    // founder photos on the Apply form: free Cloudinary account. cloudName + an UNSIGNED upload preset. Leave empty to fall back to email attachment (needs Web3Forms Pro).
  formEndpoint: "",                       // optional: your own form service URL (Formspree, Web3Forms...). Leave empty to use the built-in FormSubmit setup.
  formAccessKey: "3a93115a-ec37-492c-98a8-a885f6e8da09",                     // optional: free Web3Forms access key (web3forms.com). If set, forms use it instead of FormSubmit. No activation step needed.
  formAccessKeyExtra: "b2147287-6391-4943-a66f-93cf2babd7fb",                 // second free Web3Forms access key, created for your SECOND email (thefoundersnotes09@gmail.com). Every form is then delivered to both inboxes. Leave empty to use one inbox only.
  captcha: false,                          // "I'm not a robot" check on every form (hCaptcha, free through Web3Forms). Needs hCaptcha switched on for the key in your Web3Forms dashboard. true = on, false = off.
  captchaSiteKey: "",                     // leave empty to use Web3Forms' shared hCaptcha key; paid plans can add their own site key here.
  emailCopy: "thefoundersnotes09@gmail.com", // second inbox: also added as CC when a visitor's email app opens as the fallback
  siteUrl:  "https://thefoundersnotes.com",                        // your live address once you have a domain, e.g. "https://foundersnotes.com" (used for share links, canonical link and preview images)
  newsletterEndpoint: "",                 // optional: Mailchimp / Buttondown / Formspree form URL for newsletter sign-ups. Leave empty to receive each sign-up by email.
  analytics: { domain: "", src: "" },     // optional privacy-friendly analytics. Plausible: domain "yourdomain.com" (src can stay empty). Update privacy.html if you switch it on.
  tagline: "Free success stories about independent founders, from anywhere in the world."
};
