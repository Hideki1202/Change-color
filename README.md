
---

## 🛠️ Tecnologias Utilizadas  

- **HTML5** → estrutura da página.  
- **CSS3** → estilização da grade e do carrossel.  
- **JavaScript (ES6)** → lógica dos botões, mudança de cores e navegação no carrossel.  

---

## 📖 Como funciona o código  

1. **Grade de Quadrados**
   - Criada dinamicamente no JS com `for (let i = 0; i < 36; i++)`.  
   - Cada bloco (`div`) recebe um botão que escuta `click` para mudar sua cor com a função `corAleatoria()`.  

2. **Carrossel**
   - Estrutura com `div.carousel` → contém `.carousel-track` → contém `.card`.  
   - Navegação via botões `prev` e `next`, que alteram o índice e aplicam `transform: translateX()`.  
   - Cada card tem seu próprio listener:
     - **Card 1** → `btn.addEventListener("click", ...)` para cor aleatória.  
     - **Card 2** → botões de escurecer/clarear alteram a cor convertendo para `rgb` e ajustando valores.  
     - **Card 3** → `input[type="color"]` muda o fundo do card com `input.addEventListener("input", ...)`.  

---

## ▶️ Como executar  

1. Clone este repositório ou copie os arquivos.  
2. Abra o arquivo `index.html` no navegador.  
3. Clique nos botões dentro da grade ou navegue no carrossel para interagir.  
