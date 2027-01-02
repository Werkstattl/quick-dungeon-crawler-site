---
title: Cursed Treasure — take the gold or fight the Mimic?
navTitle: Cursed Treasure
description: Learn when Cursed Treasure can appear, how much gold you can take and what you get for winning the optional fight.
category: start-here
order: 20
question: What happens if I fight the Mimic at Cursed Treasure?
answer: 'From Floor 7, Cursed Treasure can offer safe gold or a Mimic with 50% more HP than a normal chest Mimic. Win the fight for a guaranteed Epic or better item. Auto Mode takes the gold, so turn it off before the encounter if you want to fight.'
faqId: cursed-treasure
reviewed: '2027-01-02'
gameVersion: '4.6.1'
sourceRef: fffe7044b5ba511cce17f453555cfe8d0abad09a
sources:
  - assets/js/dungeon.js
  - assets/js/combat.js
  - assets/js/equipment.js
  - assets/js/automode.js
  - assets/js/progression.js
  - assets/js/utility.js
  - assets/locales/en.json
related:
  - blood-altar
  - dungeon-paths
  - loot
  - auto-mode
---

## What are the two rewards?

- **Take the gold:** collect **500 × floor × selected Curse** without fighting. On Floor 9 at Curse 2, that is **9,000 gold**, or **9,900** with the 10% Forge Membership gold bonus.
- **Fight the Mimic:** give up the safe payout for a fight. The Mimic has **50% more maximum HP**, not 50% more attack. Victory guarantees an item of at least **Epic** rarity. It does not guarantee a better fit for your build.

This is not the random Mimic inside a [regular chest](/wiki/loot/#what-can-a-chest-contain). If you are low on health, the gold is the safer choice. [Auto Mode](/wiki/auto-mode/) takes it even with **Engage** off. Turning Auto Mode on while the choice is open also takes the gold.

## Where should I look?

Watch **Room 1 just after choosing a path**. There is only one check per floor. Spoils adds ordinary chests but does not increase this chance. Ignoring doors does not give another roll.

From Floor 7 onward, the chance is **15% on an eligible roll**, not 15% on every floor:

- Towns, merchants and story events reserve Floors **8, 10, 11, 13, 15 and 20** in this range.
- The next **three floors after a Blood Altar** and the next **four floors after Cursed Treasure** cannot offer Cursed Treasure. Taking the gold counts too.
- The [Blood Altar](/wiki/blood-altar/) and Cursed Treasure share one roll. If an altar is guaranteed after four missed altar checks, it takes priority. Finding Cursed Treasure counts as a missed altar check.

For example, an altar on Floor 4 rules out Floor 7. Floor 8 has the merchant, so the first possible treasure in that case is on **Floor 9**.
