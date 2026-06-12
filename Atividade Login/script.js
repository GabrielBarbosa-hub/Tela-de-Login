function entrar() {
  // pegar o que o usuário digitou
  let email = document.getElementById("email").value;
  let senha = document.getElementById("senha").value;
  let mensagem = document.getElementById("resultado");

  // validar se email está vazio
  if (email == "") {
    mensagem.innerHTML = "Erro: Digite o e-mail!";
    mensagem.style.color = "red";
    return;
  }

  // validar se email tem @
  if (email.indexOf("@") == -1) {
    mensagem.innerHTML = "Erro: E-mail precisa ter @";
    mensagem.style.color = "red";
    return;
  }

  // validar se email tem .
  if (email.indexOf(".") == -1) {
    mensagem.innerHTML = "Erro: E-mail precisa ter .";
    mensagem.style.color = "red";
    return;
  }

  // validar senha vazia
  if (senha == "") {
    mensagem.innerHTML = "Erro: Digite a senha!";
    mensagem.style.color = "red";
    return;
  }

  // validar tamanho da senha
  if (senha.length < 4) {
    mensagem.innerHTML = "Erro: A senha deve ter 4 caracteres ou mais";
    mensagem.style.color = "red";
    return;
  }

  // se passou todas as validações, verificar login
  if (email == "admin@email.com" && senha == "123456") {
    mensagem.innerHTML = "Login feito com sucesso! Bem-vindo!";
    mensagem.style.color = "green";
  } else {
    mensagem.innerHTML = "Erro: E-mail ou senha incorretos!";
    mensagem.style.color = "red";
  }
}
