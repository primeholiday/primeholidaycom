const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll(".destination-card").forEach(card => {
  card.addEventListener("click", () => {
    const destination = card.dataset.place;
    const field = document.querySelector('#enquiryForm [name="destination"]');
    if (field) field.value = destination;
  });
});

document.getElementById("tripSearch").addEventListener("submit", event => {
  event.preventDefault();
  const destination = document.getElementById("destination").value.trim();
  const date = document.getElementById("travelDate").value;
  const travellers = document.getElementById("travellers").value;
  const form = document.getElementById("enquiryForm");
  form.querySelector('[name="destination"]').value = destination;
  form.querySelector('[name="date"]').value = date;
  form.querySelector('[name="message"]').value = `Travellers: ${travellers}`;
  document.getElementById("contact").scrollIntoView({behavior:"smooth"});
});

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const subject = encodeURIComponent(`Holiday enquiry - ${data.get("destination")}`);
  const body = encodeURIComponent(
`Hello Prime Holiday,

I would like to enquire about a trip.

Name: ${data.get("name")}
Phone: ${data.get("phone")}
Email: ${data.get("email")}
Destination: ${data.get("destination")}
Travel date: ${data.get("date") || "Flexible"}
Message: ${data.get("message") || "Please contact me to discuss the details."}

Thank you.`
  );
  document.getElementById("formStatus").textContent = "Opening your email app with the enquiry. Please review and send it to complete your request.";
  window.location.href = `mailto:primeholiday8@gmail.com?subject=${subject}&body=${body}`;
});
