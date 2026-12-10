function VoteSummary({ total, leaders, onReset }) {
  let result;

  if (total === 0) {
    result = <p className="result-neutral">Belum ada voting. Jadilah yang pertama memilih!</p>;
  } else if (leaders.length > 1) {
    result = <p className="result-tie">Hasil sementara seri. Kedua kandidat memiliki suara sama.</p>;
  } else {
    result = (
      <p className="result-winner">
        Kandidat dengan suara tertinggi: <strong>{leaders[0].name}</strong>
      </p>
    );
  }

  return (
    <section className="panel summary-panel">
      <div className="summary-copy">
        <p className="eyebrow">RINGKASAN</p>
        <h2>Hasil voting</h2>
        <p className="summary-total"><strong>{total}</strong> total suara masuk</p>
        <div className="result-message" aria-live="polite">{result}</div>
      </div>
      <button
        type="button"
        className="button button-reset"
        onClick={onReset}
        disabled={total === 0}
      >
        Reset voting
      </button>
    </section>
  );
}

export default VoteSummary;