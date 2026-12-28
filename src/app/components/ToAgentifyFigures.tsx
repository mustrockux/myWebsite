const GATE_STEPS = [
  { kicker: 'Repeatable', body: 'Known steps, in an order experts agree on.' },
  { kicker: 'Scale', body: 'The same input takes the same path, many times a day.' },
  { kicker: 'Measurable', body: 'A test, sandbox, or eval can tell if it worked.' },
  { kicker: 'Agent', body: 'It prepares the work. A person still decides.' },
] as const;

const CASES = [
  {
    status: '01 · Passes',
    title: 'Triage failed changes',
    body: "The agent checks the diff, recent merges, and the test's flake history, then proposes a likely cause with the evidence attached.",
    role: 'Person decides',
    hold: false,
  },
  {
    status: '02 · Passes',
    title: 'Draft the fix',
    body: 'For known failure types, the agent drafts a patch and verifies it in a sandbox before anyone sees it.',
    role: 'Person approves',
    hold: false,
  },
  {
    status: '03 · Not yet',
    title: 'Auto-merge in production',
    body: "Mistakes here reach customers and are hard to undo. The result can't be safely checked before the agent acts.",
    role: 'Revisit later',
    hold: true,
  },
] as const;

function pad(index: number) {
  return String(index + 1).padStart(2, '0');
}

export function ToAgentifyGate() {
  return (
    <figure className="blog-figure">
      <div className="agentify-board">
        <ol className="agentify-steps">
          {GATE_STEPS.map((step, index) => (
            <li key={step.kicker}>
              <span className={`agentify-num${index === GATE_STEPS.length - 1 ? ' agentify-num--pass' : ''}`}>
                {pad(index)}
              </span>
              <p className="agentify-kicker">{step.kicker}</p>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <p className="agentify-note">A no at any step stops the line. That work stays with people.</p>
      </div>
      <figcaption>Four questions, in order. Only the last one adds an agent.</figcaption>
    </figure>
  );
}

export function ToAgentifyCases() {
  return (
    <figure className="blog-figure">
      <ol className="agentify-cases">
        {CASES.map((item) => (
          <li key={item.title} className={item.hold ? 'agentify-hold' : undefined}>
            <p className="agentify-kicker">{item.status}</p>
            <p className="agentify-name">{item.title}</p>
            <p>{item.body}</p>
            <p className="agentify-kicker">{item.role}</p>
          </li>
        ))}
      </ol>
      <figcaption>The same change, three steps. Two pass. One stays with people.</figcaption>
    </figure>
  );
}

export function ToAgentifyRule() {
  return (
    <blockquote className="agentify-rule">
      <p className="agentify-rule-label">To agentify or not</p>
      <p className="agentify-rule-line">
        Agentify a step only if it saves real work, repeats often, and its result can be checked.
      </p>
    </blockquote>
  );
}
