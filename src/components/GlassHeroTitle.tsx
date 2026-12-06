const TEXT = "The USNCO Guide";

/**
 * The full headline is in the server HTML. CSS staggers the glass animation;
 * the phrase is not filled in later by JavaScript.
 */
export function GlassHeroTitle() {
  return (
    <h1 className="hero-glass-title">
      <span className="sr-only">{TEXT}</span>
      <span aria-hidden="true" className="hero-glass-visual">
        {TEXT.split("").map((char, i) => (
          <span
            key={`${i}-${char}`}
            className={char === " " ? "hero-glass-char hero-glass-space" : "hero-glass-char"}
            style={{ animationDelay: `${i * 55}ms` }}
          >
            {char === " " ? "\u00a0" : char}
          </span>
        ))}
      </span>
    </h1>
  );
}
