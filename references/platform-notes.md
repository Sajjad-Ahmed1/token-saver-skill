# Platform notes

These are routing hints, not a substitute for current vendor documentation. Features and names change; verify them before recommending a setting or quoting savings.

## Cross-provider

- Prefer actual usage telemetry over character-count estimates. Tokenizers differ, especially for code, markup, and non-English text.
- Distinguish request input from cached input, generated output, reasoning, tool calls, retries, and any image/audio/video usage the provider reports.
- Prefix caching can reduce the price of repeated input without reducing the context window or the number of tokens processed. Keep cacheable prefixes stable and put volatile instructions/data later when that provider's rules support it.
- Shorter prompts are not automatically cheaper per completed task. Include rediscovery, retries, and checks in comparisons.

## Codex and coding agents

- Use repository search and targeted file ranges before loading whole files. Ask tools for only required fields, bounded results, and compact summaries where supported.
- Avoid rereading unchanged files and echoing large command output. Preserve actionable failure lines, paths, and exact acceptance criteria.
- Compaction is for context-window headroom. It may not reduce billing and can add a summarization request; use it when a long session needs it, not as a per-turn ritual.
- Additional agents start additional work and may add context and tool cost. Use them only when tasks are independent and their separate context is justified.
- Do not assume CLI commands or usage screens are identical across Codex desktop, Codex CLI, and API workflows.

## API applications

- Check current model and prompt-caching documentation for the exact model, endpoint, request shape, and eligibility window.
- Use provider token-counting/usage fields when available. If comparing model or reasoning settings, use the same task set and a quality checker.
- Budget caps prevent runaway generation but may truncate a valid answer. Set them from observed output needs and treat truncation as a failed run.
- Batch APIs suit asynchronous, independent jobs; they are not a general replacement for interactive tool loops.

## Other agent hosts

Use the host's current documentation for cache controls, context commands, model routing, and usage reporting. Do not copy environment variables or slash commands from one host into another.

