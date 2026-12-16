// Set your real wedding date below: new Date(year, monthIndex, day, hour, minute)
// Example: new Date(2026, 11, 25, 18, 0) means 25 December 2026, 6:00 PM.
const weddingDate = new Date(2026, 11, 25, 18, 0);

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

const ids = ["days", "hours", "minutes", "seconds"];
const bnDigits = value => String(value).padStart(2, "0").replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
function updateCountdown() {
  const remaining = weddingDate.getTime() - Date.now();
  if (remaining <= 0) {
    document.getElementById("countdown").innerHTML =
      '<p class="bengali">শুভ বিবাহ! আজ আমাদের বিশেষ দিন।</p>';
    return;
  }
  const values = [
    Math.floor(remaining / 86400000),
    Math.floor((remaining % 86400000) / 3600000),
    Math.floor((remaining % 3600000) / 60000),
    Math.floor((remaining % 60000) / 1000)
  ];
  ids.forEach((id, i) => document.getElementById(id).textContent = bnDigits(values[i]));
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Gallery lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.full;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeLightbox(); });

// Demo RSVP: opens WhatsApp with a pre-filled message.
// Replace the number with the host's WhatsApp number, including country code.
const whatsappNumber = "919674257925"; // Example: "919876543210"
document.getElementById("rsvpForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const attendance = document.getElementById("attendance").value;
  const message = `Wedding RSVP for Saurav & Payel%0AName: ${encodeURIComponent(name)}%0AAttendance: ${encodeURIComponent(attendance)}`;
  const note = document.getElementById("formNote");
  if (!whatsappNumber) {
    note.textContent = "RSVP demo: " + name + " — " + attendance + ". Add the host WhatsApp number in script.js to enable sending.";
    return;
  }
  window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank", "noopener");
});
