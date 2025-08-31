function loadBunks() {
  let bunks = JSON.parse(localStorage.getItem("bunks")) || [];
  let container = document.getElementById("bunkList");
  container.innerHTML = "";
  bunks.forEach(bunk => {
    container.innerHTML += `
      <div class="bunk-card">
        <h4>${bunk.name}</h4>
        <p>${bunk.address}</p>
        <p>Slots: ${bunk.slots}</p>
        <button onclick="bookSlot(${bunk.id})" ${bunk.slots===0?"disabled":""}>Book Slot</button>
      </div>`;
  });
}

function bookSlot(id) {
  let bunks = JSON.parse(localStorage.getItem("bunks"));
  let bunk = bunks.find(b => b.id === id);
  if (bunk && bunk.slots > 0) {
    bunk.slots -= 1;
    localStorage.setItem("bunks", JSON.stringify(bunks));
    alert("Slot booked at " + bunk.name);
    loadBunks();
  }
}

loadBunks();