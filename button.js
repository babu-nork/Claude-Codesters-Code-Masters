/* KI-Generiert*/


const openBtn = document.getElementById("open-form-btn");
const closeBtn = document.getElementById("close-form-btn");
const cancelBtn = document.getElementById("cancel-form-btn");
const modal = document.getElementById("form-modal");
const form = modal.querySelector("form");

openBtn.addEventListener("click", () => {
  modal.showModal(); // Öffnet als echtes Modal mit ::backdrop
});

closeBtn.addEventListener("click", () => {
  modal.close();
});

cancelBtn.addEventListener("click", () => {
  modal.close();
});


// Beim Absenden
form.addEventListener("submit", (event) => {
  event.preventDefault(); // Verhindert Standard-Reload, falls du Daten per JS/Backend verarbeitest
  const data = new FormData(form);
  console.log("Name:", data.get("name"), "Nachricht:", data.get("message"));
  form.reset();
  modal.close();
});
