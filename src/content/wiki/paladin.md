---
title: Paladin special ability — Divine Blessing
navTitle: Paladin healing
description: Learn how Divine Blessing heals the Paladin, how maximum HP affects the amount, and when automatic healing triggers.
category: stats-mechanics
order: 15
question: How much does the Paladin's special ability heal?
answer: 'Divine Blessing starts at 80% of maximum HP with a 10-second cooldown. Each Class Mastery choice adds 10 percentage points of healing or cuts the cooldown by one second. Healing cannot exceed missing HP. Auto Mode with automatic specials waits for 40% HP or less and a ready ability and attack.'
faqId: paladin-healing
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
  - rogue
---

## How Divine Blessing heals

The Paladin's special ability, **Divine Blessing**, starts at **80% of maximum HP**. At levels 10 and 30, [Class Mastery](/wiki/class-mastery/) lets you raise that to **90%**, then **100%**, if you choose healing both times.

> **HP restored = min(round(maximum HP × healing percentage / 100), missing HP)**

With **1,000 maximum HP** and no healing upgrades, the ability can restore up to **800 HP**:

| HP before healing | HP restored | HP after healing |
| ----------------- | ----------- | ---------------- |
| 100               | 800         | 900              |
| 200               | 800         | 1,000            |
| 400               | 600         | 1,000            |

The amount scales with your maximum HP, not your ATK or Vampirism. Divine Blessing heals you without dealing an attack hit.

## Cooldown and automatic use

Divine Blessing starts with a **10-second cooldown**. Choosing cooldown instead of healing once reduces it to **9 seconds**, twice to **8 seconds**. The cooldown resets when combat ends. Using it also starts your normal attack cooldown; if your attack is not ready when you press the ability, it queues until your attack is ready.

With **Auto Mode** and **automatic special abilities** enabled, the Paladin uses Divine Blessing at **40% HP or lower**, once both the ability and attack are ready. The 40% threshold applies to automatic use; you can activate it manually at higher HP.

**Tip:** At 40% HP even the base heal fills your health bar. If you usually heal at that point, a shorter cooldown may help more than extra healing.

## Divine Blessing and Paladin's Heart

**Divine Blessing** is the Paladin class's healing ability. **Paladin's Heart** is a separate passive that reduces incoming enemy attack damage by **25%**; see [damage passives](/wiki/combat/#critical-hits-and-damage-passives).
