const steps = [
  {
    title: "Talk through the project",
    text: "Send photos, describe the problem or call to talk through what needs to be repaired, cleaned up or rebuilt."
  },
  {
    title: "Get a clear quote",
    text: "The goal is simple communication, fair pricing and no surprises once the work starts."
  },
  {
    title: "Get the work done right",
    text: "From repairs to full yard projects, the focus stays on clean work, showing up and finishing the job."
  }
];

export default function Process() {
  return (
    <section className="section section-white">
      <div className="container">
        <div className="section-heading centered">
          <p className="eyebrow">Simple process</p>
          <h2>Easy quote, clear work, better yard.</h2>
        </div>
        <div className="process-grid">
          {steps.map((step, index) => (
            <article className="process-card" key={step.title}>
              <span>{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
