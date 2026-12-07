# Token Saver

A compact, provider-aware Agent Skill for reducing avoidable AI token use while keeping task quality intact.

It improves on common token-saving checklists by diagnosing the source first, treating cost per successful task as the target, separating context-window management from billing, and requiring evidence before claiming savings. It also warns against blind output caps, unnecessary compaction or delegation, and copying settings between providers.

## Install

Copy the SKILL.md file and its references folder into your agent's skills directory. Keep the folder named token-saver. The format follows the open Agent Skills SKILL.md convention; host-specific features vary.

## Use

Ask the agent to investigate high token usage, repeated context, cache misses, oversized tool results, or expensive retry loops. The skill points to platform notes and a lightweight evaluation guide only when needed.

## Validate

Run: node --test token-saver/tests/skill.test.mjs

The smoke set in references/evaluation.md describes five behavior checks. A structural test passing confirms files and links are sound; it does not prove savings. Measure a representative workload before making a savings claim.

## Inspiration

This skill was researched against public examples including [bm629/agent-skills](https://github.com/bm629/agent-skills/tree/main/skills/token-optimization), [Anthropic's skills cost-optimization notes](https://github.com/anthropics/skills/blob/main/skills/claude-api/shared/cost-optimization.md), [a148325128-max/save-token-skill](https://github.com/a148325128-max/save-token-skill), and [kabiir90/Software-Engineering-Skills](https://github.com/kabiir90/Software-Engineering-Skills/tree/main/skills/context-efficiency). This project is an independent synthesis and does not copy their skill files.

## Arabic summary

مهارة تشخّص مصدر استهلاك التوكن أولاً، ثم تقترح أقل تغيير ممكن مع الحفاظ على نجاح المهمة. لا تعد بتوفير نسبة قبل القياس، ولا تخلط بين تقليل حجم السياق وتقليل الفاتورة.

