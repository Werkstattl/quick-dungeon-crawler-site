---
title: Imprint and special equipment bonuses
navTitle: Imprint
description: Find matching items, check which piece the Forge destroys and see what each armour, shield or helmet bonus does.
category: gear-upgrades
order: 19
question: Can I transfer a special bonus without replacing my equipped item?
answer: 'Yes. In The Forge → Imprint, choose an unlocked inventory item of the same subtype, tier and rarity with a stronger special bonus. Confirming destroys the inventory item. Your equipped item keeps its stats and refinement and gains the better bonus. You pay gold and, if the Forge is locked, one Forge Token.'
faqId: imprint
reviewed: '2027-01-02'
gameVersion: '4.6.1'
sourceRef: fffe7044b5ba511cce17f453555cfe8d0abad09a
sources:
  - assets/js/equipment.js
  - assets/js/forge.js
  - assets/js/combat.js
  - assets/js/automode.js
  - assets/js/main.js
  - assets/locales/en.json
  - index.html
related:
  - equipment
  - stat-pools
  - refining
  - auto-mode
---

## Which item do I keep?

Suppose you wear a refined **Tower** shield with **8% Shield Block** and find one with **16%** but worse stats. If tier and rarity match, leave your favourite equipped and keep the new shield in your inventory. Imprint replaces 8% with 16%. It does not add the two values together.

1. In your inventory, look for the stamp icon. Open **The Forge** beside **Menu** and select **Imprint**.
2. Select a match. Check **Inventory · Consume** and **Equipped · Keep**, the change in percentage and the price.
3. Confirm only if you are willing to **destroy the entire inventory item**, including any upgrades on it.

An equipped item with no special bonus counts as zero. Item levels and refinement levels can differ. The exact subtype matters: a Kite shield cannot improve a Tower shield, even though both use the same [ordinary stat pool](/wiki/stat-pools/). A locked inventory item will not appear as a match.

## Which bonuses can I find?

A fresh drop of one of these types has a **25% chance** to roll its special bonus. The percentage on the item describes the effect, not the chance of finding it.

| Item | Bonus | Effect |
| --- | --- | --- |
| Plate | Hit Recoil | After losing HP to a hit, 4–12% chance to make the enemy skip its next attack. |
| Chain | Critical Defense | Reduces the extra damage from an enemy critical hit by 20–50%, not the whole hit. |
| Leather | Second Wind | Heal 1–3% of max HP on a dodge. |
| Tower | Shield Block | 8–20% chance to halve incoming attack damage. |
| Kite | Deflection | Return 5–15% of the HP lost to an attack. |
| Buckler | Riposte | On a dodge, 10–30% chance to counter using your ATK and the enemy's DEF. |
| Great Helm | Last Stand | Take 10–25% less attack damage if already below 30% HP. |
| Horned Helm | Opening Strike | Deal 15–40% more damage on your first successful hero strike against that enemy. |

## What does Imprint cost?

The price uses the **equipped item**, not the one you consume. The minimum is its reroll price without stat locks: ten times its item value, rounded, with a minimum of 1,000 gold. For refined gear the Forge charges the higher of that minimum and **1% of the gold cost of the last completed refinement**, rounded. At +10 that means the step from +9 to +10, not the next step or all ten steps together.

No Refine Stones or Guardian Cores are spent. The [token exemption through +5](/wiki/refining/) applies to refining only, not Imprint.

## Can I protect matches from auto-selling?

Enable **Keep Imprint upgrades** in [Auto Mode](/wiki/auto-mode/) and press **Apply**. It is off by default. A match against your current equipment bypasses both sale filters, even **All**. This does not lock the drop, apply the bonus or prevent **Equip best** from changing what you wear.
