---
title: Towny Plugin User Guide (Simple)
tags:
  - minecraft
  - towny
  - simple
  - Guide
permalink: /en/guide/preview/Towny/Guide-Simple/
writer: Azureheru
createTime: 2026/02/04 15:57:08
---

# Towny Plugin Usage Guide

**Towny** is a **land protection** and **town/nation simulation** plugin that allows players to create, protect, and manage their own territories and communities.
:::tip
💡 **Tip**: In the commands below, `town` can be shortened to `t`, `nation` to `n`, and `resident` to `res`.  
In game, type ` /townygui ` to open the quick configuration GUI.  
Land is protected by **chunks**; press `F3+G` to display chunk borders.
:::

## Table of Contents
[[toc]]
---

## 城镇创建与管理

### 创建城镇
` /town new <名字> ` 或 ` /town create <名字> `  
- 创建新城镇并自动认领脚下区块，成为该城镇 **市长**（mayor）  
- 城镇名称仅支持 **英文**、**数字** 和 **下划线**（`_`）

### 城镇经济
- **存款**：` /town deposit <金额> `  
- **维护机制**：城镇需银行余额支付 **每日维护费** 与 **区块认领费**  
- **破产规则**：余额 ≤ 0 的城镇将进入破产状态，**30 天后自动删除**

---

## Land Operations

### Claiming Chunks
- **Adjacent chunk**: Stand in the target chunk and run ` /town claim `  
- **Distant chunk** (outpost): Stand in the target chunk and run ` /town claim outpost `  
- **Fill internal gaps**: ` /town claim fill ` — automatically claims all unclaimed chunks within the town's borders

### Unclaiming Chunks
- ` /town unclaim ` — Stand in the target chunk to unclaim the land (**no refund**)

### Continuous Operation Mode
- ` /res toggle townclaim ` — Enable "walk-to-auto-claim" mode  
- ` /res toggle townunclaim ` — Enable "walk-to-auto-unclaim" mode  
- Run the same command again to disable the mode

### Chunk Trading
- **Put up for sale**: ` /town forsale <price> ` (stand in the target chunk)  
- **Cancel sale**: ` /town notforsale ` (stand in the target chunk)

---

## Teleportation and Spawn Points

- **Teleport to a town**: ` /town spawn <town name> ` (omit the name to teleport to your own town)  
- **Set the spawn point**: ` /town set spawn `  
  - The spawn point must be inside the **HOME chunk**  
  - Move the HOME chunk: ` /town set homeblock ` (run it while standing in the target chunk)

---

## Member Management

### Inviting and Joining
- **Invite resident**: ` /town add <player name> `  
- **Kick resident**: ` /town kick <player name> `  
- **Join an open town**:
  1. ` /town list open ` — View all towns open for joining  
  2. ` /town join <town name> ` — Join the specified open town (verify trustworthiness)

### Invitation Response
- ` /accept ` — Accept town invitation  
- ` /deny ` — Deny town invitation

### Rank Assignment
- ` /town ranklist ` — View available ranks (e.g., `assistant`, `guard`, etc.)  
- ` /town rank add|remove <player> <rank> ` — Assign or remove a rank

### Trust Mechanism
- ` /town trust add|remove <player> ` — Trust/untrust a resident (grants extra permissions)

---

## Town Settings

### Visibility Settings
- ` /town toggle public ` — Toggle whether **outside players** may teleport to the town  
- ` /town toggle open ` — Toggle whether **anyone** may freely join the town

### Permission Management
- ` /town toggle <permission> ` — Change a town's public permission (e.g. `pvp`, `explosion`, `fire`, etc.)  
  Example: ` /town toggle pvp ` turns PvP inside the town on/off

---
#### Appendix 1

| Permission     | Description                                     |
| -------------- | ----------------------------------------------- |
| **explosion**  | Allow/deny explosion block damage               |
| **fire**       | Allow/deny fire spread                          |
| **mobs**       | Allow/deny mob (monster) spawning               |
| **nationzone** | Control nation zone related permissions         |
| **neutral**    | Set town to neutral status (usually used to disable PvP) |
| **open**       | Control whether the town is open (allows free joining) |
| **peaceful**   | Set town to peaceful status (disables PvP)      |
| **public**     | Control whether the town is public (allows teleportation by outside players) |
| **pvp**        | Allow/deny player vs player combat              |
| **taxpercent** | Set town tax percentage (via `/town set tax` command) |