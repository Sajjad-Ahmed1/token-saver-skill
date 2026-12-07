# Token Saver

A compact, provider-aware Agent Skill that applies low-cost habits proactively on relevant work while keeping task quality intact.

It improves on common token-saving checklists by doing routine work with fewer unnecessary reads and tool-result tokens, treating cost per successful task as the target, separating context-window management from billing, and requiring evidence before claiming savings. It warns against blind output caps, unnecessary compaction or delegation, and copying settings between providers.

## Install

Copy the SKILL.md file and its references folder into your agent's skills directory. Keep the folder named token-saver. Claude selects a skill when its description fits the task; it cannot intercept or shrink every Claude request. For Claude Code only, the optional always-on snippet in references/always-on.md can apply light habits to more tasks, at the cost of extra instruction tokens on each task.

## Use

Use the skill for relevant coding, research, or document work; it should apply light savings silently and load detailed guidance only when needed. Ask for a focused diagnosis when investigating high usage, cache misses, oversized tool results, or expensive retry loops.

## Validate

Run: node --test token-saver/tests/skill.test.mjs

The smoke set in references/evaluation.md describes five behavior checks. A structural test passing confirms files and links are sound; it does not prove savings. Measure a representative workload before making a savings claim.

## Inspiration

This skill was researched against public examples including [bm629/agent-skills](https://github.com/bm629/agent-skills/tree/main/skills/token-optimization), [Anthropic's skills cost-optimization notes](https://github.com/anthropics/skills/blob/main/skills/claude-api/shared/cost-optimization.md), [a148325128-max/save-token-skill](https://github.com/a148325128-max/save-token-skill), and [kabiir90/Software-Engineering-Skills](https://github.com/kabiir90/Software-Engineering-Skills/tree/main/skills/context-efficiency). This project is an independent synthesis and does not copy their skill files.

## Arabic summary

مهارة تشخّص مصدر استهلاك التوكن أولاً، ثم تقترح أقل تغيير ممكن مع الحفاظ على نجاح المهمة. لا تعد بتوفير نسبة قبل القياس، ولا تخلط بين تقليل حجم السياق وتقليل الفاتورة.

