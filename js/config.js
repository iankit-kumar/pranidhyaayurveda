/* Site-wide settings. Edit values here; no other file needs to change. */
window.SITE = {
  brand: "Pranidhya Ayurveda",
  tagline: "Ancient Scriptures-Inspired",
  email: "care@pranidhyaayurveda.com",
  phone: "+91 9408400434",
  whatsapp: "919408400434", // country code + number, no + or spaces
  address: "Pranidhya Head Office, Lucknow, 226301",
  instagram: "https://www.instagram.com/pranidhyaayurveda",
  facebook: "https://www.facebook.com/share/1FfHwmMeNf/",
  logo: "images/logo.png",
  founderPhoto: "images/founder.png",

  /* EmailJS: fill these values (see README.md).
     - templateId       : inquiry form template
     - orderTemplateId  : "new order" email template
     Until set, inquiries fall back to the visitor's email app and orders are
     saved but flagged "email not sent" in the admin panel. */
  emailjs: {
    publicKey: "",
    serviceId: "",
    templateId: "",
    orderTemplateId: ""
  },

  /* Admin login (demo-level protection, see README). The password is stored
     as a SHA-256 hash. To change it, hash your new password and paste it here. */
  admin: {
    user: "admin",
    passHash: "282249d042723de58062304f925345e1e3715eb4e60e6c3624f1e657dab34967"
  }
};
