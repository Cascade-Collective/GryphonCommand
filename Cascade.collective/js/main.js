
// Main JavaScript file
console.log("Robotics site loaded!");

// Mobile menu toggle
document.addEventListener("click", (e) => {
  if (e.target.closest("#menu-toggle")) {
    document.getElementById("navbar").classList.toggle("active");
  }
});

// Load header/footer partials
async function loadPartial(id, file) {
  const res = await fetch(file);
  document.getElementById(id).innerHTML = await res.text();
}
loadPartial("header", "../partials/header.html");
loadPartial("footer", "../partials/footer.html");
