
export default function QuestionFilters({
  difficulty,
  setDifficulty,
  type,
  setType,
  subject,
  setSubject,
}) {
  const selectClass =
    "rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-2.5 text-sm text-[var(--text)] outline-none";

  return (
    <div className="flex flex-wrap gap-2">
      <select className={selectClass} value={subject} onChange={(e) => setSubject(e.target.value)}>
        <option value="all">All subjects</option>
        <option value="Java">Java</option>
        <option value="DSA">DSA</option>
        <option value="Operating Systems">Operating Systems</option>
        <option value="Networking">Networking</option>
      </select>

      <select className={selectClass} value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
        <option value="all">All difficulty levels</option>
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>

      <select className={selectClass} value={type} onChange={(e) => setType(e.target.value)}>
        <option value="all">All question types</option>
        <option value="mcq">Multiple choice</option>
        <option value="short">Short answer</option>
        <option value="long">Long answer</option>
      </select>
    </div>
  );
}
