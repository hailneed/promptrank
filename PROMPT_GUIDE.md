# PromptRank Prompt Guide

This guide exists so the repository is useful even outside the quiz itself.

## Good Prompt Checklist

- Define the role: `You are a senior product marketer`
- Give context: what exists now, what problem exists, what inputs are available
- State the goal: what result you want, not just the topic
- Name the audience: who the output is for
- Specify the output format: bullets, JSON, table, email, SQL, plan, checklist
- Add constraints: length, tone, exclusions, timeline, platform, scope
- Add success criteria: KPI, quality bar, accuracy target, business outcome
- Ask for trade-offs when decisions matter
- Ask for validation when correctness matters
- Mention edge cases for technical or operational tasks

## Simple Prompt Formula

Use this structure:

```text
Role
Context
Goal
Audience
Constraints
Output format
Success criteria
```

## Example

```text
You are a senior growth marketer.

Context:
We are launching a fitness app for users aged 18-35.
Current challenge: low pre-launch awareness.

Goal:
Create a 4-week launch campaign to drive 10K installs in the first month.

Audience:
Active Instagram and TikTok users interested in fitness and healthy habits.

Constraints:
- Budget is limited
- Focus on organic and micro-influencer channels
- Keep the plan realistic for a small team

Output format:
- Weekly campaign plan
- Content themes
- Channel mix
- KPI table

Success criteria:
- Clear weekly actions
- Measurable KPIs
- Rationale for each channel decision
```

## What PromptRank Scores

PromptRank currently evaluates prompts across these dimensions:

- `Clarity`: structure, explicit format, examples, readable constraints
- `Creativity`: originality, tone direction, ideation signals
- `Technical`: role framing, step-by-step logic, technical depth, verification
- `Strategy`: audience fit, goals, metrics, limitations, edge cases

## Practical Advice

- Weak prompts are vague, topic-only, and format-free
- Better prompts narrow the task and define what "good" looks like
- Strong prompts reduce ambiguity before the model starts generating
- For technical tasks, ask for checks, assumptions, and failure modes
- For business tasks, ask for goals, metrics, prioritization, and trade-offs
