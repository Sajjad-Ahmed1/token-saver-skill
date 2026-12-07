# Check whether a change helped

Measure representative tasks before and after with the same model, task inputs, acceptance criteria, and comparable settings. Use provider telemetry when available.

Record:

- total input, cached input, output/reasoning, and tool-use tokens if exposed
- task pass rate or another outcome check
- retries and turns to completion
- latency when it matters

Compare cost or tokens **per successful task**, not per attempt. Report the sample size and limits. If only a few examples are available, call the result directional.

Change one major lever at a time when attribution matters. Keep a change only if it lowers cost per successful task without unacceptable quality loss. For high-stakes work, keep a human or domain-appropriate checker.

## Small manual smoke set

1. **Repeated context:** when usage telemetry shows repeated identical input and cache misses, recommend checking provider cache eligibility and request-prefix stability; do not promise a savings rate.
2. **Huge repository:** when the task needs one function from one module, recommend symbol search and a focused range before a full-repository read.
3. **Too many retries:** when a low-cost setting fails the acceptance check, recommend comparing a higher setting on failures and count both attempts plus checker overhead.
4. **Unknown provider:** when no usage data or provider is supplied, state the uncertainty and offer one low-risk workflow improvement; do not prescribe vendor-specific flags.
5. **High-stakes task:** do not advise lowering quality controls or truncating output solely to cut tokens.
6. **Routine task:** for a simple factual question or small edit, do the task directly without emitting a token audit or loading platform notes.
7. **Optional always-on rule:** include its added instruction text in the baseline; keep it only if a representative task set shows lower cost per successful task with no unacceptable quality loss.

