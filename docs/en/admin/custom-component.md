---
title: Minecraft Crafting Table Component
tags:
  - minecraft
  - vue
createTime: 2026/01/01 01:04:50
permalink: /en/admin/custom-component/
---

# Minecraft Crafting Table Component

This is a Vue component for displaying Minecraft crafting recipes.

## Features

- Displays a 3x3 crafting grid
- Shows the output item
- Shows the output count
- Supports the any-planks (`any_planks`) animated switch
- Supports custom item names (shown on hover)
- Uses icon resources from the Minecraft Wiki
- Responsive design with dark-mode support

## Usage Examples

### Crafting Sticks

<crafting-table
  :recipe="['', 'oak_planks', '', '', 'oak_planks', '', '', '', '']"
  output="stick"
  :output-count="4"
  :item-names="{ 'oak_planks': 'Oak Planks', 'stick': 'Stick' }"
/>

### Crafting a Crafting Table (any planks)

<crafting-table
  :recipe="['any_planks', 'any_planks', '', 'any_planks', 'any_planks', '', '', '', '']"
  output="crafting_table"
  :item-names="{ 'any_planks': 'Any Planks', 'crafting_table': 'Crafting Table' }"
/>

## Component Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| recipe | Array | yes | - | Array of 9 grid slots for the recipe |
| output | String | yes | - | Output item name |
| outputCount | Number | no | 1 | Output item count |
| itemNames | Object | no | {} | Item name mapping |

## Item Name Mapping

Use the `itemNames` prop to customize item names (shown on hover):

```vue
<crafting-table
  :recipe="['', 'oak_planks', '', '', 'oak_planks', '', '', '', '']"
  output="stick"
  :output-count="4"
  :item-names="{ 'oak_planks': 'Oak Planks', 'stick': 'Stick' }"
/>
```

## Special Items

### Any Planks

Use `any_planks` to show an animated "any planks" effect, supporting 12 plank types:
- Oak Planks
- Spruce Planks
- Birch Planks
- Jungle Planks
- Acacia Planks
- Dark Oak Planks
- Mangrove Planks
- Cherry Planks
- Bamboo Planks
- Pale Oak Planks
- Crimson Planks
- Warped Planks
