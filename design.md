# 🎨 Design System — Monte a Palavra

## 🎯 Objetivo Visual

Criar uma interface lúdica, clara e divertida, com foco em interação tátil (drag & drop).

---

## 🎨 Paleta de Cores

| Função          | Cor       |
| --------------- | --------- |
| Fundo           | `#f7f9ff` |
| Letra padrão    | `#ffffff` |
| Borda da letra  | `#d0d0ff` |
| Letra arrastada | `#cdd7ff` |
| Dropzone ativa  | `#eef1ff` |
| Palavra correta | `#b6f7c1` |
| Botão principal | `#4a6cf7` |

---

## 🖋 Tipografia

- Fonte: **Inter**, sans-serif
- Letras: peso 600
- Títulos: peso 600
- Texto geral: peso 400

---

## 📐 Espaçamentos

- Padding padrão: **12–20px**
- Espaço entre letras: **8px**
- Espaço entre dropzones: **8px**

---

## 🧩 Componentes

### StartScreen

- Layout centralizado
- Botão com hover
- Marca discreta

### LetterTile

- Quadrado com borda suave
- Hover leve
- Estados:
  - normal
  - arrastando

### DropZone

- Caixa vazia
- Destaque ao arrastar
- Animação ao completar palavra

### EndScreen

- Pontuação grande
- Botão de reinício

---

## 🎬 Animações

- Fade da tela inicial: 0.5s
- Drag highlight: 0.2s
- Validação da palavra: 0.4s

---

## 📱 Responsividade

- Letras centralizadas
- Dropzones em linha
- Botões grandes no mobile

---

## 🧭 Navegação

- Start → Game → End
- Reinício retorna ao Start

---

## 🧪 Acessibilidade

- Contraste adequado
- Botões com foco visível
- Texto claro e legível
