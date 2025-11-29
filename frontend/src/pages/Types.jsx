const types = [
  {
    title: "Melanoma",
    color: "#f06292",
    copy:
      "Aggressive but treatable when caught early. Look for asymmetry, multiple colors, and evolving borders."
  },
  {
    title: "Basal Cell Carcinoma",
    color: "#4fc3f7",
    copy:
      "Most common form. Pearly bumps or flat, flesh-colored lesions that bleed easily. Slow growing but damaging."
  },
  {
    title: "Squamous Cell Carcinoma",
    color: "#ffd54f",
    copy:
      "Scaly patches, open sores, or elevated growths that crust. Often appears on sun-exposed areas."
  },
  {
    title: "Actinic Keratosis",
    color: "#a5d6a7",
    copy:
      "Precancerous lesions caused by UV damage. Rough, dry patches that can progress to squamous cell carcinoma."
  }
];

export default function Types() {
  return (
    <div className="page types-page">
      <section className="page-header">
        <p className="eyebrow">Cancer Types</p>
        <h1>Know the differences between the most common lesions.</h1>
        <p>
          DermAI highlights the probability of a malignant melanoma, but understanding other skin
          cancer families helps triage what you see.
        </p>
      </section>

      <section className="cards-grid">
        {types.map((type) => (
          <article key={type.title} className="type-card" style={{ borderColor: type.color }}>
            <h3>{type.title}</h3>
            <p>{type.copy}</p>
          </article>
        ))}
      </section>
    </div>
  );
}

