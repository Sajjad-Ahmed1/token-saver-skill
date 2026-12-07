---
name: token-saver
description: Reduce avoidable AI token and tool use while preserving task success. Use proactively for coding, research, or document tasks when repeated context, broad reads, oversized tool results, retries, or excessive output are likely; also use for explicit token, context, cache, or cost concerns. For Claude Code, pair with the optional tiny always-on rule in references/always-on.md.
---

# Token Saver

Optimize **cost per successfully completed task**, not the smallest prompt or shortest answer. Apply lightweight habits silently during relevant work; do not add a diagnosis report unless the user asks or there is clear waste to explain. A cheap failed run followed by retries can cost more than one well-scoped run.

## Workflow

1. **Right-size the work.** For simple questions, answer directly without tools. For repository or research work, search first, read only relevant ranges, ask tools for bounded results, and avoid repeating unchanged context. Batch independent lookups; keep only actionable tool output.
2. **Keep answers fit for purpose.** Follow the requested depth and format. Remove repeated explanation, not necessary reasoning, evidence, constraints, safety steps, or acceptance criteria. Stop when the request is satisfied and required checks pass.
3. **Treat caching as a request-shape optimization.** Keep stable prefixes byte-for-byte where the provider supports prefix caching; put variable content later. Verify current cache rules for the selected provider. Do not rewrite prompts or clear history on every turn to chase cache hits.
4. **Treat context reduction as a quality tradeoff.** Summarize only completed work that is unlikely to be needed verbatim. Preserve constraints, decisions, evidence, open questions, file paths, and next actions. Retrieve omitted detail on demand only when retrieval is cheaper than keeping it.
5. **Route models or effort only with evidence.** Use the least costly setting that passes the task's quality checks. Compare on representative tasks; escalate uncertain or failed cases when a reliable checker exists. Count retries, checker cost, and quality loss.
6. **Diagnose only when useful.** If the user asks about usage, or repeated work is visibly wasteful, state the likely source, evidence or uncertainty, one change, and how to compare results. Keep routine savings behavior invisible.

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

For Claude Code projects that need the rules on every task, use the tiny optional snippet in [references/always-on.md](references/always-on.md); its added input cost means it is optional. For platform-specific controls, read [references/platform-notes.md](references/platform-notes.md). For quality checks before claiming savings, read [references/evaluation.md](references/evaluation.md).

