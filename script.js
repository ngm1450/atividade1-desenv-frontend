
const views = ["loginView", "registerView", "welcomeView"];
function showView(id){
  views.forEach(v => document.getElementById(v).classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function flash(type = "success", message = ""){
  const container = document.getElementById("flash");
  container.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show alert-floating" role="alert">
      <i class="bi ${type === "success" ? "bi-check-circle" : "bi-info-circle"} me-1"></i>
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
}

(function enableValidation(){
  document.querySelectorAll(".needs-validation").forEach(form => {
    form.addEventListener("submit", (event) => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add("was-validated");
    }, false);
  });
})();

const loginForm = document.getElementById("loginForm");
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!loginForm.checkValidity()) return;

  const user = document.getElementById("loginUser").value.trim();
  const welcomeUser = document.getElementById("welcomeUser");
  welcomeUser.textContent = user ? `Olá, ${user}!` : "";
  showView("welcomeView");
});

document.getElementById("btnCadastro").addEventListener("click", () => {
  showView("registerView");
});

const registerForm = document.getElementById("registerForm");
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!registerForm.checkValidity()) return;

  showView("loginView");
  flash("success", "Cadastro salvo (simulado). Faça o login para continuar.");
  registerForm.reset();
  registerForm.classList.remove("was-validated");
});

document.getElementById("voltarLogin").addEventListener("click", () => {
  showView("loginView");
});

document.getElementById("sair").addEventListener("click", () => {
  showView("loginView");
});

function maskCPF(v){
  return v
    .replace(/\D/g, "")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function maskCEP(v){
  return v
    .replace(/\D/g, "")
    .replace(/^(\d{5})(\d)/, "$1-$2");
}

const cpfInput = document.getElementById("cpf");
const cepInput = document.getElementById("cep");
[cpu=cpfInput, cpe=cepInput]; // no-op, keep variables referenced

cpfInput.addEventListener("input", (e) => {
  const pos = e.target.selectionStart;
  e.target.value = maskCPF(e.target.value);
  e.target.setSelectionRange(pos, pos);
});
cepInput.addEventListener("input", (e) => {
  const pos = e.target.selectionStart;
  e.target.value = maskCEP(e.target.value);
  e.target.setSelectionRange(pos, pos);
});

showView("loginView");
