import Link from "next/link";
import { getPublishedLessons, pathLabels, units } from "../../content/curriculum";
import { site } from "../../content/site";
import type { PathId } from "@/lib/types";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const paths: PathId[] = ["foundations", "local", "national"];

const aims = [
  {
    title: "Sequence",
    body: "Each published lesson names its prerequisites and the lesson that should follow it.",
  },
  {
    title: "Explanation",
    body: "Worked examples define every symbol and state when an approximation is valid.",
  },
  {
    title: "Practice",
    body: "Original problems include hints, a checked answer, and a written solution.",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-12">
      <header className="space-y-5 border-b border-border pb-10">
        <p className="text-xs font-medium tracking-[0.18em] text-sky-300 uppercase">
          Open source study guide
        </p>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-foreground">
          {site.name}
        </h1>
        <p className="max-w-2xl text-base leading-7 text-muted-foreground">
          A study path for students moving from a first chemistry course toward the ACS Local
          Section Exam and the National Exam. The first finished unit is chemical equilibrium.
          Other topics stay on the map and are marked Planned until a lesson is actually written.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/lessons/dynamic-equilibrium" className={cn(buttonVariants({ size: "lg" }))}>
            Start equilibrium
          </Link>
          <Link
            href="/diagnostic"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Take a diagnostic
          </Link>
          <a
            href={site.githubUrl}
            className={cn(buttonVariants({ variant: "ghost", size: "lg" }))}
            target="_blank"
            rel="noopener noreferrer"
          >
            Source on GitHub
          </a>
        </div>
      </header>

      <section>
        <h2 className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
          How the guide is organized
        </h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {aims.map((aim) => (
            <Card key={aim.title} size="sm">
              <CardHeader>
                <CardTitle>{aim.title}</CardTitle>
                <CardDescription>{aim.body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl font-semibold">Study paths</h2>
          <Link href="/curriculum" className="link text-sm">
            Full curriculum
          </Link>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Foundations, Local Exam preparation, and National Exam preparation are sequences written
          for this guide. They are not official ACS divisions.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {paths.map((path) => {
            const pathUnits = units.filter((u) => u.path === path);
            const publishedInPath = getPublishedLessons().filter((l) => l.path === path).length;
            return (
              <Card key={path} size="sm">
                <CardHeader>
                  <CardTitle className="text-base">{pathLabels[path]}</CardTitle>
                  <CardDescription>
                    {publishedInPath} lesson{publishedInPath === 1 ? "" : "s"} published
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    {pathUnits.map((u) => (
                      <li key={u.id}>
                        <Link href={`/curriculum#${u.id}`} className="link">
                          {u.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle>Chemical equilibrium is published</CardTitle>
            <Badge variant="secondary">7 lessons</Badge>
          </div>
          <CardDescription>
            Dynamic equilibrium through Le Châtelier, plus 20 original problems and a short mastery
            quiz. Solutions were checked for internal consistency and still need outside review.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4 text-sm">
          <Link href="/practice?topic=equilibrium" className="link">
            Practice problems
          </Link>
          <Link href="/quiz/equilibrium" className="link">
            Mastery quiz
          </Link>
          <Link href="/resources" className="link">
            Textbooks and ACS links
          </Link>
        </CardContent>
      </Card>

      <p className="text-sm text-muted-foreground">
        Written by{" "}
        <a href={site.authorUrl} className="link">
          {site.author}
        </a>
        . The repository is{" "}
        <a href={site.githubUrl} className="link">
          {site.githubRepo}
        </a>
        , licensed MIT.
      </p>
    </div>
  );
}
