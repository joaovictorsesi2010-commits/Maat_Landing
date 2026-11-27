let botoes = document.querySelectorAll(".baixar-btn");
let notificacao = document.getElementById("notificacao");
let fechar = document.getElementById("fecharnotificacao");

botoes.forEach(function(botao) {
    botao.addEventListener("click", function() {
        notificacao.style.display = "flex"
    })
});

fechar.addEventListener("click", function() {
    notificacao.style.display = "none"
})


let botao = document.getElementById("topo");

botao.addEventListener("click", function() {
    window.scrollTo({top: 0, behavior: "smooth"})
})