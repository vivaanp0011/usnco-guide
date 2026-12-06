const TEXT = "The USNCO Guide";

/**
 * One text node inside the h1. The glass entrance is CSS on that node,
 * not one span per letter.
 */
export function GlassHeroTitle() {
  return <h1 className="hero-glass-title">{TEXT}</h1>;
}
