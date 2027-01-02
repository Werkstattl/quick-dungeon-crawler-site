---
title: How to refine items
navTitle: Refining & the Forge
description: Learn how to refine equipment to +5 without Forge Tokens, find Refine Stones and plan the cost of higher upgrades.
category: gear-upgrades
order: 5
question: How do I refine items?
answer: 'Open The Forge beside Menu in your inventory. Choose an item under Refine and confirm the target level, for example Refine to +5. Up to and including +5, you only need gold and Refine Stones. If your Forge is locked, each upgrade from +6 onward also costs one Forge Token. Only level 100 equipment can go beyond +10, which requires Guardian Cores.'
faqId: refining
reviewed: '2027-01-02'
gameVersion: '4.6.1'
sourceRef: fffe7044b5ba511cce17f453555cfe8d0abad09a
sources:
  - assets/locales/en.json
  - assets/js/forge.js
  - assets/js/equipment.js
  - assets/js/dungeon.js
  - assets/js/progression.js
  - index.html
related:
  - guardian-cores
  - gold
  - equipment
  - luck
---

## Refine an item step by step

1. **Open the Forge.** In your inventory, tap **The Forge** beside **Menu**. It opens on the **Refine** tab.
2. **Choose an item.** You can select eligible equipment from your inventory or equipped items, including a companion charm.
3. **Compare the preview.** The panel shows the current item, its next refine level and the resources needed.
4. **Check the target on the button.** For example, **Refine to +5** spends the displayed costs and takes a +4 item to +5. The item stays selected while it can still be refined. Check the new price before tapping again.

Comparing a drop with gear you already refined? Use [Preview stats in your inventory](/wiki/equipment/#preview-matching-refinement) for the total cost to catch up. The Forge shows the cost of the **next step** beside the action. If you need a Forge Token and have none, look for the hint about the blacksmith on Floor 13.

## What refining changes

Each refine level adds **8% of the item's base stat values**, up to **+10**, for a total bonus of 80%. The bonus is additive across refine levels.

| Refine level | Stat multiplier | Example: an item's base 100 Attack |
| ------------ | --------------- | ---------------------------------- |
| +0           | 1.00×           | 100                                |
| +1           | 1.08×           | 108                                |
| +5           | 1.40×           | 140                                |
| +10          | 1.80×           | 180                                |

Displayed numbers may be rounded, and character stat caps still apply. The bonus strengthens the item's own values; it does not add 8% to your whole character on each upgrade.

Refining keeps the item's tier, level, rarity and attribute types. If you want different attributes, use **Reroll Stats**. If you want a higher rarity, investigate **Merge** instead.

## Refining beyond +10

**Level 100 equipment** can be refined beyond +10 with no fixed refine-level cap. Each level after +10 adds **2% of the item's base stat values**: +11 gives a 1.82× multiplier and +20 gives 2.00×. Equipment below level 100 still stops at +10.

These upgrades also require **Guardian Cores**, dropped by floor guardians from Floor 20 onward. See the [exact Guardian Core drop chances by floor, Curse and Luck](/wiki/guardian-cores/#drop-chance-by-floor-and-curse).

## What does it cost?

Since v4.5.1, you can refine each item **up to +5 without spending Forge Tokens**. You still pay gold and Refine Stones. If your Forge is locked, you spend one token per upgrade starting with the step **from +5 to +6**. You can [buy Forge Tokens on Floor 13](/wiki/gold/#how-forge-tokens-work). An unlocked Forge never uses tokens.

The Refine Stone cost is **75% of the next refine level, rounded up**. For example, +1 costs one stone, +4 costs three, and +10 costs eight. Starting from +0, you need **13 stones to reach +5** or **45 stones to reach +10** in total. This formula continues beyond +10.

The base gold cost is the greater of **2,500 gold** or the item's value × the next refine level × 3.75, rounded to the nearest whole gold. Beyond +10, this base is multiplied by **1.5 raised to (next refine level − 10)**, then rounded again. Use the cost shown in the Forge for the item you selected.

Guardian Cores are only needed beyond +10. The cost is **1.25 raised to (next refine level − 11), rounded up**: +11 costs one core, +12 costs two, +13 costs two, and +14 costs two. Costs keep growing as refinement increases.

## Where to find Refine Stones

Refine Stones can drop after combat and from chests. In this version, the stone roll has a **16% chance after combat**. A chest that gives equipment also triggers a **35% stone roll**, awarding one stone when it succeeds. Empty chests and gold-only chest outcomes do not make that stone roll.

Stone drops use their own roll. **Luck does not increase these stone-drop chances.** You can read about the things Luck does affect in [the Luck guide](/wiki/luck/).

For the distinction between a chance per chest and a chance after an equipment outcome, see [the loot and chest guide](/wiki/loot/#when-do-refine-stones-drop).

## Why can't I refine this item?

Check these requirements:

- An item is selected in **Refine** mode.
- Check the button for missing Refine Stones, Guardian Cores or gold first. A missing token may only show up once you have the other resources.
- The item is below **+10**, or is **level 100** if you want to refine further.
- You have enough gold and Refine Stones for the next level, plus Guardian Cores for upgrades beyond +10.
- If you are upgrading to **+6 or higher** and your Forge is locked, you have a Forge Token available.

## Is it worth refining early gear?

Our recommendation is to refine items with useful attributes that you expect to keep wearing. A small upgrade can help a difficult run, but spending all your stones on an item you will soon replace may delay a better upgrade.

In normal mode, retained equipment keeps its refine level across deaths. In Hardcore, regular equipment is lost on death, including the upgrades invested in it. Choose your investment with your mode in mind.
