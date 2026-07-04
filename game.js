/* ==========================================================================
   Bflappy Bird - Main Game Script
   ========================================================================== */

// Game States
const STATE_MENU = 'menu';
const STATE_READY = 'ready';
const STATE_PLAYING = 'playing';
const STATE_GAMEOVER = 'gameover';

// Skins Configuration
const SKINS = [
  {
    id: 'classic',
    name: 'Classic Yellow',
    desc: 'The original featherweight champion.',
    color: '#ffeb3b',
    secondary: '#ff9800',
    eyeColor: '#ffffff',
    draw: (ctx, x, y, size, flapState, angle) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Body
      ctx.fillStyle = '#ffeb3b';
      ctx.beginPath();
      ctx.arc(0, 0, size, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f57f17';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Eye
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(size * 0.4, -size * 0.3, size * 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(size * 0.5, -size * 0.3, size * 0.15, 0, Math.PI * 2);
      ctx.fill();

      // Beak
      ctx.fillStyle = '#ff9800';
      ctx.beginPath();
      ctx.moveTo(size * 0.8, -size * 0.1);
      ctx.lineTo(size * 1.3, size * 0.1);
      ctx.lineTo(size * 0.7, size * 0.3);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#e65100';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Wing (flaps based on state)
      ctx.save();
      ctx.translate(-size * 0.4, size * 0.1);
      if (flapState) {
        ctx.rotate(0.5);
      } else {
        ctx.rotate(-0.2);
      }
      ctx.fillStyle = '#fff59d';
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 0.5, size * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f57f17';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }
  },
  {
    id: 'cyber',
    name: 'Cyber Drone x9',
    desc: 'Equipped with visual boosters.',
    color: '#00f0ff',
    secondary: '#ff007f',
    eyeColor: '#00f0ff',
    draw: (ctx, x, y, size, flapState, angle) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Hexagonal robotic body
      ctx.fillStyle = '#1e1b29';
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const phi = (i * Math.PI) / 3;
        ctx.lineTo(size * Math.cos(phi), size * Math.sin(phi));
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Visor light (glows)
      ctx.fillStyle = '#ff007f';
      ctx.shadowColor = '#ff007f';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.rect(size * 0.2, -size * 0.3, size * 0.6, size * 0.45);
      ctx.fill();
      ctx.shadowBlur = 0; // Reset shadow

      // Back engine thruster spark
      ctx.fillStyle = flapState ? '#39ff14' : '#00f0ff';
      ctx.beginPath();
      ctx.moveTo(-size * 0.9, -size * 0.25);
      ctx.lineTo(-size * 1.4 - (flapState ? 8 : 2), 0);
      ctx.lineTo(-size * 0.9, size * 0.25);
      ctx.closePath();
      ctx.fill();

      // Metal side plates
      ctx.fillStyle = '#3a354c';
      ctx.fillRect(-size * 0.5, -size * 0.1, size * 0.6, size * 0.25);

      ctx.restore();
    }
  },
  {
    id: 'pegasus',
    name: 'Dream Pegasus',
    desc: 'Spreads pure magical sparkles.',
    color: '#f8bbd0',
    secondary: '#e1bee7',
    eyeColor: '#4a148c',
    draw: (ctx, x, y, size, flapState, angle) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Main head/body shape
      ctx.fillStyle = '#f8bbd0';
      ctx.beginPath();
      ctx.arc(0, 0, size, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ec407a';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Eye with sweet star reflection
      ctx.fillStyle = '#4a148c';
      ctx.beginPath();
      ctx.arc(size * 0.35, -size * 0.2, size * 0.22, 0, Math.PI * 2);
      ctx.fill();

      // Horn (Magical Gold)
      ctx.fillStyle = '#fff176';
      ctx.beginPath();
      ctx.moveTo(size * 0.5, -size * 0.7);
      ctx.lineTo(size * 0.9, -size * 1.2);
      ctx.lineTo(size * 0.8, -size * 0.4);
      ctx.closePath();
      ctx.fill();

      // Pegasus Fluttering Wing
      ctx.save();
      ctx.translate(-size * 0.3, size * 0.1);
      ctx.rotate(flapState ? 0.6 : -0.4);
      ctx.fillStyle = '#f3e5f5';
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 0.65, size * 0.4, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ba68c8';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }
  },
  {
    id: 'retro8bit',
    name: 'Pixel Aviator',
    desc: 'Classic 8-bit rendering.',
    color: '#ff3333',
    secondary: '#ffff33',
    eyeColor: '#ffffff',
    draw: (ctx, x, y, size, flapState, angle) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      const p = size / 6; // Grid unit

      // Draw chunky pixel layout
      ctx.fillStyle = '#ff3333';
      
      // Retro sunglasses (Black)
      ctx.fillStyle = '#000000';
      ctx.fillRect(p * 2, -p * 4, p * 4, p * 2.5);
      
      // Red blocky body
      ctx.fillStyle = '#d32f2f';
      ctx.fillRect(-p * 6, -p * 4, p * 8, p * 8);
      ctx.fillStyle = '#ff5252';
      ctx.fillRect(-p * 4, -p * 3, p * 6, p * 6);

      // Yellow beak (pixel block)
      ctx.fillStyle = '#ffd600';
      ctx.fillRect(p * 2, 0, p * 5, p * 3);

      // Pixel Wing
      ctx.fillStyle = '#ffffff';
      if (flapState) {
        ctx.fillRect(-p * 6, -p * 2, p * 4, p * 4);
      } else {
        ctx.fillRect(-p * 6, -p * 5, p * 4, p * 4);
      }
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      ctx.strokeRect(-p * 6, -p * 4, p * 8, p * 8);

      ctx.restore();
    }
  }
];

class BflappyGame {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    
    // UI Elements
    this.uiOverlay = document.getElementById('ui-overlay');
    this.hud = document.getElementById('hud');
    this.hudScore = document.getElementById('hud-score');
    this.hudHighscore = document.getElementById('hud-highscore');
    this.powerupBarContainer = document.getElementById('powerup-bar-container');
    this.powerupName = document.getElementById('powerup-name');
    this.powerupTimer = document.getElementById('powerup-timer');
    this.powerupProgress = document.getElementById('powerup-progress');
    this.hudAmmo = document.getElementById('hud-ammo');
    this.shootBtn = document.getElementById('shoot-btn');

    // Menus
    this.mainMenu = document.getElementById('main-menu');
    this.settingsScreen = document.getElementById('settings-screen');
    this.leaderboardScreen = document.getElementById('leaderboard-screen');
    this.gameOverScreen = document.getElementById('game-over-screen');
    this.readyOverlay = document.getElementById('ready-overlay');

    // Canvas sizes (internal coordinate resolution)
    this.width = 480;
    this.height = 640;

    // Game variables
    this.state = STATE_MENU;
    this.score = 0;
    this.highscores = { easy: [], normal: [], hard: [] };
    this.difficulty = 'normal';
    this.soundEnabled = true;
    this.activeTheme = 'theme-neon';
    this.activeSkinIndex = 0;
    
    // Weapon parameters
    this.ammo = 3;
    this.maxAmmo = 6;
    this.lasers = [];

    // Skin Selector Preview Canvas
    this.skinPreviewCanvas = document.getElementById('skinPreviewCanvas');
    this.skinPreviewCtx = this.skinPreviewCanvas.getContext('2d');

    // Physics constants
    this.gravity = 0.45;
    this.jumpStrength = -7.5;
    this.maxVelocity = 9;

    // Bird state
    this.bird = {
      x: 100,
      y: 300,
      velocity: 0,
      size: 16,
      angle: 0,
      flapState: false,
      flapTimer: 0
    };

    // Parallax background offset
    this.bgOffsetFar = 0;
    this.bgOffsetNear = 0;

    // Game objects arrays
    this.pipes = [];
    this.coins = [];
    this.powerups = [];
    this.particles = [];
    this.boss = null;
    this.bossLastScore = -1;
    this.bossWarning = 0;
    this.fireballs = [];

    // Active power-up states
    this.activePowerups = {
      shield: { duration: 0, maxDuration: 6000 },       // protect from 1 hit
      magnet: { duration: 0, maxDuration: 8000 },       // pull coins
      slowmo: { duration: 0, maxDuration: 7000 }        // slow obstacles down
    };

    // Difficulty metrics maps
    this.difficultyConfig = {
      easy: { gravity: 0.38, jump: -6.5, gap: 120, speed: 2.2, spacing: 250 },
      normal: { gravity: 0.45, jump: -7.5, gap: 100, speed: 3.0, spacing: 210 },
      hard: { gravity: 0.52, jump: -8.2, gap: 80, speed: 3.8, spacing: 180 }
    };

    this.pipeTimer = 0;
    this.timeCounter = 0; // For sine calculations in moving obstacles

    this.initEventListeners();
    this.loadStateFromStorage();
    this.updateThemeClass();
    this.updateSkinPreview();
    
    // Start drawing loop for the menu/preview background animations
    this.animate();
  }

  // ------------------------------------------------------------------------
  // Setup & Event Listeners
  // ------------------------------------------------------------------------
  initEventListeners() {
    // Buttons
    document.getElementById('play-btn').addEventListener('click', () => this.transitionToReady());
    document.getElementById('settings-btn').addEventListener('click', () => this.showScreen(this.settingsScreen));
    document.getElementById('settings-back-btn').addEventListener('click', () => this.showScreen(this.mainMenu));
    document.getElementById('leaderboard-btn').addEventListener('click', () => this.showLeaderboard());
    document.getElementById('leaderboard-back-btn').addEventListener('click', () => this.showScreen(this.mainMenu));
    document.getElementById('restart-btn').addEventListener('click', () => this.transitionToReady());
    document.getElementById('menu-btn').addEventListener('click', () => this.showScreen(this.mainMenu));
    
    // Settings selectors
    document.getElementById('sound-toggle').addEventListener('change', (e) => {
      this.soundEnabled = e.target.checked;
      window.gameAudio.toggleSound(this.soundEnabled);
      this.saveStateToStorage();
    });

    document.getElementById('theme-selector').addEventListener('change', (e) => {
      this.activeTheme = e.target.value;
      this.updateThemeClass();
      this.saveStateToStorage();
    });

    document.getElementById('difficulty-selector').addEventListener('change', (e) => {
      this.difficulty = e.target.value;
      this.saveStateToStorage();
    });

    document.getElementById('reset-data-btn').addEventListener('click', () => {
      if (confirm('Are you sure you want to erase all your highscores?')) {
        this.highscores = { easy: [], normal: [], hard: [] };
        this.saveStateToStorage();
        alert('All statistics reset successfully!');
      }
    });

    // Skin navigation
    document.getElementById('prev-skin').addEventListener('click', () => this.changeSkin(-1));
    document.getElementById('next-skin').addEventListener('click', () => this.changeSkin(1));

    // Inputs (Jump triggers)
    // Click on canvas
    this.canvas.addEventListener('mousedown', (e) => {
      if (e.button === 0) this.handleJumpTrigger();
    });
    // Touch on canvas
    this.canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.handleJumpTrigger();
    }, { passive: false });

    // Keyboard Space and shooting keys
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        this.handleJumpTrigger();
      }
      if (e.code === 'KeyF' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        e.preventDefault();
        this.fireLaser();
      }
    });

    // Mobile Virtual Shoot button listeners
    this.shootBtn.addEventListener('mousedown', (e) => {
      e.stopPropagation(); // prevent flap trigger on background click
      this.fireLaser();
    });
    this.shootBtn.addEventListener('touchstart', (e) => {
      e.stopPropagation();
      e.preventDefault();
      this.fireLaser();
    }, { passive: false });

    // Show virtual shoot button on touch screens
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      this.shootBtn.classList.remove('hidden-btn');
    }
  }

  // ------------------------------------------------------------------------
  // Data Persistence
  // ------------------------------------------------------------------------
  loadStateFromStorage() {
    try {
      const stored = localStorage.getItem('bflappy_save_v1');
      if (stored) {
        const data = JSON.parse(stored);
        this.highscores = data.highscores || { easy: [], normal: [], hard: [] };
        this.difficulty = data.difficulty || 'normal';
        this.soundEnabled = data.soundEnabled !== undefined ? data.soundEnabled : true;
        this.activeTheme = data.activeTheme || 'theme-neon';
        this.activeSkinIndex = data.activeSkinIndex || 0;

        // Apply UI element updates
        document.getElementById('sound-toggle').checked = this.soundEnabled;
        document.getElementById('theme-selector').value = this.activeTheme;
        document.getElementById('difficulty-selector').value = this.difficulty;
      }
      window.gameAudio.toggleSound(this.soundEnabled);
    } catch (e) {
      console.warn("Could not load save file:", e);
    }
  }

  saveStateToStorage() {
    try {
      const data = {
        highscores: this.highscores,
        difficulty: this.difficulty,
        soundEnabled: this.soundEnabled,
        activeTheme: this.activeTheme,
        activeSkinIndex: this.activeSkinIndex
      };
      localStorage.setItem('bflappy_save_v1', JSON.stringify(data));
    } catch (e) {
      console.warn("Could not save to localStorage:", e);
    }
  }

  updateThemeClass() {
    // Clear other themes
    document.body.className = '';
    document.body.classList.add(this.activeTheme);
  }

  // ------------------------------------------------------------------------
  // Skin Management & Preview Renderer
  // ------------------------------------------------------------------------
  changeSkin(dir) {
    this.activeSkinIndex = (this.activeSkinIndex + dir + SKINS.length) % SKINS.length;
    this.updateSkinPreview();
    this.saveStateToStorage();
    window.gameAudio.playFlap();
  }

  updateSkinPreview() {
    const skin = SKINS[this.activeSkinIndex];
    document.getElementById('skin-name').innerText = skin.name;
    document.getElementById('skin-desc').innerText = skin.desc;

    // Draw on preview canvas
    const ctx = this.skinPreviewCtx;
    ctx.clearRect(0, 0, this.skinPreviewCanvas.width, this.skinPreviewCanvas.height);
    
    // Draw in middle of preview
    skin.draw(ctx, 40, 40, 20, false, 0);
  }

  // ------------------------------------------------------------------------
  // Screen Transitions
  // ------------------------------------------------------------------------
  showScreen(targetScreen) {
    const screens = [this.mainMenu, this.settingsScreen, this.leaderboardScreen, this.gameOverScreen, this.readyOverlay];
    screens.forEach(s => s.classList.add('hidden'));
    
    if (targetScreen) {
      targetScreen.classList.remove('hidden');
    }

    if (targetScreen === this.mainMenu) {
      this.hud.classList.add('hidden');
      this.state = STATE_MENU;
    }
  }

  showLeaderboard() {
    this.showScreen(this.leaderboardScreen);
    const body = document.getElementById('leaderboard-body');
    const emptyMsg = document.getElementById('no-scores');
    body.innerHTML = '';

    // Flatten all highscores across easy, normal, hard to show ranking
    const allScores = [];
    ['easy', 'normal', 'hard'].forEach(mode => {
      const list = this.highscores[mode] || [];
      list.forEach(item => {
        allScores.push({ score: item.score, medal: item.medal, difficulty: mode, date: item.date });
      });
    });

    // Sort by score desc
    allScores.sort((a, b) => b.score - a.score);

    if (allScores.length === 0) {
      emptyMsg.classList.remove('hidden');
    } else {
      emptyMsg.classList.add('hidden');
      // Render top 5
      allScores.slice(0, 5).forEach((item, index) => {
        const tr = document.createElement('tr');
        
        let rankClass = '';
        if (index === 0) rankClass = 'rank-gold';
        else if (index === 1) rankClass = 'rank-silver';
        else if (index === 2) rankClass = 'rank-bronze';

        const medalMarkup = item.medal !== 'None' 
          ? `<span class="medal-icon medal-${item.medal.toLowerCase()}" style="width:20px;height:20px;font-size:0.5rem;display:inline-flex;box-shadow:none;">${item.medal[0]}</span>`
          : 'None';

        tr.innerHTML = `
          <td class="${rankClass}">${index + 1}</td>
          <td style="text-transform: capitalize;">${item.difficulty}</td>
          <td class="highlight" style="font-weight: bold;">${item.score}</td>
          <td>${medalMarkup}</td>
        `;
        body.appendChild(tr);
      });
    }
  }

  transitionToReady() {
    this.showScreen(this.readyOverlay);
    this.hud.classList.remove('hidden');
    this.state = STATE_READY;

    // Reset gameplay parameters
    this.score = 0;
    this.hudScore.innerText = '0';
    
    // Get highscore for current mode
    const bestModeScores = this.highscores[this.difficulty] || [];
    const currentBest = bestModeScores.length > 0 ? Math.max(...bestModeScores.map(o => o.score)) : 0;
    this.hudHighscore.innerText = currentBest;

    // Reset Bird physics
    this.bird.x = 100;
    this.bird.y = 280;
    this.bird.velocity = 0;
    this.bird.angle = 0;

    // Reset ammo
    this.ammo = 3;
    this.lasers = [];
    this.updateAmmoHUD();

    // Clear gameplay structures
    this.pipes = [];
    this.coins = [];
    this.powerups = [];
    this.particles = [];
    this.boss = null;
    this.bossLastScore = -1;
    this.bossWarning = 0;
    this.fireballs = [];
    this.pipeTimer = 0;

    // Reset power-ups
    Object.keys(this.activePowerups).forEach(key => {
      this.activePowerups[key].duration = 0;
    });
    this.powerupBarContainer.classList.add('hidden');
  }

  startPlaying() {
    this.showScreen(null); // Hide overlays
    this.state = STATE_PLAYING;
  }

  handleJumpTrigger() {
    if (this.state === STATE_READY) {
      this.startPlaying();
      this.flapBird();
    } else if (this.state === STATE_PLAYING) {
      this.flapBird();
    }
  }

  flapBird() {
    const config = this.difficultyConfig[this.difficulty];
    this.bird.velocity = config.jump;
    this.bird.flapState = true;
    this.bird.flapTimer = 8; // Flapping wing animation frames
    window.gameAudio.playFlap();

    // Emit exhaust particles
    const pColor = SKINS[this.activeSkinIndex].color;
    for (let i = 0; i < 6; i++) {
      this.particles.push({
        x: this.bird.x - 10,
        y: this.bird.y + (Math.random() * 10 - 5),
        vx: -2 - Math.random() * 2,
        vy: (Math.random() * 2 - 1),
        radius: Math.random() * 4 + 2,
        color: pColor,
        life: 1.0,
        decay: 0.05
      });
    }
  }

  // ------------------------------------------------------------------------
  // Core Gameplay Physics, Spawning, Updates
  // ------------------------------------------------------------------------
  update(deltaTime) {
    this.timeCounter += 0.03;

    // 1. Update backgrounds parallax scrolling
    let baseSpeed = 1.5;
    if (this.state === STATE_PLAYING) {
      // Speed adjustments based on active slowmo powerup
      const isSlowmo = this.activePowerups.slowmo.duration > 0;
      const difficultySpeed = this.difficultyConfig[this.difficulty].speed;
      const speedFactor = isSlowmo ? 0.5 : 1.0;
      baseSpeed = difficultySpeed * speedFactor;
    }
    
    this.bgOffsetFar = (this.bgOffsetFar + baseSpeed * 0.15) % this.width;
    this.bgOffsetNear = (this.bgOffsetNear + baseSpeed * 0.6) % this.width;

    if (this.state === STATE_READY) {
      // Hover bird up and down gently
      this.bird.y = 280 + Math.sin(this.timeCounter * 2) * 15;
      this.bird.angle = Math.sin(this.timeCounter * 2.5) * 0.15;
    }

    if (this.state !== STATE_PLAYING) {
      // Update particles even on menu screens
      this.updateParticles();
      return;
    }

    // --- PLAYING STATE CALCULATIONS ---
    const config = this.difficultyConfig[this.difficulty];
    const isSlowmo = this.activePowerups.slowmo.duration > 0;
    const speedFactor = isSlowmo ? 0.5 : 1.0;
    const scrollSpeed = config.speed * speedFactor;

    // Apply gravity
    this.bird.velocity += config.gravity;
    if (this.bird.velocity > this.maxVelocity) {
      this.bird.velocity = this.maxVelocity;
    }
    this.bird.y += this.bird.velocity;

    // Rotate bird based on velocity
    // Tilts upwards slightly when moving up, steep descent when falling down
    if (this.bird.velocity < 0) {
      this.bird.angle = Math.max(-0.4, this.bird.velocity * 0.05);
    } else {
      this.bird.angle = Math.min(0.85, this.bird.velocity * 0.08);
    }

    // Toggle flap wing state animation timer
    if (this.bird.flapTimer > 0) {
      this.bird.flapTimer--;
      if (this.bird.flapTimer === 0) {
        this.bird.flapState = false;
      }
    }

    // Bounds detection (Crash on ceiling/floor)
    if (this.bird.y - this.bird.size < 0) {
      this.bird.y = this.bird.size;
      this.bird.velocity = 0.5; // push down
    }

    if (this.bird.y + this.bird.size > this.height - 40) { // 40px ground
      this.triggerGameOver();
      return;
    }

    // Spawn pipes and objects
    this.pipeTimer += scrollSpeed;
    if (this.pipeTimer >= config.spacing) {
      this.pipeTimer = 0;
      this.spawnObstacleColumn();
    }

    // Update Powerup Timers
    let currentActivePowerup = null;
    let powerupTimeLeft = 0;
    let powerupPercent = 0;

    Object.keys(this.activePowerups).forEach(key => {
      const p = this.activePowerups[key];
      if (p.duration > 0) {
        p.duration -= 16.67; // approx ms per frame (at 60fps)
        if (p.duration < 0) p.duration = 0;
        
        // Pick the most recent active powerup to display on HUD
        if (p.duration > 0) {
          currentActivePowerup = key;
          powerupTimeLeft = p.duration;
          powerupPercent = (p.duration / p.maxDuration) * 100;
        }
      }
    });

    if (currentActivePowerup) {
      this.powerupBarContainer.classList.remove('hidden');
      this.powerupName.innerText = currentActivePowerup.toUpperCase();
      this.powerupTimer.innerText = (powerupTimeLeft / 1000).toFixed(1) + 's';
      this.powerupProgress.style.width = powerupPercent + '%';
      
      // Color HUD bar depending on powerup type
      if (currentActivePowerup === 'shield') this.powerupProgress.style.backgroundColor = '#00f0ff';
      else if (currentActivePowerup === 'magnet') this.powerupProgress.style.backgroundColor = '#ffd700';
      else if (currentActivePowerup === 'slowmo') this.powerupProgress.style.backgroundColor = '#d000ff';
    } else {
      this.powerupBarContainer.classList.add('hidden');
    }

    // Emit shield glowing particles if active
    if (this.activePowerups.shield.duration > 0 && Math.random() < 0.25) {
      this.particles.push({
        x: this.bird.x + (Math.random() * 30 - 15),
        y: this.bird.y + (Math.random() * 30 - 15),
        vx: -scrollSpeed * 0.5,
        vy: (Math.random() * 1 - 0.5),
        radius: Math.random() * 2 + 1,
        color: '#00f0ff',
        life: 0.8,
        decay: 0.04
      });
    }

    // Update Pipes
    for (let i = this.pipes.length - 1; i >= 0; i--) {
      const p = this.pipes[i];
      p.x -= scrollSpeed;

      // Animate breaking pipes collapsing offscreen
      if (p.broken) {
        p.topHeight = Math.max(0, p.topHeight - 12);
        p.bottomHeight = Math.max(0, p.bottomHeight - 12);
      }

      // Moving pipes vertically (Hard Mode)
      if (p.moving && !p.broken) {
        // Vertical shift using sine oscillation
        p.yOffset = Math.sin(this.timeCounter * 1.5 + p.x * 0.01) * p.amplitude;
      }

      // Check collision
      if (this.checkPipeCollision(p)) {
        if (this.activePowerups.shield.duration > 0) {
          // Break Shield!
          this.activePowerups.shield.duration = 0;
          window.gameAudio.playShieldBreak();
          this.triggerScreenShake();
          
          // Explode particles near the pipe hit
          for (let k = 0; k < 15; k++) {
            this.particles.push({
              x: this.bird.x + 10,
              y: this.bird.y,
              vx: Math.random() * 6 - 3,
              vy: Math.random() * 6 - 3,
              radius: Math.random() * 3 + 2,
              color: '#00f0ff',
              life: 1.0,
              decay: 0.03
            });
          }

          // Make pipe intangible briefly or delete it to prevent immediate re-hit
          p.intangible = true;
        } else {
          this.triggerGameOver();
          return;
        }
      }

      // Pass detection (Add Score)
      if (!p.passed && p.x + p.width < this.bird.x) {
        p.passed = true;
        this.score++;
        this.hudScore.innerText = this.score;
        window.gameAudio.playScore();

        // Increment score highscore dynamically on HUD if surpassed
        const bestModeScores = this.highscores[this.difficulty] || [];
        const currentBest = bestModeScores.length > 0 ? Math.max(...bestModeScores.map(o => o.score)) : 0;
        if (this.score > currentBest) {
          this.hudHighscore.innerText = this.score;
        }
      }

      // Cleanup offscreen pipes
      if (p.x + p.width < -10) {
        this.pipes.splice(i, 1);
      }
    }

    // Update Coins
    const magnetActive = this.activePowerups.magnet.duration > 0;
    for (let i = this.coins.length - 1; i >= 0; i--) {
      const c = this.coins[i];
      
      if (magnetActive) {
        // Magnet pulling logic
        const dx = this.bird.x - c.x;
        const dy = this.bird.y - c.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 180) {
          const pullForce = 6.0;
          c.x += (dx / dist) * pullForce;
          c.y += (dy / dist) * pullForce;
        } else {
          c.x -= scrollSpeed;
        }
      } else {
        c.x -= scrollSpeed;
      }

      // Collision with bird
      const dx = this.bird.x - c.x;
      const dy = this.bird.y - c.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < this.bird.size + c.radius) {
        // Collect Coin! (Double Score jump / multiplier or coin bonuses)
        this.score += 2; // Coins give +2 points to make them very valuable!
        this.hudScore.innerText = this.score;
        window.gameAudio.playScore();

        // Sparkle burst particles
        for (let k = 0; k < 10; k++) {
          this.particles.push({
            x: c.x,
            y: c.y,
            vx: Math.random() * 4 - 2,
            vy: Math.random() * 4 - 2,
            radius: Math.random() * 2 + 1,
            color: '#ffd700',
            life: 0.8,
            decay: 0.05
          });
        }

        this.coins.splice(i, 1);
        continue;
      }

      // Offscreen clean
      if (c.x + c.radius < -10) {
        this.coins.splice(i, 1);
      }
    }

    // Update Lasers
    for (let i = this.lasers.length - 1; i >= 0; i--) {
      const l = this.lasers[i];
      l.x += l.vx;
      l.y += l.vy;

      // Gravity bend slightly on lasers to make them look like plasma curves
      l.vy += 0.05;

      let hit = false;

      // Check laser vs boss
      if (!hit && this.boss) {
        const bdx = l.x - this.boss.x;
        const bdy = l.y - this.boss.y;
        if (Math.sqrt(bdx * bdx + bdy * bdy) < this.boss.radius) {
          hit = true;
          this.hitBoss();
        }
      }

      // Check laser vs fireballs
      if (!hit) {
        for (let f = this.fireballs.length - 1; f >= 0; f--) {
          const fb = this.fireballs[f];
          const fdx = l.x - fb.x;
          const fdy = l.y - fb.y;
          if (Math.sqrt(fdx * fdx + fdy * fdy) < fb.radius) {
            hit = true;
            for (let k = 0; k < 8; k++) {
              this.particles.push({ x: fb.x, y: fb.y, vx: Math.random()*4-2, vy: Math.random()*4-2, radius: Math.random()*3+1, color: '#ff6b00', life: 0.7, decay: 0.07 });
            }
            this.fireballs.splice(f, 1);
            break;
          }
        }
      }

      // Check laser vs pipes
      if (!hit) {
        for (let j = 0; j < this.pipes.length; j++) {
          const p = this.pipes[j];
          if (this.checkLaserPipeCollision(l, p)) {
            hit = true;
            this.destroyPipe(p);
            break;
          }
        }
      }

      if (hit || l.x > this.width || l.y < 0 || l.y > this.height) {
        this.lasers.splice(i, 1);
      }
    }

    // Boss Score Milestone Spawn (every 10 pipes)
    if (this.score > 0 && this.score % 10 === 0 && !this.boss && this.score !== this.bossLastScore) {
      this.bossLastScore = this.score;
      this.bossWarning = 140; // ~2.3 sec warning flash
      setTimeout(() => { if (this.state === STATE_PLAYING) this.spawnBoss(); }, 1800);
    }
    if (this.bossWarning > 0) this.bossWarning--;

    // Shrine Spawn (every 20 points)
    if (this.score > 0 && this.score % 20 === 0 && !this.shrine && this.score !== this.shrineLastScore) {
      this.shrineLastScore = this.score;
      this.spawnShrine();
    }

    // Update Boss
    if (this.boss) {
      const b = this.boss;
      b.x -= scrollSpeed * 0.75;
      b.wingTimer++;
      b.wingState = Math.floor(b.wingTimer / 7) % 2 === 0;
      b.y = b.baseY + Math.sin(this.timeCounter * 1.6 + b.phase) * b.amplitude;

      // Boss fires fireballs at player
      b.fireTimer++;
      if (b.fireTimer >= b.fireInterval) {
        b.fireTimer = 0;
        const dx = this.bird.x - b.x;
        const dy = this.bird.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const spd = 4.5;
        this.fireballs.push({
          x: b.x + (dx / dist) * b.radius,
          y: b.y + (dy / dist) * b.radius,
          vx: (dx / dist) * spd,
          vy: (dy / dist) * spd,
          radius: 11,
          angle: 0
        });
      }

      // Hit flash
      if (b.hitFlash > 0) b.hitFlash--;

      // Boss vs Bird collision
      const bdx = this.bird.x - b.x;
      const bdy = this.bird.y - b.y;
      const bdist = Math.sqrt(bdx * bdx + bdy * bdy);
      if (bdist < this.bird.size + b.radius * 0.65) {
        if (this.activePowerups.shield.duration > 0) {
          this.activePowerups.shield.duration = 0;
          window.gameAudio.playShieldBreak();
          this.triggerScreenShake();
        } else {
          this.triggerGameOver();
          return;
        }
      }

      if (b.x + b.radius < -10) this.boss = null;
    }

    // Update Shrine (moves left)
    if (this.shrine) {
      this.shrine.x -= scrollSpeed * 0.5;
      // Collision with bird
      const sdx = this.bird.x - this.shrine.x;
      const sdy = this.bird.y - this.shrine.y;
      const sdist = Math.sqrt(sdx * sdx + sdy * sdy);
      if (sdist < this.bird.size + this.shrine.radius * 0.7) {
        if (this.activePowerups.shield.duration > 0) {
          this.activePowerups.shield.duration = 0;
          window.gameAudio.playShieldBreak();
          this.triggerScreenShake();
          this.shrine = null;
        } else {
          this.triggerGameOver();
          return;
        }
      }
      // Remove offscreen
      if (this.shrine && this.shrine.x + this.shrine.radius < -10) this.shrine = null;
    }

    // Update Fireballs
    for (let i = this.fireballs.length - 1; i >= 0; i--) {
      const fb = this.fireballs[i];
      fb.x += fb.vx;
      fb.y += fb.vy;
      fb.angle += 0.18;

      // Fireball vs Bird
      const fdx = this.bird.x - fb.x;
      const fdy = this.bird.y - fb.y;
      if (Math.sqrt(fdx * fdx + fdy * fdy) < this.bird.size + fb.radius) {
        if (this.activePowerups.shield.duration > 0) {
          this.activePowerups.shield.duration = 0;
          window.gameAudio.playShieldBreak();
          this.triggerScreenShake();
          this.fireballs.splice(i, 1);
        } else {
          this.triggerGameOver();
          return;
        }
        continue;
      }

      if (fb.x < -30 || fb.x > this.width + 30 || fb.y < -30 || fb.y > this.height + 30) {
        this.fireballs.splice(i, 1);
      }
    }

    // Update Powerups & Ammo Cells
    for (let i = this.powerups.length - 1; i >= 0; i--) {
      const pw = this.powerups[i];
      pw.x -= scrollSpeed;

      // Hover movement
      pw.yOffset = Math.sin(this.timeCounter * 3 + pw.x * 0.02) * 8;

      // Collision
      const dx = this.bird.x - pw.x;
      const dy = this.bird.y - (pw.y + pw.yOffset);
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < this.bird.size + pw.radius) {
        const type = pw.type;
        
        if (type === 'ammo') {
          // Give ammo
          this.ammo = Math.min(this.maxAmmo, this.ammo + 2);
          this.updateAmmoHUD();
          window.gameAudio.playPowerup();

          // Green particle burst
          for (let k = 0; k < 12; k++) {
            this.particles.push({
              x: pw.x,
              y: pw.y + pw.yOffset,
              vx: Math.random() * 4 - 2,
              vy: Math.random() * 4 - 2,
              radius: Math.random() * 2 + 1,
              color: '#39ff14',
              life: 1.0,
              decay: 0.05
            });
          }
        } else {
          // Collect regular Powerup
          this.activePowerups[type].duration = this.activePowerups[type].maxDuration;
          window.gameAudio.playPowerup();

          // Neon burst particles
          let pCol = '#00f0ff';
          if (type === 'magnet') pCol = '#ffd700';
          else if (type === 'slowmo') pCol = '#d000ff';

          for (let k = 0; k < 18; k++) {
            this.particles.push({
              x: pw.x,
              y: pw.y + pw.yOffset,
              vx: Math.random() * 5 - 2.5,
              vy: Math.random() * 5 - 2.5,
              radius: Math.random() * 3 + 1,
              color: pCol,
              life: 1.0,
              decay: 0.04
            });
          }
        }

        this.powerups.splice(i, 1);
        continue;
      }

      // Offscreen
      if (pw.x + pw.radius < -10) {
        this.powerups.splice(i, 1);
      }
    }

    this.updateParticles();
  }

  updateParticles() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  // ------------------------------------------------------------------------
  // Spawners & Collision Calculations
  // ------------------------------------------------------------------------
  spawnObstacleColumn() {
    const config = this.difficultyConfig[this.difficulty];
    const pipeWidth = 64;
    const groundHeight = 40;
    const playHeight = this.height - groundHeight;

    // Minimum wall heights to ensure pipe tips are drawing on canvas correctly
    const minHeight = 50;
    const maxHeight = playHeight - config.gap - minHeight;
    const topPipeHeight = Math.floor(Math.random() * (maxHeight - minHeight)) + minHeight;
    const bottomPipeHeight = playHeight - config.gap - topPipeHeight;

    // Create pipes
    const moving = this.difficulty === 'hard' && Math.random() < 0.6; // 60% moving on hard
    this.pipes.push({
      x: this.width,
      topHeight: topPipeHeight,
      bottomHeight: bottomPipeHeight,
      width: pipeWidth,
      passed: false,
      moving: moving,
      amplitude: Math.random() * 25 + 15, // vertical wave height
      yOffset: 0,
      intangible: false
    });

    // 40% chance of spawning item/powerup inside the pipe gap
    if (Math.random() < 0.45) {
      const gapCenter = topPipeHeight + (config.gap / 2);
      
      const randItem = Math.random();
      if (randItem < 0.65) { // 65% Coin
        this.coins.push({
          x: this.width + pipeWidth / 2,
          y: gapCenter + (Math.random() * 30 - 15),
          radius: 8
        });
      } else if (randItem < 0.85) { // 20% Ammo Cell
        this.powerups.push({
          x: this.width + pipeWidth / 2,
          y: gapCenter + (Math.random() * 20 - 10),
          radius: 9,
          type: 'ammo',
          yOffset: 0
        });
      } else { // 15% Power-up
        const types = ['shield', 'magnet', 'slowmo'];
        const type = types[Math.floor(Math.random() * types.length)];
        this.powerups.push({
          x: this.width + pipeWidth / 2,
          y: gapCenter,
          radius: 11,
          type: type,
          yOffset: 0
        });
      }
    }
  }

  spawnShrine() {
    const groundHeight = 40;
    this.shrine = {
      x: this.width + 100,
      y: Math.random() * (this.height - groundHeight - 100) + 50,
      radius: 40
    };
  }

  checkPipeCollision(pipe) {
    if (pipe.intangible) return false;

    const b = this.bird;
    const groundHeight = 40;
    const playHeight = this.height - groundHeight;

    // Calculated exact boundaries of pipes accounting for Hard Mode vertical oscillation
    const pipeLeft = pipe.x;
    const pipeRight = pipe.x + pipe.width;
    const topPipeBottom = pipe.topHeight + pipe.yOffset;
    const bottomPipeTop = playHeight - pipe.bottomHeight + pipe.yOffset;

    // Box vs circle overlap
    if (b.x + b.size > pipeLeft && b.x - b.size < pipeRight) {
      // Collision with upper pipe
      if (b.y - b.size < topPipeBottom) {
        return true;
      }
      // Collision with lower pipe
      if (b.y + b.size > bottomPipeTop) {
        return true;
      }
    }
    return false;
  }

  triggerScreenShake() {
    const container = document.getElementById('game-container');
    container.classList.add('screen-shake');
    setTimeout(() => {
      container.classList.remove('screen-shake');
    }, 300);
  }

  // ------------------------------------------------------------------------
  // Game Over Processing
  // ------------------------------------------------------------------------
  triggerGameOver() {
    this.state = STATE_GAMEOVER;
    window.gameAudio.playCrash();
    this.triggerScreenShake();

    // Spawn massive crash debris particles
    const skinCol = SKINS[this.activeSkinIndex].color;
    for (let i = 0; i < 30; i++) {
      this.particles.push({
        x: this.bird.x,
        y: this.bird.y,
        vx: Math.random() * 8 - 4,
        vy: Math.random() * 8 - 4,
        radius: Math.random() * 5 + 2,
        color: Math.random() < 0.5 ? skinCol : '#ff3b30',
        life: 1.2,
        decay: 0.03
      });
    }

    // Determine Medal
    let medal = 'None';
    if (this.score >= 10 && this.score < 25) medal = 'Bronze';
    else if (this.score >= 25 && this.score < 50) medal = 'Silver';
    else if (this.score >= 50 && this.score < 100) medal = 'Gold';
    else if (this.score >= 100) medal = 'Platinum';

    // Save Highscore
    const bestModeScores = this.highscores[this.difficulty] || [];
    bestModeScores.push({
      score: this.score,
      medal: medal,
      date: new Date().toLocaleDateString()
    });

    // Sort and keep top 5
    bestModeScores.sort((a, b) => b.score - a.score);
    this.highscores[this.difficulty] = bestModeScores.slice(0, 5);
    this.saveStateToStorage();

    const currentBest = bestModeScores[0] ? bestModeScores[0].score : this.score;

    // Render Stats to Board
    document.getElementById('final-score').innerText = this.score;
    document.getElementById('final-highscore').innerText = currentBest;
    document.getElementById('final-difficulty').innerText = this.difficulty.toUpperCase();

    // Medal Slot setup
    const slot = document.getElementById('medal-container');
    const nameLabel = document.getElementById('medal-name');
    slot.className = ''; // Reset classes
    
    if (medal !== 'None') {
      slot.classList.add('medal-icon', `medal-${medal.toLowerCase()}`);
      slot.innerText = medal[0]; // First letter (B, S, G, P)
      nameLabel.innerText = medal;
      nameLabel.className = 'medal-name highlight';
    } else {
      slot.classList.add('no-medal');
      slot.innerText = '';
      nameLabel.innerText = 'None';
      nameLabel.className = 'medal-name';
    }

    // Show screen
    this.showScreen(this.gameOverScreen);
  }

  // ------------------------------------------------------------------------
  // Graphic Render Canvas Methods
  // ------------------------------------------------------------------------
  draw() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // 1. Draw Parallax Background
    this.drawBackground();

    // 2. Draw Pipes
    this.drawPipes();

    // 3. Draw Coins
    this.drawCoins();

    // 4. Draw Powerups
    this.drawPowerups();

    // 5. Draw Boss, Shrine & Fireballs
    this.drawFireballs();
    this.drawBoss();
    this.drawShrine();
    this.drawBossWarning();

    // 6. Draw Lasers
    this.drawLasers();

    // 7. Draw Debris/Smoke Particles
    this.drawParticles();

    // 8. Draw Bird & Accessories
    this.drawBird();

    // 9. Draw Ground (Front layer)
    this.drawGround();
  }

  drawBackground() {
    const ctx = this.ctx;
    
    if (this.activeTheme === 'theme-neon') {
      // 1. Cyber Neon: Gradient Sky + skyscrapers silhouettes + glowing grid floor
      const grad = ctx.createLinearGradient(0, 0, 0, this.height);
      grad.addColorStop(0, '#0c0018');
      grad.addColorStop(1, '#240842');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.width, this.height);

      // Skyscrapers silhouettes (Far)
      ctx.fillStyle = '#110424';
      for (let i = 0; i < 5; i++) {
        const w = 120;
        const h = 250 + Math.sin(i * 1.5) * 80;
        const x = (i * w - this.bgOffsetFar) % (this.width + w);
        ctx.fillRect(x - w, this.height - h - 40, w - 10, h);
        
        // Neon window dots
        ctx.fillStyle = 'rgba(0, 240, 255, 0.15)';
        for (let r = 0; r < h / 30; r++) {
          ctx.fillRect(x - w + 20, this.height - h - 40 + r * 30 + 10, 10, 10);
          ctx.fillRect(x - w + 60, this.height - h - 40 + r * 30 + 10, 10, 10);
        }
        ctx.fillStyle = '#110424';
      }

    } else if (this.activeTheme === 'theme-pastel') {
      // 2. Pastel Dream: Soft morning purple/blue + floating clouds + rolling green hills
      const grad = ctx.createLinearGradient(0, 0, 0, this.height);
      grad.addColorStop(0, '#e0f7fa');
      grad.addColorStop(1, '#ffe0b2');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.width, this.height);

      // Clouds (Far)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      for (let i = 0; i < 3; i++) {
        const x = (i * 240 - this.bgOffsetFar) % (this.width + 120);
        const y = 80 + Math.sin(i) * 30;
        ctx.beginPath();
        ctx.arc(x, y, 30, 0, Math.PI * 2);
        ctx.arc(x + 20, y - 10, 35, 0, Math.PI * 2);
        ctx.arc(x + 45, y, 25, 0, Math.PI * 2);
        ctx.fill();
      }

      // Hills (Near)
      ctx.fillStyle = '#e8f5e9';
      ctx.beginPath();
      ctx.moveTo(0, this.height - 40);
      for (let x = 0; x <= this.width; x += 10) {
        const hillY = this.height - 80 + Math.sin((x + this.bgOffsetNear) * 0.015) * 20;
        ctx.lineTo(x, hillY);
      }
      ctx.lineTo(this.width, this.height - 40);
      ctx.closePath();
      ctx.fill();

    } else if (this.activeTheme === 'theme-sunset') {
      // 3. Vaporwave Sunset: Dark violet + HUGE setting neon sun + grid wires
      const grad = ctx.createLinearGradient(0, 0, 0, this.height);
      grad.addColorStop(0, '#150030');
      grad.addColorStop(0.6, '#4f005a');
      grad.addColorStop(1, '#ff5e97');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.width, this.height);

      // Draw HUGE setting sun in background
      const sunX = this.width / 2;
      const sunY = this.height * 0.55;
      const sunR = 85;
      ctx.save();
      const sunGrad = ctx.createLinearGradient(0, sunY - sunR, 0, sunY + sunR);
      sunGrad.addColorStop(0, '#fffe94');
      sunGrad.addColorStop(1, '#ff007f');
      ctx.fillStyle = sunGrad;
      ctx.shadowColor = '#ff007f';
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(sunX, sunY, sunR, 0, Math.PI, true);
      ctx.fill();
      ctx.restore();

      // Horizontal grid lines representing retro sunset slices
      ctx.fillStyle = '#150030';
      for (let slice = 0; slice < 10; slice++) {
        const sy = sunY + 8 + slice * 8;
        if (sy < sunY + sunR) {
          ctx.fillRect(sunX - sunR, sy, sunR * 2, 2.5 + slice * 0.8);
        }
      }

    } else {
      // 4. Retro 8-bit theme: classic pixel styling
      ctx.fillStyle = '#70c5ce';
      ctx.fillRect(0, 0, this.width, this.height);

      // Pixelated clouds
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 4; i++) {
        const x = (i * 180 - this.bgOffsetFar) % (this.width + 100);
        ctx.fillRect(x - 40, 100, 60, 20);
        ctx.fillRect(x - 20, 80, 40, 20);
      }

      // Classic green hills
      ctx.fillStyle = '#73c73e';
      ctx.fillRect(0, this.height - 110, this.width, 70);
      
      // Forest overlay line
      ctx.fillStyle = '#5aa42d';
      ctx.fillRect(0, this.height - 110, this.width, 6);
    }
  }

  drawPipes() {
    const ctx = this.ctx;
    const playHeight = this.height - 40; // less ground

    this.pipes.forEach(p => {
      // Offset heights for motion
      const topHeight = p.topHeight + p.yOffset;
      const bottomHeight = p.bottomHeight - p.yOffset;

      ctx.save();

      // Theme-specific styles
      if (this.activeTheme === 'theme-neon') {
        // Glowing Neon Tube styling
        ctx.fillStyle = 'rgba(12, 4, 30, 0.85)';
        ctx.strokeStyle = '#ff007f';
        ctx.lineWidth = 3;
        ctx.shadowColor = '#ff007f';
        ctx.shadowBlur = 10;

        // Top pipe body
        ctx.fillRect(p.x, 0, p.width, topHeight);
        ctx.strokeRect(p.x, -5, p.width, topHeight + 5);

        // Top pipe lip cap
        ctx.strokeRect(p.x - 4, topHeight - 18, p.width + 8, 18);
        ctx.fillRect(p.x - 3, topHeight - 17, p.width + 6, 16);

        // Bottom pipe body
        const bY = playHeight - bottomHeight;
        ctx.strokeStyle = '#00f0ff';
        ctx.shadowColor = '#00f0ff';
        ctx.fillRect(p.x, bY, p.width, bottomHeight);
        ctx.strokeRect(p.x, bY, p.width, bottomHeight + 5);

        // Bottom pipe lip cap
        ctx.strokeRect(p.x - 4, bY, p.width + 8, 18);
        ctx.fillRect(p.x - 3, bY + 1, p.width + 6, 16);

      } else if (this.activeTheme === 'theme-pastel') {
        // Soft rounded columns with white border stripes
        ctx.lineWidth = 2.5;

        // Top Pipe
        const gradTop = ctx.createLinearGradient(p.x, 0, p.x + p.width, 0);
        gradTop.addColorStop(0, '#ffccbc');
        gradTop.addColorStop(1, '#ffab91');
        ctx.fillStyle = gradTop;
        ctx.strokeStyle = '#d84315';
        
        ctx.beginPath();
        ctx.roundRect(p.x, -10, p.width, topHeight + 10, [0, 0, 8, 8]);
        ctx.fill();
        ctx.stroke();

        // Top lip
        ctx.fillStyle = '#ff8a65';
        ctx.beginPath();
        ctx.roundRect(p.x - 3, topHeight - 16, p.width + 6, 16, 4);
        ctx.fill();
        ctx.stroke();

        // Bottom Pipe
        const gradBottom = ctx.createLinearGradient(p.x, 0, p.x + p.width, 0);
        gradBottom.addColorStop(0, '#d1c4e9');
        gradBottom.addColorStop(1, '#b39ddb');
        ctx.fillStyle = gradBottom;
        ctx.strokeStyle = '#5e35b1';

        const bY = playHeight - bottomHeight;
        ctx.beginPath();
        ctx.roundRect(p.x, bY, p.width, bottomHeight + 10, [8, 8, 0, 0]);
        ctx.fill();
        ctx.stroke();

        // Bottom lip
        ctx.fillStyle = '#9575cd';
        ctx.beginPath();
        ctx.roundRect(p.x - 3, bY, p.width + 6, 16, 4);
        ctx.fill();
        ctx.stroke();

      } else if (this.activeTheme === 'theme-sunset') {
        // Purple vaporwave pipes with cyan highlights
        const grad = ctx.createLinearGradient(p.x, 0, p.x + p.width, 0);
        grad.addColorStop(0, '#3a005c');
        grad.addColorStop(1, '#a600c8');
        ctx.fillStyle = grad;
        ctx.strokeStyle = '#01cdfe';
        ctx.lineWidth = 3;

        // Top
        ctx.fillRect(p.x, 0, p.width, topHeight);
        ctx.strokeRect(p.x, -5, p.width, topHeight + 5);
        ctx.strokeRect(p.x - 4, topHeight - 18, p.width + 8, 18);

        // Bottom
        const bY = playHeight - bottomHeight;
        ctx.fillRect(p.x, bY, p.width, bottomHeight);
        ctx.strokeRect(p.x, bY, p.width, bottomHeight + 5);
        ctx.strokeRect(p.x - 4, bY, p.width + 8, 18);

      } else {
        // 8-Bit Retro: Chunky pixelated green pipe
        ctx.fillStyle = '#73bf2e';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 4;

        // Top Pipe
        ctx.fillRect(p.x, 0, p.width, topHeight);
        ctx.strokeRect(p.x, -4, p.width, topHeight + 4);
        
        // Top Lip
        ctx.fillRect(p.x - 4, topHeight - 20, p.width + 8, 20);
        ctx.strokeRect(p.x - 4, topHeight - 20, p.width + 8, 20);

        // Top highlight line (Classic NES detail)
        ctx.fillStyle = '#9ee746';
        ctx.fillRect(p.x + 8, 0, 6, topHeight - 20);
        ctx.fillRect(p.x + 8, topHeight - 16, 6, 12);

        // Bottom Pipe
        const bY = playHeight - bottomHeight;
        ctx.fillStyle = '#73bf2e';
        ctx.fillRect(p.x, bY, p.width, bottomHeight);
        ctx.strokeRect(p.x, bY, p.width, bottomHeight + 4);

        // Bottom Lip
        ctx.fillRect(p.x - 4, bY, p.width + 8, 20);
        ctx.strokeRect(p.x - 4, bY, p.width + 8, 20);

        // Bottom highlight
        ctx.fillStyle = '#9ee746';
        ctx.fillRect(p.x + 8, bY + 20, 6, bottomHeight - 20);
        ctx.fillRect(p.x + 8, bY + 4, 6, 12);
      }

      ctx.restore();
    });
  }

  drawCoins() {
    const ctx = this.ctx;
    ctx.save();

    this.coins.forEach(c => {
      // Golden coin rendering with shininess
      ctx.fillStyle = '#ffd700';
      ctx.strokeStyle = '#b8860b';
      ctx.lineWidth = 2;

      // Glow if neon/sunset
      if (this.activeTheme === 'theme-neon' || this.activeTheme === 'theme-sunset') {
        ctx.shadowColor = '#ffd700';
        ctx.shadowBlur = 10;
      }

      ctx.beginPath();
      ctx.arc(c.x, c.y, c.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Coin inner details
      ctx.fillStyle = '#fff9a6';
      ctx.beginPath();
      ctx.arc(c.x - 2, c.y - 2, c.radius * 0.4, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  drawPowerups() {
    const ctx = this.ctx;
    ctx.save();

    this.powerups.forEach(pw => {
      const yWithOffset = pw.y + pw.yOffset;
      
      let mainColor = '#00f0ff';
      let symbol = 'S'; // Shield
      if (pw.type === 'magnet') {
        mainColor = '#ffd700';
        symbol = 'M';
      } else if (pw.type === 'slowmo') {
        mainColor = '#d000ff';
        symbol = 'T'; // Time
      } else if (pw.type === 'ammo') {
        mainColor = '#39ff14';
        symbol = '⚡'; // Energy cell symbol
      }

      // Outer glow circle
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.strokeStyle = mainColor;
      ctx.lineWidth = 2.5;
      
      ctx.shadowColor = mainColor;
      ctx.shadowBlur = 12;

      ctx.beginPath();
      ctx.arc(pw.x, yWithOffset, pw.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0; // Reset

      // Text icon in the center
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px Outfit';
      if (this.activeTheme === 'theme-retro') {
        ctx.font = '8px "Press Start 2P"';
      }
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(symbol, pw.x, yWithOffset + 1);
    });

    ctx.restore();
  }

  drawParticles() {
    const ctx = this.ctx;
    ctx.save();

    this.particles.forEach(p => {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.life;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  drawBird() {
    const skin = SKINS[this.activeSkinIndex];
    skin.draw(this.ctx, this.bird.x, this.bird.y, this.bird.size, this.bird.flapState, this.bird.angle);

    // Draw attached weapon blaster
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(this.bird.x, this.bird.y);
    ctx.rotate(this.bird.angle);
    
    ctx.fillStyle = '#455a64'; // Gun grey
    ctx.strokeStyle = '#263238';
    ctx.lineWidth = 1.5;
    
    // Draw barrel
    ctx.fillRect(this.bird.size * 0.25, this.bird.size * 0.1, this.bird.size * 0.7, this.bird.size * 0.35);
    ctx.strokeRect(this.bird.size * 0.25, this.bird.size * 0.1, this.bird.size * 0.7, this.bird.size * 0.35);
    
    // Gun body/receiver
    ctx.fillStyle = '#263238';
    ctx.fillRect(0, 0, this.bird.size * 0.35, this.bird.size * 0.55);
    
    // Bright glowing nozzle muzzle
    ctx.fillStyle = skin.secondary || '#ff007f';
    ctx.fillRect(this.bird.size * 0.85, this.bird.size * 0.12, this.bird.size * 0.15, this.bird.size * 0.3);

    ctx.restore();

    // Draw active Shield overlay (Bubble around bird)
    if (this.activePowerups.shield.duration > 0) {
      ctx.save();
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 3;
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 15;
      ctx.globalAlpha = 0.65 + Math.sin(this.timeCounter * 12) * 0.15; // Pulse opacity

      ctx.beginPath();
      ctx.arc(this.bird.x, this.bird.y, this.bird.size * 1.5, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
    }
  }

  drawGround() {
    const ctx = this.ctx;
    const groundHeight = 40;
    const y = this.height - groundHeight;

    ctx.save();

    if (this.activeTheme === 'theme-neon') {
      // Solid dark ground with top neon border
      ctx.fillStyle = '#090412';
      ctx.fillRect(0, y, this.width, groundHeight);
      
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 4;
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();

    } else if (this.activeTheme === 'theme-pastel') {
      // Soft sand-beige ground with clean border
      ctx.fillStyle = '#e0d8cc';
      ctx.fillRect(0, y, this.width, groundHeight);

      ctx.strokeStyle = '#8d7862';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();

    } else if (this.activeTheme === 'theme-sunset') {
      // Glowing purple ground with synth grids scrolling
      ctx.fillStyle = '#1a062f';
      ctx.fillRect(0, y, this.width, groundHeight);

      ctx.strokeStyle = '#ff71ce';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();

      // Diagonal ground grid perspective wires
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(255, 113, 206, 0.4)';
      const step = 40;
      const scrollOffset = this.bgOffsetNear % step;
      for (let i = -10; i < this.width + 10; i += step) {
        ctx.beginPath();
        ctx.moveTo(i - scrollOffset, y);
        ctx.lineTo(i - scrollOffset - 15, this.height);
        ctx.stroke();
      }

    } else {
      // 8-Bit Retro: Ground structure with grass edge and tiles (Scrolling)
      ctx.fillStyle = '#ded895';
      ctx.fillRect(0, y, this.width, groundHeight);

      // Grass top tiling (scrolling pattern)
      ctx.fillStyle = '#73bf2e';
      ctx.fillRect(0, y, this.width, 10);
      
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, y, this.width, 3); // top border

      // Scrolling lines on ground
      ctx.fillStyle = '#5aa42d';
      const step = 20;
      const offset = Math.floor(this.bgOffsetNear) % step;
      for (let i = 0; i < this.width + step; i += step) {
        ctx.fillRect(i - offset, y + 3, 4, 7);
      }
    }

    ctx.restore();
  }

  // ------------------------------------------------------------------------
  // Boss Methods
  // ------------------------------------------------------------------------
  spawnBoss() {
    const groundHeight = 40;
    const minY = 80;
    const maxY = this.height - groundHeight - 80;
    const baseY = minY + Math.random() * (maxY - minY);
    this.boss = {
      x: this.width + 70,
      y: baseY,
      baseY: baseY,
      radius: 50,
      amplitude: 28 + Math.random() * 18,
      phase: Math.random() * Math.PI * 2,
      wingState: false,
      wingTimer: 0,
      hp: 5,
      maxHp: 5,
      fireTimer: 0,
      fireInterval: this.difficulty === 'hard' ? 60 : this.difficulty === 'normal' ? 85 : 110,
      hitFlash: 0
    };
  }

  hitBoss() {
    if (!this.boss) return;
    this.boss.hp--;
    this.boss.hitFlash = 12;
    this.triggerScreenShake();
    const fireColors = ['#ff4500', '#ff8c00', '#ffd700', '#ff6347'];
    // Partial hit burst
    for (let k = 0; k < 14; k++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 4;
      this.particles.push({
        x: this.boss.x + (Math.random() * 24 - 12),
        y: this.boss.y + (Math.random() * 24 - 12),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        radius: Math.random() * 4 + 2,
        color: fireColors[Math.floor(Math.random() * fireColors.length)],
        life: 0.9, decay: 0.04
      });
    }

    if (this.boss.hp <= 0) {
      // BOSS DEAD! Massive explosion
      window.gameAudio.playExplosion();
      this.score += 5;
      this.hudScore.innerText = this.score;
      const bx = this.boss.x, by = this.boss.y;
      // Fire burst
      for (let k = 0; k < 55; k++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.5 + Math.random() * 7;
        this.particles.push({
          x: bx + (Math.random() * 50 - 25),
          y: by + (Math.random() * 50 - 25),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2,
          radius: Math.random() * 7 + 3,
          color: fireColors[Math.floor(Math.random() * fireColors.length)],
          life: 1.3, decay: 0.018
        });
      }
      // Smoke puffs
      for (let k = 0; k < 18; k++) {
        this.particles.push({
          x: bx + (Math.random() * 50 - 25),
          y: by + (Math.random() * 50 - 25),
          vx: Math.random() * 3 - 1.5,
          vy: -1 - Math.random() * 3,
          radius: Math.random() * 12 + 5,
          color: '#1a1a1a',
          life: 1.0, decay: 0.016
        });
      }
      this.boss = null;
      this.fireballs = []; // Clear all remaining fireballs
    }
  }

  drawBossWarning() {
    if (this.bossWarning <= 0 || this.state !== STATE_PLAYING) return;
    const ctx = this.ctx;
    const alpha = (Math.floor(this.bossWarning / 8) % 2 === 0) ? 0.95 : 0.25;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#ff2200';
    ctx.shadowColor = '#ff2200';
    ctx.shadowBlur = 20;
    ctx.font = 'bold 32px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⚠ BOSS INCOMING! ⚠', this.width / 2, 80);
    ctx.shadowBlur = 0;
    ctx.restore();
  }

  drawBoss() {
    if (!this.boss) return;
    const ctx = this.ctx;
    const b = this.boss;
    const r = b.radius;

    // --- HP Bar above boss ---
    const barW = r * 3.2;
    const barX = b.x - barW / 2;
    const barY = b.y - r - 28;
    ctx.save();
    // Background track
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.beginPath();
    ctx.roundRect(barX - 3, barY - 3, barW + 6, 18, 4);
    ctx.fill();
    // HP fill
    const hpRatio = b.hp / b.maxHp;
    const hpColor = hpRatio > 0.6 ? '#22ee22' : hpRatio > 0.3 ? '#ffaa00' : '#ff2200';
    ctx.fillStyle = hpColor;
    ctx.shadowColor = hpColor;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW * hpRatio, 12, 3);
    ctx.fill();
    ctx.shadowBlur = 0;
    // Border
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW, 12, 3);
    ctx.stroke();
    // BOSS label
    ctx.fillStyle = '#ffdd00';
    ctx.shadowColor = '#ffaa00';
    ctx.shadowBlur = 6;
    ctx.font = 'bold 11px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText('👑 BOSS', b.x, barY - 2);
    ctx.shadowBlur = 0;
    ctx.restore();

    // --- Draw Boss Body ---
    ctx.save();
    ctx.translate(b.x, b.y);

    // Hit flash
    if (b.hitFlash > 0) ctx.globalAlpha = b.hitFlash % 2 === 0 ? 0.25 : 1.0;

    const wing = b.wingState;
    const wingUpAngle = wing ? -0.75 : 0.55;

    // Back wing
    ctx.save();
    ctx.rotate(Math.PI + wingUpAngle * 0.65);
    ctx.fillStyle = '#5c0000';
    ctx.strokeStyle = '#380000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-r*0.4, -r*1.55, -r*1.6, -r*1.8, -r*2.2, -r*0.4);
    ctx.bezierCurveTo(-r*1.4, r*0.1, -r*0.5, r*0.2, 0, 0);
    ctx.fill(); ctx.stroke();
    ctx.restore();

    // Front wing
    ctx.save();
    ctx.rotate(-wingUpAngle);
    ctx.fillStyle = '#8b0000';
    ctx.strokeStyle = '#380000';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-r*0.3, -r*1.65, r*0.5, -r*2.5, r*1.9, -r*1.3);
    ctx.bezierCurveTo(r*1.2, -r*0.3, r*0.3, r*0.0, 0, 0);
    ctx.fill(); ctx.stroke();
    ctx.restore();

    // Tail
    ctx.fillStyle = '#a93226';
    ctx.beginPath();
    ctx.moveTo(-r*0.65, r*0.3);
    ctx.bezierCurveTo(-r*1.7, r*0.7, -r*2.4, -r*0.2, -r*3.0, r*0.9);
    ctx.bezierCurveTo(-r*2.0, r*0.4, -r*1.1, r*0.7, -r*0.65, r*0.3);
    ctx.fill();

    // Main body
    const bodyGrad = ctx.createRadialGradient(-r*0.2, -r*0.1, r*0.05, -r*0.2, -r*0.1, r*0.9);
    bodyGrad.addColorStop(0, '#e74c3c');
    bodyGrad.addColorStop(1, '#5c1010');
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = '#380000';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 0, r*0.85, r*0.58, 0, 0, Math.PI*2);
    ctx.fill(); ctx.stroke();

    // Underbelly
    ctx.fillStyle = 'rgba(255,160,100,0.38)';
    ctx.beginPath();
    ctx.ellipse(0, r*0.2, r*0.52, r*0.28, 0, 0, Math.PI*2);
    ctx.fill();

    // Spikes on back
    ctx.fillStyle = '#e67e22';
    ctx.strokeStyle = '#d35400';
    ctx.lineWidth = 1.5;
    for (let s = 0; s < 4; s++) {
      const sx = -r*0.4 + s * r*0.3;
      ctx.beginPath();
      ctx.moveTo(sx - r*0.08, -r*0.45);
      ctx.lineTo(sx, -r*0.75);
      ctx.lineTo(sx + r*0.08, -r*0.45);
      ctx.fill(); ctx.stroke();
    }

    // Head
    ctx.fillStyle = '#c0392b';
    ctx.strokeStyle = '#7b241c';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(r*0.78, -r*0.12, r*0.46, r*0.35, -0.2, 0, Math.PI*2);
    ctx.fill(); ctx.stroke();

    // Open jaw
    ctx.fillStyle = '#7b0000';
    ctx.beginPath();
    ctx.moveTo(r*0.42, r*0.06);
    ctx.lineTo(r*1.3, r*0.14);
    ctx.lineTo(r*1.3, r*0.28);
    ctx.lineTo(r*0.42, r*0.18);
    ctx.closePath(); ctx.fill();

    // Teeth
    ctx.fillStyle = '#f0f0e0';
    for (let t = 0; t < 5; t++) {
      ctx.beginPath();
      ctx.moveTo(r*(0.52 + t*0.16), r*0.08);
      ctx.lineTo(r*(0.60 + t*0.16), r*0.22);
      ctx.lineTo(r*(0.68 + t*0.16), r*0.08);
      ctx.fill();
    }

    // Snout
    ctx.fillStyle = '#a93226';
    ctx.beginPath();
    ctx.ellipse(r*1.15, -r*0.07, r*0.24, r*0.17, -0.2, 0, Math.PI*2);
    ctx.fill();

    // Big horns
    ctx.fillStyle = '#e67e22';
    ctx.strokeStyle = '#c0392b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(r*0.55, -r*0.42);
    ctx.lineTo(r*0.38, -r*1.05);
    ctx.lineTo(r*0.74, -r*0.46);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(r*0.86, -r*0.42);
    ctx.lineTo(r*0.92, -r*1.02);
    ctx.lineTo(r*1.06, -r*0.46);
    ctx.fill(); ctx.stroke();

    // Glowing eye
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(r*0.9, -r*0.2, r*0.14, 0, Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#ff1100';
    ctx.shadowColor = '#ff4500';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(r*0.95, -r*0.2, r*0.075, 0, Math.PI*2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Fire nostrils
    ctx.fillStyle = '#ff7700';
    ctx.shadowColor = '#ff4500';
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(r*1.34, -r*0.04, r*0.065, 0, Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(r*1.36, -r*0.21, r*0.055, 0, Math.PI*2);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();
  }

  drawShrine() {
    if (!this.shrine) return;
    const ctx = this.ctx;
    const s = this.shrine;
    ctx.save();
    ctx.fillStyle = '#9c27b0';
    ctx.strokeStyle = '#4a148c';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.rect(s.x - s.radius, s.y - s.radius, s.radius * 2, s.radius * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e1bee7';
    ctx.font = 'bold 20px Outfit';
    ctx.textAlign = 'center';
    ctx.fillText('⚡', s.x, s.y + 7);
    ctx.restore();
  }

  drawFireballs() {
    const ctx = this.ctx;
    this.fireballs.forEach(fb => {
      ctx.save();
      ctx.translate(fb.x, fb.y);
      ctx.rotate(fb.angle);

      // Outer glow halo
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, fb.radius * 1.8);
      grad.addColorStop(0, 'rgba(255,220,50,0.95)');
      grad.addColorStop(0.45, 'rgba(255,80,0,0.7)');
      grad.addColorStop(1, 'rgba(200,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, fb.radius * 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Bright core
      ctx.fillStyle = '#fff9c0';
      ctx.shadowColor = '#ff6600';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(0, 0, fb.radius * 0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.restore();
    });
  }

  // ------------------------------------------------------------------------
  // Animation Loop / Timing
  // ------------------------------------------------------------------------
    // ------------------------------------------------------------------------
    // Weapon Actions, HUD & Collisions
    // ------------------------------------------------------------------------
    fireLaser() {
      if (this.state !== STATE_PLAYING) return;
      if (this.ammo <= 0) return;

      this.ammo--;
      this.updateAmmoHUD();
      window.gameAudio.playLaser();

      const speed = 11;
      const spawnX = this.bird.x + Math.cos(this.bird.angle) * (this.bird.size * 0.9);
      const spawnY = this.bird.y + Math.sin(this.bird.angle) * (this.bird.size * 0.9) + (this.bird.size * 0.25);

      const vx = Math.cos(this.bird.angle) * speed;
      const vy = Math.sin(this.bird.angle) * speed;

      this.lasers.push({
        x: spawnX,
        y: spawnY,
        vx: vx + 2.5, // keep laser faster than scrolling
        vy: vy,
        length: 18,
        height: 4,
        color: SKINS[this.activeSkinIndex].secondary || '#ff007f'
      });

      // Muzzle particles
      const pCol = SKINS[this.activeSkinIndex].color;
      for (let i = 0; i < 5; i++) {
        this.particles.push({
          x: spawnX,
          y: spawnY,
          vx: vx * 0.3 + (Math.random() * 2 - 1),
          vy: vy * 0.3 + (Math.random() * 2 - 1),
          radius: Math.random() * 3 + 1.5,
          color: pCol,
          life: 0.7,
          decay: 0.08
        });
      }
    }

    updateAmmoHUD() {
      if (!this.hudAmmo) return;
      this.hudAmmo.innerHTML = '';
      for (let i = 0; i < this.maxAmmo; i++) {
        const charge = document.createElement('div');
        charge.className = 'ammo-charge';
        if (i >= this.ammo) {
          charge.classList.add('empty');
        }
        this.hudAmmo.appendChild(charge);
      }
    }

    checkLaserPipeCollision(laser, pipe) {
      if (pipe.intangible || pipe.broken) return false;

      const groundHeight = 40;
      const playHeight = this.height - groundHeight;
      
      const pipeLeft = pipe.x;
      const pipeRight = pipe.x + pipe.width;
      const topPipeBottom = pipe.topHeight + pipe.yOffset;
      const bottomPipeTop = playHeight - pipe.bottomHeight + pipe.yOffset;

      if (laser.x + laser.length > pipeLeft && laser.x < pipeRight) {
        if (laser.y < topPipeBottom || laser.y > bottomPipeTop) {
          return true;
        }
      }
      return false;
    }

    destroyPipe(pipe) {
      pipe.broken = true;
      pipe.intangible = true;
      window.gameAudio.playExplosion();
      this.triggerScreenShake();

      // Bullet destruction rewards +1 extra point!
      this.score++;
      this.hudScore.innerText = this.score;

      const groundHeight = 40;
      const playHeight = this.height - groundHeight;

      // Explode Top Pipe debris
      for (let i = 0; i < 12; i++) {
        this.particles.push({
          x: pipe.x + pipe.width / 2 + (Math.random() * 20 - 10),
          y: (pipe.topHeight + pipe.yOffset) - (Math.random() * 30),
          vx: Math.random() * 6 - 3,
          vy: Math.random() * 6 - 3,
          radius: Math.random() * 4 + 2,
          color: this.activeTheme === 'theme-neon' ? '#ff007f' : '#73bf2e',
          life: 0.9,
          decay: 0.04
        });
      }

      // Explode Bottom Pipe debris
      for (let i = 0; i < 12; i++) {
        this.particles.push({
          x: pipe.x + pipe.width / 2 + (Math.random() * 20 - 10),
          y: (playHeight - pipe.bottomHeight + pipe.yOffset) + (Math.random() * 30),
          vx: Math.random() * 6 - 3,
          vy: Math.random() * 6 - 3,
          radius: Math.random() * 4 + 2,
          color: this.activeTheme === 'theme-neon' ? '#00f0ff' : '#73bf2e',
          life: 0.9,
          decay: 0.04
        });
      }
    }

    drawLasers() {
      const ctx = this.ctx;
      ctx.save();
      
      this.lasers.forEach(l => {
        ctx.fillStyle = l.color;
        ctx.shadowColor = l.color;
        ctx.shadowBlur = 8;
        
        ctx.beginPath();
        ctx.fillRect(l.x, l.y, l.length, l.height);
        
        // Inner core glow
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(l.x + 2, l.y + 0.5, l.length - 4, l.height - 1);
      });
      
      ctx.restore();
    }

    animate() {
      let lastTime = 0;
      const loop = (timestamp) => {
        if (!lastTime) lastTime = timestamp;
        const elapsed = timestamp - lastTime;
        lastTime = timestamp;

        const clampedElapsed = Math.min(elapsed, 100);
        
        this.update(clampedElapsed);
        this.draw();

        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
}

// Instantiate the game when DOM is loaded
window.addEventListener('DOMContentLoaded', () => {
  window.game = new BflappyGame();
});
