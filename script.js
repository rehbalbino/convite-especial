function foge(botao) {
    // Gera posições aleatórias dentro da janela
    const larguraJanela = window.innerWidth - 100;
    const alturaJanela = window.innerHeight - 100;

    const novaX = Math.random() * larguraJanela;
    const novaY = Math.random() * alturaJanela;

    botao.style.position = "absolute";
    botao.style.left = novaX + "px";
    botao.style.top = novaY + "px";
}

function aceitou() {
    const titulo = document.getElementById("titulo");
    const imagem = document.getElementById("imagem");
    const botoes = document.querySelector(".botoes");

    titulo.innerText = "eba! mal posso esperar! ❤️";
    imagem.src = "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExdnFlNW8za3ozeWZ2dTNhbmNoMHl2a2dqeTBhajkyZzNyYzVreWhnbiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/HHzBaXsra2MHciRNQr/giphy.gif"; // Troca por um gif de comemoração
    botoes.style.display = "none"; // Some com os botões
}