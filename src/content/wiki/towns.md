---
title: 'Towns: Emberbrook and Ironhaven'
navTitle: Towns
description: Find Emberbrook on Floor 5 and Ironhaven on Floor 10, and learn how their inns, market stall and Alchemist's Bomb work.
category: start-here
order: 6
question: Where are Emberbrook and Ironhaven?
answer: 'Emberbrook is on Floor 5 and Ironhaven is on Floor 10. Both are optional stops before you choose a dungeon path. You can rest at either inn, buy equipment in Emberbrook or buy a single-use bomb in Ironhaven.'
faqId: towns
reviewed: '2026-12-11'
gameVersion: '4.5.0'
sourceRef: 7d6c4ed222143a946b9bd748239ba3a706b315f4
sources:
  - assets/js/dungeon.js
  - assets/js/combat.js
  - assets/js/progression.js
  - assets/js/automode.js
  - assets/js/main.js
  - assets/locales/en.json
related:
  - dungeon-paths
  - auto-mode
  - gold
  - equipment
---

## Where to find the towns

| Town | Floor | Services |
| --- | --- | --- |
| **Emberbrook** | 5 | Inn and a market stall with one piece of equipment |
| **Ironhaven** | 10 | Inn and an alchemist who sells one bomb |

Both towns appear at the start of their floor, before you [choose a dungeon path](/wiki/dungeon-paths/). You don't need to buy anything. Select **Continue into the dungeon** when you're ready to leave; you won't get another visit to that town in the same run. If you already picked a path on that floor before updating to 4.5.0, the town won't interrupt your run.

## Resting at an inn

You can rest once at each inn for **1k Gold**. Resting fully heals you and adds up to **+5% ATK for the current floor**, subject to the floor buff cap. You can still rest at full HP if you have room for the attack buff. The bonus wears off when you move to the next floor.

## Emberbrook's market stall

The stall offers one piece of **Rare or better** equipment per visit. You can preview the exact item and its price before buying. The price depends on the item's level, your character's level and your [Curse Level](/wiki/curse/).

The market stall is separate from the **Wandering Merchant**, who now appears on **Floor 8** instead of Floor 6.

## Ironhaven's Alchemist's Bomb

The alchemist sells one **single-use bomb per run**. It costs **50k Gold at Curse 1** and doubles in price with each Curse level.

Select **Use bomb** in combat to deal damage equal to **40% of the enemy's maximum HP**, rounded down to at least 1 damage and capped at the enemy's remaining HP. It uses your attack turn instead of adding damage to a normal attack. If your attack isn't ready, the bomb queues for the next turn. You can save it for a later fight in the same run, but it doesn't carry over to the next run. Auto Mode won't use it for you.

## Auto Mode and towns

**Stop at villages** is enabled by default. When you arrive, it switches Auto Mode off and pauses exploration so you can choose what to do. To skip towns automatically without spending Gold, turn off **Stop at villages** under **Menu → Auto Mode**, keep **Engage** enabled and press **Apply**. With **Engage** off, the town choices remain manual.
