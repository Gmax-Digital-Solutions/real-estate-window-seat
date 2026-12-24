/** A label, a line to write on, and what's wrong with it. */
export function Field({
  id,
  words,
  problem,
  change,
  ...input
}: {
  id: string;
  words: { label: string; example: string };
  problem?: string;
  change: (value: string) => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "id">) {
  return (
    <div className="field">
      <label htmlFor={id}>{words.label}</label>
      <input
        id={id}
        name={id}
        type="text"
        placeholder={words.example}
        {...input}
        onChange={(e) => change(e.target.value)}
        aria-invalid={!!problem}
        aria-describedby={`${id}-problem`}
      />
      <p id={`${id}-problem`} role="alert" className="problem">
        {problem}
      </p>
    </div>
  );
}
