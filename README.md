# LF Perfumes

A modern, responsive luxury perfume store website built with React and Vite.

## Features

- **Hero Section** - Full-viewport luxury hero with background image and call-to-action
- **Featured Brands** - Grid display of Louis Vuitton, Tom Ford, Valentino, YSL, Dior, Chanel
- **Shop Section** - Product cards with filtering by brand and search functionality
- **About Section** - Brand story and authenticity messaging
- **Contact Section** - Contact form, store details, and map
- **Shopping Cart** - Slide-out cart with add/remove functionality
- **Checkout** - Full checkout flow with Cash on Delivery (COD) only
- **Database** - SQLite database stores orders (server/orders.db)
- **Admin Orders** - View all orders at [/#admin](http://localhost:5173/#admin)
- **Email Notifications** - Order sent to admin (vuniqidaki@gmail.com) + confirmation to customer
- **Responsive Design** - Mobile-first, works on all screen sizes
- **Luxury UI** - Dark/beige palette, elegant typography, smooth animations

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Running the App

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend (for checkout/database):**
```bash
npm run server
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Email Setup (Order Notifications)

1. Copy `.env.example` to `.env`
2. Add your Gmail App Password:
   - Enable 2-Step Verification: [Google Account Security](https://myaccount.google.com/security)
   - Create App Password: [App Passwords](https://myaccount.google.com/apppasswords)
   - Put the 16-character password in `.env` as `EMAIL_PASS`

Orders are emailed to **vuniqidaki@gmail.com** and a confirmation is sent to the customer.

### Build for Production

```bash
npm run build
npm run preview
```

## Tech Stack

- React 18
- Vite 5
- CSS3 (custom properties, Flexbox, Grid)

## Project Structure

```
lfperfume/
├── src/
│   ├── components/     # React components
│   ├── data/           # Product and brand data
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css       # Global styles
├── public/
└── index.html
```
