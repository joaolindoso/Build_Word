# 📄 Especificação — Jogo 3: Monte a Palavra

_(Spec‑Driven Development — versão 1.0)_

## 🎯 Visão Geral

Um jogo educativo onde o jogador deve arrastar letras embaralhadas para formar a palavra correta.
Tema desta versão: **Animais Brasileiros**.

---

## 🧱 Arquitetura

- React + Vite
- HTML5 Drag & Drop
- Componentes reutilizáveis
- Estados controlados por hooks
- Funções puras em `/utils`

---

## 🧩 Requisitos Funcionais

### Tela Inicial

- RF01 — Exibir nome do jogo
- RF02 — Exibir botão “Iniciar”
- RF03 — Exibir marca “TodayHost Studios”
- RF04 — Aplicar fade out ao iniciar

### Jogo

- RF05 — Exibir letras embaralhadas
- RF06 — Permitir arrastar letras (drag)
- RF07 — Permitir soltar letras na posição correta (drop)
- RF08 — Destacar área de drop ao arrastar
- RF09 — Validar automaticamente quando todas as letras forem posicionadas
- RF10 — Exibir feedback visual de acerto
- RF11 — Avançar automaticamente para a próxima palavra
- RF12 — Registrar pontuação
- RF13 — Finalizar após todas as palavras

### Tela Final

- RF14 — Exibir pontuação final
- RF15 — Exibir botão “Jogar novamente”

---

## 🎨 Requisitos Não Funcionais

- RnF01 — Animações suaves
- RnF02 — Responsividade mínima
- RnF03 — Código limpo e componentizado
- RnF04 — Feedback visual claro
- RnF05 — Drag & Drop fluido

---

## 🧪 Critérios de Aceitação

- CA01 — Letras devem ser embaralhadas a cada rodada
- CA02 — Jogador deve conseguir arrastar e soltar sem travar
- CA03 — Dropzones devem destacar quando uma letra é arrastada
- CA04 — Palavra deve validar automaticamente
- CA05 — Tela final deve mostrar pontuação correta

---

## 📦 Dados

Arquivo `words.js` deve conter:

```js
["ARARA", "ONCA", "TATU", "SUCURI", "CAPIVARA"];
```

---

## 🔧 Utilitários

`shuffle.js` deve:

- embaralhar arrays
- retornar nova lista sem modificar a original

---

## 🏁 Fluxo do Jogo

1. Tela inicial
2. Fade out
3. Palavra embaralhada
4. Jogador arrasta letras
5. Validação
6. Feedback
7. Próxima palavra
8. Tela final

---

## 📌 Observações

- Feedback deve ser claro e rápido
- Drag & Drop deve ser suave
- Pontuação deve ser precisa
