---
title: Rogue special ability — Blood Surge
navTitle: Rogue special ability
description: Compare innate Bleed with Open Wounds, time Blood Surge and see how Class Mastery changes enemy defense for that hit.
category: stats-mechanics
order: 14
question: How does the Rogue's special ability scale with bleed stacks?
answer: 'Rogues build Bleed with any passive, up to 5 stacks or 13 with Open Wounds. Blood Surge starts at 1.1× ATK and gains 5% of that starting value per existing stack. At the two caps that gives 1.375× or 1.815× ATK before defense and other modifiers.'
faqId: rogue-special-ability
reviewed: '2027-01-02'
gameVersion: '4.6.1'
sourceRef: fffe7044b5ba511cce17f453555cfe8d0abad09a
sources:
  - assets/js/combat.js
  - assets/js/player.js
  - assets/locales/en.json
related:
  - class-mastery
  - combat
  - stats
---

## Blood Surge and bleed stacks

The Rogue's special ability, **Blood Surge**, delivers a single hit. Its attack value starts at **1.1× your ATK**, with a **5% bonus per bleed stack** currently on the enemy:

> **Ability attack value = ATK × 1.1 × (1 + 0.05 × bleed stacks)**

With no stacks, that is **1.1× ATK**. Blood Surge uses the stacks already present, then adds a stack if it lands. It does not consume them. With automatic special abilities enabled, [Auto Mode](/wiki/auto-mode/) waits for at least **two stacks** and a ready attack.

The bonus multiplies the ability's starting attack value. Enemy defense, damage variation, critical hits and other damage modifiers then determine the final damage; see [how damage and defense work](/wiki/combat/).

[Class Mastery](/wiki/class-mastery/) can make Blood Surge ignore **15% or 30%** of enemy defense. It does not raise the stack limit.

## Do I need Open Wounds?

No. Successful ordinary Rogue attacks also add a stack and refresh the five-second timer. **Open Wounds replaces innate Bleed** rather than adding a second effect.

| Passive | Stack limit | Bleed per second at the limit | Blood Surge at the limit |
| --- | --- | --- | --- |
| Any other passive | 5 | 1% of enemy max HP | 1.375× ATK |
| Open Wounds | 13 | 5.2% of enemy max HP | 1.815× ATK |

Each stack deals **0.2%** of enemy maximum HP per second, or **0.4%** with Open Wounds. The game rounds the combined tick to whole HP, with a minimum of one damage.
