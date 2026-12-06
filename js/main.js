// 1. Tema claro e escuro + animação CSS via classList
const btnTema = document.getElementById("btn-tema");
const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  if (btnTema) {
    btnTema.textContent = "Tema claro";
  }
}

function alternarTema() {
  const atual = document.documentElement.getAttribute("data-theme");
  const novoTema = atual === "dark" ? "light" : "dark";

  document.documentElement.setAttribute("data-theme", novoTema);
  localStorage.setItem("tema", novoTema);

  // Aciona animação CSS por classe
  document.body.classList.remove("animar");
  void document.body.offsetWidth;
  document.body.classList.add("animar");

  if (btnTema) {
    btnTema.textContent = novoTema === "dark" ? "Tema claro" : "Tema escuro";
  }
}

if (btnTema) {
  btnTema.addEventListener("click", alternarTema);
}

// 2. Menu abre e fecha por classe e fecha ao clicar fora
const btnMenu = document.getElementById("btn-menu");
const menu = document.getElementById("menu");

function abrirOuFecharMenu(evento) {
  if (!btnMenu || !menu) {
    return;
  }
  evento.stopPropagation();
  const aberto = menu.classList.toggle("aberto");
  btnMenu.setAttribute("aria-expanded", String(aberto));
}

function fecharMenuAoClicarFora(evento) {
  if (!btnMenu || !menu) {
    return;
  }
  const clicouNoMenu = menu.contains(evento.target);
  const clicouNoBotao = btnMenu.contains(evento.target);

  if (!clicouNoMenu && !clicouNoBotao && menu.classList.contains("aberto")) {
    menu.classList.remove("aberto");
    btnMenu.setAttribute("aria-expanded", "false");
  }
}

if (btnMenu) {
  btnMenu.addEventListener("click", abrirOuFecharMenu);
}
document.addEventListener("click", fecharMenuAoClicarFora);

// 3. Confirmação ao limpar o formulário + validação no submit
const form = document.getElementById("form-cadastro");

function mostrarErro(campo, erroId, mensagem) {
  const spanErro = document.getElementById(erroId);
  campo.classList.add("campo-invalido");
  if (spanErro) {
    spanErro.textContent = mensagem;
  }
}

function limparErro(campo, erroId) {
  const spanErro = document.getElementById(erroId);
  campo.classList.remove("campo-invalido");
  if (spanErro) {
    spanErro.textContent = "";
  }
}

function confirmarLimpeza(evento) {
  const ok = confirm("Tem certeza que deseja limpar todos os campos do formulário?");
  if (!ok) {
    evento.preventDefault();
    return;
  }

  const sucesso = document.getElementById("mensagem-sucesso");
  if (sucesso) {
    sucesso.textContent = "";
  }

  document.querySelectorAll(".erro").forEach((el) => {
    el.textContent = "";
  });
  document.querySelectorAll(".campo-invalido").forEach((el) => {
    el.classList.remove("campo-invalido");
  });
}

function validarFormulario(evento) {
  evento.preventDefault();

  const nome = document.getElementById("nome");
  const email = document.getElementById("email");
  const telefone = document.getElementById("telefone");
  const senha = document.getElementById("senha");
  const confirmarSenha = document.getElementById("confirmar-senha");
  const plano = document.getElementById("plano");
  const mensagem = document.getElementById("mensagem");
  const sucesso = document.getElementById("mensagem-sucesso");

  let valido = true;

  if (sucesso) {
    sucesso.textContent = "";
  }

  const nomeValor = nome.value.trim();
  if (nomeValor.length < 3) {
    mostrarErro(nome, "erro-nome", "Digite seu nome (pelo menos 3 letras).");
    valido = false;
  } else {
    limparErro(nome, "erro-nome");
  }

  const emailValor = email.value.trim();
  if (!emailValor.includes("@") || !emailValor.includes(".")) {
    mostrarErro(email, "erro-email", "Digite um e-mail válido com @.");
    valido = false;
  } else {
    limparErro(email, "erro-email");
  }

  const telValor = telefone.value.trim();
  if (telValor.length < 8) {
    mostrarErro(telefone, "erro-telefone", "Digite um telefone válido.");
    valido = false;
  } else {
    limparErro(telefone, "erro-telefone");
  }

  const senhaValor = senha.value.trim();
  if (senhaValor.length < 6) {
    mostrarErro(senha, "erro-senha", "A senha deve ter pelo menos 6 caracteres.");
    valido = false;
  } else {
    limparErro(senha, "erro-senha");
  }

  const confValor = confirmarSenha.value.trim();
  if (confValor !== senhaValor || confValor === "") {
    mostrarErro(confirmarSenha, "erro-confirmar-senha", "As senhas precisam ser iguais.");
    valido = false;
  } else {
    limparErro(confirmarSenha, "erro-confirmar-senha");
  }

  if (plano.value === "") {
    mostrarErro(plano, "erro-plano", "Escolha um plano.");
    valido = false;
  } else {
    limparErro(plano, "erro-plano");
  }

  const msgValor = mensagem.value.trim();
  if (msgValor.length < 10) {
    mostrarErro(mensagem, "erro-mensagem", "Escreva uma mensagem com pelo menos 10 caracteres.");
    valido = false;
  } else {
    limparErro(mensagem, "erro-mensagem");
  }

  if (valido && sucesso) {
    sucesso.textContent = "Cadastro enviado com sucesso!";
    form.reset();
  }
}

if (form) {
  form.addEventListener("reset", confirmarLimpeza);
  form.addEventListener("submit", validarFormulario);
}