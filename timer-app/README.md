# React Stopwatch App

A simple and modern stopwatch application built using React and Tailwind CSS.

This project helped me understand:
- React state management
- useEffect
- useRef
- setInterval and clearInterval
- Component re-rendering
- Stopwatch resume logic
- Tailwind CSS styling

---

# Features

- Start stopwatch
- Stop/Pause stopwatch
- Resume stopwatch
- Reset stopwatch
- Real-time millisecond updates
- Responsive dark UI
- Modern Tailwind CSS design

---

# Tech Stack

- React
- JavaScript
- Tailwind CSS
- Vite

---

# Project Structure

```bash
src/
│
├── components/
│   └── StopWatch.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

# How Stopwatch Logic Works

The stopwatch calculates elapsed time using:

```js
Date.now() - startTime
```

Instead of manually increasing time.

## Resume Logic

When stopwatch resumes:

```js
startTimeRef.current = Date.now() - elapsedTime;
```

This preserves old elapsed time and continues timer from previous value instead of restarting.

---

# React Concepts Used

## useState

Used to store:
- running state
- elapsed time

State changes trigger component re-renders.

---

## useRef

Used to store:
- interval ID
- start timestamp

Updating refs does not re-render component.

---

## useEffect

Used to:
- start interval
- stop interval
- clean up intervals

---

# Installation

Clone the repository:

```bash
git clone <your-github-repo-link>
```

Move into project folder:

```bash
cd stopwatch-app
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

---

# UI Preview

Modern dark-themed stopwatch interface with:
- clean layout
- responsive design
- colorful action buttons

---

# Future Improvements

- Lap functionality
- Keyboard shortcuts
- Sound effects
- Local storage support
- Countdown timer
- Theme switcher

---

# Learning Outcome

This project improved my understanding of:
- React rendering cycle
- State vs refs
- Side effects
- Timer logic
- Debugging React applications
- Component structure

---

# Author

Anil Kumar
