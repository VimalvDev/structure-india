import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Faqs } from "@/components/Faqs";
import { ContactBand, PageHead } from "@/components/ui";
import { faqs } from "@/lib/site";
import { PageTransition } from "@/components/PageTransition";

export const metadata: Metadata = { alternates: { canonical: "/resources" }, title: "Technical guide", description: "Target earth resistance, Indian soil resistivity ranges, pit testing, key terms and common questions on earthing and lightning protection." };

const targets: [string, string][] = [["Generating stations", "0.5 Ω"], ["EHV and large substations", "1 Ω"], ["Data centres, telecom and sensitive electronics", "1 Ω"], ["33 kV and 11 kV substations", "2 Ω"], ["Distribution transformer neutral", "5 Ω"], ["Lightning protection earth termination", "10 Ω"]];
const soil: [string, string, number][] = [["Wet organic soil, marshy ground", "about 10", 1], ["Moist clay or loam", "about 100", 2], ["Dry sandy or gravelly soil", "about 1,000", 3], ["Rock or bedrock", "10,000 or more", 4]];
const test = ["Lift the pit cover and disconnect the earth strip, so the electrode is isolated from the installation.", "Drive the current and potential probes in a straight line from the pit, at 100% and 62% of the test distance.", "Measure on a calibrated earth tester by the fall-of-potential method. Move the potential probe either side to confirm a stable reading.", "Reconnect the strip and coat the terminal with petroleum jelly. Log the reading with the date and weather."];
const terms: [string, string][] = [["Earth electrode", "The buried conductor that makes the electrical connection to earth: pipe, rod, plate or chemical electrode."], ["Earth resistance", "Resistance in ohms (Ω) between the electrode and true earth. Lower values carry fault current away more safely."], ["Soil resistivity", "Resistance of the soil itself, in ohm-metres (Ω·m). It changes with moisture, temperature and salt content."], ["Backfill compound", "Conductive material packed around an electrode to lower contact resistance and hold moisture."], ["Test link", "A removable link that isolates the electrode for testing without dismantling the installation."], ["ESE air terminal", "A terminal that launches its upward leader earlier than a plain rod, which gives a larger protection radius."], ["Protection level (I to IV)", "Class chosen by risk assessment. Level I is the strictest and gives the smallest radius per terminal."], ["Exothermic welding", "A molecular bond made with a powder charge in a graphite mould. It does not loosen or corrode like a bolted joint."]];

export default function Resources() {
  return (
    <PageTransition>
      <PageHead title="Technical guide to earthing and lightning protection" text="Reference values for early planning. The final design must follow a soil resistivity survey on site and the project specification." crumb={[["Technical guide"]]} art="jx" artClass="!w-[25rem]" />
      <section className="wrap section grid gap-x-16 gap-y-14 lg:grid-cols-2">
        <div id="resistance"><h2>Commonly specified earth resistance</h2><table className="spec mt-6"><thead><tr><th scope="col">Installation</th><th scope="col">Maximum</th></tr></thead><tbody>{targets.map(([k, v]) => <tr key={k}><th scope="row" className="!font-medium">{k}</th><td className="whitespace-nowrap text-lg font-semibold">{v}</td></tr>)}</tbody></table><p className="mt-4 text-base text-muted">Typical maximum values in Indian practice. The consultant, equipment maker or utility standard always takes precedence.</p></div>
        <div id="resistivity"><h2>Typical soil resistivity in India</h2><dl className="mt-6 space-y-6 border-t-2 border-ink pt-5">{soil.map(([k, v, n]) => <div key={k}><div className="flex flex-wrap justify-between gap-x-4"><dt className="font-medium">{k}</dt><dd className="font-semibold">{v} Ω·m</dd></div><div className="mt-2 h-3 bg-mist" aria-hidden="true"><div className="h-full bg-red" style={{ width: `${n * 25}%` }} /></div></div>)}</dl><p className="mt-5 text-base text-muted">Bars are on a logarithmic scale: each step is ten times the last. One site can vary ten-fold between monsoon and peak summer. <Link href="/services#soil-testing" className="link">Book a soil survey</Link></p></div>
      </section>
      <section className="bg-mist"><div className="wrap section grid items-center gap-x-16 gap-y-8 lg:grid-cols-2"><div><h2>Testing an earth pit</h2><ol className="mt-8">{test.map((t, i) => <li key={t} className="flex gap-5 border-t border-[#c9ced5] py-5"><span className="font-display text-h3 font-semibold leading-none text-red">{i + 1}</span><span className="max-w-[54ch]">{t}</span></li>)}</ol></div><Image src="/img/pit-section.webp" alt="Section through an Ash earth pit with the chamber cover on top" width={1200} height={1372} sizes="(min-width:1024px) 40vw, 100vw" className="mx-auto h-auto w-full max-w-[34rem]" /></div></section>
      <section className="wrap section"><h2>Key terms</h2><dl className="mt-9 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">{terms.map(([k, v]) => <div key={k} className="border-t border-line py-5"><dt className="text-lg font-semibold">{k}</dt><dd className="mt-1.5 text-base text-muted">{v}</dd></div>)}</dl></section>
      <section id="faq" className="border-t border-line"><div className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]"><h2>Common questions</h2><Faqs items={faqs} /></div></section>
      <ContactBand title="Not sure how many pits you need?" text="Send the soil type, connected load and target resistance. We will suggest the electrode, depth and number of pits." />
    </PageTransition>
  );
}
