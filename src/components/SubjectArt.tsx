import Image from "next/image";

export const pathSubject = { foundations: "atomic", local: "states", national: "kinetics" } as const;

/** Decorative molecular render for a subject. See scripts/molecule-renderer.html. */
export function SubjectArt({
  id,
  sizes,
  wide = false,
  priority = false,
}: {
  id: string;
  sizes: string;
  wide?: boolean;
  priority?: boolean;
}) {
  return (
    <Image
      className="subject-art"
      src={"/art/" + id + (wide ? "-wide" : "") + ".webp"}
      width={wide ? 2000 : 1200}
      height={wide ? 520 : 900}
      sizes={sizes}
      priority={priority}
      alt=""
    />
  );
}
