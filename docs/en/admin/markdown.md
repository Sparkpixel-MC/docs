---
title: Markdown
tags:
  - markdown
createTime: 2026/01/01 01:04:50
permalink: /en/admin/markdown/
---

## Heading H2

### Heading H3

#### Heading H4

##### Heading H5

###### Heading H6

## Heading 2 Badge <Badge type="tip" text="Badge" />

### Heading 3 Badge <Badge type="warning" text="Badge" />

#### Heading 4 Badge <Badge type="danger" text="Badge" />

Body text.

The `@property` CSS at-rule is part of the [CSS Houdini API](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Properties_and_Values_API); it lets developers explicitly define their [CSS custom properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*), allowing for property type checking, default values, and control over whether the custom property can be inherited.

The arrival of `@property` greatly enhances what CSS can do.

Bold: **bold text**

Italic: _italic text_

~~strikethrough~~

Marked ==content==

Math expression: $-(2^{n-1})$ ~ $2^{n-1} -1$

$\frac {\partial^r} {\partial \omega^r} \left(\frac {y^{\omega}} {\omega}\right)
= \left(\frac {y^{\omega}} {\omega}\right) \left\{(\log y)^r + \sum_{i=1}^r \frac {(-1)^ Ir \cdots (r-i+1) (\log y)^{ri}} {\omega^i} \right\}$

19^th^

H~2~O

::: center
Centered content
:::

::: right
Right-aligned content
:::

- Unordered item 1
- Unordered item 2
- Unordered item 3

1. Ordered item 1
2. Ordered item 2
3. Ordered item 3

- [ ] Task 1
- [ ] Task 2
- [x] Task 3
- [x] Task 4

| Tables        | Are           | Cool  |
| ------------- |:-------------:| -----:|
| col 3 is      | right-aligned | $1600 |
| col 2 is      | centered      |   $12 |
| zebra stripes | are neat      |    $1 |

> Quoted content
>
> Quoted content

[Link](/en/)

[External link](https://github.com/pengzhanbo)

![plume](/plume.svg)

**Badges:**

- <Badge type="info" text="info badge" />
- <Badge type="tip" text="tip badge" />
- <Badge type="warning" text="warning badge" />
- <Badge type="danger" text="danger badge" />

**Icons:**

- home - <Icon name="material-symbols:home" color="currentColor" size="1em" />
- vscode - <Icon name="skill-icons:vscode-dark" size="2em" />
- twitter - <Icon name="skill-icons:twitter" size="2em" />

**demo wrapper:**

::: demo-wrapper title="Example" no-padding height="200px"
<style scoped>
.open-door {
  display: flex;
  gap: 20px;
  padding: 20px;
}
.open-door .main {
  background: #ccc;
}
</style>

<div class="open-door">
  <div class="main">main</div>
  <div class="aside">aside</div>
</div>

:::

**Code:**

```js whitespace
const a = 1
const b = 2
const c = a + b

// [!code word:obj]
const obj = {
  toLong: {
    deep: {
      deep: {
        deep: {
          value: 'this is to long text. this is to long text. this is to long text. this is to long text.', // [!code highlight]
        }
      }
    }
  }
}
```

**Code groups:**

::: code-tabs
@tab tab1

```js
const a = 1
const b = 2
const c = a + b
```

@tab tab2

```ts
const a: number = 1
const b: number = 2
const c: number = a + b
```

:::

**Code block highlighting:**

```ts
function foo() {
  const a = 1 // [!code highlight]

  console.log(a)

  const b = 2 // [!code ++]
  const c = 3 // [!code --]

  console.log(a + b + c) // [!code error]
  console.log(a + b) // [!code warning]
}
```

**Code block focus:**

```ts
function foo() {
  const a = 1 // [!code focus]
}
```

::: tip Title only
:::

::: note Note
Note content [link](https://github.com/pengzhanbo) `inline code`

```js
const a = 1
const b = 2
const c = a + b
```

:::

::: info Info
Info content [link](https://github.com/pengzhanbo) `inline code`

```js
const a = 1
const b = 2
const c = a + b
```

:::

::: tip Tip
Tip content [link](https://github.com/pengzhanbo) `inline code`

```js
const a = 1
const b = 2
const c = a + b
```

:::

::: warning Warning
Warning content [link](https://github.com/pengzhanbo) `inline code`

```js
const a = 1
const b = 2
const c = a + b
```

:::

::: caution Error
Error content [link](https://github.com/pengzhanbo) `inline code`

```js
const a = 1
const b = 2
const c = a + b
```

:::

::: important Important
Important content [link](https://github.com/pengzhanbo) `inline code`

```js
const a = 1
const b = 2
const c = a + b
```

:::

::: details Details Title

Here is the content.
:::

**GFM alerts:**

> [!note]
> note

> [!info]
> info

> [!tip]
> tip

> [!warning]
> warning

> [!caution]
> caution

> [!important]
> important

**Code demo:**

:::: demo title="Regular Example" desc="A regular example"

::: code-tabs
@tab HTML

```html
<div id="app">
  <h3>vuepress-theme-plume</h3>
</div>
```

@tab Javascript

```js
const a = 'So Awesome!'
const app = document.querySelector('#app')
app.appendChild(window.document.createElement('small')).textContent = a
```

@tab CSS

```css
#app {
  font-size: 2em;
  text-align: center;
}
```

:::
::::

**Tabs:**

::: tabs
@tab Title 1
Content block

@tab Title 2
Content block
:::

:::: warning
::: tabs
@tab Title 1
Content block

@tab Title 2
Content block
:::
::::

**Footnotes:**

A footnote link[^first].

Another footnote link[^second].

An inline footnote^[inline footnote text] definition.

A repeated footnote definition[^second].

[^first]: Footnotes **can contain special markup**

    and can span multiple paragraphs

[^second]: Footnote text.
