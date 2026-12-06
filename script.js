const bebeRindo = "./assets/bebe-rindo.png";
const audio = "./media/Need_for_Speed_Underground_2.mp3";

const botao =
    document.querySelector(".botao-neon");
const imagemNaTela =
    document.querySelector(".bebe-rindo");
const musica =
    document.querySelector("audio");


botao.addEventListener("click", () => {
    imagemNaTela.src = bebeRindo;
    musica.play();

});
