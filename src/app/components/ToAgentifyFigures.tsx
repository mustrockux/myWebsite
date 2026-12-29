const GATE_STEPS = [
  { kicker: 'Real choice', body: 'The next step depends on what the agent finds.' },
  { kicker: 'Worth it', body: 'The handoff saves enough work, checking included.' },
  { kicker: 'Checkable', body: 'Someone can check the result before it matters.' },
  { kicker: 'Handoff', body: 'The agent prepares the work. A person decides.' },
] as const;

const CASES = [
  {
    status: '01 · Agent investigates',
    title: 'Triage the failed change',
    body: 'It reads the log, chooses what to check next, and puts the matching lines beside its suggested cause.',
    role: 'Engineer checks',
    hold: false,
  },
  {
    status: '02 · Agent drafts',
    title: 'Draft the fix',
    body: 'For a recurring failure, it drafts a patch and shows the failing test before and after in a sandbox.',
    role: 'Engineer reviews',
    hold: false,
  },
  {
    status: '03 · Rule, not agent',
    title: 'Merge the change',
    body: 'The repository enforces the reviews and checks, then auto-merges. Release is a separate decision.',
    role: 'Engineer releases',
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
        <p className="agentify-note">A “no” at any step stops the handoff. Use a rule, or keep it with people.</p>
      </div>
      <figcaption>Three questions, then the handoff.</figcaption>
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
      <figcaption>One change, three steps. Two go to the agent. One stays a rule.</figcaption>
    </figure>
  );
}

export function ToAgentifyRule() {
  return (
    <blockquote className="agentify-rule">
      <p className="agentify-rule-label">To agentify or not</p>
      <p className="agentify-rule-line">
        Hand over a step when there’s a real choice to make, it saves enough work, and someone can check the result.
      </p>
    </blockquote>
  );
}
