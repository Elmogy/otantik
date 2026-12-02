// Fallback values. The live values come from the Google Sheet (see SHEET below).
// If the Sheet can't be read and nothing is saved on the phone, the page shows these.
window.SITE = {
  name: { ar: "أوتانتيك", en: "Otantik" },
  tagline: { ar: "مطعم تركي", en: "Turkish restaurant" },
  // The Google Sheet (shared: anyone with the link can view; only editors can change it).
  SHEET: {
    id: "1QYpvCUQy0sZv5O2Ed6MklLnYXnW-XZrlde90UJJhXAU",
    linksGid: "0",
    offersGid: "1926618265",
    maxOffers: 6
  },
  offers: [
    {
      image: "assets/offer.jpg",
      endDate: "2026-12-15",
      title: { ar: "عرض: خصم 50% على الصواني", en: "Offer: 50% off trays" }
    }
  ],
  links: [
    { url: "https://web-production-1bacf.up.railway.app/", label: { ar: "اطلب دليفري", en: "Order delivery" } },
    { url: "https://drive.google.com/file/d/1wUGAGHmDeXpgoKCqb8XAadPY3NYAx6Xt/view?usp=sharing", label: { ar: "المنيو", en: "Menu" } },
    { url: "https://maps.app.goo.gl/pH8u9DQeiEJFxY1r6?g_st=ic", label: { ar: "الموقع على الخريطة", en: "Find us on the map" } },
    { url: "https://wa.me/201558532629", label: { ar: "واتساب", en: "WhatsApp" } },
    { url: "https://www.instagram.com/otantikegy", label: { ar: "إنستجرام", en: "Instagram" } },
    { url: "https://www.facebook.com/share/151dLmVK1c1/", label: { ar: "فيسبوك", en: "Facebook" } },
    { url: "https://share.google/QgUlUeo0frM8XnMQC", label: { ar: "قيّمنا على جوجل", en: "Rate us on Google" } }
  ]
};
