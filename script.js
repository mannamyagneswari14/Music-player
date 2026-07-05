/* ==========================================================================
   YagZ Music Player - Premium Functionality & Audio Engine (Vanilla JS)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Song Database ---
  const songs = [
    {
      id: "track-1",
      title: "Neon Dreams",
      artist: "YagZ Wave",
      album: "Synthwave Anthology",
      genre: "Synthwave",
      cover: "images/neon_dreams.png",
      lyrics: "lyrics/neon_dreams.json",
      src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
      duration: "1:40",
      addedDate: "2026-07-01",
      colors: { primary: "#00C896", secondary: "#3DB9FF" }, // Emerald, Cyan
      bio: "YagZ Wave is a retro-synth collective blending 80s nostalgia with futuristic soundscapes."
    },
    {
      id: "track-2",
      title: "Midnight Breeze",
      artist: "Lofi Chillroom",
      album: "Rainy Beats",
      genre: "Ambient",
      cover: "images/midnight_breeze.png",
      lyrics: "lyrics/midnight_breeze.json",
      src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
      duration: "1:48",
      addedDate: "2026-07-02",
      colors: { primary: "#3DB9FF", secondary: "#00C896" }, // Cyan, Emerald
      bio: "Lofi Chillroom creates late-night study beats and cozy atmospheric textures for modern focus."
    },
    {
      id: "track-3",
      title: "Golden Hour",
      artist: "Wildflower Duo",
      album: "Meadow Echoes",
      genre: "Folk",
      cover: "images/golden_hour.png",
      lyrics: "lyrics/golden_hour.json",
      src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
      duration: "1:44",
      addedDate: "2026-07-03",
      colors: { primary: "#00C896", secondary: "#00b8e6" }, // Emerald, Darker Cyan
      bio: "Wildflower Duo features raw acoustic arrangements layered with ethereal woodland vocal harmonies."
    },
    {
      id: "track-4",
      title: "Starlight Symphony",
      artist: "Celestial Philharmonic",
      album: "Cosmos & Strings",
      genre: "Classical",
      cover: "images/starlight_symphony.png",
      lyrics: "lyrics/starlight_symphony.json",
      src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
      duration: "2:20",
      addedDate: "2026-07-04",
      colors: { primary: "#3DB9FF", secondary: "#00e699" }, // Cyan, Light Mint
      bio: "Celestial Philharmonic fuses majestic symphonic string arrangements with space-ambient synthesizers."
    },

    // ——— Telugu Hits Collection ———
    {
      id: "track-5",
      title: "Naatu Naatu",
      artist: "Rahul Sipligunj & Kaala Bhairava",
      album: "RRR (Original Soundtrack)",
      genre: "Telugu",
      cover: "images/naatu_naatu.png",
      lyrics: "lyrics/naatu_naatu.json",
      src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      duration: "3:48",
      addedDate: "2026-07-05",
      colors: { primary: "#00C896", secondary: "#3DB9FF" },
      bio: "Rahul Sipligunj & Kaala Bhairava delivered the Oscar-winning blockbuster dance anthem from SS Rajamouli's RRR."
    },
    {
      id: "track-6",
      title: "Butta Bomma",
      artist: "Armaan Malik",
      album: "Ala Vaikunthapurramuloo (OST)",
      genre: "Telugu",
      cover: "images/butta_bomma.png",
      lyrics: "lyrics/butta_bomma.json",
      src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
      duration: "3:15",
      addedDate: "2026-07-05",
      colors: { primary: "#00C896", secondary: "#00b8e6" },
      bio: "Armaan Malik's velvety voice brings this dreamy romantic melody to life — one of Telugu cinema's most beloved love songs."
    },
    {
      id: "track-7",
      title: "Samajavaragamana",
      artist: "Sid Sriram",
      album: "Ala Vaikunthapurramuloo (OST)",
      genre: "Telugu",
      cover: "images/samajavaragamana.png",
      lyrics: "lyrics/samajavaragamana.json",
      src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      duration: "4:12",
      addedDate: "2026-07-05",
      colors: { primary: "#3DB9FF", secondary: "#00C896" },
      bio: "Sid Sriram's soul-stirring rendition of this classical composition became a phenomenal sensation in Telugu music."
    },
    {
      id: "track-8",
      title: "Oo Antava",
      artist: "Indravathi Chauhan",
      album: "Pushpa: The Rise (OST)",
      genre: "Telugu",
      cover: "images/oo_antava.png",
      lyrics: "lyrics/oo_antava.json",
      src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
      duration: "3:28",
      addedDate: "2026-07-05",
      colors: { primary: "#00C896", secondary: "#3DB9FF" },
      bio: "Indravathi Chauhan's powerful vocals made this Pushpa chart-topper a nationwide fever — raw energy and bold rhythm."
    },
    {
      id: "track-9",
      title: "Ramuloo Ramulaa",
      artist: "Anurag Kulkarni & Mangli",
      album: "Ala Vaikunthapurramuloo (OST)",
      genre: "Telugu",
      cover: "images/ramuloo_ramulaa.png",
      lyrics: "lyrics/ramuloo_ramulaa.json",
      src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
      duration: "3:52",
      addedDate: "2026-07-05",
      colors: { primary: "#3DB9FF", secondary: "#00e699" },
      bio: "Anurag Kulkarni and Mangli's jubilant folk-fusion track became the ultimate Telugu party anthem of 2020."
    },
    {
      id: "track-10",
      title: "Seeti Maar",
      artist: "Deepika & Rahul Nambiar",
      album: "DJ - Duvvada Jagannadham (OST)",
      genre: "Telugu",
      cover: "images/seeti_maar.png",
      lyrics: "lyrics/seeti_maar.json",
      src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
      duration: "3:05",
      addedDate: "2026-07-05",
      colors: { primary: "#00C896", secondary: "#3DB9FF" },
      bio: "Deepika and Rahul Nambiar's high-octane number from DJ set every dancefloor on fire with its infectious hook."
    },
    {
      id: "track-11",
      title: "Inkem Inkem Kaavaali",
      artist: "Sid Sriram",
      album: "Geetha Govindam (OST)",
      genre: "Telugu",
      cover: "images/inkem_inkem.png",
      lyrics: "lyrics/inkem_inkem.json",
      src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3",
      duration: "3:38",
      addedDate: "2026-07-05",
      colors: { primary: "#3DB9FF", secondary: "#00C896" },
      bio: "Sid Sriram's emotional debut in Telugu cinema created an instant classic — a tender love song that touched millions of hearts."
    }
  ];


  // --- 2. Application State ---
  let state = {
    currentTrackIndex: 0,
    isPlaying: false,
    isShuffle: false,
    isRepeat: false, // false = loop playlist, true = repeat current track
    likedSongs: JSON.parse(localStorage.getItem("likedSongs")) || [],
    playlists: JSON.parse(localStorage.getItem("playlists")) || {},
    recentlyPlayed: JSON.parse(localStorage.getItem("recentlyPlayed")) || [],
    currentView: "home",
    activePlaylistId: null,
    lyrics: [],
    currentLyricLineIndex: -1,
    audioInitialized: false,
    visualizerMode: localStorage.getItem("vizMode") || "bars", // bars, circle, pulse, wave
    playbackRate: 1.0,
    queue: [], // Playback Queue
    activeFilterGenre: null,
    activeFilterAlbum: null,
    activeFilterArtist: null
  };

  // --- Universal SVG Thumbnail (declared here so it's available before renderAllViews()) ---
  const THUMB_SVG = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" class="song-thumb-svg">
      <defs>
        <linearGradient id="tg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0B1E30"/>
          <stop offset="100%" stop-color="#0B2A2A"/>
        </linearGradient>
        <linearGradient id="wg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#00CFFF" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="#00D4A3" stop-opacity="0.6"/>
        </linearGradient>
        <linearGradient id="wg2" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#00D4A3" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="#00CFFF" stop-opacity="0.3"/>
        </linearGradient>
      </defs>
      <rect width="60" height="60" rx="12" fill="url(#tg)"/>
      <path d="M4 38 Q10 30 16 38 Q22 46 28 38 Q34 30 40 38 Q46 46 52 38 Q55 34 58 38" stroke="url(#wg)" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M4 44 Q10 36 16 44 Q22 52 28 44 Q34 36 40 44 Q46 52 52 44 Q55 40 58 44" stroke="url(#wg2)" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.7"/>
      <path d="M4 32 Q10 24 16 32 Q22 40 28 32 Q34 24 40 32 Q46 40 52 32 Q55 28 58 32" stroke="url(#wg)" stroke-width="1" fill="none" stroke-linecap="round" opacity="0.4"/>
      <g transform="translate(17, 8)" opacity="0.9">
        <rect x="10" y="0" width="2" height="12" rx="1" fill="#00CFFF"/>
        <rect x="10" y="0" width="8" height="2" rx="1" fill="#00CFFF"/>
        <ellipse cx="8" cy="13" rx="4" ry="2.5" fill="#00D4A3"/>
        <rect x="18" y="4" width="2" height="10" rx="1" fill="#00CFFF" opacity="0.7"/>
        <ellipse cx="16" cy="15" rx="3.5" ry="2.2" fill="#00D4A3" opacity="0.7"/>
      </g>
      <circle cx="48" cy="12" r="3" fill="#00CFFF" opacity="0.4"/>
      <circle cx="48" cy="12" r="1.5" fill="#00CFFF" opacity="0.8"/>
    </svg>
  `;

  // --- 3. DOM Elements Cache ---
  const audio = document.getElementById("audio-player");
  const preloader = document.getElementById("preloader");
  
  // Sidebar elements
  const sidebar = document.getElementById("sidebar");
  const mobileToggle = document.getElementById("mobile-toggle");
  const sidebarPlaylists = document.getElementById("sidebar-playlists");
  const createPlaylistBtn = document.getElementById("create-playlist-btn");
  const themeToggle = document.getElementById("theme-toggle");
  const desktopThemeToggle = document.getElementById("desktop-theme-toggle");
  
  // Search
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");
  
  // View Panels
  const viewPanels = document.querySelectorAll(".view-panel");
  const homeView = document.getElementById("home-view");
  const browseView = document.getElementById("browse-view");
  const libraryView = document.getElementById("library-view");
  const albumsView = document.getElementById("albums-view");
  const artistsView = document.getElementById("artists-view");
  const favoritesView = document.getElementById("favorites-view");
  const playlistView = document.getElementById("playlist-view");
  const recentlyPlayedView = document.getElementById("recently-played-view");
  const settingsView = document.getElementById("settings-view");
  
  // Grid/List Containers
  const mainMusicGrid = document.getElementById("main-music-grid");
  const libraryMusicGrid = document.getElementById("library-music-grid");
  const albumsGrid = document.getElementById("albums-grid");
  const artistsGrid = document.getElementById("artists-grid");
  const likedMusicGrid = document.getElementById("liked-music-grid");
  const playlistMusicGrid = document.getElementById("playlist-music-grid");
  const recentMusicGrid = document.getElementById("recent-music-grid");
  const genreGrid = document.getElementById("genre-grid");
  
  // Playlist views details
  const likedSongsCount = document.getElementById("liked-songs-count");
  const likedEmptyState = document.getElementById("liked-empty");
  const playlistEmptyState = document.getElementById("playlist-empty");
  const recentEmptyState = document.getElementById("recent-empty");
  const playlistTitleDisplay = document.getElementById("playlist-title-display");
  const playlistMetaDisplay = document.getElementById("playlist-meta-display");
  const deletePlaylistBtn = document.getElementById("delete-playlist-btn");
  const renamePlaylistBtn = document.getElementById("rename-playlist-btn");
  
  // Settings View selectors
  const settingsThemeSelect = document.getElementById("settings-theme-select");
  const settingsFftSelect = document.getElementById("settings-fft-select");
  const settingsQualitySelect = document.getElementById("settings-quality-select");
  const settingsVizSelect = document.getElementById("settings-viz-select");
  const settingsClearBtn = document.getElementById("settings-clear-btn");
  
  // Library view stats
  const statsTotalTracks = document.getElementById("stats-total-tracks");
  const statsTotalPlaylists = document.getElementById("stats-total-playlists");
  const statsTotalFavorites = document.getElementById("stats-total-favorites");

  // Right Panel / Now Playing Sidebar
  const rightPanel = document.getElementById("right-panel");
  const closeRightPanelBtn = document.getElementById("close-right-panel");
  const lyricsToggleBtn = document.getElementById("lyrics-toggle-btn");
  const detailAlbumArt = document.getElementById("detail-album-art");
  const vinylRecord = document.getElementById("vinyl-record");
  const detailTitle = document.getElementById("detail-title");
  const detailArtist = document.getElementById("detail-artist");
  const lyricsBody = document.getElementById("lyrics-body");
  
  const queueTracksList = document.getElementById("queue-tracks-list");
  const queueLengthBadge = document.getElementById("queue-length-badge");
  const recommendTracksList = document.getElementById("recommend-tracks-list");
  const creditsAlbumName = document.getElementById("credits-album-name");
  const creditsGenreName = document.getElementById("credits-genre-name");
  const creditsArtistBio = document.getElementById("credits-artist-bio");

  // Player Bar Elements
  const playerAlbumArt = document.getElementById("player-album-art");
  const playerTitle = document.getElementById("player-title");
  const playerArtist = document.getElementById("player-artist");
  const playerLikeBtn = document.getElementById("player-like-btn");
  const playerTrackInfo = document.querySelector(".player-track-info");

  // Playback Buttons
  const playBtn = document.getElementById("play-btn");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const shuffleBtn = document.getElementById("shuffle-btn");
  const repeatBtn = document.getElementById("repeat-btn");
  
  // Speed selector
  const speedToggleBtn = document.getElementById("speed-toggle-btn");
  const speedDropdown = document.getElementById("speed-dropdown");
  
  // Timeline Slider
  const progressContainer = document.getElementById("progress-container");
  const progressBar = document.getElementById("progress-bar");
  const currentTimeLabel = document.getElementById("current-time");
  const totalDurationLabel = document.getElementById("total-duration");
  
  // Volume Slider
  const volumeContainer = document.getElementById("volume-container");
  const volumeBar = document.getElementById("volume-bar");
  const volumeMuteBtn = document.getElementById("volume-mute-btn");
  const volumeIcon = document.getElementById("volume-icon");

  // Fullscreen
  const fullscreenBtn = document.getElementById("fullscreen-btn");

  // Modals & Context Menus
  const playlistModal = document.getElementById("playlist-modal");
  const playlistModalTitle = document.getElementById("playlist-modal-title");
  const playlistModalSubmit = document.getElementById("playlist-modal-submit");
  const playlistForm = document.getElementById("playlist-form");
  const playlistNameInput = document.getElementById("playlist-name");
  const modalCancelBtn = document.getElementById("modal-cancel-btn");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  
  const trackDropdown = document.getElementById("track-dropdown");
  const dropPlay = document.getElementById("drop-play");
  const dropLike = document.getElementById("drop-like");
  const dropQueue = document.getElementById("drop-queue");
  const dropMoveUp = document.getElementById("drop-move-up");
  const dropMoveDown = document.getElementById("drop-move-down");
  const dropRemovePlaylist = document.getElementById("drop-remove-playlist");
  const dropPlaylistsSubmenu = document.getElementById("drop-playlists-submenu");
  let dropdownTargetTrackId = null;
  let isEditingPlaylist = false;
  let editingPlaylistId = null;

  // Hero Card Play Buttons
  const heroPlayBtn = document.getElementById("hero-play-btn");
  const heroLikeBtn = document.getElementById("hero-like-btn");
  const heroShareBtn = document.getElementById("hero-share-btn");

  // Canvas details
  const heroCanvas = document.getElementById("hero-visualizer");
  const detailCanvas = document.getElementById("detail-visualizer");
  let audioContext = null;
  let analyser = null;
  let audioSource = null;
  let animationId = null;

  // Toast Container
  const toastContainer = document.getElementById("toast-container");

  // --- 4. Toast Notifications System ---
  function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast toast-${type} glass-card`;
    
    let iconName = "info";
    if (type === "success") iconName = "check-circle";
    if (type === "warning") iconName = "alert-triangle";
    
    toast.innerHTML = `
      <i data-lucide="${iconName}"></i>
      <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    lucide.createIcons();
    
    // Auto remove after animation completes
    setTimeout(() => {
      toast.remove();
    }, 3400); // sync with animation timing in css
  }

  // --- 5. Initializations ---
  
  // Theme initialization — syncThemeUI called after it's defined below
  const savedTheme = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  // Note: syncThemeUI(savedTheme) called after function definition at line ~430

  // Setup initial views
  renderAllViews();
  loadTrack(state.currentTrackIndex, false);

  // Preloader fadeout — use direct timeout, not window.load (may already have fired)
  function hidePreloader() {
    if (preloader) {
      preloader.classList.add("fade-out");
      setTimeout(() => { preloader.style.display = "none"; }, 700);
    }
  }
  // Hide after 1.2s regardless
  setTimeout(hidePreloader, 1200);
  // Also hook window.load as backup in case page is still loading
  if (document.readyState === 'complete') {
    hidePreloader();
  } else {
    window.addEventListener("load", () => setTimeout(hidePreloader, 800));
  }

  // --- 6. Dynamic Background Accent Lights ---
  function updateDynamicColors(song) {
    if (!song || !song.colors) return;
    
    const root = document.documentElement;
    root.style.setProperty("--accent-primary", song.colors.primary);
    root.style.setProperty("--accent-secondary", song.colors.secondary);
    
    // Helper colors for shadow glows
    // Parse hex colors to RGB values
    const hexToRgb = (hex) => {
      const match = hex.replace(/^#?([a-f\d])([a-f\d])([a-f\d])$/i, (m, r, g, b) => r + r + g + g + b + b)
                       .substring(1).match(/.{2}/g);
      return match ? match.map(x => parseInt(x, 16)).join(", ") : "0, 200, 150";
    };
    
    root.style.setProperty("--accent-rgb", hexToRgb(song.colors.primary));
    root.style.setProperty("--accent-secondary-rgb", hexToRgb(song.colors.secondary));
  }

  // --- 7. Theme Control ---
  function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    
    syncThemeUI(newTheme);
    showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode`, "info");
  }

  function syncThemeUI(theme) {
    const darkIcons = document.querySelectorAll(".dark-icon");
    const lightIcons = document.querySelectorAll(".light-icon");
    const textSpans = themeToggle.querySelectorAll("span");
    
    if (theme === "light") {
      darkIcons.forEach(i => i.classList.add("hidden"));
      lightIcons.forEach(i => i.classList.remove("hidden"));
      textSpans.forEach(s => s.textContent = "Light Mode");
      if (settingsThemeSelect) settingsThemeSelect.value = "light";
    } else {
      darkIcons.forEach(i => i.classList.remove("hidden"));
      lightIcons.forEach(i => i.classList.add("hidden"));
      textSpans.forEach(s => s.textContent = "Dark Mode");
      if (settingsThemeSelect) settingsThemeSelect.value = "dark";
    }
  }

  // Now call syncThemeUI after it's defined
  syncThemeUI(savedTheme);

  themeToggle.addEventListener("click", toggleTheme);
  desktopThemeToggle.addEventListener("click", toggleTheme);
  
  if (settingsThemeSelect) {
    settingsThemeSelect.addEventListener("change", (e) => {
      const currentTheme = document.documentElement.getAttribute("data-theme");
      if (currentTheme !== e.target.value) {
        toggleTheme();
      }
    });
  }

  // --- 8. View Navigation Manager ---
  function switchView(viewId, playlistId = null) {
    state.currentView = viewId;
    state.activePlaylistId = playlistId;

    viewPanels.forEach(panel => {
      panel.classList.remove("active-view");
    });

    // Remove active status from sidebar navigation
    document.querySelectorAll(".menu-item").forEach(item => {
      item.classList.remove("active");
    });
    document.querySelectorAll(".playlist-item").forEach(item => {
      item.classList.remove("active");
    });

    // Update active nav marker
    const navItem = document.querySelector(`.menu-item[data-target="${viewId}"]`);
    if (navItem) {
      navItem.classList.add("active");
    }

    // Load active panel display viewports
    if (viewId === "home") {
      homeView.classList.add("active-view");
      renderMainTracksGrid();
    } else if (viewId === "browse") {
      browseView.classList.add("active-view");
      renderBrowseView();
    } else if (viewId === "library") {
      libraryView.classList.add("active-view");
      renderLibraryView();
    } else if (viewId === "albums") {
      albumsView.classList.add("active-view");
      renderAlbumsView();
    } else if (viewId === "artists") {
      artistsView.classList.add("active-view");
      renderArtistsView();
    } else if (viewId === "favorites") {
      favoritesView.classList.add("active-view");
      renderFavoritesView();
    } else if (viewId === "recently-played") {
      recentlyPlayedView.classList.add("active-view");
      renderRecentlyPlayedView();
    } else if (viewId === "playlist" && playlistId) {
      playlistView.classList.add("active-view");
      const sidebarItem = document.querySelector(`.playlist-item[data-id="${playlistId}"]`);
      if (sidebarItem) sidebarItem.classList.add("active");
      renderPlaylistView(playlistId);
    } else if (viewId === "settings") {
      settingsView.classList.add("active-view");
    }
    
    // Auto-scroll main window back to top on view changes
    document.querySelector(".main-content").scrollTop = 0;
    
    // Collapse mobile sidebar
    if (window.innerWidth <= 768) {
      sidebar.classList.remove("active");
    }
  }

  // Hook sidebar navigation links
  document.querySelectorAll(".menu-item").forEach(item => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      // Reset filter constraints
      state.activeFilterGenre = null;
      state.activeFilterAlbum = null;
      state.activeFilterArtist = null;
      
      const target = item.getAttribute("data-target");
      switchView(target);
    });
  });

  window.app = { switchView };

  // --- 9. Song Glass Cards Rendering ---
  // (THUMB_SVG is declared above, before renderAllViews(), to avoid temporal dead zone error)

  function createSongCard(song, index, listContext = 'main') {
    const isLiked = state.likedSongs.includes(song.id);
    const isCurrent = songs[state.currentTrackIndex].id === song.id;

    const card = document.createElement("div");
    card.className = `song-glass-card ${isCurrent ? 'active-card' : ''}`;
    card.setAttribute("data-id", song.id);
    card.setAttribute("data-index", index);

    card.innerHTML = `
      <div class="card-artwork-wrapper">
        ${THUMB_SVG}
        <div class="card-overlay">
          <button class="card-play-btn" title="Play">
            <i data-lucide="${isCurrent && state.isPlaying ? 'pause' : 'play'}"></i>
          </button>
        </div>
      </div>
      <div class="card-details">
        <span class="card-title">${song.title}</span>
        <span class="card-artist">${song.artist}</span>
      </div>
      <div class="card-bottom-row">
        <span class="card-duration">${song.duration}</span>
        <div class="card-actions">
          <button class="card-like-btn ${isLiked ? 'liked' : ''}" title="${isLiked ? 'Unlike' : 'Like'}">
            <i data-lucide="heart" ${isLiked ? 'fill="currentColor"' : ''}></i>
          </button>
          <button class="card-opt-btn" title="Options">
            <i data-lucide="more-vertical"></i>
          </button>
        </div>
      </div>
    `;

    // Play button click handler
    card.querySelector(".card-play-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      const globalIdx = songs.findIndex(s => s.id === song.id);
      if (isCurrent) {
        togglePlay();
      } else {
        loadTrack(globalIdx);
      }
    });

    // Full Card click loads details
    card.addEventListener("click", (e) => {
      if (e.target.closest(".card-actions") || e.target.closest(".card-play-btn")) return;
      const globalIdx = songs.findIndex(s => s.id === song.id);
      loadTrack(globalIdx);
    });

    // Like button handler
    card.querySelector(".card-like-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      toggleLikeSong(song.id);
    });

    // Options dropdown trigger
    card.querySelector(".card-opt-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      showContextMenu(e, song.id, listContext);
    });

    return card;
  }


  // Render song lists for views
  function renderMainTracksGrid() {
    mainMusicGrid.innerHTML = "";
    
    // Filter logic if any genre/artist filters active
    let filteredSongs = songs;
    if (state.activeFilterGenre) {
      filteredSongs = songs.filter(s => s.genre === state.activeFilterGenre);
      document.getElementById("track-count-badge").textContent = `${state.activeFilterGenre} | ${filteredSongs.length} Tracks`;
    } else if (state.activeFilterAlbum) {
      filteredSongs = songs.filter(s => s.album === state.activeFilterAlbum);
      document.getElementById("track-count-badge").textContent = `${state.activeFilterAlbum} | ${filteredSongs.length} Tracks`;
    } else if (state.activeFilterArtist) {
      filteredSongs = songs.filter(s => s.artist === state.activeFilterArtist);
      document.getElementById("track-count-badge").textContent = `${state.activeFilterArtist} | ${filteredSongs.length} Tracks`;
    } else {
      document.getElementById("track-count-badge").textContent = `${songs.length} Tracks Available`;
    }

    filteredSongs.forEach((song, idx) => {
      mainMusicGrid.appendChild(createSongCard(song, idx, 'main'));
    });
    
    lucide.createIcons();
  }

  function renderLibraryView() {
    libraryMusicGrid.innerHTML = "";
    songs.forEach((song, idx) => {
      libraryMusicGrid.appendChild(createSongCard(song, idx, 'library'));
    });
    
    // Render Stats
    statsTotalTracks.textContent = songs.length;
    statsTotalPlaylists.textContent = Object.keys(state.playlists).length;
    statsTotalFavorites.textContent = state.likedSongs.length;
    
    lucide.createIcons();
  }

  function renderFavoritesView() {
    likedMusicGrid.innerHTML = "";
    const liked = songs.filter(s => state.likedSongs.includes(s.id));
    likedSongsCount.textContent = `${liked.length} song${liked.length !== 1 ? 's' : ''}`;
    
    if (liked.length === 0) {
      likedEmptyState.classList.remove("hidden");
    } else {
      likedEmptyState.classList.add("hidden");
      liked.forEach((song, idx) => {
        likedMusicGrid.appendChild(createSongCard(song, idx, 'favorites'));
      });
    }
    lucide.createIcons();
  }

  function renderRecentlyPlayedView() {
    recentMusicGrid.innerHTML = "";
    
    const recentSongs = state.recentlyPlayed.map(id => songs.find(s => s.id === id)).filter(Boolean);
    
    if (recentSongs.length === 0) {
      recentEmptyState.classList.remove("hidden");
    } else {
      recentEmptyState.classList.add("hidden");
      recentSongs.forEach((song, idx) => {
        recentMusicGrid.appendChild(createSongCard(song, idx, 'recently-played'));
      });
    }
    lucide.createIcons();
  }

  function renderPlaylistView(playlistId) {
    playlistMusicGrid.innerHTML = "";
    const playlist = state.playlists[playlistId];
    if (!playlist) return;
    
    playlistTitleDisplay.textContent = playlist.name;
    const plistSongs = songs.filter(s => playlist.tracks.includes(s.id));
    playlistMetaDisplay.textContent = `${plistSongs.length} track${plistSongs.length !== 1 ? 's' : ''}`;
    
    if (plistSongs.length === 0) {
      playlistEmptyState.classList.remove("hidden");
    } else {
      playlistEmptyState.classList.add("hidden");
      
      // We map the elements to maintain index based on playlist's track indices
      playlist.tracks.forEach((trackId, idx) => {
        const song = songs.find(s => s.id === trackId);
        if (song) {
          playlistMusicGrid.appendChild(createSongCard(song, idx, 'playlist'));
        }
      });
    }
    lucide.createIcons();
  }

  function renderBrowseView() {
    genreGrid.innerHTML = "";
    const genres = [...new Set(songs.map(s => s.genre))];
    
    genres.forEach(genre => {
      const card = document.createElement("div");
      card.className = "genre-node-card glass-card";
      const count = songs.filter(s => s.genre === genre).length;
      
      card.innerHTML = `
        <div class="genre-node-glow"></div>
        <span class="genre-title">${genre}</span>
        <span class="genre-tracks-indicator">${count} audio stream${count !== 1 ? 's' : ''}</span>
      `;
      
      card.addEventListener("click", () => {
        state.activeFilterGenre = genre;
        state.activeFilterAlbum = null;
        state.activeFilterArtist = null;
        switchView("home");
      });
      
      genreGrid.appendChild(card);
    });
  }

  function renderAlbumsView() {
    albumsGrid.innerHTML = "";
    const albumTitles = [...new Set(songs.map(s => s.album))];
    
    albumTitles.forEach(title => {
      const representative = songs.find(s => s.album === title);
      const card = document.createElement("div");
      card.className = "song-glass-card";
      
      card.innerHTML = `
        <div class="card-artwork-wrapper">
          <img src="${representative.cover}" alt="${title}" class="card-artwork">
        </div>
        <div class="card-details">
          <span class="card-title">${title}</span>
          <span class="card-artist">${representative.artist}</span>
        </div>
      `;
      
      card.addEventListener("click", () => {
        state.activeFilterAlbum = title;
        state.activeFilterGenre = null;
        state.activeFilterArtist = null;
        switchView("home");
      });
      
      albumsGrid.appendChild(card);
    });
  }

  function renderArtistsView() {
    artistsGrid.innerHTML = "";
    const artistNames = [...new Set(songs.map(s => s.artist))];
    
    artistNames.forEach(name => {
      const representative = songs.find(s => s.artist === name);
      const card = document.createElement("div");
      card.className = "artist-bio-card glass-card";
      
      card.innerHTML = `
        <div class="artist-avatar-wrapper">
          <img src="${representative.cover}" class="artist-avatar">
        </div>
        <span class="artist-name">${name}</span>
        <span class="artist-bio-text">${representative.bio || 'Waveform architect creating ambient nodes.'}</span>
      `;
      
      card.addEventListener("click", () => {
        state.activeFilterArtist = name;
        state.activeFilterGenre = null;
        state.activeFilterAlbum = null;
        switchView("home");
      });
      
      artistsGrid.appendChild(card);
    });
  }

  function renderAllViews() {
    renderMainTracksGrid();
    renderPlaylists();
    renderBrowseView();
    renderLibraryView();
    renderAlbumsView();
    renderArtistsView();
  }

  // Highlight currently active song card globally across all view containers
  function syncActiveCardHighlight() {
    const currentSong = songs[state.currentTrackIndex];
    document.querySelectorAll(".song-glass-card").forEach(card => {
      const id = card.getAttribute("data-id");
      const playIcon = card.querySelector(".card-play-btn i");
      
      if (id === currentSong.id) {
        card.classList.add("active-card");
        if (playIcon) {
          playIcon.setAttribute("data-lucide", state.isPlaying ? "pause" : "play");
        }
      } else {
        card.classList.remove("active-card");
        if (playIcon) {
          playIcon.setAttribute("data-lucide", "play");
        }
      }
    });
    lucide.createIcons();
  }

  // --- 10. Playback Control Engine ---
  
  function initAudioContext() {
    if (state.audioInitialized) return;
    
    try {
      window.AudioContext = window.AudioContext || window.webkitAudioContext;
      audioContext = new AudioContext();
      analyser = audioContext.createAnalyser();
      
      // FFT size configured from Settings
      const fftVal = parseInt(settingsFftSelect?.value || "256");
      analyser.fftSize = fftVal;
      
      audioSource = audioContext.createMediaElementSource(audio);
      audioSource.connect(analyser);
      analyser.connect(audioContext.destination);
      
      state.audioInitialized = true;
      setupVisualizerLoop();
    } catch (e) {
      console.warn("Web Audio API blocked or not supported on browser context. Rendering Mock Visualizers.");
      state.audioInitialized = false;
      setupVisualizerLoop(); // Fallback Mock loop
    }
  }

  function loadTrack(index, autoPlay = true) {
    if (index < 0 || index >= songs.length) return;
    
    state.currentTrackIndex = index;
    const song = songs[index];
    
    audio.src = song.src;
    audio.playbackRate = state.playbackRate;
    audio.load();

    // Update bottom player details
    // (playerAlbumArt is now a consistent SVG thumbnail — no src update needed)
    playerTitle.textContent = song.title;
    playerArtist.textContent = song.artist;

    // Update right panel detail cover art details
    // (detailAlbumArt is now a consistent SVG thumbnail — no src update needed)
    detailTitle.textContent = song.title;
    detailArtist.textContent = song.artist;
    
    // Update Hero dashboard player card details
    const heroAlbumArtwork = document.getElementById("hero-album-artwork");
    const heroGenreTag = document.getElementById("hero-genre-tag");
    const heroTitle = document.getElementById("hero-title");
    const heroArtist = document.getElementById("hero-artist");
    const heroAlbum = document.getElementById("hero-album");
    
    if (heroAlbumArtwork) heroAlbumArtwork.src = song.cover;
    if (heroGenreTag) heroGenreTag.textContent = song.genre;
    if (heroTitle) heroTitle.textContent = song.title;
    if (heroArtist) heroArtist.textContent = song.artist;
    if (heroAlbum) heroAlbum.innerHTML = `<i data-lucide="disc" class="inline-icon"></i> ${song.album}`;

    // Update liked button configurations
    const isLiked = state.likedSongs.includes(song.id);
    const likeIcon = playerLikeBtn.querySelector("i") || playerLikeBtn.querySelector("svg");
    
    if (isLiked) {
      playerLikeBtn.classList.add("liked");
      if (likeIcon) likeIcon.setAttribute("fill", "currentColor");
      heroLikeBtn.innerHTML = `<i data-lucide="heart" fill="currentColor"></i> Liked`;
    } else {
      playerLikeBtn.classList.remove("liked");
      if (likeIcon) likeIcon.removeAttribute("fill");
      heroLikeBtn.innerHTML = `<i data-lucide="heart"></i> Like Track`;
    }

    // Refresh dynamic accents colors
    updateDynamicColors(song);
    
    // Load metadata panel notes details
    creditsAlbumName.textContent = song.album;
    creditsGenreName.textContent = song.genre;
    creditsArtistBio.textContent = song.bio || "Electronic sound architect sketching waveforms.";
    
    // Load lyrics timeline
    fetchLyrics(song.lyrics);
    
    // Add to Recently Played timeline history list
    logRecentlyPlayed(song.id);
    
    // Sync Card highlighting across views
    syncActiveCardHighlight();
    
    // Re-render sub-panels: queue and recommendations
    renderQueue();
    renderRecommendations();

    lucide.createIcons();

    if (autoPlay) {
      playTrack();
    }
  }

  function playTrack() {
    initAudioContext();
    if (audioContext && audioContext.state === "suspended") {
      audioContext.resume();
    }

    audio.play().then(() => {
      state.isPlaying = true;
      document.querySelector(".app-container").classList.add("is-playing");
      
      // Update play icon triggers
      playBtn.querySelector(".play-icon").classList.add("hidden");
      playBtn.querySelector(".pause-icon").classList.remove("hidden");
      heroPlayBtn.innerHTML = `<i data-lucide="pause-circle"></i> Pause`;
      
      syncActiveCardHighlight();
    }).catch(err => {
      console.warn("Playback prevented by browser: ", err);
    });
  }

  function pauseTrack() {
    audio.pause();
    state.isPlaying = false;
    document.querySelector(".app-container").classList.remove("is-playing");
    
    playBtn.querySelector(".play-icon").classList.remove("hidden");
    playBtn.querySelector(".pause-icon").classList.add("hidden");
    heroPlayBtn.innerHTML = `<i data-lucide="play-circle"></i> Play Now`;
    
    syncActiveCardHighlight();
  }

  function togglePlay() {
    if (state.isPlaying) {
      pauseTrack();
    } else {
      playTrack();
    }
  }

  function nextTrack() {
    if (state.queue.length > 0) {
      const nextSong = state.queue.shift();
      const globalIdx = songs.findIndex(s => s.id === nextSong.id);
      loadTrack(globalIdx);
      renderQueue();
      showToast(`Playing next from Queue: ${nextSong.title}`, "info");
      return;
    }

    if (state.isShuffle) {
      let randIdx;
      do {
        randIdx = Math.floor(Math.random() * songs.length);
      } while (randIdx === state.currentTrackIndex && songs.length > 1);
      loadTrack(randIdx);
    } else {
      let nextIdx = state.currentTrackIndex + 1;
      if (nextIdx >= songs.length) {
        nextIdx = 0; // wrap back
      }
      loadTrack(nextIdx);
    }
  }

  function prevTrack() {
    // If track is beyond 3 seconds, restart it
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
    } else {
      let prevIdx = state.currentTrackIndex - 1;
      if (prevIdx < 0) {
        prevIdx = songs.length - 1; // wrap back
      }
      loadTrack(prevIdx);
    }
  }

  // Playback action bindings
  playBtn.addEventListener("click", togglePlay);
  prevBtn.addEventListener("click", prevTrack);
  nextBtn.addEventListener("click", nextTrack);
  
  heroPlayBtn.addEventListener("click", () => {
    togglePlay();
  });

  // Shuffle toggle
  shuffleBtn.addEventListener("click", () => {
    state.isShuffle = !state.isShuffle;
    shuffleBtn.classList.toggle("active", state.isShuffle);
    showToast(`Shuffle Mode ${state.isShuffle ? 'Activated' : 'Deactivated'}`, "info");
  });

  // Repeat toggle
  repeatBtn.addEventListener("click", () => {
    state.isRepeat = !state.isRepeat;
    repeatBtn.classList.toggle("active", state.isRepeat);
    showToast(`Repeat Mode ${state.isRepeat ? 'Activated' : 'Deactivated'}`, "info");
  });

  audio.addEventListener("ended", () => {
    if (state.isRepeat) {
      audio.currentTime = 0;
      playTrack();
    } else {
      nextTrack();
    }
  });

  // --- 11. Playback Speed Control Rate ---
  speedToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    speedDropdown.classList.toggle("active");
  });

  document.querySelectorAll(".speed-item").forEach(item => {
    item.addEventListener("click", (e) => {
      const rate = parseFloat(item.getAttribute("data-rate"));
      state.playbackRate = rate;
      audio.playbackRate = rate;
      
      // Update toggle button text
      speedToggleBtn.textContent = `${rate.toFixed(2)}x`;
      
      // Update active selection element class
      document.querySelectorAll(".speed-item").forEach(el => el.classList.remove("active"));
      item.classList.add("active");
      
      speedDropdown.classList.remove("active");
      showToast(`Playback Speed adjusted to ${rate}x`, "info");
    });
  });

  // Hide speed dropdown on outside clicks
  document.addEventListener("click", () => {
    speedDropdown.classList.remove("active");
  });

  // --- 12. Seek Slider Timeline Control ---
  
  function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  }

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    
    const percent = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = `${percent}%`;
    currentTimeLabel.textContent = formatTime(audio.currentTime);
    
    // Sync current lyric line active highlight
    updateLyricsTimeline(audio.currentTime);
  });

  audio.addEventListener("loadedmetadata", () => {
    totalDurationLabel.textContent = formatTime(audio.duration);
  });

  function setProgress(e) {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    
    if (duration) {
      audio.currentTime = (clickX / width) * duration;
    }
  }

  let isDraggingProgress = false;
  progressContainer.addEventListener("click", setProgress);
  progressContainer.addEventListener("mousedown", () => { isDraggingProgress = true; });

  document.addEventListener("mousemove", (e) => {
    if (!isDraggingProgress) return;
    const rect = progressContainer.getBoundingClientRect();
    let clickX = e.clientX - rect.left;
    clickX = Math.max(0, Math.min(clickX, rect.width));
    const percentage = clickX / rect.width;
    progressBar.style.width = `${percentage * 100}%`;
    if (audio.duration) {
      currentTimeLabel.textContent = formatTime(percentage * audio.duration);
    }
  });

  document.addEventListener("mouseup", (e) => {
    if (isDraggingProgress) {
      isDraggingProgress = false;
      const rect = progressContainer.getBoundingClientRect();
      let clickX = e.clientX - rect.left;
      clickX = Math.max(0, Math.min(clickX, rect.width));
      const percentage = clickX / rect.width;
      if (audio.duration) {
        audio.currentTime = percentage * audio.duration;
      }
    }
  });

  // --- 13. Volume & Mute slider ---
  let lastVolume = 0.8;
  
  function updateVolumeSlider(vol) {
    audio.volume = vol;
    volumeBar.style.width = `${vol * 100}%`;
    
    if (vol === 0) {
      volumeIcon.setAttribute("data-lucide", "volume-x");
    } else if (vol < 0.4) {
      volumeIcon.setAttribute("data-lucide", "volume-1");
    } else {
      volumeIcon.setAttribute("data-lucide", "volume-2");
    }
    lucide.createIcons();
  }

  function setVolume(e) {
    const width = volumeContainer.clientWidth;
    const clickX = e.offsetX;
    let vol = clickX / width;
    vol = Math.max(0, Math.min(vol, 1));
    lastVolume = vol;
    updateVolumeSlider(vol);
  }

  let isDraggingVolume = false;
  volumeContainer.addEventListener("click", setVolume);
  volumeContainer.addEventListener("mousedown", () => { isDraggingVolume = true; });

  document.addEventListener("mousemove", (e) => {
    if (!isDraggingVolume) return;
    const rect = volumeContainer.getBoundingClientRect();
    let clickX = e.clientX - rect.left;
    clickX = Math.max(0, Math.min(clickX, rect.width));
    let vol = clickX / rect.width;
    vol = Math.max(0, Math.min(vol, 1));
    lastVolume = vol;
    updateVolumeSlider(vol);
  });

  document.addEventListener("mouseup", () => {
    if (isDraggingVolume) isDraggingVolume = false;
  });

  volumeMuteBtn.addEventListener("click", () => {
    if (audio.volume > 0) {
      lastVolume = audio.volume;
      updateVolumeSlider(0);
    } else {
      updateVolumeSlider(lastVolume);
    }
  });

  // --- 14. Synced Lyrics Scrolling ---
  function fetchLyrics(path) {
    lyricsBody.innerHTML = `<p class="lyrics-placeholder"><i data-lucide="loader" class="spin-icon"></i> Loading synchronized lyrics...</p>`;
    lucide.createIcons();
    
    fetch(path)
      .then(res => {
        if (!res.ok) throw new Error("Lyrics path file loading failure");
        return res.json();
      })
      .then(data => {
        state.lyrics = data;
        renderLyricsLines();
      })
      .catch(err => {
        console.warn("Unable to load lyrics JSON: ", err);
        lyricsBody.innerHTML = `<p class="lyrics-placeholder">No synced lyrics available.</p>`;
        state.lyrics = [];
      });
  }

  function renderLyricsLines() {
    lyricsBody.innerHTML = "";
    if (state.lyrics.length === 0) {
      lyricsBody.innerHTML = `<p class="lyrics-placeholder">No lyrics available.</p>`;
      return;
    }
    
    state.lyrics.forEach((line, idx) => {
      const p = document.createElement("p");
      p.className = "lyric-line";
      p.setAttribute("data-index", idx);
      p.setAttribute("data-time", line.time);
      p.textContent = line.text;
      
      // Click seek timing
      p.addEventListener("click", () => {
        audio.currentTime = line.time;
        playTrack();
      });
      
      lyricsBody.appendChild(p);
    });
    state.currentLyricLineIndex = -1;
  }

  function updateLyricsTimeline(currentTime) {
    if (state.lyrics.length === 0) return;
    
    let activeIdx = -1;
    for (let i = 0; i < state.lyrics.length; i++) {
      if (currentTime >= state.lyrics[i].time) {
        activeIdx = i;
      } else {
        break;
      }
    }
    
    if (activeIdx !== -1 && activeIdx !== state.currentLyricLineIndex) {
      state.currentLyricLineIndex = activeIdx;
      
      // Clear active style states on lines
      document.querySelectorAll(".lyric-line").forEach(line => {
        line.classList.remove("active-line");
      });
      
      const activeLineEl = lyricsBody.querySelector(`.lyric-line[data-index="${activeIdx}"]`);
      if (activeLineEl) {
        activeLineEl.classList.add("active-line");
        
        // Auto scroll positioning
        const containerH = lyricsBody.clientHeight;
        const lineTop = activeLineEl.offsetTop;
        const lineH = activeLineEl.clientHeight;
        
        lyricsBody.scrollTop = lineTop - (containerH / 2) + (lineH / 2);
      }
    }
  }

  // --- 15. Queue & Recommendations & Credits ---
  
  function addTrackToQueue(songId) {
    const song = songs.find(s => s.id === songId);
    if (!song) return;
    
    // Prevent duplicate entries of active queue
    if (state.queue.some(s => s.id === songId)) {
      showToast("Track already queued up next", "warning");
      return;
    }
    
    state.queue.push(song);
    renderQueue();
    showToast(`Queued up next: ${song.title}`, "success");
  }

  function removeTrackFromQueue(songId) {
    state.queue = state.queue.filter(s => s.id !== songId);
    renderQueue();
    showToast("Track removed from Play Queue", "info");
  }

  function renderQueue() {
    queueTracksList.innerHTML = "";
    queueLengthBadge.textContent = `${state.queue.length} track${state.queue.length !== 1 ? 's' : ''}`;
    
    if (state.queue.length === 0) {
      queueTracksList.innerHTML = `<p style="font-size:0.75rem;color:var(--text-muted);text-align:center;padding:15px 0">Queue is empty.</p>`;
      return;
    }
    
    state.queue.forEach((song) => {
      const item = document.createElement("div");
      item.className = "queue-track-item glass-card";
      item.innerHTML = `
        <div class="queue-track-left">
          <img src="${song.cover}" class="queue-track-img">
          <div class="queue-track-meta">
            <span class="queue-track-title">${song.title}</span>
            <span class="queue-track-artist">${song.artist}</span>
          </div>
        </div>
        <div class="queue-track-right">
          <button class="queue-remove-btn" title="Remove from Queue">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
      `;
      
      item.addEventListener("click", (e) => {
        if (e.target.closest(".queue-remove-btn")) return;
        const globalIdx = songs.findIndex(s => s.id === song.id);
        
        // Remove from state queue when played directly
        state.queue = state.queue.filter(s => s.id !== song.id);
        loadTrack(globalIdx);
      });
      
      item.querySelector(".queue-remove-btn").addEventListener("click", (e) => {
        e.stopPropagation();
        removeTrackFromQueue(song.id);
      });
      
      queueTracksList.appendChild(item);
    });
    
    lucide.createIcons();
  }

  function renderRecommendations() {
    recommendTracksList.innerHTML = "";
    const activeSongId = songs[state.currentTrackIndex].id;
    
    // Recommend songs not currently playing
    const pool = songs.filter(s => s.id !== activeSongId);
    
    pool.forEach(song => {
      const item = document.createElement("div");
      item.className = "recommend-track-item glass-card";
      
      item.innerHTML = `
        <div class="queue-track-left">
          <img src="${song.cover}" class="queue-track-img">
          <div class="queue-track-meta">
            <span class="queue-track-title">${song.title}</span>
            <span class="queue-track-artist">${song.artist}</span>
          </div>
        </div>
        <div class="queue-track-right">
          <button class="recommend-play-btn" title="Play Vibe Node">
            <i data-lucide="play"></i>
          </button>
        </div>
      `;
      
      item.addEventListener("click", () => {
        const globalIdx = songs.findIndex(s => s.id === song.id);
        loadTrack(globalIdx);
      });
      
      recommendTracksList.appendChild(item);
    });
    lucide.createIcons();
  }

  // --- 16. Search Operations ---
  
  function performInstantSearch(query) {
    query = query.toLowerCase().trim();
    if (query === "") {
      clearSearchBtn.classList.add("hidden");
    } else {
      clearSearchBtn.classList.remove("hidden");
    }

    // Always navigate back home to list cards dynamically
    if (state.currentView !== "home") {
      switchView("home");
    }

    const cards = mainMusicGrid.querySelectorAll(".song-glass-card");
    let matchCount = 0;
    
    cards.forEach(card => {
      const id = card.getAttribute("data-id");
      const song = songs.find(s => s.id === id);
      
      const title = song.title.toLowerCase();
      const artist = song.artist.toLowerCase();
      const album = song.album.toLowerCase();
      const genre = song.genre.toLowerCase();
      
      if (title.includes(query) || artist.includes(query) || album.includes(query) || genre.includes(query)) {
        card.style.display = "";
        matchCount++;
      } else {
        card.style.display = "none";
      }
    });

    document.getElementById("track-count-badge").textContent = `${matchCount} Stream Nodes Found`;
  }

  searchInput.addEventListener("input", (e) => {
    performInstantSearch(e.target.value);
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    performInstantSearch("");
  });

  // --- 17. Favorites Likes Logic ---
  
  function toggleLikeSong(trackId) {
    const idx = state.likedSongs.indexOf(trackId);
    let success = false;
    
    if (idx === -1) {
      state.likedSongs.push(trackId);
      success = true;
      showToast("Added to Favorites collection", "success");
    } else {
      state.likedSongs.splice(idx, 1);
      showToast("Removed from Favorites collection", "info");
    }
    
    localStorage.setItem("likedSongs", JSON.stringify(state.likedSongs));
    
    // Update active display viewports
    renderAllViews();
    if (state.currentView === "favorites") {
      renderFavoritesView();
    } else if (state.currentView === "playlist") {
      renderPlaylistView(state.activePlaylistId);
    }
    
    // Sync buttons
    const currentSong = songs[state.currentTrackIndex];
    if (currentSong.id === trackId) {
      const isLiked = state.likedSongs.includes(trackId);
      const likeIcon = playerLikeBtn.querySelector("i") || playerLikeBtn.querySelector("svg");
      
      if (isLiked) {
        playerLikeBtn.classList.add("liked");
        if (likeIcon) likeIcon.setAttribute("fill", "currentColor");
        heroLikeBtn.innerHTML = `<i data-lucide="heart" fill="currentColor"></i> Liked`;
      } else {
        playerLikeBtn.classList.remove("liked");
        if (likeIcon) likeIcon.removeAttribute("fill");
        heroLikeBtn.innerHTML = `<i data-lucide="heart"></i> Like Track`;
      }
    }
    syncActiveCardHighlight();
  }

  playerLikeBtn.addEventListener("click", () => {
    const curId = songs[state.currentTrackIndex].id;
    toggleLikeSong(curId);
  });

  heroLikeBtn.addEventListener("click", () => {
    const curId = songs[state.currentTrackIndex].id;
    toggleLikeSong(curId);
  });

  // --- 18. Recently Played timeline history list ---
  
  function logRecentlyPlayed(trackId) {
    // Avoid double logs in a row
    if (state.recentlyPlayed[0] === trackId) return;
    
    // Filter duplicates out
    state.recentlyPlayed = state.recentlyPlayed.filter(id => id !== trackId);
    
    // Prepend to array
    state.recentlyPlayed.unshift(trackId);
    
    // Keep max 20 entries
    if (state.recentlyPlayed.length > 20) {
      state.recentlyPlayed.pop();
    }
    
    localStorage.setItem("recentlyPlayed", JSON.stringify(state.recentlyPlayed));
    if (state.currentView === "recently-played") {
      renderRecentlyPlayedView();
    }
  }

  // --- 19. Playlist Management Operations ---

  createPlaylistBtn.addEventListener("click", () => {
    isEditingPlaylist = false;
    playlistModalTitle.textContent = "Create Playlist";
    playlistModalSubmit.textContent = "Create";
    playlistModal.classList.add("active");
    playlistNameInput.focus();
  });

  function closePlaylistModal() {
    playlistModal.classList.remove("active");
    playlistForm.reset();
    isEditingPlaylist = false;
    editingPlaylistId = null;
  }

  modalCancelBtn.addEventListener("click", closePlaylistModal);
  modalCloseBtn.addEventListener("click", closePlaylistModal);
  playlistModal.querySelector(".modal-backdrop").addEventListener("click", closePlaylistModal);

  playlistForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = playlistNameInput.value.trim();
    if (!name) return;

    if (isEditingPlaylist && editingPlaylistId) {
      // Renaming Playlist
      state.playlists[editingPlaylistId].name = name;
      localStorage.setItem("playlists", JSON.stringify(state.playlists));
      renderPlaylists();
      
      if (state.currentView === "playlist" && state.activePlaylistId === editingPlaylistId) {
        playlistTitleDisplay.textContent = name;
      }
      
      showToast(`Playlist renamed to: ${name}`, "success");
    } else {
      // Creating New Playlist
      const plistId = `playlist-${Date.now()}`;
      state.playlists[plistId] = {
        id: plistId,
        name: name,
        tracks: []
      };
      
      localStorage.setItem("playlists", JSON.stringify(state.playlists));
      renderPlaylists();
      switchView("playlist", plistId);
      showToast(`Created new playlist: ${name}`, "success");
    }
    
    closePlaylistModal();
  });

  function renderPlaylists() {
    sidebarPlaylists.innerHTML = "";
    Object.keys(state.playlists).forEach(key => {
      const plist = state.playlists[key];
      const li = document.createElement("li");
      li.className = `playlist-item ${state.activePlaylistId === plist.id ? "active" : ""}`;
      li.setAttribute("data-id", plist.id);
      
      li.innerHTML = `
        <a href="#"><i data-lucide="music-2"></i> <span>${plist.name}</span></a>
      `;

      li.addEventListener("click", (e) => {
        e.preventDefault();
        switchView("playlist", plist.id);
      });

      sidebarPlaylists.appendChild(li);
    });
    lucide.createIcons();
  }

  function addSongToPlaylist(playlistId, trackId) {
    const plist = state.playlists[playlistId];
    if (!plist) return;
    
    if (plist.tracks.includes(trackId)) {
      showToast(`Track is already in ${plist.name}`, "warning");
      return;
    }
    
    plist.tracks.push(trackId);
    localStorage.setItem("playlists", JSON.stringify(state.playlists));
    
    if (state.currentView === "playlist" && state.activePlaylistId === playlistId) {
      renderPlaylistView(playlistId);
    }
    
    showToast(`Added track to ${plist.name}`, "success");
    trackDropdown.classList.remove("active");
  }

  function removeSongFromPlaylist(playlistId, trackId) {
    const plist = state.playlists[playlistId];
    if (!plist) return;
    
    plist.tracks = plist.tracks.filter(id => id !== trackId);
    localStorage.setItem("playlists", JSON.stringify(state.playlists));
    
    renderPlaylistView(playlistId);
    showToast("Removed track from playlist", "info");
    trackDropdown.classList.remove("active");
  }

  deletePlaylistBtn.addEventListener("click", () => {
    if (!state.activePlaylistId) return;
    const plist = state.playlists[state.activePlaylistId];
    
    if (confirm(`Are you sure you want to delete "${plist.name}"?`)) {
      delete state.playlists[state.activePlaylistId];
      localStorage.setItem("playlists", JSON.stringify(state.playlists));
      
      renderPlaylists();
      switchView("home");
      showToast("Playlist deleted successfully", "info");
    }
  });

  // Rename Button triggers Modal
  renamePlaylistBtn.addEventListener("click", () => {
    if (!state.activePlaylistId) return;
    const plist = state.playlists[state.activePlaylistId];
    
    isEditingPlaylist = true;
    editingPlaylistId = plist.id;
    
    playlistModalTitle.textContent = "Rename Playlist";
    playlistModalSubmit.textContent = "Rename";
    playlistNameInput.value = plist.name;
    
    playlistModal.classList.add("active");
    playlistNameInput.focus();
  });

  // Rearranging tracks state in playlist
  function moveTrackInPlaylist(playlistId, trackId, direction) {
    const plist = state.playlists[playlistId];
    if (!plist) return;
    
    const idx = plist.tracks.indexOf(trackId);
    if (idx === -1) return;
    
    let targetIdx = idx + direction; // direction is -1 (up) or 1 (down)
    if (targetIdx < 0 || targetIdx >= plist.tracks.length) {
      showToast("Can't shift tracks past playlist limits", "warning");
      return;
    }
    
    // Swap tracks
    const temp = plist.tracks[idx];
    plist.tracks[idx] = plist.tracks[targetIdx];
    plist.tracks[targetIdx] = temp;
    
    localStorage.setItem("playlists", JSON.stringify(state.playlists));
    renderPlaylistView(playlistId);
    showToast("Rearranged track positions", "success");
    trackDropdown.classList.remove("active");
  }

  // --- 20. Context Options Menu Dropdown ---
  
  function showContextMenu(e, trackId, listContext) {
    dropdownTargetTrackId = trackId;
    
    // Menu positioning matching screen boundary sizes
    const pageW = window.innerWidth;
    const pageH = window.innerHeight;
    
    let left = e.pageX;
    let top = e.pageY;
    
    if (left + 220 > pageW) {
      left = pageW - 230;
    }
    if (top + 300 > pageH) {
      top = pageH - 310;
    }
    
    trackDropdown.style.left = `${left}px`;
    trackDropdown.style.top = `${top}px`;

    // Liked state display inside dropdown option
    const isLiked = state.likedSongs.includes(trackId);
    if (isLiked) {
      dropLike.innerHTML = `<i data-lucide="heart-off"></i> <span>Unlike Track</span>`;
    } else {
      dropLike.innerHTML = `<i data-lucide="heart"></i> <span>Like Track</span>`;
    }

    // Render submenu lists of custom playlists
    dropPlaylistsSubmenu.innerHTML = "";
    const pKeys = Object.keys(state.playlists);
    
    if (pKeys.length === 0) {
      dropPlaylistsSubmenu.innerHTML = `<li class="dropdown-item disabled"><span style="font-size:0.75rem;color:var(--text-muted)">No playlists created</span></li>`;
    } else {
      pKeys.forEach(key => {
        const plist = state.playlists[key];
        const subLi = document.createElement("li");
        subLi.className = "dropdown-item";
        subLi.innerHTML = `<span>${plist.name}</span>`;
        subLi.addEventListener("click", (evt) => {
          evt.stopPropagation();
          addSongToPlaylist(plist.id, trackId);
        });
        dropPlaylistsSubmenu.appendChild(subLi);
      });
    }

    // Toggle items based on context views
    if (listContext === 'playlist' && state.activePlaylistId) {
      dropRemovePlaylist.style.display = "flex";
      dropMoveUp.style.display = "flex";
      dropMoveDown.style.display = "flex";
    } else {
      dropRemovePlaylist.style.display = "none";
      dropMoveUp.style.display = "none";
      dropMoveDown.style.display = "none";
    }

    lucide.createIcons();
    trackDropdown.classList.add("active");
  }

  // Bind Context Menu actions
  dropPlay.addEventListener("click", () => {
    if (dropdownTargetTrackId) {
      const idx = songs.findIndex(s => s.id === dropdownTargetTrackId);
      loadTrack(idx);
    }
    trackDropdown.classList.remove("active");
  });

  dropLike.addEventListener("click", () => {
    if (dropdownTargetTrackId) {
      toggleLikeSong(dropdownTargetTrackId);
    }
    trackDropdown.classList.remove("active");
  });

  dropQueue.addEventListener("click", () => {
    if (dropdownTargetTrackId) {
      addTrackToQueue(dropdownTargetTrackId);
    }
    trackDropdown.classList.remove("active");
  });

  dropRemovePlaylist.addEventListener("click", () => {
    if (dropdownTargetTrackId && state.activePlaylistId) {
      removeSongFromPlaylist(state.activePlaylistId, dropdownTargetTrackId);
    }
  });

  dropMoveUp.addEventListener("click", () => {
    if (dropdownTargetTrackId && state.activePlaylistId) {
      moveTrackInPlaylist(state.activePlaylistId, dropdownTargetTrackId, -1);
    }
  });

  dropMoveDown.addEventListener("click", () => {
    if (dropdownTargetTrackId && state.activePlaylistId) {
      moveTrackInPlaylist(state.activePlaylistId, dropdownTargetTrackId, 1);
    }
  });

  // Hide context dropdown on click outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#track-dropdown") && !e.target.closest(".card-opt-btn")) {
      trackDropdown.classList.remove("active");
    }
  });

  // --- 21. Keyboard Shortcuts ---
  document.addEventListener("keydown", (e) => {
    // Avoid shortcuts triggering if typing in text inputs
    if (document.activeElement === searchInput || document.activeElement === playlistNameInput) return;
    
    const key = e.key.toLowerCase();
    
    if (e.code === "Space") {
      e.preventDefault();
      togglePlay();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevTrack();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextTrack();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      let vol = Math.min(1.0, audio.volume + 0.1);
      updateVolumeSlider(vol);
      showToast(`Volume: ${Math.round(vol * 100)}%`, "info");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      let vol = Math.max(0.0, audio.volume - 0.1);
      updateVolumeSlider(vol);
      showToast(`Volume: ${Math.round(vol * 100)}%`, "info");
    } else if (key === "m") {
      e.preventDefault();
      if (audio.volume > 0) {
        lastVolume = audio.volume;
        updateVolumeSlider(0);
        showToast("Muted", "warning");
      } else {
        updateVolumeSlider(lastVolume);
        showToast("Unmuted", "info");
      }
    } else if (key === "l") {
      e.preventDefault();
      const currentTrackId = songs[state.currentTrackIndex].id;
      toggleLikeSong(currentTrackId);
    }
  });

  // --- 22. Mobile Sidebar panel slide triggers ---
  mobileToggle.addEventListener("click", () => {
    sidebar.classList.toggle("active");
  });

  // Close sidebar click overlay
  document.addEventListener("click", (e) => {
    if (window.innerWidth <= 768) {
      if (!sidebar.contains(e.target) && e.target !== mobileToggle && !mobileToggle.contains(e.target)) {
        sidebar.classList.remove("active");
      }
    }
  });

  lyricsToggleBtn.addEventListener("click", () => {
    rightPanel.classList.toggle("active");
    lyricsToggleBtn.classList.toggle("active", rightPanel.classList.contains("active"));
  });

  closeRightPanelBtn.addEventListener("click", () => {
    rightPanel.classList.remove("active");
    lyricsToggleBtn.classList.remove("active");
  });

  // Mobile player bar info tap expands now playing panel
  playerTrackInfo.addEventListener("click", (e) => {
    if (window.innerWidth <= 1024 && !e.target.closest(".player-like-btn")) {
      rightPanel.classList.add("active");
      lyricsToggleBtn.classList.add("active");
    }
  });

  // Share track mock clipboard action
  if (heroShareBtn) {
    heroShareBtn.addEventListener("click", () => {
      const activeSong = songs[state.currentTrackIndex];
      navigator.clipboard.writeText(`${window.location.origin}/stream/${activeSong.id}`)
        .then(() => {
          showToast(`Stream node link copied to clipboard!`, "success");
        })
        .catch(() => {
          showToast(`Sharing: Aether Node // ${activeSong.title}`, "info");
        });
    });
  }

  // Fullscreen view toggle
  let isFullscreen = false;
  fullscreenBtn.addEventListener("click", () => {
    if (!isFullscreen) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
      }
      isFullscreen = true;
      fullscreenBtn.querySelector("i").setAttribute("data-lucide", "minimize-2");
      showToast("Fullscreen Mode Engaged", "info");
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      isFullscreen = false;
      fullscreenBtn.querySelector("i").setAttribute("data-lucide", "maximize-2");
      showToast("Fullscreen Mode Exited", "info");
    }
    lucide.createIcons();
  });

  // --- 23. Settings Configuration Controls ---
  if (settingsFftSelect) {
    settingsFftSelect.addEventListener("change", (e) => {
      const val = parseInt(e.target.value);
      if (analyser) analyser.fftSize = val;
      showToast(`Frequency resolution sample size updated to ${val} bands`, "success");
    });
  }

  if (settingsQualitySelect) {
    settingsQualitySelect.addEventListener("change", (e) => {
      showToast(`Audio quality preset updated to: ${e.target.value.toUpperCase()}`, "success");
    });
  }

  if (settingsVizSelect) {
    settingsVizSelect.addEventListener("change", (e) => {
      const mode = e.target.value;
      state.visualizerMode = mode;
      localStorage.setItem("vizMode", mode);
      
      // Update viz buttons state
      document.querySelectorAll(".viz-btn").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-mode") === mode);
      });
      showToast(`Visualizer algorithm switched to: ${mode.toUpperCase()}`, "info");
    });
  }

  // Wipe Storage
  settingsClearBtn.addEventListener("click", () => {
    if (confirm("WARNING: This will wipe all favorites, recently played and custom playlists. Proceed?")) {
      localStorage.clear();
      state.likedSongs = [];
      state.playlists = {};
      state.recentlyPlayed = [];
      
      renderAllViews();
      switchView("home");
      showToast("Local Node cache wiped successfully", "warning");
    }
  });

  // Toolbar Visualizer buttons
  document.querySelectorAll(".viz-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-mode");
      state.visualizerMode = mode;
      localStorage.setItem("vizMode", mode);
      
      // Update visualizer select in settings
      if (settingsVizSelect) settingsVizSelect.value = mode;
      
      document.querySelectorAll(".viz-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      showToast(`Visualizer switched to ${mode.toUpperCase()}`, "info");
    });
  });

  // --- 24. Double Audio Canvas Visualizers Loop ---
  
  function setupVisualizerLoop() {
    
    function resizeCanvases() {
      if (heroCanvas && heroCanvas.parentElement) {
        heroCanvas.width = heroCanvas.parentElement.clientWidth;
        heroCanvas.height = heroCanvas.parentElement.clientHeight;
      }
      if (detailCanvas && detailCanvas.parentElement) {
        detailCanvas.width = detailCanvas.parentElement.clientWidth;
        detailCanvas.height = detailCanvas.parentElement.clientHeight;
      }
    }
    
    window.addEventListener("resize", resizeCanvases);
    resizeCanvases();

    const heroCtx = heroCanvas.getContext("2d");
    const detailCtx = detailCanvas.getContext("2d");

    let mockFreqBuffer = [];
    for (let i = 0; i < 128; i++) {
      mockFreqBuffer[i] = Math.random() * 40;
    }
    
    let waveOffset = 0;

    function renderFrame() {
      animationId = requestAnimationFrame(renderFrame);
      
      const heroW = heroCanvas.width;
      const heroH = heroCanvas.height;
      const detailW = detailCanvas.width;
      const detailH = detailCanvas.height;
      
      let dataArray;
      let timeArray;
      let bufferLength;
      
      if (state.audioInitialized && analyser) {
        bufferLength = analyser.frequencyBinCount;
        dataArray = new Uint8Array(bufferLength);
        analyser.getByteFrequencyData(dataArray);
        
        timeArray = new Uint8Array(bufferLength);
        analyser.getByteTimeDomainData(timeArray);
      } else {
        // Fallback Mock data engine reacting to state.isPlaying
        bufferLength = 128;
        dataArray = new Uint8Array(bufferLength);
        timeArray = new Uint8Array(bufferLength);
        
        waveOffset += 0.15;
        
        for (let i = 0; i < bufferLength; i++) {
          if (state.isPlaying) {
            mockFreqBuffer[i] += (Math.random() - 0.5) * 12;
            mockFreqBuffer[i] = Math.max(5, Math.min(mockFreqBuffer[i], 160));
            // Curve the mock frequency data to peak near middle ranges
            const ratio = Math.sin((i / bufferLength) * Math.PI);
            dataArray[i] = mockFreqBuffer[i] * ratio;
            
            // Mock Oscilloscope Wave
            const waveScale = 30 + (dataArray[10] || 30) * 0.3; // react to mock bass
            timeArray[i] = 128 + Math.sin((i / bufferLength) * Math.PI * 6 + waveOffset) * waveScale;
          } else {
            mockFreqBuffer[i] *= 0.88; // decay
            dataArray[i] = mockFreqBuffer[i];
            timeArray[i] = 128; // flat oscilloscope
          }
        }
      }

      // Draw Main Hero visualizer
      heroCtx.clearRect(0, 0, heroW, heroH);
      
      const themeColors = songs[state.currentTrackIndex].colors;
      const isLightTheme = document.documentElement.getAttribute("data-theme") === "light";
      
      const primaryColor = themeColors.primary;
      const secondaryColor = themeColors.secondary;
      
      if (state.visualizerMode === "bars") {
        // Mode A: Spectrum Bars
        const barWidth = (heroW / (bufferLength / 2.5));
        let x = 0;
        
        for (let i = 0; i < bufferLength / 2.5; i++) {
          const barHeight = (dataArray[i] / 255) * heroH * 0.85;
          heroCtx.fillStyle = i % 2 === 0 ? primaryColor : secondaryColor;
          
          const barY = heroH - barHeight;
          heroCtx.beginPath();
          if (heroCtx.roundRect) {
            heroCtx.roundRect(x, barY, barWidth - 3, barHeight, 4);
          } else {
            heroCtx.rect(x, barY, barWidth - 3, barHeight);
          }
          heroCtx.fill();
          x += barWidth;
        }
      } 
      else if (state.visualizerMode === "circle") {
        // Mode B: Circular Wave
        const centerX = heroW / 2;
        const centerY = heroH / 2;
        const radius = Math.min(heroW, heroH) * 0.22;
        
        // Draw Core Ring
        heroCtx.beginPath();
        heroCtx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        heroCtx.strokeStyle = isLightTheme ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.08)";
        heroCtx.lineWidth = 4;
        heroCtx.stroke();
        
        const numPoints = 80;
        heroCtx.beginPath();
        
        for (let i = 0; i < numPoints; i++) {
          const angle = (i / numPoints) * Math.PI * 2;
          const dataIdx = Math.floor((i / numPoints) * (bufferLength / 2));
          const val = dataArray[dataIdx] / 255;
          const offset = val * radius * 0.75;
          const currentRadius = radius + offset;
          
          const x = centerX + Math.cos(angle) * currentRadius;
          const y = centerY + Math.sin(angle) * currentRadius;
          
          if (i === 0) {
            heroCtx.moveTo(x, y);
          } else {
            heroCtx.lineTo(x, y);
          }
        }
        heroCtx.closePath();
        
        const circGrad = heroCtx.createRadialGradient(centerX, centerY, radius, centerX, centerY, radius * 1.6);
        circGrad.addColorStop(0, primaryColor);
        circGrad.addColorStop(1, secondaryColor);
        
        heroCtx.strokeStyle = circGrad;
        heroCtx.lineWidth = 3.5;
        heroCtx.shadowBlur = 10;
        heroCtx.shadowColor = primaryColor;
        heroCtx.stroke();
        
        heroCtx.shadowBlur = 0; // reset
      } 
      else if (state.visualizerMode === "pulse") {
        // Mode C: Pulse Ring
        const centerX = heroW / 2;
        const centerY = heroH / 2;
        
        // Calculate average bass frequency range
        let bassSum = 0;
        for (let i = 0; i < 8; i++) {
          bassSum += dataArray[i];
        }
        const bassAvg = bassSum / 8;
        const pulseRatio = bassAvg / 255;
        
        const baseRadius = Math.min(heroW, heroH) * 0.22;
        const finalRadius = baseRadius + pulseRatio * baseRadius * 0.85;
        
        // Glow layer circles
        for (let i = 0; i < 3; i++) {
          heroCtx.beginPath();
          const r = finalRadius - i * 16;
          if (r > 10) {
            heroCtx.arc(centerX, centerY, r, 0, Math.PI * 2);
            heroCtx.strokeStyle = primaryColor;
            heroCtx.lineWidth = 4 - i;
            heroCtx.shadowBlur = 15;
            heroCtx.shadowColor = primaryColor;
            heroCtx.globalAlpha = 0.5 - i * 0.15;
            heroCtx.stroke();
          }
        }
        heroCtx.globalAlpha = 1.0;
        heroCtx.shadowBlur = 0; // reset
      } 
      else if (state.visualizerMode === "wave") {
        // Mode D: Oscilloscope Waveform
        heroCtx.beginPath();
        heroCtx.lineWidth = 3.5;
        
        const waveGrad = heroCtx.createLinearGradient(0, 0, heroW, 0);
        waveGrad.addColorStop(0, primaryColor);
        waveGrad.addColorStop(1, secondaryColor);
        heroCtx.strokeStyle = waveGrad;
        
        const sliceW = heroW * 1.0 / bufferLength;
        let dx = 0;
        
        for (let i = 0; i < bufferLength; i++) {
          const v = timeArray[i] / 128.0;
          const dy = v * (heroH / 2);
          
          if (i === 0) {
            heroCtx.moveTo(dx, dy);
          } else {
            heroCtx.lineTo(dx, dy);
          }
          dx += sliceW;
        }
        
        heroCtx.lineTo(heroW, heroH / 2);
        heroCtx.shadowBlur = 12;
        heroCtx.shadowColor = primaryColor;
        heroCtx.stroke();
        
        heroCtx.shadowBlur = 0; // reset
      }

      // Draw mini Right Panel Detail visualizer: Oscilloscope wave
      detailCtx.clearRect(0, 0, detailW, detailH);
      detailCtx.lineWidth = 3;
      
      const detailGrad = detailCtx.createLinearGradient(0, 0, detailW, 0);
      detailGrad.addColorStop(0, primaryColor);
      detailGrad.addColorStop(1, secondaryColor);
      detailCtx.strokeStyle = detailGrad;
      
      detailCtx.beginPath();
      const miniSliceW = detailW * 1.0 / (bufferLength / 3);
      let mdx = 0;
      
      for (let i = 0; i < bufferLength / 3; i++) {
        const v = timeArray[i] / 128.0;
        const mdy = v * (detailH / 2);
        
        if (i === 0) {
          detailCtx.moveTo(mdx, mdy);
        } else {
          // quadratic curve for smoothness
          const prevX = mdx - miniSliceW;
          const prevY = (timeArray[i-1]/128.0) * (detailH/2);
          const midX = (prevX + mdx) / 2;
          const midY = (prevY + mdy) / 2;
          detailCtx.quadraticCurveTo(prevX, prevY, midX, midY);
        }
        mdx += miniSliceW;
      }
      
      detailCtx.lineTo(detailW, detailH / 2);
      detailCtx.stroke();
    }

    renderFrame();
  }
});
