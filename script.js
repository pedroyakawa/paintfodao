let corAtual = "black"; // Cor atualmente selecionada para desenhar
let tela = document.querySelector("#tela"); // Seleciona o elemento canvas
let contexto = tela.getContext("2d"); // Seleciona o contexto 2D para desenhar no canvas
let podeDesenhar = false; // Indica se o usuário pode desenhar (mouse pressionado)
let mouseX = 0; // Posição X atual do mouse no canvas
let mouseY = 0; // Posição Y atual do mouse no canvas

document.querySelectorAll(".colorArea .color").forEach((item) => {
  // Seleciona cada elemento de cor disponível
  item.addEventListener("click", eventoCliqueCor); // Adiciona evento de clique para trocar a cor
});

// Eventos:
tela.addEventListener("mousedown", eventoMouseAbaixo); // Evento ao pressionar o mouse no canvas
tela.addEventListener("mousemove", eventoMouseMover); // Evento ao mover o mouse no canvas
tela.addEventListener("mouseup", eventoMouseCima); // Evento ao soltar o mouse no canvas
document.querySelector(".clear").addEventListener("click", limparTela); // Evento para limpar o canvas

// Funções:
function eventoCliqueCor(e) {
  let cor = e.target.getAttribute("data-color"); // Pega a cor do giz que você escolheu
  corAtual = cor; // Guarda essa cor para usar depois

  document.querySelector(".color.active").classList.remove("active"); // Tira a marca do giz antigo
  e.target.classList.add("active"); // Marca o novo giz escolhido
}

function eventoMouseAbaixo(e) {
  podeDesenhar = true; // Ativa o modo desenho
  mouseX = e.pageX - tela.offsetLeft; // Calcula a posição X do mouse  
  mouseY = e.pageY - tela.offsetTop; // Calcula a posição Y do mouse 
}

function eventoMouseMover(e) {
  if (podeDesenhar) { // Só desenha se o mouse estiver pressionado
    desenhar(e.pageX, e.pageY); // Chama a função para desenhar
  }
}

function eventoMouseCima() {
  podeDesenhar = false; // Desativa o modo desenho
}

function desenhar(x, y) {
  let pontoX = x - tela.offsetLeft; // Descobre onde desenhar (X)
  let pontoY = y - tela.offsetTop; // Descobre onde desenhar (Y)

  contexto.beginPath(); // Vou começar a fazer um risco
  contexto.lineWidth = 5; // giz tem grossura 5
  contexto.lineJoin = "round"; // As pontas são arredondadas
  contexto.moveTo(mouseX, mouseY); // Começo aqui
  contexto.lineTo(pontoX, pontoY); // Termino ali
  contexto.closePath(); // Terminei o risco
  contexto.strokeStyle = corAtual; // Usar a cor que escolhida
  contexto.stroke(); // Agora apareça no papel

  mouseX = pontoX; // Lembra a nova posição X para continuar da próxima vez
  mouseY = pontoY; // Lembra a nova posição Y para continuar da próxima vez
}

function limparTela() {
  contexto.setTransform(1, 0, 0, 1, 0, 0); // Reseta qualquer transformação aplicada ao contexto
  contexto.clearRect(0, 0, contexto.canvas.width, contexto.canvas.height); // Limpa todo o canvas
}