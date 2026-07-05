# Aether - Premium Glassmorphic Music Player

Aether is a premium, modern, fully responsive music player web application designed with inspiration from Spotify, Apple Music, and YouTube Music. Built entirely with **HTML5, CSS3, and Vanilla JavaScript (ES6)**, it incorporates advanced aesthetics like frosted glass glassmorphism, fluid interactive animations, gradient-shifted elements, and glowing transitions.

---

## 🌟 Premium Features

- **Frosted Glassmorphism UI**: Beautiful semi-transparent layers utilizing modern CSS `backdrop-filter: blur()`.
- **Dynamic Theme Switcher**: Full support for both a deep Cyberpunk Dark Theme (default) and a clean Pastel Lilac Light Theme.
- **Double Audio Canvas Visualizers**:
  1. **Hero Visualizer**: A wide bouncing glowing bar audio visualizer embedded within the main featured section.
  2. **Details Wave Visualizer**: A smooth Bezier-curve line visualizer below the active track.
  *Includes an animated fallback visualizer to maintain visual performance in case of browser security CORS limitations on remote media assets.*
- **Interactive Live Lyrics**: Highlighted, auto-scrolled, and fully synchronized lyrics. Users can click on any line of lyrics to jump the playback head directly to that specific timestamp.
- **Custom Playlists (Local Storage)**: Fully operational playlist creator. Add tracks to custom playlists using song options, reorder/remove songs, and persist them across browser sessions.
- **Instant Search**: Real-time filtering across titles, artists, and albums.
- **Premium Preloader**: Elegant spinning rings with gradient fills and loading progress indicators that fade out smoothly once assets load.
- **Responsive Adaptability**:
  - **Desktop (Double Sidebar)**: Sidebar navigation on the left, central tracks viewport, and Now Playing details + lyrics on the right.
  - **Tablet/Mobile (Responsive Stack)**: Collapses sidebars into sliding drawers that trigger via standard buttons or by tapping the track details in the bottom bar.

---

## 🎹 Keyboard Shortcuts

- **Spacebar**: Toggle Play / Pause (focus safe; does not trigger if currently typing in search inputs or naming a playlist).

---

## 📁 Project Structure

```text
Music-Player/
│── index.html              # Main viewport layout, overlays, modal forms
│── style.css               # Flexbox & grid layouts, glassmorphic filters, keyframe loops
│── script.js               # Audio controller engine, synced lyrics engine, canvas visualizers
│── images/                 # Artwork directory containing album cover arts
│   ├── neon_dreams.png
│   ├── midnight_breeze.png
│   ├── golden_hour.png
│   └── starlight_symphony.png
│── lyrics/                 # Track lyrics data directory in JSON format
│   ├── neon_dreams.json
│   ├── midnight_breeze.json
│   ├── golden_hour.json
│   └── starlight_symphony.json
└── README.md               # User documentation & handbook
```

---

## 🚀 How to Run Locally

Since the application uses custom asynchronous `fetch` commands to load synchronized lyrics JSON files and initialize Web Audio contexts, opening `index.html` directly via the `file://` protocol may trigger browser security (CORS) blocks on local files. 

For the full experience, it is recommended to run the app using a local HTTP server.

### Option 1: Live Server (VS Code Extension)
Right-click on `index.html` and select **Open with Live Server**.

### Option 2: Node.js (npx)
In your terminal, run the following command in the project directory:
```bash
npx http-server
```
Then open the provided address (e.g., `http://localhost:8080`) in your browser.

### Option 3: Python
If you have Python installed, run this command in your project directory:
```bash
# Python 3
python -m http.server 8000
```
Then navigate to `http://localhost:8000` in your web browser.
