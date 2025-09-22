# Clarity 🔍

> On-device AI reading & comprehension assistant: summarize, simplify, and explain any page privately.

Clarity is a Chrome extension that helps you understand web content better through AI-powered summarization, simplification, and Q&A - all processed locally on your device for maximum privacy.

## 🌟 Features

- **📝 Summarize**: Get concise summaries of any webpage
- **🎯 Simplify**: Transform complex content into easy-to-understand language  
- **❓ Explain**: Ask questions about selected text or entire pages
- **🔒 Privacy-First**: All processing happens on your device using Chrome's built-in AI
- **⚡ Fast Access**: Keyboard shortcuts and context menu integration
- **🎨 Clean UI**: Intuitive popup interface with accessibility features

## 🚀 Quick Start

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/jha-smriti/Clarity.git
   cd Clarity
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Generate icons**:
   ```bash
   npm run icons
   ```

4. **Load in Chrome**:
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (top right toggle)
   - Click "Load unpacked" and select the `extension` folder
   - Pin the Clarity extension to your toolbar

### Usage

#### Via Popup
1. Click the Clarity icon in your toolbar
2. Choose your desired action:
   - **Summarize**: Get a brief overview
   - **Simplify**: Make content easier to understand
   - **Ask**: Ask questions about the page

#### Via Keyboard Shortcuts
- `Ctrl+Shift+S`: Summarize current page
- `Ctrl+Shift+L`: Simplify current page
- `Ctrl+Shift+Q`: Ask a question about selected text

#### Via Context Menu
- Right-click anywhere on a page
- Select "Clarity: Summarize Page" from the context menu

## 📁 Project Structure

```
Clarity/
├── 📄 README.md              # Project documentation
├── 📄 package.json           # Node.js dependencies and scripts
├── 📄 LICENSE                # MIT License
├── 📄 ROADMAP_NEXT.md        # Development roadmap
├── 📄 TESTING.md             # Manual testing checklist
├── 🎨 assets/                # Brand assets and icons
│   ├── branding/             # Logo and brand materials
│   ├── icons/                # Source icons
│   └── store/                # Store listing assets
├── 🔧 extension/             # Chrome extension files
│   ├── 📄 manifest.json      # Extension configuration
│   ├── 📄 popup.html         # Main popup interface
│   ├── 🖼️ assets/            # Generated extension icons
│   ├── 💻 src/               # JavaScript source files
│   │   ├── aiClient.js       # AI integration layer
│   │   ├── background.js     # Service worker
│   │   ├── contentScript.js  # Page content processing
│   │   └── popup.js          # Popup interface logic
│   └── 🎨 styles/            # CSS stylesheets
│       └── popup.css         # Popup styling
└── 🛠️ scripts/               # Development tools
    ├── CLARITY.code-workspace # VS Code workspace
    └── generate-icons.mjs    # Icon generation script
```

## 🛠️ Development

### Prerequisites
- Node.js (v16 or higher)
- Chrome browser
- Basic knowledge of Chrome extension development

### Development Setup

1. **Fork and clone** the repository
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Generate icons** (required for extension):
   ```bash
   npm run icons
   ```
4. **Load the extension** in Chrome (see Installation section)
5. **Make changes** to the source files
6. **Reload extension** in Chrome to test changes

### Available Scripts

- `npm run icons` - Generate extension icons from source
- `npm run prepare` - Pre-commit hook (runs icon generation)
- `npm run prepack` - Pre-packaging script

### Key Files Explained

#### Extension Core
- **`manifest.json`**: Defines extension permissions, commands, and entry points
- **`popup.html/js`**: Main user interface for the extension
- **`background.js`**: Service worker handling extension lifecycle and context menus
- **`contentScript.js`**: Injected script for page content extraction

#### AI Integration
- **`aiClient.js`**: Wrapper for Chrome's built-in AI APIs with fallback heuristics

### Testing

Refer to `TESTING.md` for comprehensive manual testing scenarios covering:
- Different content types (news, Wikipedia, technical blogs)
- Edge cases (no text, very long pages)
- All interaction methods (popup, shortcuts, context menu)

## 🔮 Roadmap

See `ROADMAP_NEXT.md` for detailed development plans including:

- **Week 2**: Chrome AI API integration and chunking for large pages
- **Week 3**: UI improvements and accessibility features  
- **Week 4**: Automated testing and performance optimization
- **Week 5**: Documentation and demo preparation
- **Week 6**: Final polish and code audit

## 🎯 Vision

Provide an adaptive accessibility layer for the open web that reduces cognitive load for neurodivergent users, non-native speakers, and anyone facing information overwhelm.

## 🤝 Contributing

We welcome contributions! Here's how to get started:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Contribution Guidelines
- Follow existing code style and patterns
- Test your changes thoroughly using `TESTING.md`
- Update documentation as needed
- Keep commits focused and descriptive

## 🔒 Privacy & Security

Clarity is designed with privacy as a core principle:

- **On-device processing**: All AI operations use Chrome's built-in APIs
- **No data transmission**: Content never leaves your browser
- **Minimal permissions**: Only requests necessary permissions
- **Open source**: Full transparency in code and functionality

## 📋 Requirements

- Chrome 88+ (for Manifest V3 support)
- Chrome Canary recommended for latest AI features
- Enabled experimental AI flags (when using Chrome's built-in AI)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Chrome team for built-in AI APIs
- Open source community for inspiration and best practices
- All contributors and testers

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/jha-smriti/Clarity/issues)
- **Discussions**: [GitHub Discussions](https://github.com/jha-smriti/Clarity/discussions)

---

**Made with ❤️ for better web reading experiences**
- AI Client: capability detection wrapper around (future) chrome.ai.* namespaces with fallback heuristics.
- Chunking pipeline: sentence segmentation → bounded 4k char chunks → per-chunk summary → meta-summary.
- Q&A reducer: sentence scoring (keyword hits + punctuation + length) to cap context before prompt.

## Accessibility & UX Principles
- Low visual stress color palette with sufficient contrast
- Keyboard navigation for mode tabs and buttons
- Clear loading and completion states

## Roadmap Snapshot (Next)
- Week 3: Visual polish (sidebar option), accessibility audit (ARIA roles, high-contrast toggle), streaming outputs if API events exist.
- Week 4: Automated tests (extraction, chunk pipeline), performance profiling, linting/formatting.
- Week 5: Demo video + expanded README sections (privacy model, architecture diagram, accessibility statement).
- Week 6: Final QA, packaging, submission readiness.

## Contributing
Early prototype—issues and improvement suggestions welcome.

## Assets & Branding
Icon & branding sources are under `assets/`:

```
assets/
  icons/        # logo.svg (source) + generated PNG sizes
  branding/     # palette.md, hero-banner.svg
  store/        # (future) promo images & screenshots
```

### Generate Icons
Install dependencies then run the script to (re)build PNG icons into `extension/assets/`:

```powershell
pnpm install   # or: npm install
pnpm run icons # or: npm run icons
```

This exports: 16, 32, 48, 128, 256, 512 px. The manifest currently uses 16/32/48/128.

### Screenshot / Store Guidelines (Planned Week 5)
- 1280x800 or 640x400 landscape screenshots.
- Show each mode (Summarize, Simplify with level, Ask Q&A) and privacy angle.
- Keep consistent dark theme; avoid clutter.

### Color Tokens
See `assets/branding/palette.md` for semantic mapping. Do not hardcode raw hex outside CSS variable definitions.

## License
MIT (to be added)
