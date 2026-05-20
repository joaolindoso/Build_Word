import "./EndScreen.css";

export default function EndScreen({ score, total, onRestart }) {
  return (
    <div className="end-screen">
      <h1>Fim do Jogo!</h1>
      <p>
        Você montou corretamente <strong>{score}</strong> de{" "}
        <strong>{total}</strong> palavras.
      </p>
      <button className="restart-btn" onClick={onRestart}>
        Jogar novamente
      </button>
    </div>
  );
}
