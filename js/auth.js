// Register
document.getElementById("registerForm")?.addEventListener("submit", e => {
  e.preventDefault();
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let newUser = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
  };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registration successful! Please login.");
  window.location.href = "login.html";
});

// Login
document.getElementById("loginForm")?.addEventListener("submit", e => {
  e.preventDefault();
  let users = JSON.parse(localStorage.getItem("users")) || [];
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;
  let validUser = users.find(u => u.email === email && u.password === pass);
  if (validUser) {
    localStorage.setItem("loggedInUser", JSON.stringify(validUser));
    window.location.href = "user-dashboard.html";
  } else {
    alert("Invalid credentials!");
  }
});

function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}