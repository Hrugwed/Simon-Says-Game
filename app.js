// Game state management
class SimonSaysGame {
    constructor() {
        this.gameSeq = [];
        this.userSeq = [];
        this.colors = ["red", "blue", "green", "yellow"];
        this.isStarted = false;
        this.level = 0;
        this.highScore = parseInt(localStorage.getItem('simonHighScore')) || 0;
        this.soundEnabled = true;
        this.isUserTurn = false;
        
        this.initializeElements();
        this.setupEventListeners();
        this.updateDisplay();
    }
    
    initializeElements() {
        this.levelDisplay = document.getElementById('level-display');
        this.highScoreDisplay = document.getElementById('high-score');
        this.gameMessage = document.getElementById('game-message');
        this.startBtn = document.getElementById('start-btn');
        this.resetBtn = document.getElementById('reset-btn');
        this.soundBtn = document.getElementById('sound-btn');
        this.buttons = document.querySelectorAll('.btn');
        this.backgroundMusic = document.getElementById('background-music');
        this.wrongSound = document.getElementById('wrong-sound');
        this.buttonSound = document.getElementById('button-sound');
    }
    
    setupEventListeners() {
        // Button clicks
        this.buttons.forEach(btn => {
            btn.addEventListener('click', () => this.handleButtonClick(btn));
            btn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleButtonClick(btn);
                }
            });
        });
        
        // Control buttons
        this.startBtn.addEventListener('click', () => this.startGame());
        this.resetBtn.addEventListener('click', () => this.resetGame());
        this.soundBtn.addEventListener('click', () => this.toggleSound());
        
        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !this.isStarted) {
                this.startGame();
            }
            
            // Number keys for buttons
            const keyMap = { '1': 'red', '2': 'blue', '3': 'green', '4': 'yellow' };
            if (keyMap[e.key] && this.isUserTurn) {
                const btn = document.getElementById(keyMap[e.key]);
                this.handleButtonClick(btn);
            }
        });
        
        // Prevent context menu on buttons
        this.buttons.forEach(btn => {
            btn.addEventListener('contextmenu', (e) => e.preventDefault());
        });
    }
    
    startGame() {
        if (this.isStarted) return;
        
        this.isStarted = true;
        this.level = 0;
        this.gameSeq = [];
        this.userSeq = [];
        this.isUserTurn = false;
        
        this.updateDisplay();
        this.playBackgroundMusic();
        this.levelUp();
        
        this.startBtn.textContent = 'Playing...';
        this.startBtn.disabled = true;
    }
    
    resetGame() {
        this.isStarted = false;
        this.level = 0;
        this.gameSeq = [];
        this.userSeq = [];
        this.isUserTurn = false;
        
        this.updateDisplay();
        this.stopBackgroundMusic();
        this.resetButtonStates();
        
        this.startBtn.textContent = 'Start Game';
        this.startBtn.disabled = false;
        this.gameMessage.textContent = 'Press Start Game or Enter to begin!';
    }
    
    levelUp() {
        this.userSeq = [];
        this.level++;
        this.isUserTurn = false;
        
        this.updateDisplay();
        this.addGlowEffect();
        
        // Add random color to sequence
        const randomColor = this.colors[Math.floor(Math.random() * this.colors.length)];
        this.gameSeq.push(randomColor);
        
        this.gameMessage.textContent = `Level ${this.level} - Watch the sequence!`;
        this.playSequence();
    }
    
    async playSequence() {
        for (let i = 0; i < this.gameSeq.length; i++) {
            await this.delay(500);
            const color = this.gameSeq[i];
            const button = document.getElementById(color);
            this.gameFlash(button);
            this.playButtonSound();
            await this.delay(600);
        }
        
        this.isUserTurn = true;
        this.gameMessage.textContent = `Level ${this.level} - Your turn! (Use 1-4 keys or click)`;
    }
    
    handleButtonClick(button) {
        if (!this.isStarted || !this.isUserTurn) return;
        
        const color = button.id;
        this.userFlash(button);
        this.playButtonSound();
        
        this.userSeq.push(color);
        this.checkUserSequence();
    }
    
    checkUserSequence() {
        const currentIndex = this.userSeq.length - 1;
        
        if (this.userSeq[currentIndex] !== this.gameSeq[currentIndex]) {
            this.gameOver();
            return;
        }
        
        if (this.userSeq.length === this.gameSeq.length) {
            this.isUserTurn = false;
            this.gameMessage.textContent = `Level ${this.level} completed!`;
            
            // Check for high score
            if (this.level > this.highScore) {
                this.highScore = this.level;
                localStorage.setItem('simonHighScore', this.highScore.toString());
                this.highScoreDisplay.classList.add('high-score-achieved');
                setTimeout(() => this.highScoreDisplay.classList.remove('high-score-achieved'), 1000);
            }
            
            setTimeout(() => this.levelUp(), 1000);
        }
    }
    
    gameOver() {
        this.isStarted = false;
        this.isUserTurn = false;
        
        this.gameMessage.textContent = `Game Over! You reached level ${this.level}. High Score: ${this.highScore}`;
        this.playWrongSound();
        this.addShakeEffect();
        this.addDangerFlash();
        
        this.startBtn.textContent = 'Play Again';
        this.startBtn.disabled = false;
        
        this.updateDisplay();
    }
    
    // Visual effects
    gameFlash(button) {
        button.classList.add('flash');
        setTimeout(() => button.classList.remove('flash'), 400);
    }
    
    userFlash(button) {
        button.classList.add('user-flash');
        setTimeout(() => button.classList.remove('user-flash'), 200);
    }
    
    addGlowEffect() {
        document.body.classList.add('glow');
        setTimeout(() => document.body.classList.remove('glow'), 500);
    }
    
    addShakeEffect() {
        document.body.classList.add('shake');
        setTimeout(() => document.body.classList.remove('shake'), 300);
    }
    
    addDangerFlash() {
        document.body.classList.add('user-flash-danger');
        setTimeout(() => document.body.classList.remove('user-flash-danger'), 300);
    }
    
    resetButtonStates() {
        this.buttons.forEach(btn => {
            btn.classList.remove('flash', 'user-flash');
        });
        document.body.classList.remove('glow', 'shake', 'user-flash-danger');
    }
    
    // Audio management
    playBackgroundMusic() {
        if (this.soundEnabled && this.backgroundMusic) {
            this.backgroundMusic.volume = 0.3;
            this.backgroundMusic.play().catch(e => console.log('Background music not available'));
        }
    }
    
    stopBackgroundMusic() {
        if (this.backgroundMusic) {
            this.backgroundMusic.pause();
            this.backgroundMusic.currentTime = 0;
        }
    }
    
    playButtonSound() {
        if (this.soundEnabled && this.buttonSound) {
            this.buttonSound.currentTime = 0;
            this.buttonSound.play().catch(e => console.log('Button sound not available'));
        }
    }
    
    playWrongSound() {
        if (this.soundEnabled && this.wrongSound) {
            this.wrongSound.currentTime = 0;
            this.wrongSound.play().catch(e => console.log('Wrong sound not available'));
        }
    }
    
    toggleSound() {
        this.soundEnabled = !this.soundEnabled;
        this.soundBtn.textContent = this.soundEnabled ? '🔊 Sound' : '🔇 Muted';
        
        if (!this.soundEnabled) {
            this.stopBackgroundMusic();
        } else if (this.isStarted) {
            this.playBackgroundMusic();
        }
    }
    
    // Display updates
    updateDisplay() {
        this.levelDisplay.textContent = this.level;
        this.highScoreDisplay.textContent = this.highScore;
    }
    
    // Utility
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const game = new SimonSaysGame();
    
    // Add some fun interactions
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            if (game.isUserTurn) {
                btn.style.transform = 'scale(1.05)';
            }
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
});

// Service Worker registration for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('SW registered'))
            .catch(error => console.log('SW registration failed'));
    });
}