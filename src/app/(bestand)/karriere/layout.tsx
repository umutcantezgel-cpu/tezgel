import { createMetadata } from '@/lib/metadata';
export const metadata = createMetadata({
  title: 'Fliesenleger Jobs bei Wetzlar | Fliesenverlegung Tezgel',
  // zurzeit keine offenen Stellen (14.12.2026); maßgeblich ist der Eintrag in src/inhalte/meta/seiten.ts
  description: 'Jobs als Fliesenleger (m/w/d) in Aßlar bei Wetzlar: So arbeiten wir im Fachbetrieb. Zurzeit ist unser Team komplett, wir nehmen keine Bewerbungen an.',
  path: '/karriere',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
