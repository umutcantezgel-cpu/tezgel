// Karriere (S-21 im Relaunch-Ablauf, Werkstatt-Planzeile E6-BAU-02, KERN v2): Erzählansicht nach dem Vorbild von
// /ueber-uns und der Themenfamilie. Einstieg mit Laserachse, Etikett (Status), H1 links bündig und Vorspann; rechts das
// Planblatt „grossformat“ (Plan ohne Bemaßung, interaktiv; das Blatt trägt die rote Achse des Plans – die Verlegetechnik
// für Großformate ist Inhalt der Seite).
// Danach die Leitachse über die Abschnitte, Flächen Fliese und Kalk im Wechsel:
// 2. Was Sie bei uns erwartet: vier Felder mit Zeichen der eigenen Familie (Fliese) · 3. Stellen als Zeilen an der Fuge –
// Ort als Mono-Etikett, Titel, Text, rechts der Status (Kalk) · 4. Häufige Fragen zur Bewerbung, Kopf seitlich: Frage und
// Antwort an der Fuge, darunter der Weg für Kunden zum Termin vor Ort (Fliese).
// Danach das Qualitätsversprechen (Kalk).
// Stand 14.12.2026: zurzeit keine offenen Stellen (Auftraggeber: Seite bleibt online für die Themenrelevanz, aber niemand soll
// sich bewerben). Deshalb ohne Bewerbungsknöpfe und ohne JobPosting (Google erlaubt es nur für offene Stellen); jede Stelle
// trägt „Zurzeit nicht verfügbar“. Die Fragen stehen zugleich als FAQPage dieser Seite. Zurück zu offenen Stellen: diesen
// Stand per git revert zurücknehmen.
// Serverkomponente. Kein Auftritt und kein großer Moment; `spaet` auf allen Abschnitten unter dem ersten Bildschirm
// (keine Sprungziele, keine Formulare). Metadaten bleiben in ./layout.tsx.
import { COMPANY_DATA } from '@/config/company';
import Icon from '@/components/icons/Icon';
import QualityPromise from '@/components/sections/QualityPromise';
import Abschnitt from '@/components/kern/Abschnitt';
import Einstieg from '@/components/kern/Einstieg';
import { Feld, Feldraster } from '@/components/kern/Feldraster';
import Fugenkreuz from '@/components/kern/Fugenkreuz';
import Knopf from '@/components/kern/Knopf';
import Leitachse from '@/components/kern/Leitachse';
import Planblatt, { planfelder } from '@/components/kern/Planblatt';
import Verlegeplan from '@/components/kern/Verlegeplan';
import { etikettKlassen } from '@/components/kern/stile';
import SeitenDaten from '@/components/seo/SeitenDaten';
import { buildFaqNode, SITE_URL } from '@/lib/schema';

const { authority, headquarters, business } = COMPANY_DATA;

// Zeichen der eigenen Familie nach `icons/zuordnung.ts` (Award ohne Entsprechung → haken wie die HWK-Zeile auf /ueber-uns)
const HIGHLIGHTS = [
    { icon: 'haken', title: 'Eingetragener HWK-Fachbetrieb', desc: `Handwerk nach geprüften Standards – eingetragen bei der ${authority.name} als ${authority.responsibility}.` },
    { icon: 'untergrund', title: 'Anspruchsvolle Projekte', desc: 'Badsanierungen, bodengleiche Walk-In-Duschen, XXL-Großformate, Treppen, Naturstein sowie Balkone und Terrassen.' },
    { icon: 'aufmass', title: 'Moderne Verlegetechnik', desc: 'Nivelliersystem, Vakuumhebetechnik und spezialisierte Schneidtechnik für millimetergenaue Großformate.' },
    { icon: 'ort', title: 'Regionale Baustellen', desc: `Unsere Projekte liegen in ${headquarters.city}, Wetzlar, Gießen und Mittelhessen – für Großprojekte auch in ganz Hessen.` }
];

// Status je Stelle: zurzeit keine offene Stelle (14.12.2026)
const STATUS = 'Zurzeit nicht verfügbar';

const JOBS = [
    {
        title: 'Fliesenleger (m/w/d) – Geselle oder erfahrene Fachkraft',
        loc: `${headquarters.city} & Mittelhessen`,
        desc: 'Verlegung von Fliesen, Platten und Naturstein in Bädern, Wohnbereichen sowie auf Balkonen und Terrassen – von der Untergrundvorbereitung über die DIN-18534-Verbundabdichtung bis zur fugenarmen XXL-Großformatverlegung.'
    },
    {
        title: 'Ausbildung zum Fliesen-, Platten- und Mosaikleger (m/w/d)',
        loc: `${headquarters.city} & Mittelhessen`,
        desc: `Lerne das Fliesenhandwerk von Grund auf in einem eingetragenen Fachbetrieb der ${authority.shortName}.`,
        moreHref: '/karriere/ausbildung'
    },
    {
        title: 'Initiativbewerbung (m/w/d)',
        loc: `${headquarters.city} & Mittelhessen`,
        desc: 'Zurzeit nehmen wir auch keine Initiativbewerbungen an. Sobald wir wieder jemanden suchen, steht es auf dieser Seite.'
    }
];

// The same questions and answers are the FAQPage data of this page.
const KARRIERE_FAQS = [
    {
        q: 'Kann ich mich zurzeit bewerben?',
        a: 'Zurzeit nicht. Unser Team ist komplett, und wir haben gerade keine Kapazität für neue Mitarbeiter. Deshalb nehmen wir zurzeit keine Bewerbungen an, auch keine Initiativbewerbungen. Sobald wir wieder jemanden suchen, steht es auf dieser Seite.'
    },
    {
        q: 'Welche Arbeiten erwarten mich?',
        a: 'Das gesamte Spektrum des Fliesenhandwerks: Badsanierungen und barrierefreie Walk-In-Duschen, fugenarme Großformate, Wohnbereiche, Küchen und Treppen, Balkone und Terrassen, Untergrundvorbereitung mit DIN 18534 Verbundabdichtung sowie Naturstein.'
    },
    {
        q: 'Wo liegen die Baustellen?',
        a: `Vom Firmensitz in ${headquarters.city} aus arbeiten wir in ${business.serviceArea.slice(0, -1).join(', ')} – für Großprojekte auch in ganz Hessen.`
    }
];

export default function KarrierePage() {
    return (
        <>
            <SeitenDaten
                pfad="/karriere"
                titel="Fliesenleger Jobs bei Wetzlar | Fliesenverlegung Tezgel"
                beschreibung="Jobs als Fliesenleger (m/w/d) in Aßlar bei Wetzlar: So arbeiten wir im Fachbetrieb. Zurzeit ist unser Team komplett, wir nehmen keine Bewerbungen an."
                brotkrumen={[{ name: 'Start', href: '/' }, { name: 'Jobs als Fliesenleger in Aßlar bei Wetzlar' }]}
                weitere={[
                    buildFaqNode(
                        KARRIERE_FAQS.map((f) => ({ question: f.q, answer: f.a })),
                        `${SITE_URL}/karriere`
                    ),
                ]}
            />
            {/* 1. EINSTIEG: Etikett mit dem Status, H1 an der Laserachse, Vorspann (ohne Bewerbungswege); rechts das Planblatt „grossformat“ */}
            <Einstieg
                art="erzaehl"
                etikett={
                    <>
                        <Fugenkreuz className="size-3 shrink-0 text-strich" />
                        Zurzeit keine offenen Stellen
                    </>
                }
                titel={<>Jobs als Fliesenleger in Aßlar bei Wetzlar</>}
                vorspann={
                    <p>
                        Wie arbeitet man als Fliesenleger im Team von {COMPANY_DATA.legalName} in Wetzlar und Aßlar? Hier steht, was Gesellen, Fachkräfte und Auszubildende bei Inhaber {COMPANY_DATA.owner.fullName} erwartet. Zurzeit ist unser Team komplett: Wir haben keine offenen Stellen und nehmen keine Bewerbungen an.
                    </p>
                }
                rand={
                    <Planblatt felder={planfelder('Fliesenleger Jobs', 'grossformat')}>
                        <Verlegeplan plan="grossformat" ohneAchse bemassung={false} interaktiv />
                    </Planblatt>
                }
            />

            <Leitachse>
                {/* 2. WAS SIE BEI UNS ERWARTET: vier Felder (zwei Spalten ab md, vier ab lg – ohne Restzelle), je Feld ein Zeichen */}
                <Abschnitt
                    titelId="karriere-erwartung-heading"
                    flaeche="fliese"
                    leitachse
                    spaet
                    etikett="Arbeiten im Fachbetrieb"
                    titel="Was Sie bei uns erwartet"
                >
                    <Feldraster spalten={4}>
                        {HIGHLIGHTS.map(({ icon, title, desc }) => (
                            <Feld key={title}>
                                <span aria-hidden="true" className="flex size-6 items-center justify-center text-tinte">
                                    <Icon name={icon} groesse={6} />
                                </span>
                                <h3 className="mt-6 text-fs-4 text-tinte">{title}</h3>
                                <p className="mt-2 max-w-mass font-text text-fs-2 text-tinte-2">{desc}</p>
                            </Feld>
                        ))}
                    </Feldraster>
                </Abschnitt>

                {/* 3. STELLEN: je Stelle eine Zeile an der Fuge – links Ort (Mono), Titel, Text und der Verweis zur Ausbildung,
                    rechts der Status „Zurzeit nicht verfügbar“ statt eines Bewerbungsknopfs */}
                <Abschnitt titelId="karriere-stellen-heading" leitachse spaet titel={<>Unsere Stellen in {headquarters.city}</>}>
                    <div className="border-t border-tinte">
                        {JOBS.map((job) => (
                            <article
                                key={job.title}
                                className="grid grid-cols-4 gap-y-6 border-b border-fuge py-8 md:grid-cols-8 lg:grid-cols-12 lg:gap-x-12 lg:py-12"
                            >
                                <div className="col-span-4 md:col-span-8">
                                    <p className={etikettKlassen}>
                                        <Icon name="ort" groesse={4} />
                                        {job.loc}
                                    </p>
                                    <h3 className="mt-4 text-fs-5 text-tinte">{job.title}</h3>
                                    <p className="mt-4 max-w-mass font-text text-fs-3 text-tinte-2">{job.desc}</p>
                                    {job.moreHref && (
                                        <Knopf href={job.moreHref} variante="text" icon="pfeil-rechts" className="mt-2">
                                            Mehr zur Ausbildung
                                        </Knopf>
                                    )}
                                </div>
                                <div className="col-span-4 md:col-span-8 lg:col-span-4 lg:justify-self-end">
                                    <p className={etikettKlassen}>{STATUS}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </Abschnitt>

                {/* 4. HÄUFIGE FRAGEN ZUR BEWERBUNG: Kopf links, rechts Frage und Antwort an der Fuge; darunter statt der
                    Bewerbungswege der Weg für Kunden */}
                <Abschnitt
                    titelId="karriere-fragen-heading"
                    flaeche="fliese"
                    leitachse
                    spaet
                    kopf="seitlich"
                    etikett="Bewerbung"
                    titel="Häufige Fragen zur Bewerbung"
                >
                    <div className="border-t border-tinte">
                        {KARRIERE_FAQS.map((faq) => (
                            <div key={faq.q} className="border-b border-fuge py-6">
                                <h3 className="text-fs-4 text-tinte">{faq.q}</h3>
                                <p className="mt-2 max-w-mass font-text text-fs-3 text-tinte-2">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                    {/* pb-1: der Fokusring des Knopfs bleibt innerhalb der spaet-Hülle (content-visibility beschneidet am Rand) */}
                    <div className="mt-8 pb-1">
                        <p className="max-w-mass font-text text-fs-3 text-tinte-2">Sie planen ein neues Bad, neue Böden oder einen Balkon?</p>
                        <Knopf href="/kontakt" variante="neben" icon="pfeil-rechts" className="mt-4">
                            Termin vor Ort anfragen
                        </Knopf>
                    </div>
                </Abschnitt>
            </Leitachse>

            <QualityPromise />
        </>
    );
}
