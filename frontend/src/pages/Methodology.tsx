import { Link } from 'react-router-dom';

export default function Methodology() {
  return (
    <div className="about-page">
      <section className="page-header">
        <div className="container">
          <h1>Methodology</h1>
          <p className="page-subtitle">How each database is compiled, verified and linked</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="content-block">
            <h2>Scope</h2>
            <p>
              Justice Watch covers Australia, from 2000 to the present. It tracks two related but distinct
              research streams: civil protest, and political violence (including terrorism). The two streams
              have separate inclusion criteria and are kept apart throughout the site. There is no combined
              view that mixes them.
            </p>
          </div>

          <div className="content-block">
            <h2>Legislation Tracker</h2>
            <ul className="content-list">
              <li>
                The <Link to="/databases/legislation">Legislation Tracker</Link> is now at Version 2.1. It
                covers legislation across all nine Australian jurisdictions, organised into four categories:
                Anti-Protest Legislation; Terrorism and Security Legislation Used Against Protest; Political
                Violence, Hate and Extremism Legislation; and Broader Public Order and Regulatory Framework.
              </li>
              <li>
                Every provision description is checked against primary sources: official legislation
                registers, AustLII and published judgments. The most recent verification pass was completed
                on 28 August 2026.
              </li>
              <li>
                Where a fact could not be confirmed against a primary source, the entry says so explicitly
                rather than supplying an unverified figure.
              </li>
            </ul>
          </div>

          <div className="content-block">
            <h2>Case Tracker</h2>
            <ul className="content-list">
              <li>
                The <Link to="/databases/cases">Case Tracker</Link> draws on two separately compiled case
                registers: one for protest (215 cases) and one for political violence (509 cases). Each
                register has its own inclusion criteria. A case judged to belong to the other register was
                moved, not duplicated.
              </li>
              <li>
                The two registers are coded differently. Protest cases record an outcome (favourable,
                unfavourable, mixed or pending). The political violence register has no outcome field, because
                much of it concerns preventive schemes, such as control orders and preventative detention, that
                do not end in a conviction. Political violence cases are instead classified by proceeding type.
              </li>
              <li>
                Each case is linked to the legislation it was decided under. A case is linked to a Legislation
                Tracker entry only where the Act or instrument it cites matches one of the tracker's entries.
                Many cases cite legislation outside the tracker's four categories (for example migration,
                evidence or industrial relations law), and those citations are counted in the Legislation Index
                but are not linked to a tracker entry.
              </li>
              <li>
                Public commentary on each case (news media, government statements, legal and NGO commentary,
                academic commentary) is being added in sourcing rounds. Each case shows its sourcing status.
                "Not yet searched" means no search has been done yet. It does not mean that no commentary
                exists. That is recorded separately, as "Searched – no public commentary located".
              </li>
            </ul>
          </div>

          <div className="content-block">
            <h2>Incidents Tracker</h2>
            <ul className="content-list">
              <li>
                The <Link to="/databases/incidents">Incidents Tracker</Link> is a chronological record of
                significant incidents of protest and political violence, and of the state's security, legal and
                legislative responses to them.
              </li>
              <li>
                Incidents are selected mainly on news media engagement with the event: how much coverage it
                received, how many outlets covered it and for how long, as computed from our news media corpus.
                Editorial criteria are also applied, such as novel uses of legislation, or cases where the
                boundary between protest and political violence was legally contested.
              </li>
              <li>
                The tracker records how events were reported and responded to. It does not make findings of
                fact. Every entry links to its sources.
              </li>
            </ul>
          </div>

          <div className="content-block">
            <h2>News Media Coverage</h2>
            <ul className="content-list">
              <li>
                The <Link to="/databases/media">News Media Coverage</Link> database is built from a systematic
                corpus of news reporting. Articles that refer to the same real-world event are grouped into one
                event record by an AI-assisted pipeline, with human verification.
              </li>
              <li>
                The amount of coverage an event received reflects media attention. It does not measure how
                significant or lawful the event was. Records that the pipeline flags as uncertain are reviewed
                manually.
              </li>
            </ul>
          </div>

          <div className="content-block">
            <h2>Analytics</h2>
            <ul className="content-list">
              <li>
                The <Link to="/analytics">Analytics</Link> views are built from the databases above. They do
                not hold any data of their own. The network map connects cases to legislation, and connects
                sources to the incidents and legislation they document. The Legislation Index ranks every
                provision cited across both case registers by how many cases cite it.
              </li>
            </ul>
          </div>

          <div className="content-block">
            <h2>Corrections</h2>
            <p>
              The databases are research and reference tools and do not constitute legal advice. If you spot
              an error, please <Link to="/contact">get in touch</Link>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
