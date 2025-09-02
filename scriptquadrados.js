    const quadro = document.getElementById("quadro");

    function corAleatoria() {
      const cores = ["#FF0000", "#FFD700", "#0000FF", "#00CC66", "#FF69B4", "#FF6600", "#999999", "#FFFFFF"];
      return cores[Math.floor(Math.random() * cores.length)];
    }

    // Criar blocos com botões dentro do quadro
    for (let i = 0; i < 36; i++) {
      const bloco = document.createElement("div");
      bloco.classList.add("bloco");

      const btn = document.createElement("button");
      btn.textContent = "Mudar cor";

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        bloco.style.backgroundColor = corAleatoria();
      });

      bloco.appendChild(btn);
      quadro.appendChild(bloco);
    }

    // Funções auxiliares
    function getCorAtual(id) {
      return window.getComputedStyle(document.getElementById(id)).backgroundColor;
    }

    function rgbToArray(rgb) {
      return rgb.match(/\d+/g).map(Number);
    }

    function arrayToRgb(arr) {
      return `rgb(${arr[0]}, ${arr[1]}, ${arr[2]})`;
    }

    // Ações dos botões do carrossel
    document.getElementById("btnAleatorio").addEventListener("click", () => {
      document.getElementById("card1").style.backgroundColor = corAleatoria();
    });

    document.getElementById("btnEscurecer").addEventListener("click", () => {
      let [r,g,b] = rgbToArray(getCorAtual("card2"));
      r = Math.max(0, r - 30);
      g = Math.max(0, g - 30);
      b = Math.max(0, b - 30);
      document.getElementById("card2").style.backgroundColor = arrayToRgb([r,g,b]);
    });

    document.getElementById("btnClarear").addEventListener("click", () => {
      let [r,g,b] = rgbToArray(getCorAtual("card2"));
      r = Math.min(255, r + 30);
      g = Math.min(255, g + 30);
      b = Math.min(255, b + 30);
      document.getElementById("card2").style.backgroundColor = arrayToRgb([r,g,b]);
    });

    document.getElementById("colorPicker").addEventListener("input", (e) => {
      document.getElementById("card3").style.backgroundColor = e.target.value;
    });

    // Navegação do carrossel
    let index = 0;
    const track = document.getElementById("track");
    const cards = document.querySelectorAll(".card");

    function mover(dir) {
      index = (index + dir + cards.length) % cards.length;
      track.style.transform = `translateX(-${index * 100}%)`;
    }

    document.getElementById("btnPrev").addEventListener("click", () => mover(-1));
    document.getElementById("btnNext").addEventListener("click", () => mover(1));