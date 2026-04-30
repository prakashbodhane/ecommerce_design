# ShopNow — eCommerce Web App

> A fully responsive, multi-page eCommerce front-end built with pure HTML, CSS (Tailwind CSS), and vanilla JavaScript.

**Author:** Ram Kumaar  
**Date:** April 2026

---

## Table of Contents

- [Overview](#overview)
- [Pages](#pages)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Author](#author)

---

## Overview

ShopNow is a fully functional eCommerce front-end that simulates a real online shopping experience — from browsing products and managing a cart to completing a checkout with Indian localization (states, PIN codes, INR currency).

---

## Pages

| File | Description |
|---|---|
| `index.html` | Homepage — hero banner, featured categories, deals, premium CTA, testimonials |
| `products.html` | Product listing with filters and search |
| `product-detail.html` | Individual product page with image gallery and reviews |
| `cart.html` | Shopping cart with order summary |
| `checkout.html` | Multi-step checkout — Address → Payment → Review → Order Success |
| `account.html` | Login / Registration / User account page |

---

## Features

- **Responsive design** — mobile-first, works across all screen sizes
- **Dark mode** — toggle between light and dark themes
- **Shopping cart** — add/remove items, quantity controls, persistent via `localStorage`
- **Wishlist** — save favourite products
- **Multi-step checkout** — form validation, Indian state dropdown, 6-digit PIN code
- **Payment methods** — Visa, Mastercard, PayPal (inline SVG icons, no external images)
- **Order success screen** — centered confirmation with estimated delivery date
- **Terms & Privacy modals** — inline popups on every page, no external links
- **Indian localization** — INR pricing, Indian states & union territories, phone format, PIN code validation
- **Toast notifications** — success / error / info toasts
- **Shared components** — header and footer injected via `components.js`

---

## Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Page structure |
| [Tailwind CSS](https://tailwindcss.com) (CDN) | Utility-first styling |
| Vanilla JavaScript (ES6+) | Interactivity, cart logic, form validation |
| [Unsplash](https://unsplash.com) | Product & hero images |
| [i.pravatar.cc](https://i.pravatar.cc) | Testimonial avatar images |

No build step, no npm, no framework — open any `.html` file directly in a browser.

---

## Project Structure

```
eCommerce/
├── index.html          # Homepage
├── products.html       # Product listing
├── product-detail.html # Product detail
├── cart.html           # Shopping cart
├── checkout.html       # Checkout flow
├── account.html        # Login / Register
├── components.js       # Shared header & footer (injected via innerHTML)
├── data.js             # Product data, categories, deals
├── script.js           # Cart, Wishlist, Toast, DarkMode utilities
└── README.md           # This file
```

---

## Getting Started

No installation required.

1. Clone or download this repository.
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari).
3. All assets load from CDN — no local server needed.

```bash
# Optional: serve with VS Code Live Server extension
# Right-click index.html → Open with Live Server
```

---

## Author

**Prakash Bodhane**  

