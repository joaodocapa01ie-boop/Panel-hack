document.addEventListener("DOMContentLoaded", function () {

const protecaoSlider = document.getElementById("protecaoSlider");
const protecaoValue = document.getElementById("protecaoValue");
const protecaoStatus = document.getElementById("protecaoStatus");

protecaoSlider.oninput = function() {
  protecaoValue.textContent = this.value;

  if (this.value > 0) {
    protecaoStatus.textContent = "Ativada ✅";
  } else {
    protecaoStatus.textContent = "Desativada ❌";
  }
};

});

function checkLogin() {
  const password = document.getElementById("passwordInput").value;
  const error = document.getElementById("loginError");

  if (password === "KALLEU123") {
    document.getElementById("loginScreen").classList.add("hidden");
    document.getElementById("panelScreen").classList.remove("hidden");
    error.textContent = "";
  } else {
    error.textContent = "Código inválido ❌";
  }
}

function showTab(tab) {
  const aimbot = document.getElementById("aimbotTab");
  const info = document.getElementById("infoTab");
  const tabs = document.querySelectorAll(".tab");

  tabs.forEach(t => t.classList.remove("active"));

  if (tab === "aimbot") {
    aimbot.classList.remove("hidden");
    info.classList.add("hidden");
    tabs[0].classList.add("active");
  } else {
    aimbot.classList.add("hidden");
    info.classList.remove("hidden");
    tabs[1].classList.add("active");
  }
}

function startInjection() {
  let progress = 0;
  const bar = document.getElementById("progressBar");
  const status = document.getElementById("statusText");

  bar.style.width = "0%";
  status.textContent = "Injetando...";

  const interval = setInterval(() => {
    progress++;
    bar.style.width = progress + "%";

    if (progress >= 100) {
      clearInterval(interval);
      status.textContent = "Injetado com sucesso ✅";
    }
  }, 25);
}

function logout() {
  document.getElementById("panelScreen").classList.add("hidden");
  document.getElementById("loginScreen").classList.remove("hidden");

  document.getElementById("passwordInput").value = "";
  document.getElementById("progressBar").style.width = "0%";
  document.getElementById("statusText").textContent = "";

  showTab("aimbot");
}