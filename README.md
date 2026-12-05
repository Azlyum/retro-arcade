# Retro Arcade

Retro Arcade is a personal project I started because I wanted to build something more interesting than another dashboard or CRUD application.

The idea is to create a virtual arcade where you can select different arcade machines and play games that I've built from scratch.

It's still a work in progress and something I plan to keep adding to over time.

**Live demo:** https://retro-arcade-kappa.vercel.app/

## The Arcade

Currently, the arcade acts as a central hub where you can select which game you want to play.

Eventually, I'd like to turn it into an actual explorable arcade with multiple rooms, different themes and more playable machines. For now, I'm focusing on building the games themselves.

## Games

### Bug Squash

A simple reflex game where you squash bugs as they appear before they disappear. The aim is to get the highest score possible.

### Pixel Invaders

My own take on Space Invaders, built using the Canvas API.

This is probably the most technically challenging game I've built for the project so far. It includes different enemy types, enemy health and damage states, collisions, power-ups, sound effects and progressive difficulty.

I also built some internal debugging tools to make testing different game mechanics easier without having to play through multiple waves every time.

## How it works

React handles the arcade interface, navigation and transitions, while the Canvas API handles real-time rendering where needed.

I've kept the games separate from each other so I can continue adding new machines without having to rewrite existing games or the arcade itself.

The project was originally built using Create React App but has since been migrated to Vite, along with an updated TypeScript configuration and Vitest for testing.

## Technologies

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Zustand
- Howler.js
- Canvas API
- Vitest
- React Testing Library
- Vercel

## Running locally

```bash
git clone https://github.com/Azlyum/retro-arcade.git
cd retro-arcade
npm install
npm run dev
```

## Testing

Run the automated tests:

```bash
npm run test:run
```

Check for TypeScript errors:

```bash
npm run typecheck
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Future plans

I'd like to eventually make the arcade feel more like an actual arcade rather than just a game selection screen.

The main things I want to work on are adding more games, improving the existing ones and making the arcade itself explorable.

There's no fixed roadmap for this project. It's something I enjoy working on and adding to whenever I have an idea worth trying.
