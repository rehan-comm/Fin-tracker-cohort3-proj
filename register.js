const reg_username = document.querySelector("#register-username");
const reg_password = document.querySelector("#register-password");
const log_username = document.querySelector("#login-username");
const log_password = document.querySelector("#login-password");
const reg_sub = document.querySelector(".reg_submit");
const log_sub = document.querySelector(".log_submit");

reg_sub.addEventListener("click", (e) => {
  e.preventDefault();

  if (reg_username.value.trim() === "" || reg_password.value === "") {
    alert("Fill the form");
  } else {
    if (
      localStorage.getItem("username") === reg_username.value &&
      localStorage.getItem("password") === reg_password.value
    ) {

      alert("Account has already been created");

    } else {

      localStorage.setItem("username", reg_username.value);
      localStorage.setItem("password", reg_password.value);
      window.location.href = "index.html"
      alert("Account successfully created");
    }
  }
});

log_sub.addEventListener("click", (e) => {
    e.preventDefault();

    if (
        localStorage.getItem("username") === log_username.value &&
        localStorage.getItem("password") === log_password.value
    ) {
        window.location.href = "index.html";
    } else {
        alert("Invalid username or password");
    }
});












































































let reg_form = document.querySelector(".register");
let log_form = document.querySelector(".login");
let toggle = false;

function showAuthForm(showRegister, focusHeading = false) {
  toggle = showRegister;
  reg_form.hidden = !toggle;
  log_form.hidden = toggle;
  document.title = `${toggle ? "Register" : "Login"} | FinTrack Pro`;
  if (focusHeading) {
    (toggle ? reg_form : log_form).querySelector("h1").focus();
  }
}

if (reg_form && log_form) {
  showAuthForm(window.location.hash === "#register" || toggle);
  window.addEventListener("hashchange", () => {
    showAuthForm(window.location.hash === "#register", true);
  });
}
const modeToggle = document.querySelector("#myToggle");
if (modeToggle) {
  modeToggle.addEventListener("change", () => {
    document.body.classList.toggle("light", !modeToggle.checked);
  });
}

const chartCanvas = document.querySelector("#incomeExpenseChart");
if (chartCanvas && typeof Chart !== "undefined") {
  new Chart(chartCanvas, {
    type: "bar",
    data: {
      labels: ["Income vs Expenses"],
      datasets: [
        { label: "Income", data: [0], backgroundColor: "#15803d", borderRadius: 4 },
        { label: "Expenses", data: [0], backgroundColor: "#dc2626", borderRadius: 4 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: "#94a3b8", boxWidth: 24 } } },
      scales: {
        x: { ticks: { color: "#94a3b8" }, grid: { display: false } },
        y: { beginAtZero: true, ticks: { color: "#94a3b8" }, grid: { color: "#33415540" } }
      }
    }
  });
}

