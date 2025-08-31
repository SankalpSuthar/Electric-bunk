// Initial mock data for bunks
if (!localStorage.getItem("bunks")) {
  localStorage.setItem("bunks", JSON.stringify([
    { id: 1, name: "Green EV Station", address: "MG Road", slots: 5 },
    { id: 2, name: "PowerCharge Hub", address: "Airport Road", slots: 3 }
  ]));
}