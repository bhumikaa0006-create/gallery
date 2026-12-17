# React Image Gallery

Ek responsive image gallery application jo React aur Vite ke saath banayi gayi hai. Isme 16 images ki thumbnail grid aur large image preview modal available hai.

## Features

- 4-column responsive image grid
- High-resolution image preview modal
- Previous aur Next image navigation
- Previous/Next thumbnails
- Circular navigation — last image ke baad first aur first se pehle last image open hoti hai
- Close button se preview band karna
- Dark theme UI

## Tech Stack

- React 19
- Vite 8
- JavaScript (ES Modules)
- CSS
- ESLint

## Project Structure

```text
gallery/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── images/
│   │   ├── large/       # Large preview images
│   │   └── small/       # Gallery thumbnails
│   ├── App.jsx          # Gallery aur modal logic
│   ├── App.css
│   ├── index.css        # Main application styles
│   └── main.jsx         # React entry point
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js 20 ya usse newer
- npm

### Installation

1. Project directory mein jaayein:

```bash
cd gallery
```

2. Dependencies install karein:

```bash
npm install
```

3. Development server start karein:

```bash
npm run dev
```

4. Browser mein Vite ke provided local URL ko open karein, usually:

```text
http://localhost:5173
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Development server start karta hai |
| `npm run build` | Production build banata hai |
| `npm run preview` | Production build ko locally preview karta hai |
| `npm run lint` | ESLint errors check karta hai |

## Images Add ya Replace Karna

- Naye thumbnails ko `src/images/small/` mein aur large images ko `src/images/large/` mein place karein.
- Naming convention `simg1.jpg` se `simg16.jpg` aur `img1.jpg` se `img16.jpg` rakhein.
- [src/App.jsx](src/App.jsx) mein corresponding imports aur `images` array entries add/update karein.

## Production Build

```bash
npm run build
```

Build output `dist/` directory mein generate hota hai.
