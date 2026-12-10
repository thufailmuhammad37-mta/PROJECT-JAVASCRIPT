function VoteBar({ votesA, votesB, nameA = "Ahmad", nameB = "Zaid" }) {
  const total = votesA + votesB;
  const percentageA = total === 0 ? 50 : (votesA / total) * 100;
  const percentageB = 100 - percentageA;

  return (
    <section className="panel vote-panel" aria-label="Perbandingan suara">
      <div className="section-heading">
        <div>
          <p className="eyebrow">LIVE RESULT</p>
          <h2>Perbandingan suara</h2>
        </div>
        <span className="vote-total-chip">{total} suara</span>
      </div>

      <div
        className="vote-bar"
        role="progressbar"
        aria-label={`Persentase suara ${nameA}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Number(percentageA.toFixed(1))}
      >
        <div className="vote-bar-blue" style={{ width: `${percentageA}%` }} />
        <div className="vote-bar-yellow" style={{ width: `${percentageB}%` }} />
      </div>

      <div className="vote-bar-labels">
        <span><i className="legend-dot blue-dot" />{nameA} <b>{percentageA.toFixed(1)}%</b></span>
        <span><i className="legend-dot yellow-dot" />{nameB} <b>{percentageB.toFixed(1)}%</b></span>
      </div>
      {total === 0 && <p className="helper-text">Grafik akan bergerak setelah voting dimulai.</p>}
    </section>
  );
}

export default VoteBar;