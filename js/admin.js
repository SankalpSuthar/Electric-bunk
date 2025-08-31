// Admin Login
document.getElementById("adminLoginForm")?.addEventListener("submit", e => {
  e.preventDefault();
  let user = document.getElementById("adminUser").value;
  let pass = document.getElementById("adminPass").value;
  if (user === "admin" && pass === "admin123") {
    localStorage.setItem("adminLogged", true);
    window.location.href = "admin-dashboard.html";
  } else {
    alert("Invalid Admin Credentials");
  }
});

function logoutAdmin() {
  localStorage.removeItem("adminLogged");
  window.location.href = "index.html";
}

// Add Bunk
document.getElementById("addBunkForm")?.addEventListener("submit", e => {
  e.preventDefault();
  let bunks = JSON.parse(localStorage.getItem("bunks")) || [];
  let newBunk = {
    id: Date.now(),
    name: document.getElementById("bunkName").value,
    address: document.getElementById("bunkAddress").value,
    slots: parseInt(document.getElementById("slots").value)
  };
  bunks.push(newBunk);
  localStorage.setItem("bunks", JSON.stringify(bunks));
  alert("Bunk Added!");
  loadAdminBunks();
});

function loadAdminBunks() {
  let bunks = JSON.parse(localStorage.getItem("bunks")) || [];
  let container = document.getElementById("adminBunkList");
  container.innerHTML = "";
  bunks.forEach(bunk => {
    container.innerHTML += `
      <div class="bunk-card">
        <h4>${bunk.name}</h4>
        <p>${bunk.address}</p>
        <p>Slots: ${bunk.slots}</p>
      </div>`;
  });
}

loadAdminBunks();