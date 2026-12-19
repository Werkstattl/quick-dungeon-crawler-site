---
title: 'Blood Altar: where to find it and what to sacrifice'
navTitle: Blood Altar
description: Find the Blood Altar, compare both Max HP offers and choose what Auto Mode does when you reach one.
category: start-here
order: 16
question: Where can I find the Blood Altar?
answer: 'In a new run on v4.5.3, the first Blood Altar appears on Floor 2, 3 or 4. Turn off Auto Mode before choosing a path and watch the dungeon log in Room 1. Ignoring doors does not give you another chance.'
faqId: blood-altar
reviewed: '2026-12-19'
gameVersion: '4.5.3'
sourceRef: 0f84e0115767df58a01b6a4b6416b1f0bcf7c352
sources:
  - assets/js/dungeon.js
  - assets/js/main.js
  - assets/js/automode.js
  - tests/blood-altar.test.js
related:
  - dungeon-paths
  - auto-mode
  - combat
---

## Why haven't I seen it?

**Check your version first.** The Blood Altar is new in **4.5.3**. It does not appear in 4.5.2, no matter how many rooms you explore.

Choose any [dungeon path](/wiki/dungeon-paths/) and keep exploring. If the altar appears, it is the **first event after the path choice**. Sanctuary gives you more chances to find healing shrines, not Blood Altars. If another event comes first, move on to the next floor.

## Is the sacrifice worth it?

| Choice | Max HP | ATK |
| --- | --- | --- |
| Small offering | −20% | +15% |
| Large offering | −35% | +25% |
| Ignore | No change | No change |

Both effects last **until the next floor**. You keep roughly the same percentage of health. For example, taking the large offer at **600 / 1,000 HP** leaves you at **390 / 650 HP**. Healing and Vampirism can refill those 650 HP, but cannot restore the missing maximum. Entering the next floor removes the trade, not the damage you took.

If you are already struggling to survive a hit, choose **Ignore**. A sacrifice cannot kill you outright, but the next enemy can. An offer is unavailable if it would push your floor bonus above **+25% ATK**.

## When can another altar appear?

After an encounter, even if you ignore it, the next **three floors** cannot have an altar. The game then checks once per eligible floor with a **20% chance**. After four unsuccessful checks, the next eligible floor is guaranteed.

Floors **5, 6, 8, 10, 11, 13, 15 and 20** are reserved for towns, merchants or story events. They do not count as failed checks. For example, after an altar on Floor 4, Floors 5–7 are on cooldown and Floor 8 has a merchant. Your next chance is **Floor 9**.

## What does Auto Mode choose?

Open **Menu → Auto Mode → Blood Altar**, choose **Ignore** or one of the two offers, then press **Apply**. The default is **Ignore**. If your chosen offer exceeds the attack limit, Auto Mode skips the altar rather than taking a smaller offer.

To decide for yourself, turn off [Auto Mode](/wiki/auto-mode/) before the encounter. You can leave **Auto Attack** on for combat.
