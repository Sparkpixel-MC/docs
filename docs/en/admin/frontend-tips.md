---
title: Frontend Development Tips
tags:
  - frontend
  - javascript
  - css
createTime: 2026/01/01 15:00:00
permalink: /en/admin/frontend-tips/
---

# Frontend Development Tips

Here are some practical tips and best practices for frontend development.

## JavaScript Tips

### 1. Deduplicate an Array

```javascript
// using Set
const unique = [...new Set(array)];

// using filter
const unique = array.filter((item, index) => array.indexOf(item) === index);
```

### 2. Object Destructuring

```javascript
// destructuring assignment
const { name, age } = user;

// renaming
const { name: userName } = user;

// default values
const { name = 'Anonymous' } = user;
```

### 3. Optional Chaining

```javascript
const city = user?.address?.city;
```

## CSS Tips

### 1. Centering Elements

```css
/* Flexbox */
.center {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Grid */
.center {
  display: grid;
  place-items: center;
}
```

### 2. Truncating Text

```css
.truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
```

### 3. Custom Scrollbars

```css
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}
```

## Performance

### 1. Lazy Loading Images

```html
<img src="placeholder.jpg" data-src="image.jpg" loading="lazy" alt="Image">
```

### 2. Debounce and Throttle

```javascript
// debounce
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// throttle
function throttle(func, limit) {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}
```

### 3. Code Splitting

```javascript
// dynamic import
const module = await import('./module.js');
```

## Recommended Tools

- **Code editor**: VS Code
- **Version control**: Git
- **Package managers**: npm, pnpm, yarn
- **Build tools**: Vite, Webpack
- **Test frameworks**: Jest, Vitest
- **CSS frameworks**: Tailwind CSS, Bootstrap

## Learning Resources

- [MDN Web Docs](https://developer.mozilla.org/)
- [JavaScript.info](https://javascript.info/)
- [CSS Tricks](https://css-tricks.com/)
- [freeCodeCamp](https://www.freecodecamp.org/)

## Closing Thoughts

Continuous learning and practice are the keys to becoming a great frontend developer. Hope these tips help your work!
