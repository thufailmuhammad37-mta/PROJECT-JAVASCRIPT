import { useState } from "react";
import { students } from "../data/studentData";
import CandidateCard from "./CandidateCard";
import VoteBar from "./VoteBar";
import VoteSummary from "./VoteSummary";

const candidates = students.slice(0, 2);
const initialVotes = Object.fromEntries(candidates.map((student) => [student.id, 0]));

function StudentVoting() {
  const [votes, setVotes] = useState(initialVotes);

  const handleVote = (id) => {
    setVotes((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const handleUnvote = (id) => {
    setVotes((prev) => ({ ...prev, [id]: Math.max(0, prev[id] - 1) }));
  };

  const handleReset = () => {
    setVotes((prev) => Object.fromEntries(Object.keys(prev).map((id) => [id, 0])));
  };

  const total = Object.values(votes).reduce((sum, count) => sum + count, 0);
  const topScore = Math.max(0, ...Object.values(votes));
  const leaders = candidates.filter((student) => votes[student.id] === topScore);
  const hasSingleLeader = total > 0 && leaders.length === 1;

  if (candidates.length < 2) {
    return (
      <main className="app-shell">
        <section className="panel setup-warning">
          <h1>Data kandidat belum cukup</h1>
          <p>Tambahkan minimal dua siswa pada <code>src/data/studentData.js</code>.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="hero-icon" aria-hidden="true">🗳️</div>
        <p className="eyebrow">STUDENT COUNCIL • VOTING</p>
        <h1>Student Voting <span>App</span></h1>
        <p className="hero-description">
          Pilih kandidat favoritmu. Setiap suara berarti untuk menentukan hasil akhir.
        </p>
        <div className="hero-status"><span className="status-dot" /> Voting sedang berlangsung</div>
      </header>

      <section className="candidate-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">PILIHAN KANDIDAT</p>
            <h2>Siapa pilihanmu?</h2>
          </div>
          <span className="candidate-count">2 kandidat</span>
        </div>

        <div className="candidates-grid">
          {candidates.map((student) => (
            <CandidateCard
              key={student.id}
              student={student}
              votes={votes[student.id]}
              isLeading={hasSingleLeader && leaders[0].id === student.id}
              onVote={handleVote}
              onUnvote={handleUnvote}
            />
          ))}
        </div>
      </section>

      <VoteBar
        votesA={votes[candidates[0].id]}
        votesB={votes[candidates[1].id]}
        nameA={candidates[0].name}
        nameB={candidates[1].name}
      />

      <VoteSummary total={total} leaders={leaders} onReset={handleReset} />

      <footer className="app-footer">TP6 — Bab 04: Events &amp; useState</footer>
    </main>
  );
}

export default StudentVoting;