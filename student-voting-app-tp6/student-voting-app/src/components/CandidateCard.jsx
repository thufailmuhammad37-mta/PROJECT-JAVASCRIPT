import StudentProfile from "./StudentProfile";

function CandidateCard({ student, votes, isLeading, onVote, onUnvote }) {
  return (
    <article className={`candidate-card ${isLeading ? "candidate-leading" : ""}`}>
      {isLeading && <span className="leading-badge">★ Sedang memimpin</span>}

      <StudentProfile student={student} />

      <div className="candidate-votes">
        <span>Total suara</span>
        <strong>{votes}</strong>
      </div>

      <div className="vote-actions">
        <button
          type="button"
          className="button button-vote"
          onClick={() => onVote(student.id)}
        >
          Vote
        </button>
        <button
          type="button"
          className="button button-undo"
          onClick={() => onUnvote(student.id)}
          disabled={votes === 0}
        >
          Undo
        </button>
      </div>
    </article>
  );
}

export default CandidateCard;