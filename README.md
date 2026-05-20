# 🧩 Monte a Palavra

Um mini‑jogo educativo em React onde o jogador deve arrastar letras embaralhadas para formar a palavra correta.  
Parte da coleção _Educational Games_ criada pela **TodayHost Studios**.

---

## 🚀 Tecnologias

- React
- Vite
- HTML5 Drag & Drop
- CSS
- JavaScript moderno

---

## 🧠 Objetivo do Jogo

O jogador deve montar corretamente palavras relacionadas ao tema **Animais Brasileiros**, arrastando letras embaralhadas para a posição correta.

---

## 📦 Funcionalidades

- Tela inicial com fade
- Letras embaralhadas a cada rodada
- Mecânica de arrastar e soltar (drag & drop)
- Feedback visual ao arrastar
- Validação automática da palavra
- Animação de acerto
- Avanço automático para a próxima palavra
- Tela final com pontuação

---

## 📁 Estrutura do Projeto

```

src/
components/
StartScreen.jsx
LetterTile.jsx
DropZone.jsx
screens/
GameScreen.jsx
EndScreen.jsx
data/
words.js
utils/
shuffle.js
App.jsx
main.jsx

```

---

## 📄 Documentação

Este projeto segue Spec‑Driven Development (SDD).
Consulte:

- [`spec.md`](./spec.md) — requisitos funcionais e regras do jogo
- [`design.md`](./design.md) — diretrizes visuais e UI/UX

---

## ▶️ Como rodar o projeto

```sh
npm install
npm run dev
```

Acesse:

```
http://localhost:5173
```

---

## 🏁 Deploy

Para publicar no GitHub Pages:

```sh
npm run build
```

---

## 👨‍💻 Autor

**TodayHost Studios**  
Criando experiências que ensinam.

(nome ficticio)
