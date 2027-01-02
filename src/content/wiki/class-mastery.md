---
title: Class Mastery at levels 10 and 30
navTitle: Class Mastery
description: Compare stronger class abilities with shorter cooldowns and see which upgrades last until the end of your run.
category: stats-mechanics
order: 18
question: Do I lose my normal level-up choice when I pick a Class Mastery?
answer: 'No. At hero levels 10 and 30, you can strengthen your special ability or shorten its cooldown by one second. You still get your normal stat choice and two free rerolls. Both mastery choices last for this run only.'
faqId: class-mastery
reviewed: '2027-01-02'
gameVersion: '4.6.1'
sourceRef: fffe7044b5ba511cce17f453555cfe8d0abad09a
sources:
  - assets/js/player.js
  - assets/js/combat.js
  - assets/js/main.js
  - assets/locales/en.json
related:
  - stats
  - paladin
  - rogue
  - auto-mode
---

## Stronger effect or shorter cooldown?

You can take the same upgrade twice or mix them. Your special starts with a **10-second cooldown**. Pick a shorter cooldown once for **9 seconds** or twice for **8 seconds**. Picking a stronger effect does not shorten the cooldown.

The table counts **effect upgrades**, not levels. For example, a Paladin who picks healing at level 10 and cooldown at level 30 heals up to **90% of maximum HP every 9 seconds** when ready to act.

| Ability and effect | Base | Once | Twice |
| --- | --- | --- | --- |
| Knight: Power Strike, share of ATK before defense | 150% | 165% | 180% |
| Paladin: Divine Blessing, share of max HP healed | 80% | 90% | 100% |
| Beastmaster: Wild Command, companion ATK and attack speed bonus | +50% | +60% | +70% |
| Scout: Tumble, share of max HP healed | 0% | 5% | 10% |
| Rogue: Blood Surge, enemy defense ignored | 0% | 15% | 30% |

## When does the effect apply?

- **Knight and Rogue:** the attack can still miss. The Rogue ignores defense for this hit only. [Bleed stacks](/wiki/rogue/) boost its attack value separately.
- **Paladin:** [Divine Blessing](/wiki/paladin/) cannot heal beyond full health.
- **Beastmaster:** summon a [companion](/wiki/companions/) first. The boost lasts five seconds and affects your companion, not your hero.
- **Scout:** Tumble is instant, even between attacks. It does not delay your next attack. An ordinary dodge leaves Tumble ready; the healing upgrade triggers only when Tumble itself prevents a hit.

## How to check or automate your choices

After your first pick, open **Menu → Current Run** to check the effect and cooldown. If you have several [level-ups](/wiki/stats/) waiting, the bonus appears when you reach that level in the queue.

In [Auto Mode](/wiki/auto-mode/), enable **Stop at level-up** to choose for yourself. Otherwise the **Class Mastery** setting decides, even without stat priorities. It defaults to **Stronger effect**. Select **Shorter cooldown** and press **Apply** if you prefer faster reuse.
