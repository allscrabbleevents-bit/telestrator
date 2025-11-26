# Telestrator Live Feedback for Scrabble Commentary

This project provides a **remote telestrator** for live Scrabble commentary. Commentators can draw on a canvas overlay, and the strokes are sent live to producers using a **WebSocket server**, so OBS can display it in real-time.  

## Features

- Pen drawing with selectable color and size  
- Eraser, undo/redo, and clear functions  
- Hotkeys for quick actions (C=clear, E=eraser, 1–5=size, Ctrl/Cmd+Z=undo)  
- Canvas overlay on any screen or blank canvas  
- Live feedback to OBS via `viewer.html`  

## Project Structure


## Setup Instructions

### 1. WebSocket Server

1. Make sure Node.js >= 18 is installed.  
2. Install dependencies:

```bash
npm install
