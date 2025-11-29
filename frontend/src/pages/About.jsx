const riskData = [
  { label: "UV exposure", detail: "65% of melanomas are linked to intense intermittent UV." },
  { label: "Skin phototype", detail: "Fair complexions (Fitzpatrick I-II) see greater risk." },
  { label: "Family history", detail: "First-degree relatives double your lifetime probability." }
];

const warningSigns = [
  "Asymmetry between halves of a lesion.",
  "Jagged, irregular borders or color bleeding.",
  "Multiple hues (tan, brown, black, pink, white).",
  "Diameter greater than 6 mm or rapid growth.",
  "Evolution: itching, bleeding, elevation in weeks."
];

export default function About() {
  return (
    <div className="page about-page">
      <section className="page-header">
        <p className="eyebrow">About Skin Cancer</p>
        <h1>Understand the ABCDEs before you step into the clinic.</h1>
        <p>
          Early identification saves lives. Combine visual self-exams, DermAI guidance, and
          regular dermatologist visits to stay ahead of melanoma and non-melanoma cancers.
        </p>
      </section>

      <section className="two-column">
        <article>
          <h2>Common risk factors</h2>
          <ul className="plain-list">
            {riskData.map((item) => (
              <li key={item.label}>
                <strong>{item.label}:</strong> {item.detail}
              </li>
            ))}
          </ul>
        </article>
        <article>
          <h2>The ABCDE checklist</h2>
          <ul className="plain-list">
            {warningSigns.map((sign) => (
              <li key={sign}>{sign}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="notice-card">
        <h3>Disclaimer</h3>
        <p>
          DermAI delivers educational predictions only. Always consult a qualified healthcare
          professional for diagnosis or treatment. If the severity is moderate or high, schedule a
          dermoscopy appointment as soon as possible.
        </p>
      </section>
    </div>
  );
}

