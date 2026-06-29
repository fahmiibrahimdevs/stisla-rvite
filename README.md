# Stisla React Vite (stisla-rvite)

An open-source admin dashboard template built with **React**, **Vite**, **Bootstrap 4** (Stisla core), and **Tailwind CSS v4**. 
This project is a fast and modern React port of the popular [Stisla](https://github.com/stisla/stisla) Free Bootstrap Admin Template.

![Stisla React Preview](/public/assets/img/stisla-fill.svg)

## 🚀 Features

- **Blazing Fast Development** - Powered by [Vite](https://vitejs.dev/) for instant server start and lightning-fast HMR.
- **Modern & Clean UI** - Beautiful UI components adapted from the original Stisla template.
- **Tailwind CSS + Bootstrap** - Enjoy the robust component library of Bootstrap 4 combined with the modern utility-first flexibility of Tailwind CSS v4.
- **Componentized Layout** - Clean React architecture with modular components (Navbar, Sidebar, Footer, etc.).
- **Responsive Design** - Fully responsive and mobile-friendly layouts.

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/fahmiibrahimdevs/stisla-rvite.git
cd stisla-rvite
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

## 🛠️ Development

1. Run the Vite development server:
```bash
npm run dev
# or
yarn dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to see the dashboard.

2. In a separate terminal, run the Tailwind CLI to watch and compile your CSS:
```bash
npx @tailwindcss/cli -i ./public/assets/css/input.css -o ./public/assets/css/tailwind.css --watch
```

## 🏗️ Build for Production

To build the app for production, run:
```bash
npm run build
# or
yarn build
```
This will generate optimized static files in the `dist` directory.

## 📁 Project Structure

```text
stisla-rvite/
├── public/
│   └── assets/        # Static assets (images, core CSS, js modules)
├── src/
│   ├── components/    # Reusable React components (Layout, Sidebar, Navbar)
│   ├── pages/         # Dashboard pages
│   ├── App.jsx        # Main application component & Routing
│   └── main.jsx       # React entry point
├── package.json
└── vite.config.js
```

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/fahmiibrahimdevs/stisla-rvite/issues).

## 📄 License
This project is licensed under the MIT License. 
Core design and template based on [Stisla](https://github.com/stisla/stisla) created by [Muhamad Nauval Azhar](https://github.com/nauvalazhar).
