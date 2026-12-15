// Edit your business details here. They are used across the whole site.
export const SITE = {
  name: "Luna Signature Stays",
  whatsapp: "601125237034", // no + or spaces
  phoneDisplay: "+60 11-2523 7034",
  email: "hello@lunasignaturestays.com", // change to your real email
  address: "Majestic Residence, 1016 Jalan Sultan Ismail, 50250 Kuala Lumpur, Malaysia",
  social: "@lunasignaturestays", // change to your real handle
  hours: "Every day, 9:00 AM – 10:00 PM (Malaysia time)",
};

export const waLink = (text = "") =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// When your apartment is live, replace these with your exact listing links.
export const BOOKING_LINKS = [
  { name: "Agoda", url: "https://www.agoda.com/" },
  { name: "Booking.com", url: "https://www.booking.com/" },
  { name: "Trip.com", url: "https://www.trip.com/hotels/" },
];

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/stay", label: "Our Stay" },
  { to: "/packages", label: "Packages" },
  { to: "/tours", label: "Tours" },
  { to: "/nearby", label: "Nearby Map" },
  { to: "/guide", label: "KL Guide" },
  { to: "/faq", label: "FAQ" },
  { to: "/offers", label: "Offers" },
  { to: "/contact", label: "Contact" },
];
