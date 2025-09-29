// Botões azuis
document.querySelectorAll("button.blue").forEach(button => {
  button.addEventListener("click", () => {
    alert("Funcionalidade ainda em construção!");
  });
});

// Tabs
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(button => {
  button.addEventListener("click", () => {
    const target = button.getAttribute("data-tab");

    // Remove active de todas as abas
    tabButtons.forEach(btn => btn.classList.remove("active"));
    tabContents.forEach(content => content.classList.remove("active"));

    // Adiciona active na aba clicada
    button.classList.add("active");
    document.getElementById(target).classList.add("active");

    // Animar skill bars ao abrir a aba "Sobre"
    if(target === "sobre") animateSkills();
  });
});

// Função para animar skill bars
function animateSkills() {
  const fills = document.querySelectorAll(".fill");
  fills.forEach(fill => {
    fill.style.width = "0"; // reset
    const value = fill.getAttribute("data-value");
    setTimeout(() => {
      fill.style.width = value;
    }, 200);
  });
}

// Animar skill bars ao carregar página
window.addEventListener("load", () => {
  const activeTab = document.querySelector(".tab-content.active");
  if(activeTab && activeTab.id === "sobre") {
    animateSkills();
  }
});
