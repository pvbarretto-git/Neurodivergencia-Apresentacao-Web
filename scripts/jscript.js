// Efeito de digitação 
const elemento = document.getElementById("tolkien");

const textos = [
  "Robô rã-flecha-azul...",
  "Neurodiversidade...",
  "Inclusão...",
  
];

const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function digitar(texto) {
  for (let i = 0; i <= texto.length; i++) {
    elemento.textContent = texto.slice(0, i);
    await delay(70);
  }
}

async function apagar(texto) {
  for (let i = texto.length; i >= 0; i--) {
    elemento.textContent = texto.slice(0, i);
    await delay(50);
  }
}

async function loop() {
  while (true) {
    for (const texto of textos) {
      await digitar(texto);
      await delay(1200);
      await apagar(texto);
      await delay(400);
    }
  }
}

loop();

// Containers
const containers = document.querySelectorAll(".container")
const fundo_introducao = document.getElementById('introducao')

containers.forEach(container => {
  container.addEventListener('mouseenter', function() { 
    containers.forEach(c => {
      if (c === this) {
        c.classList.remove('esmaecido');
      } else {
        c.classList.add('esmaecido');
      }
    });
  });

  container.addEventListener('mouseleave', function() {
    containers.forEach(c => {
      c.classList.remove('esmaecido');
    });
  });

  container.addEventListener('click', function() {
    containers.forEach(c => {
      c.classList.add('sumido')
    });

  })
});



const botao_retorno = document.getElementById('botao_voltar')
const divsFilhas = fundo_introducao.querySelectorAll(':scope > div');

botao_retorno.addEventListener('click', function() {
  divsFilhas.forEach((div, index) => {
    div.classList.remove('aparecer')
  });
  containers.forEach((container, index) => {
    container.classList.remove('sumido')
  })

  botao_retorno.classList.remove('aparecer')
})

const telas_introducao = document.querySelectorAll('.telas_introducao')

containers.forEach((container, index) => {
  container.addEventListener('click', function() {
    botao_retorno.classList.add('aparecer')
    telas_introducao.forEach((tela, index2) => {
      if (index2 == index) {
        tela.classList.add('aparecer')
      }
    })
  })
})

const cursor = document.querySelector('#meu-cursor');


document.addEventListener('mousemove', (e) => {
  const elementUnderMouse = document.elementFromPoint(e.clientX, e.clientY);

  if (elementUnderMouse) {
    const currentCursor = window.getComputedStyle(elementUnderMouse).cursor;

    if (currentCursor === 'none') {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';  
      cursor.classList.add('ativado')
      
    } else {
      cursor.classList.remove('ativado')
    }
  }


});


// Seleciona todos os inputs ou selects que mudam o gráfico
// 1. Selecionamos os SELECTS em vez das OPTIONS
const selects = document.querySelectorAll("select");
const categoria = document.querySelectorAll(".categoria")

// 2. Adicionado o '#' para buscar pelo ID corretamente
const imagemGrafico = document.querySelector('#imagem_graficos'); 

selects.forEach(select => {
    select.addEventListener('change', (evento) => {
        // 3. Corrigido para evento.target.value
        const valorMarcado = evento.target.value; 

        // Garante que a imagem fique visível e com o tamanho normal
        imagemGrafico.style.transform = "scale(1)";

        // Troca o caminho da imagem dependendo do valor clicado
        if (valorMarcado === "op1-2") {
          imagemGrafico.style.opacity = "1";
            imagemGrafico.setAttribute('src', '../images/grafico_donut_desafios.png');
        } 
        else if (valorMarcado === "op1-1") {
            imagemGrafico.style.opacity = "1";
            imagemGrafico.setAttribute('src', '../images/grafico_coluna_barreiras.png');
        } 
        else if (valorMarcado === "op2-1") {
          imagemGrafico.style.opacity = "1";
          imagemGrafico.setAttribute('src', '../images/grafico_coluna_esforco.png');
        }
        else if (valorMarcado === "op2-2") {
          imagemGrafico.style.opacity = "1";
          imagemGrafico.setAttribute('src', '../images/grafico_pizza_dificuldades.png');
        }
    });
});