import Link from "next/link";

// Alle tekst op de pagina. Voeg hier een regel toe en die verschijnt op de pagina.
const rules = [
  "Dit is de privacy pagina.",
  "Wij bewaren niets, alleen de kruimels die op tafel blijven liggen.",
  "Cookies hebben we niet, alleen schuddenbuikjes.",
  "Alle rechten voorbehouden aan de kaasschaaf.",
];

// De tweede pagina: de folder app/info zorgt ervoor dat je via [url]/info erheen kan.
export default function Info() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-muted p-4 text-center">
      <h1 className="text-2xl font-semibold">Info en privacy</h1>
      <ul className="flex flex-col gap-2 text-muted-foreground">
        {rules.map((rule) => (
          <li key={rule}>{rule}</li>
        ))}
      </ul>

      <Link href="/" className="underline">
        Terug naar de knop
      </Link>
    </main>
  );
}
