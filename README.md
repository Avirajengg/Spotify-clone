# 🎧 Spotify Clone — Web Music Player

A Spotify-inspired music streaming web application built using **HTML, CSS, and JavaScript**. This project recreates Spotify's dark-themed interface and implements core music player functionality, including local audio playback, playlist rendering, playback controls, and responsive navigation.

## ✨ Features

- **🎵 Dynamic Music Library** — Automatically loads songs from a local music directory.
- **▶️ Audio Playback** — Play, pause, skip to the next track, and return to previous tracks.
- **⏱️ Interactive Seek Bar** — Track playback progress and seek to different positions in a song.
- **⌨️ Keyboard Shortcuts**
  - `Space` — Play or pause the current song.
  - `→` — Skip forward 10 seconds.
  - `←` — Skip backward 10 seconds.
- **📱 Responsive UI** — Mobile-friendly layout with a collapsible library menu.
- **🎨 Spotify-Inspired Design** — Dark theme, album cards, hover animations, and a floating music player.
- **📚 Playlist Interaction** — Select songs directly from the library to start playback.
- **🔄 Automatic Track Progression** — Move to the next song when the current track finishes.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and audio player interface |
| CSS3 | Styling, animations, and responsive layouts |
| JavaScript (ES6+) | Playback logic and dynamic DOM manipulation |
| HTML Audio API | Audio playback and progress tracking |
| Fetch API | Retrieving the local music directory listing |
| Google Fonts | Figtree typography |

## 📁 Project Structure

```text
spotify-clone/
├── index.html
├── style.css
├── utility.css
├── script.js
├── logo.svg
├── home.svg
├── search.svg
├── browse.svg
├── play.svg
├── play-2.svg
├── pause.svg
├── previous.svg
├── next.svg
├── music.svg
├── lib.svg
├── add.svg
├── close.svg
├── install.svg
├── lang.svg
└── songs/
    ├── song-1.mp3
    ├── song-2.mp3
    └── ...
```

*The SVG filenames above represent the assets referenced in the HTML and JavaScript. Keep any additional assets used by your project in the repository.*

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd spotify-clone
```

### 2. Add your music files

Create a `songs` directory in the project root and place your MP3 files inside it.

### 3. Run a local server

The project uses JavaScript's Fetch API to retrieve the song directory listing, so it needs to run through a local HTTP server rather than directly opening `index.html`.

For example, if you use the **Live Server** extension in Visual Studio Code:

1. Open the project folder in VS Code.
2. Install the Live Server extension if necessary.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

Ensure the server serves the project root and that the music directory is accessible.

> **Important:** The current JavaScript uses `http://127.0.0.1:5500/songs/` as the music directory URL. Update the URL in `script.js` if your local server uses a different address or port. The current implementation also depends on the server returning a directory listing containing the MP3 files.

### 4. Start listening

Open the application in your browser, select a song from the library, and use the playback controls to enjoy your local music collection.

## 🎮 Controls

| Control | Action |
|---|---|
| Play/Pause button | Toggle playback |
| Previous button | Play the previous track |
| Next button | Play the next track |
| Seek bar | Jump to a different playback position |
| Spacebar | Toggle playback |
| Left Arrow | Seek backward 10 seconds |
| Right Arrow | Seek forward 10 seconds |
| Hamburger menu | Open the music library on mobile |
| Close icon | Close the mobile library |

## 🧠 Key Learning Outcomes

This project provided hands-on experience with:

- DOM selection, manipulation, and event listeners.
- Asynchronous JavaScript using `async`/`await` and `fetch()`.
- Audio playback using the HTML Audio API.
- Handling audio events such as `timeupdate` and `ended`.
- Responsive layouts using CSS Flexbox and media queries.
- Creating interactive components and hover animations.
- Building a multi-component frontend without a JavaScript framework.

## 🔮 Future Improvements

Potential improvements for future versions include:

- [ ] Search and filter songs by title.
- [ ] Display album artwork, artist names, and track metadata.
- [ ] Add shuffle and repeat playback modes.
- [ ] Improve playlist management and song queue functionality.
- [ ] Replace hardcoded server URLs with relative paths or a configurable base URL.
- [ ] Add robust error handling for missing files and failed playback.
- [ ] Improve accessibility and keyboard navigation.
- [ ] Deploy the application with a reliable audio asset hosting solution.

## ⚠️ Limitations

- The current version is designed for local music playback rather than a full cloud-based streaming service.
- Music loading depends on the server's directory-listing behavior.
- User authentication, persistent playlists, and backend services are not implemented in the provided version.
- Music availability depends on the MP3 files supplied locally.

## 📄 License

This project is intended for educational and portfolio purposes. Add a license file to specify the terms under which others may use, modify, or distribute your code.

---

**Built with ❤️ using HTML, CSS, and JavaScript.**

*An independent learning project inspired by Spotify's web player. Not affiliated with or endorsed by Spotify AB.*
