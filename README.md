# EMBL 2026 cisTEM Workshop Website

This repository contains a build system to convert the workshop content from Markdown to a styled HTML website with copyable code blocks.

## Features

- **Automatic conversion** from Markdown to HTML using Pandoc
- **Custom styling** with clean, modern CSS
- **Click-to-copy functionality** for all code blocks and inline code
- **Table of contents** automatically generated
- **Responsive design** that works on all devices

## Quick Start

### Build the website

```bash
./build.sh
```

Or using Make:

```bash
make build
```

This will generate `index.html` from `content.md`.

### View the website

Open `index.html` in your browser, or serve it locally:

```bash
make serve
```

Then visit: http://localhost:8000

## Available Commands

### Using the build script

```bash
./build.sh          # Build the website
```

### Using Make

```bash
make build          # Build the website (default)
make clean          # Remove generated files
make serve          # Build and serve locally on port 8000
make watch          # Watch for changes and auto-rebuild (requires inotify-tools)
make help           # Show help message
```

## Project Structure

```
.
├── content.md       # Source markdown file (edit this)
├── style.css        # Custom stylesheet
├── copy-code.js     # JavaScript for copy functionality
├── build.sh         # Build script
├── Makefile         # Build automation
├── index.html       # Generated website (do not edit directly)
└── README.md        # This file
```

## Editing Content

1. Edit `content.md` with your workshop content
2. Use standard Markdown syntax
3. Wrap commands in backticks for inline code: \`command\`
4. Use code blocks for multi-line commands:
   ````
   ```
   command1
   command2
   ```
   ````
5. Run `./build.sh` or `make build` to regenerate the website

## Customization

### Styling

Edit `style.css` to customize:
- Colors (see CSS variables at the top)
- Fonts
- Layout
- Copy button appearance

### JavaScript

Edit `copy-code.js` to customize:
- Copy button behavior
- Success feedback
- Keyboard shortcuts

### Pandoc Options

Edit `build.sh` to customize:
- Table of contents settings
- Metadata
- Additional pandoc features

## Requirements

- Pandoc 3.0+ (installed)
- Python 3 (for local serving)
- Modern web browser

## Copy Functionality

- **Code blocks**: Hover over any code block and click the "Copy" button
- **Inline code**: Click any inline code element to copy it
- Visual feedback confirms successful copy

## License

Workshop content for EMBL 2026 cisTEM Workshop.
