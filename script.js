function validarInscricao() {

    let nome = document.getElementById("inputNome").value;
    let email = document.getElementById("inputEmail").value;
    let curso = document.getElementById("selectCurso").value;
    let mensagem = document.getElementById("mensagem");

    // verifica se está vazio
    if (nome === "" || email === "" || curso === "") {
        alert("Preencha todos os campos");
        return;
    }

    // mensagem de sucesso
    mensagem.innerHTML =
        "Parabéns, " + nome + "! Sua vaga está garantida!";
}


// função do clique na caixa
//function mudarTexto() {

    //let texto = document.getElementById("textoCaixa");

    // muda texto ao clicar
   // texto.innerHTML = "Você clicou e o texto mudou!";

    // muda cor da caixa ao clicar
    //document.querySelector(".fag-caixa")
       // .classList.toggle("ativo");
//}
