import type { Metadata } from "next";
import Link from "next/link";
import { CONSENT_VERSION } from "@/lib/validate";
import { CONTROLLER } from "@/lib/controller";

export const metadata: Metadata = { title: "Privacy · Swerve" };

const missing = (v: string, label: string) => v || `[${label}]`;

export default function Privacy() {
  return (
    <main className="prose">
      <span className="eyebrow">Consent version {CONSENT_VERSION}</span>
      <h1>Privacy notice</h1>
      <p>Swerve is a research study about how people make moral decisions. This notice explains who is responsible for your data, what we collect and why.</p>

      <h2>Who we are</h2>
      <p>
        The data controller is {missing(CONTROLLER.name, "controller name")}, registered with the UK Information Commissioner&apos;s Office (ICO)
        under registration number <b>{missing(CONTROLLER.icoNumber, "ICO registration number")}</b>. You can check this entry on the{" "}
        <a href="https://ico.org.uk/ESDWebPages/Search" target="_blank" rel="noopener noreferrer">ICO register of fee payers</a>.
        Contact: {missing(CONTROLLER.contact, "privacy contact email")}.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Your choice on each dilemma, how long you took, and whether you swiped, tapped or used the keyboard.</li>
        <li>Any profile questions you choose to answer: age band, gender, nationality and country of residence. All are optional.</li>
        <li>Your approximate country and region, worked out from your connection when you start. We never store your IP address.</li>
        <li>Your device&apos;s time zone, language setting, and whether it has a touchscreen.</li>
      </ul>
      <p>Your nickname stays on your device and in the challenge links you choose to share. We don&apos;t store it with your answers.</p>

      <h2>Why, and our lawful basis</h2>
      <p>To study how moral choices vary between people and places. Our lawful basis is your consent, which you give before the first dilemma. Results are published only as aggregate statistics that cannot identify you.</p>

      <h2>Where it is kept and for how long</h2>
      <p>Answers are stored in a database hosted in the UK (Supabase, London region). They are linked only to a random ID held on your device, not to your name or email. We keep research data for {CONTROLLER.retention}, then delete it.</p>

      <h2>Your rights</h2>
      <p>You must be 18 or over to take part, and you can stop at any time. You can delete all your answers yourself from your results page with <b>Delete my data</b>. You also have rights to access, correct and object to the use of your data: contact {missing(CONTROLLER.contact, "privacy contact email")}.</p>
      <p>If you are unhappy with how we handle your data, you can complain to the <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">ICO</a>.</p>

      <h2>Cookies and storage</h2>
      <p>Swerve uses your browser&apos;s local storage only to run the game: your progress, results and the friends whose links you open. Swerve itself sets no tracking or advertising cookies.</p>

      <h2>Advertising</h2>
      <p>Ads are not switched on. If that changes, they will appear only on results screens, we will update this notice first, and we will ask for your consent before any advertising cookies are used.</p>

      <p><Link href="/">Back to Swerve</Link></p>
    </main>
  );
}
