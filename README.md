# solid-forge
An interactive visual guide to the SOLID principles with code examples and flashcard quizzes.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

---

## What is this?

**solid-forge** is a small interactive learning app built with React that helps developers understand and remember the **SOLID design principles** through:

- **Code examples** - bad vs. good implementations for each principle
- **Flashcard quizzes** - click to reveal answers and test your knowledge
- **Clean dark UI** - each principle has its own color theme
- **Progress bar** - tracks where you are as you go through all 5 principles

---

## The 5 Principles covered

| Letter | Principle | One-liner |
|--------|-----------|-----------|
| **S** | Single Responsibility | One class, one job |
| **O** | Open/Closed | Open for extension, closed for modification |
| **L** | Liskov Substitution | Subtypes must be substitutable for base types |
| **I** | Interface Segregation | No client should depend on unused methods |
| **D** | Dependency Inversion | Depend on abstractions, not concretions |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/yourusername/solid-forge.git
cd solid-forge

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
```

The output will be in the `dist/` folder, ready to deploy anywhere.

---

## Project Structure

```
solid-forge/
├── src/
│   ├── App.jsx        # Main component with all SOLID content
│   ├── main.jsx       # React entry point
│   └── index.css      # Global resets
├── index.html
├── vite.config.js
└── package.json
```

---

## Roadmap

- [ ] Mobile responsive layout
- [ ] Score tracker in quiz mode
- [ ] localStorage progress persistence
- [ ] Randomized final exam mode (all 15 questions mixed)
- [ ] Expand to other principle sets (DRY, KISS, YAGNI, GoF patterns)
- [ ] Dark/light theme toggle

---

## Contributing

Contributions are welcome :) If you want to add more principles, improve examples, or fix anything:

1. Fork the repo
2. Create a branch: `git checkout -b feature/your-idea`
3. Commit your changes: `git commit -m 'Add: your idea'`
4. Push and open a Pull Request

---

## License

MIT — feel free to use this for learning, teaching, or as a template for your own study tools.

---

Built as a personal learning project. If it helped you, consider giving it a ⭐ :)
