const bebeRindo = "./assets/bebe-rindo.png";

const botao =
    document.querySelector(".botao-neon");
const imagemNaTela =
    document.querySelector(".bebe-rindo");



botao.addEventListener("click", () => {
    imagemNaTela.src = bebeRindo;   


});
