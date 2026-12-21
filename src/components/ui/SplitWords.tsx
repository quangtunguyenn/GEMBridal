/** Splits text into word spans (class `.w`) so GSAP can scrub them. */
export default function SplitWords({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className={`w inline-block ${className}`} style={{ marginRight: "0.28em" }}>
          {w}
        </span>
      ))}
    </>
  );
}
