---
title: Towny Plugin User Guide
tags:
  - minecraft
  - towny
  - Guide
permalink: /en/guide/preview/Towny/Guide-Detailed/
writer: Azureheru
createTime: 2026/02/04 16:03:25
---

# Towny Plugin User Guide

**Towny** is a **land protection** and **town/nation simulation** plugin. Players can create towns, claim and protect land, buy plots, pay taxes, and team up with other towns to form nations.

This guide describes Towny as configured on this server. It has nine parts:

| Part | Contents | For |
| --- | --- | --- |
| 1. Quick Start | The shortest path from creating a town to running it | Everyone |
| 2. Basic Concepts | Chunks, towns, residents, banks, nations | New to Towny |
| 3. Town Basics | Creating a town, claiming land, upkeep, plots, joining a nation | Mayors |
| 4. Permissions | Protecting builds and chests | Mayors, plot owners |
| 5. Town Management | Town info, ranks, board, open/public, taxes | Mayors, assistants |
| 6. Plot Types | Shops, farms, arenas and other plot types | Mayors |
| 7. Other Features | Handing over the town, plot groups, deletion and bankruptcy | Mayors |
| 8. Server Configuration | Prices and limits on this server | Everyone |
| 9. Command Reference | All common commands | Everyone |

:::tip How commands are written
- `town` can be shortened to `t`, `nation` to `n` and `resident` to `res`, so `/t claim` is the same as `/town claim`.
- Angle brackets `<name>` mark text you fill in yourself.
- Land is divided into **chunks**. Press `F3 + G` in game to show chunk borders.
- If you would rather not memorize commands, type `/townygui` to open a configuration interface.
:::

## Table of Contents

[[toc]]

---

## 1. Quick Start

### As a mayor: founding and running a town

1. **Get the funds ready.** Creating a town costs 5,000 coins, and upkeep is charged every day. `/towny prices` lists every price.
2. **Create the town.** Stand where you want the town centre to be and run `/t new <town name>`. You become the mayor and the chunk under your feet becomes the town's first claim.
3. **Invite residents.** Run `/t add <player>` to invite players; they join by typing `/accept`.
4. **Expand.** Stand on a wilderness chunk next to your town and run `/t claim`. Every claim raises your daily upkeep, so only claim what you need.
5. **Set up plots.** Give unowned land a type such as shop or farm with `/plot set shop`, then sell it with `/town forsale <price>`.
6. **Protect the town.** By default outsiders cannot build in town. To change this, use `/t set perm <rank> <type> <on/off>` (see Part 4).
7. **Pay the upkeep.** Deposit coins with `/t deposit <amount>`. If the town bank runs out, the town goes bankrupt.
8. **Open up.** `/t toggle open` lets anyone join; `/t toggle public` lets outside players teleport to your town.

### As a resident: joining and living in a town

1. **Find a town.** `/t list open` lists every town that accepts anyone. You can also accept an invitation from a mayor.
2. **Join.** Run `/t join <town name>`; if you were invited, use `/accept` or `/deny`.
3. **Get there.** `/t spawn <town name>` teleports you to that town; leave the name out to return to your own town.
4. **Buy a plot.** Stand on a plot that is for sale and run `/plot claim`. From then on the plot is yours alone to use.
5. **Pay your taxes.** Towns may tax residents daily. Check what you owe with `/res tax`. If you cannot pay, you lose your plots and may be removed from the town.

:::warning The three most important rules
- When the town bank balance reaches zero the town is **bankrupt**. It can stay bankrupt for at most 30 days, after which it is deleted.
- The more land a town claims, the higher its daily upkeep.
- Dying inside town land **does not drop items or experience**.
:::

---

## 2. Basic Concepts

### Chunks and the Towny day

- **Chunk:** a 16×16 area of the world extending infinitely upward and downward. Press `F3 + G` to show chunk borders.
- **Wilderness:** any chunk not claimed by a town. In the wilderness every player can build, break blocks and use containers, and PvP is enabled.
- **Towny day:** the same length as a real day. Taxes and upkeep are charged at the start of each Towny day, and a message appears in chat when that happens.

### Town

A town is a group of at least one player that claims chunks from the wilderness to protect them. Claimed chunks are called **town plots**, and there are two kinds:

- **Unowned plots** belong to the town, and no resident owns them.
- **Resident plots** have been bought by a resident and belong to that resident.

### Resident

A resident is a player who belongs to a town.

- The player who creates the town becomes the **Mayor**, who has every permission in the town and can use every command.
- The mayor can give other residents **ranks** (such as Assistant) so they can help run the town.

### Bank, upkeep and taxes

- **Town bank:** the account that holds the town's funds. Every resident can deposit; only the mayor can withdraw. `/t bankhistory` shows the current day's transactions.
- **Upkeep:** a fee deducted from the town bank at the start of every Towny day to keep the town in existence. If the bank cannot pay it, the town becomes **bankrupt**: some functions are restricted until any resident deposits enough money. A town can stay bankrupt for at most 30 days; after that, or once its debt reaches the limit, it is deleted.
- **Taxes:** set by the mayor, 0 by default. See “Town Taxes” in Part 5.

### Nation

A nation is a group of one or more towns. One of them is the **capital**, and its mayor is the **nation leader**.

- A nation has its own bank and can tax its towns.
- A nation can set a spawn point; if it is public, players who are not enemies may teleport to it.
- The nation leader can **sanction** a town with `/n sanctiontown <town name>`, which stops it joining the nation or using the nation spawn.

---

## 3. Town Basics

### Creating a Town

```bash
/t new <town name>      # or /t create <town name>
```

- Creating a town costs 5,000 coins.
- Town names may only contain English letters, numbers and underscores.
- The creator becomes the mayor and can rename the town at any time with `/t set name <new name>`.

### Inviting and Managing Residents

```bash
/t add <player>          # invite a player
/t invite -<player>     # cancel the invitation
/accept <town name>     # invited player accepts
/deny <town name>       # invited player declines
/t leave                # a resident leaves the town (the mayor cannot leave)
/t kick <player>        # the mayor removes a resident
```

### Claiming Land

Creating a town claims the chunk you are standing on. To grow from there:

```bash
/t claim                # claim the chunk you stand on, if it touches your town
/t claim outpost        # claim a chunk that does not touch your town, creating an outpost
/t unclaim              # give up the chunk you stand on (no refund)
```

- **Regular claims** start at 1,000 coins. The price rises by 10% for each further claim, up to 150%.
- **Outposts:** each separate area of town land is an outpost. An outpost costs 5,000 coins, and each town may have at most 4 on this server. Giving up the last chunk of an outpost removes the outpost.
- **Claim limit:** 100 chunks by default. Up to 999 bonus chunks can be bought at 100 coins each, and joining a nation adds another 1,000.

Claiming many chunks at once:

```bash
/t claim <number>        # claim a square area around you (expensive, not recommended)
/t claim circle <number> # claim a circular area around you (expensive, not recommended)
/t claim fill            # claim every unclaimed chunk inside your town's border
/towny map               # show who owns the nearby chunks
```

:::tip Claim as you walk
After `/res toggle townclaim`, walking into wilderness claims each chunk you enter; `/res toggle townunclaim` gives up chunks as you enter them. Run the same command again to turn it off. Both modes keep spending town funds, so remember to switch them off.
:::

### Upkeep

- Upkeep is `5 × number of claimed chunks` coins per Towny day, up to 500 coins per day.
- More land means higher upkeep, so avoid claiming land you do not need.

```bash
/t deposit <amount>      # deposit into the town bank
```

:::info
While the town is in a nation, deposits can only be made on the town's home chunk or a bank plot.
:::

### Selling and Buying Plots

Any resident of the town, including the mayor, can buy an unowned plot as a **resident plot**. The owner controls who may use it, and other residents cannot use it by default.

```bash
/plot set <type>            # mayor: stand on an unowned plot and set its type (see Part 6)
/town forsale <price>       # mayor: sell the unowned plot you stand on
/town notforsale            # mayor: cancel the sale
/plot claim                 # resident: buy the plot you stand on
/plot unclaim               # resident: give up the plot you stand on
```

:::tip
A well-planned town keeps resident plots close together, which makes them easier to manage and reach.
:::

### Town Spawn Point

- The chunk you stood on when creating the town is the **home block**. The exact spot you stood on is the town spawn point, marked by particles on the ground.
- The home block acts as the town centre, so placing it in the middle of town makes the rest of the town easy to reach.

```bash
/t set homeblock       # make the chunk you stand on the new home block
/t set spawn           # make your current position the spawn point (it must be in the home block)
```

### Joining or Creating a Nation

Towns in a nation can claim more land and gain additional gameplay benefits.

- A town in a nation also pays a daily **nation tax** on top of upkeep. The nation leader sets it, and `/towny prices` shows the amount.
- The nation leader invites a town with `/n invite <town name>`; the town's mayor accepts with `/accept <nation name>` or declines with `/deny <nation name>`.
- A mayor can also create a nation; the price is listed in Part 8.

---

## 4. Permissions

Permissions decide who may do what in a plot. They are what lets Towny protect builds and chests, so setting them correctly matters.

### Permission Types

| Type | Controls |
| --- | --- |
| **Build** | Placing blocks |
| **Destroy** | Breaking blocks |
| **Switch** | Doors, levers, buttons and so on |
| **ItemUse** | Chests, beds, signs and so on |

In the wilderness every permission is granted to every player, and this cannot be changed.

### Permission Ranks

Permission ranks work like groups. They apply slightly differently to unowned plots and resident plots:

| Rank | Mark | Applies to |
| --- | --- | --- |
| Mayor | `M` | Unowned plots, resident plots |
| Assistant | `s` | Unowned plots, resident plots |
| Resident | `r` | Unowned plots, resident plots |
| Ally | `a` | Unowned plots, resident plots |
| Outsider | `o` | Unowned plots, resident plots |
| Plot owner (Friend) | `f` | Resident plots only |

:::tip Reading permissions
Town permissions are shown on the town info screen (`/t`). Run `/plot perm` to see the permissions of the plot you stand on. An allowed rank is shown as its first letter; a denied rank is shown as `-`.
:::

### Setting Permissions

There are four kinds of permission setting, and each one applies to particular plots:

| Setting | Applies to | Command |
| --- | --- | --- |
| Town permissions | Every unowned plot in the town | `/t set perm <rank> <type> <on/off>` |
| Single-plot permissions | The unowned plot you stand on | `/plot set perm <rank> <type> <on/off>` |
| Resident permissions | Every resident plot you own | `/res set perm <rank> <type> <on/off>` |
| Plot permissions | The resident plot you stand on | `/plot set perm <rank> <type> <on/off>` |

For example, `/t set perm outsider build off` stops outsiders placing blocks on the town's unowned plots, and `/t set perm off` switches off every permission on unowned plots so that residents can only use plots they have bought.

### Trust

Trust gives one player every permission on a plot or across the whole town.

```bash
/t trust add <player>        # trust the player on every plot in the town
/t trust remove <player>     # remove town-level trust
/plot trust add <player>     # trust the player on the plot you stand on
/plot trust remove <player>  # remove plot-level trust
```

Once trust is removed, the player is subject to the regular permissions again.

### Player Permissions

Player permissions allow or deny one specific player particular actions on a plot.

```bash
/plot perm add <player>      # add the player to the plot's player-permission list
/plot perm remove <player>   # remove the player from the list
/plot perm gui               # open a menu; click the player's head to set each permission
```

In the menu, the button in the bottom-left corner saves and the button in the bottom-right corner removes the player's player permissions. The player is then subject to the plot's regular permissions again.

### Resetting Permissions

```bash
/t set perm reset        # every unowned plot returns to the town permissions
/res set perm reset      # every resident plot you own returns to your resident permissions
/plot set perm reset     # the plot you stand on returns to its default permissions
```

:::warning
Resetting permissions does not affect trust or player permissions.
:::

---

## 5. Town Management

### Town Information

```bash
/t                  # information about your own town
/t <town name>      # information about another town
```

The screen shows the town name, the number of claimed chunks and the limit, the number of residents (online/total), the mayor and ranked residents, the town type (open/closed, public/private), the bank balance, the tax type and amount, and the upkeep. If the town belongs to a nation, the nation name and rank are shown as well.

### Ranks

The mayor grants ranks with `/t rank add <player> <rank>` and removes them with `/t rank remove <player> <rank>`. `/t ranklist` shows the available ranks.

| Rank | Powers |
| --- | --- |
| **Mayor** | Tax exempt, can use every command |
| **Assistant** | Exempt from town tax only; can claim land, invite players, change plot permissions, set the public status and assign ranks |
| **Sponsor** | Tax exempt; can claim land, change plot permissions and invite players |
| **VIP** | Tax exempt |

Residents without a rank can deposit money, buy plots, and change the permissions and name of their own plots.

### Town Board

```bash
/t set board <message>    # set a message residents see when they join the server
/t set board none         # remove the message
```

### Open/Closed and Public/Private

These two settings are easy to confuse. One controls who can join; the other controls who can teleport in:

| Setting | Controls | Default | Toggle |
| --- | --- | --- | --- |
| **Open / Closed** | Who can join. A closed town is invite-only; anyone can join an open town with `/t join <town name>` | Closed | `/t toggle open` |
| **Public / Private** | Who can teleport to the town spawn. A private town allows only residents, nation members and allies; a public town allows everyone | Private | `/t toggle public` |

```bash
/t set spawncost <price>    # what outsiders pay to teleport to a public town (residents and allies pay nothing)
```

### Town Taxes

Taxes are collected automatically at the start of each Towny day and paid into the town bank. Residents with a tax-exempt rank (Mayor, Assistant and so on) do not pay.

| Tax | How to set | Effect |
| --- | --- | --- |
| **Resident tax** | `/t set taxes <amount>`; `/t toggle taxpercent` switches to a percentage | Charged to every resident; residents who cannot pay are removed from the town |
| **Plot tax** | `/t set plottax <amount>` | Charged per resident plot owned; residents who cannot pay lose their plots |
| **Shop tax** | `/t set shoptax <amount>` | Charged per shop plot owned; residents who cannot pay lose the plots and their shop signs are removed |
| **Embassy tax** | `/t set embassytax <amount>` | Charged per embassy plot owned, on top of the plot tax |

Plot, shop and embassy taxes are separate: the owner of a shop plot pays both plot tax and shop tax. Residents can check what they owe each day with `/res tax`.

### Town and Plot Toggles

Toggles change the game rules inside your land.

```bash
# Town level: applies to every plot in the town
/t toggle pvp           # allow PvP
/t toggle fire          # allow fire to spread
/t toggle explosion     # allow explosions to break blocks
/t toggle mobs          # allow monsters to spawn

# Plot level: applies only to the plot you stand on
/plot toggle <type>
```

Town toggles are shown on the town info screen, and `/plot perm` shows the toggles of a single plot.

### Resident Toggles

Resident toggles are plot toggles that are applied automatically to a resident plot when it is bought.

### Personal Preferences

These toggles only affect your own game:

```bash
/res toggle bedspawn             # respawn at your bed
/res toggle townborder           # show town border particles when entering a town
/res toggle plotborder           # briefly show plot borders when entering a plot
/res toggle constantplotborder   # always show the border of the plot you stand on
/res toggle map                  # show the map when crossing chunk borders
/res toggle boardertitles        # show the town name on screen when entering a town
/res toggle ignoreplots          # hide plot messages
/res toggle ignoreotherchannels  # hide chat from other towns
```

---

## 6. Plot Types

A newly claimed chunk is a **default plot** with no special features. The mayor can stand on an unowned plot and change its type with `/plot set <type>`, or return it to the default with `/plot set reset`. `/t plots` shows how many plots of each type the town has and its estimated income.

| Type | Command | Features |
| --- | --- | --- |
| **Default** | `/plot set default` | An ordinary plot that can be sold as it is |
| **Shop** | `/plot set shop` | For running shops; shop tax can be charged separately; the mayor can set a default price with `/town set shopprice <price>` |
| **Farm** | `/plot set farm` | Only crops can be planted and broken, and animals can be killed; allowed blocks: `/towny allowedblocks` |
| **Embassy** | `/plot set embassy` | Can be bought by residents of **other towns**; embassy tax can be charged separately; the owner keeps it after leaving the town; can become a shop |
| **Inn** | `/plot set inn` | Anyone except enemies can use the beds to set their respawn point |
| **Arena** | `/plot set arena` | Forces PvP and friendly fire on, disables health regeneration, and stops items losing durability |
| **Wilds** | `/plot set wilds` | Everyone may break the natural resources in it (ores, trees and so on); allowed blocks: `/towny wildsblocks` |
| **Bank** | `/plot set bank` | Restricts bank deposits and withdrawals to this plot; not enabled on this server |
| **Jail** | `/plot set jail` | Disabled on this server |

:::tip
Dying inside town land **does not drop items or experience**.
:::

---

## 7. Other Features

### Handing Over the Mayor Position

```bash
/t set mayor <player>
```

The new mayor must be a resident of the town. The former mayor keeps no rank.

### Deleting a Town

```bash
/t delete
/confirm
```

Only the mayor can delete the town. Its name, land, residents and bank balance are all removed, and this cannot be undone.

### Town Bankruptcy

- When the town bank balance drops below zero, the town becomes bankrupt and starts building up **debt**.
- The debt limit depends on the number of claimed chunks and is shown on the town info screen.
- Depositing enough money to bring the balance back above zero (`/t deposit`) restores the town immediately.
- A town is deleted after 30 days of bankruptcy or when its debt reaches the limit.

### Plot Information

```bash
/plot perm          # information about the plot you stand on
/plot perm hud      # keep plot information on screen
/tw                 # the rules of the wilderness
```

Plot information includes the plot type, owner, price, permissions and toggles.

### Plot Groups

A plot group lets several plots be managed together: permission, sale and type changes apply to every plot in the group. Except for adding a plot, every plot group command must be run while standing on a plot in the group.

| Action | Command |
| --- | --- |
| List all plot groups | `/t plotgrouplist` |
| Add a plot (creates the group if needed) | `/plot group add <group name>` |
| Rename | `/plot group rename <new name>` |
| Remove the plot you stand on | `/plot group remove` |
| Disband the group (the plots are kept) | `/plot group delete` |
| Sell / stop selling the whole group | `/plot group forsale <total price>` / `/plot group notforsale` |
| Set the type | `/plot group set <type>` or `/plot group set reset` |
| Change toggles | `/plot group toggle <type>` |
| Change permissions | `/plot group set perm <rank> <type> <on/off>` |

:::warning
When a group contains both unowned and resident plots, `/plot group set` only affects the unowned plots. Avoid mixing the two in one group.
:::

---

## 8. Server Configuration

| Item | Value |
| --- | --- |
| Creating a town | 5,000 coins |
| Creating a nation | 50,000 coins |
| Claiming an adjacent chunk | From 1,000 coins, +10% per chunk, up to 150% |
| Claiming an outpost | 5,000 coins each, at most 4 per town |
| Buying bonus claim chunks | 100 coins per chunk, up to 999 |
| Daily town upkeep | `5 × number of claimed chunks` coins, up to 500 per day |
| Daily nation upkeep | `100 × number of towns` coins |
| Bankruptcy limit | 30 days |

These values may change as the server is adjusted. `/towny prices` always shows the current ones.

---

## 9. Command Reference

| Area | Command | Description |
| --- | --- | --- |
| General | `/towny prices` | List every price |
| General | `/towny map` | Show who owns the nearby chunks |
| General | `/townygui` | Open the configuration interface |
| General | `/res toggle <toggle>` | Change a personal preference |
| Town | `/t new <name>` | Create a town |
| Town | `/t` / `/t <town name>` | Show town information |
| Town | `/t spawn [town name]` | Teleport to a town spawn |
| Town | `/t add <player>` / `/t kick <player>` | Invite / remove residents |
| Town | `/t join <town name>` / `/t list open` | Join a town / list open towns |
| Town | `/t leave` | Leave the town |
| Town | `/t claim` / `/t claim outpost` / `/t unclaim` | Claim land / claim an outpost / give up land |
| Town | `/t claim fill` | Claim every gap inside the border |
| Town | `/t deposit <amount>` / `/t bankhistory` | Deposit / show bank history |
| Town | `/t set name` `/t set board` `/t set spawn` `/t set homeblock` | Change name, board, spawn point, home block |
| Town | `/t set taxes <amount>` `/t set plottax <amount>` `/t set shoptax <amount>` `/t set embassytax <amount>` | Set each tax |
| Town | `/t toggle <toggle>` | Change town settings (`open`, `public`, `pvp`, `fire`, `explosion`, `mobs`, `taxpercent`) |
| Town | `/t ranklist` / `/t rank add\|remove <player> <rank>` | Show and assign ranks |
| Town | `/t trust add\|remove <player>` | Manage town-level trust |
| Town | `/t plots` / `/t plotgrouplist` | Plot summary / list of plot groups |
| Town | `/t set mayor <player>` / `/t delete` | Hand over the town / delete the town |
| Nation | `/n invite <town name>` / `/n sanctiontown <town name>` | Invite a town / sanction a town |
| Plot | `/plot claim` / `/plot unclaim` | Buy / give up a plot |
| Plot | `/town forsale <price>` / `/town notforsale` | Sell a plot / stop selling it |
| Plot | `/plot set <type>` / `/plot set reset` | Set the plot type |
| Plot | `/plot perm` / `/plot perm hud` / `/plot perm gui` | Plot information / player permission menu |
| Plot | `/plot perm add\|remove <player>` | Manage player permissions |
| Plot | `/plot trust add\|remove <player>` | Manage plot-level trust |
| Plot | `/plot set perm <rank> <type> <on/off>` | Change plot permissions |
| Plot | `/plot toggle <type>` | Change plot toggles |
| Plot | `/plot group <action>` | Manage plot groups |
| Resident | `/res tax` | Show the tax you pay each day |
| Resident | `/res set perm <rank> <type> <on/off>` / `/res set perm reset` | Change resident permissions |
| Invitations | `/accept <name>` / `/deny <name>` | Accept / decline a town or nation invitation |

---

:::tip
Planning your land wisely, keeping taxes under control and using permissions well are the keys to a prosperous town.
:::
