---
name: token-saver
description: Diagnose and reduce avoidable AI token use and API cost while preserving task success. Use for high usage, long context, repeated reads or tool output, cache misses, slow agent loops, or requests to spend fewer tokens. Covers chat and coding agents; excludes auth tokens and UI design tokens.
---

# Token Saver

Optimize **cost per successfully completed task**, not the smallest prompt or shortest answer. A cheap failed run followed by retries can cost more than one well-scoped run.

## Workflow

1. **Find the likely source before changing behavior.** Use provider usage or billing data when available. Separate input, cached input, output/reasoning, tool traffic, and retries. If no telemetry exists, ask for a usage snapshot only when needed; otherwise label the diagnosis as a hypothesis.
2. **Apply the smallest relevant lever.** Start with low-risk workflow fixes: narrow searches and file reads; request bounded fields/results; avoid repeating unchanged context; batch independent lookups; keep tool output to the needed excerpt; set a useful answer shape; stop once acceptance criteria pass.
3. **Treat caching as a request-shape optimization.** Keep stable prefixes byte-for-byte where the provider supports prefix caching; put variable content later. Verify current cache rules for the selected provider. Do not rewrite prompts or clear history on every turn to chase cache hits.
4. **Treat context reduction as a quality tradeoff.** Summarize only completed work that is unlikely to be needed verbatim. Preserve constraints, decisions, evidence, open questions, file paths, and next actions. Retrieve omitted detail on demand only when retrieval is cheaper than keeping it.
5. **Route models or effort only with evidence.** Use the least costly setting that passes the task's quality checks. Compare on representative tasks; escalate uncertain or failed cases when a reliable checker exists. Count retries, checker cost, and quality loss.
6. **Report a short, testable plan.** State the likely source, evidence or uncertainty, the first change, and how success will be measured. Change one major lever at a time when attribution matters.

## Guardrails

- Never recommend an unsupported provider setting. Controls, cache behavior, tokenizers, and prices change; check current first-party documentation when naming a platform-specific control.
- Do not cap output blindly, strip necessary instructions, remove safety or acceptance criteria, or lower model/effort on high-stakes work just to reduce a single request's tokens.
- Parallelize only independent work. Delegation, extra tools, verbose measurement, summarization calls, and repeated compaction can add tokens; use them only when the expected saved work exceeds their cost.
- Do not claim a percentage saved without comparable usage data and a quality check. If only text length is measured, call it text length, not token savings.
- Keep credentials, private prompts, and raw conversation logs out of reports unless the user explicitly asks to analyze them.

## Quick diagnosis map

| Symptom | First check | Likely low-risk action |
| --- | --- | --- |
| Same large input every call | Cache hit/miss and stable prefix | Preserve an identical stable prefix; move changing data after it |
| Large context but little needed | Usage by message/file/tool result | Search first, read narrow ranges, keep only task-relevant evidence |
| Long agent runs | Turns, repeated reads, retries, tool result size | Batch independent calls; add a stop condition and a completion check |
| High output usage | Output share and response requirements | Ask for the needed format and depth; remove repeated explanation |
| Small requests still cost more than expected | System prompt and tool schemas | Inspect always-loaded instructions/tools; defer optional detail where supported |
| Lower cost causes more failures | Pass rate and retries by setting | Restore the last passing setting; evaluate changes per workload |

For platform-specific controls, read [references/platform-notes.md](references/platform-notes.md). For quality checks before claiming savings, read [references/evaluation.md](references/evaluation.md).

