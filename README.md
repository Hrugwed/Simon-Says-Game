# 🎮 Simon Says Game

A modern, responsive Simon Says memory game built with vanilla JavaScript, HTML5, and CSS3. Test your memory skills and see how far you can go!

![Simon Says Game](https://img.shields.io/badge/Game-Simon%20Says-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)
![HTML5](https://img.shields.io/badge/HTML5-5-orange)
![CSS3](https://img.shields.io/badge/CSS3-3-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- **Modern UI/UX**: Beautiful gradient design with smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Accessibility**: Full keyboard support and screen reader compatibility
- **Sound Effects**: Background music and button click sounds
- **High Score Tracking**: Local storage persistence for high scores
- **Progressive Web App**: Can be installed on mobile devices
- **Multiple Input Methods**: Mouse clicks, keyboard (1-4 keys), and touch support

## 🚀 Live Demo

[Play the game live on Vercel](https://simon-says-game.vercel.app)

## 🎯 How to Play

1. **Start the Game**: Click "Start Game" or press Enter
2. **Watch the Sequence**: Pay attention to the colored buttons that light up
3. **Repeat the Pattern**: Click the buttons in the same order
4. **Advance Levels**: Each level adds one more button to the sequence
5. **Beat Your High Score**: Try to reach the highest level possible!

### Controls
- **Mouse**: Click on the colored buttons
- **Keyboard**: Use keys 1-4 (Red=1, Blue=2, Green=3, Yellow=4)
- **Touch**: Tap the buttons on mobile devices

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and accessibility features
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript ES6+**: Object-oriented programming with classes and modules
- **Web APIs**: Local Storage, Audio API, and Service Workers
- **Vercel**: Static site hosting and deployment

## 📁 Project Structure

```
simon-says-game/
├── index.html          # Main HTML file
├── style.css           # CSS styles and animations
├── app.js             # JavaScript game logic
├── package.json       # Project dependencies and scripts
├── vercel.json        # Vercel deployment configuration
├── README.md          # Project documentation
└── audio/             # Sound effects and background music
    ├── background-music.mp3
    ├── button-click.mp3
    └── wrong-47985.mp3
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- Node.js (optional, for local development)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/simon-says-game.git
   cd simon-says-game
   ```

2. **Install dependencies** (optional)
   ```bash
   npm install
   ```

3. **Run locally**
   ```bash
   # Using npm
   npm run dev
   
   # Or simply open index.html in your browser
   ```

### Development Scripts

- `npm run dev` - Start development server with live reload
- `npm run start` - Start production server
- `npm run build` - Build the project (no build step required)
- `npm run deploy` - Deploy to Vercel

## 🌐 Deployment

### Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Or connect your GitHub repository to Vercel for automatic deployments**

### Deploy to Other Platforms

This is a static site that can be deployed to any static hosting service:
- Netlify
- GitHub Pages
- Firebase Hosting
- AWS S3 + CloudFront

## 🎨 Customization

### Adding New Colors
1. Add new color classes in `style.css`
2. Update the `colors` array in `app.js`
3. Add corresponding buttons in `index.html`

### Modifying Game Difficulty
- Adjust timing in the `playSequence()` method
- Change the delay between button flashes
- Modify the flash duration

### Styling Changes
- Update CSS variables for consistent theming
- Modify gradient colors in the `.btn` classes
- Adjust animation timings and effects

## 🔧 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Mobile Features

- Touch-optimized button sizes
- Responsive grid layout
- Swipe gestures support
- PWA installation capability

## 🎵 Audio Features

- Background music with volume control
- Button click sound effects
- Game over sound effects
- Mute/unmute functionality

## 🏆 High Score System

- Local storage persistence
- High score celebration animation
- Cross-session score retention

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Portfolio: [Your Portfolio](https://yourportfolio.com)

## 🙏 Acknowledgments

- Inspired by the classic Simon electronic game
- Background music by Gibran Alcocer
- Sound effects from freesound.org
- Fonts from Google Fonts (Orbitron)

## 📈 Future Enhancements

- [ ] Multiplayer mode
- [ ] Different difficulty levels
- [ ] Custom color themes
- [ ] Leaderboard system
- [ ] More sound effects
- [ ] Haptic feedback for mobile
- [ ] Voice commands
- [ ] Statistics tracking

---

⭐ **Star this repository if you found it helpful!**
