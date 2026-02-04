🎨 Professional SCSS mixins for adaptive web design with Vite build support

## Features

✅ **7 Breakpoint Levels** - from 320px to 1920px+
✅ **3 Mixin Types** - `-up`, `-only`, `-max` for every breakpoint
✅ **Em-based** - Better accessibility and scalability
✅ **Height Media Query** - Bonus mixin for vertical space control
✅ **Vite Optimized** - Fast build with autoprefixer and cssnano
✅ **Zero Dependencies** - Pure SCSS, no runtime overhead

## Installation

```bash
npm install
npm run dev
```

## Breakpoints

| Name        | Min     | Max    | Usage            |
| ----------- | ------- | ------ | ---------------- |
| `small`     | 320px   | 539px  | Mobile portrait  |
| `smallWide` | 540px   | 767px  | Mobile landscape |
| `medium`    | 768px   | 1023px | Tablet           |
| `large`     | 1024px  | 1199px | Laptop           |
| `xlarge`    | 1200px  | 1399px | Desktop          |
| `xxlarge`   | 1400px  | 1919px | Large desktop    |
| `xxxlarge`  | 1920px+ | ∞      | Ultra-wide       |

## Usage

### Mobile-First Approach (Recommended)

```scss
@use "./base/variables" as *;

.hamburger {
  display: block;

  @include medium-up {
    display: none;
  }
}

.nav {
  display: none;

  @include medium-up {
    display: flex;
    gap: 2rem;
  }
}
```

### Target Specific Range

```scss
.sidebar {
  width: 100%;

  @include medium-only {
    width: 300px;
  }
}
```

### Desktop-First (Max-width)

```scss
.mobile-menu {
  display: block;

  @include medium-max {
    display: none;
  }
}
```

### Height-Based Media Query

```scss
.hero {
  min-height: 400px;

  @include height-up {
    min-height: 600px;
  }
}
```

## Available Mixins

### Min-width (Mobile-First)

- `@include small-up { ... }`
- `@include small-wide-up { ... }`
- `@include medium-up { ... }`
- `@include large-up { ... }`
- `@include xlarge-up { ... }`
- `@include xxlarge-up { ... }`
- `@include xxxlarge-up { ... }`

### Exact Range (Only)

- `@include small-only { ... }`
- `@include small-wide-only { ... }`
- `@include medium-only { ... }`
- `@include large-only { ... }`
- `@include xlarge-only { ... }`
- `@include xxlarge-only { ... }`

### Max-width (Desktop-First)

- `@include small-max { ... }`
- `@include small-wide-max { ... }`
- `@include medium-max { ... }`
- `@include large-max { ... }`
- `@include xlarge-max { ... }`
- `@include xxlarge-max { ... }`

### Special

- `@include height-up { ... }` - min-height: 1023px

## Project Structure

```
adaptive-css-mixins/
├── src/
│   └── css/
│       ├── base/
│       │   └── variables.scss    # Mixins & breakpoints
│       ├── components/
│       │   └── demo.scss          # Example components
│       └── main.scss              # Entry point
├── index.html
├── main.js
├── vite.config.js
└── package.json
```

## Tech Stack

- **Vite** - Lightning fast build tool
- **SCSS** - CSS preprocessor
- **Autoprefixer** - Automatic vendor prefixes
- **CSSnano** - CSS minification

## Build for Production

```bash
npm run build
```

Output goes to `dist/` folder.

## Why Em Units?

- Better accessibility (respects user's browser font size)
- More precise breakpoints
- Consistent scaling across devices

## Converting Pixels to Em

Use the built-in `em()` function:

```scss
$custom-breakpoint: em(600); // 600px / 16 = 37.5em
```

## License

MIT

## Author

Created with ❤️ for frontend developers

---

⭐ Star this repo if you find it useful!