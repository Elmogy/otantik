// Edit this file only. Links, offer and texts live here.
window.SITE = {
  name: { ar: "أوتانتيك", en: "Otantik" },
  tagline: { ar: "مطعم تركي", en: "Turkish restaurant" },
  // Offer: replace assets/offer.jpg with the new flyer, then change endDate (last valid day, YYYY-MM-DD).
  // The banner hides itself after endDate. Set offer: null to hide it manually.
  offer: {
    image: "assets/offer.jpg",
    endDate: "2026-12-15",
    alt: { ar: "عرض خصم 50% على الصواني", en: "50% off trays" },
    title: { ar: "عرض: خصم 50% على الصواني", en: "Offer: 50% off trays" },
    until: { ar: "حتى 15/12", en: "Until 15 Dec" },
    link: "https://web-production-1bacf.up.railway.app/"
  },
  // primary: true makes the button solid red.
  links: [
    { id: "delivery", primary: true, icon: "delivery", url: "https://web-production-1bacf.up.railway.app/", label: { ar: "اطلب دليفري", en: "Order delivery" } },
    { id: "menu", icon: "menu", url: "https://drive.google.com/file/d/1wUGAGHmDeXpgoKCqb8XAadPY3NYAx6Xt/view?usp=sharing", label: { ar: "المنيو", en: "Menu" } },
    { id: "map", icon: "pin", url: "https://maps.app.goo.gl/pH8u9DQeiEJFxY1r6?g_st=ic", label: { ar: "الموقع على الخريطة", en: "Find us on the map" } },
    { id: "whatsapp", icon: "whatsapp", url: "https://wa.me/201558532629", label: { ar: "واتساب", en: "WhatsApp" } },
    { id: "instagram", icon: "instagram", url: "https://www.instagram.com/otantikegy", label: { ar: "إنستجرام", en: "Instagram" } },
    { id: "facebook", icon: "facebook", url: "https://www.facebook.com/share/151dLmVK1c1/", label: { ar: "فيسبوك", en: "Facebook" } },
    { id: "review", icon: "star", url: "https://share.google/QgUlUeo0frM8XnMQC", label: { ar: "قيّمنا على جوجل", en: "Rate us on Google" } }
  ]
};
