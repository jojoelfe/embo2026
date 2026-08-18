# Makefile for building the cisTEM workshop website

.PHONY: all build clean serve watch help

# Default target
all: build

# Build the website
build:
	@echo "Building website..."
	@./build.sh

# Clean generated files
clean:
	@echo "Cleaning generated files..."
	@rm -f index.html
	@echo "✓ Cleaned"

# Serve the website locally
serve: build
	@echo "Starting local web server on http://localhost:8000"
	@echo "Press Ctrl+C to stop"
	@python3 -m http.server 8000

# Watch for changes and rebuild (requires inotify-tools)
watch:
	@echo "Watching for changes to content.md..."
	@while true; do \
		inotifywait -e modify content.md 2>/dev/null && make build; \
	done

# Show help
help:
	@echo "Available targets:"
	@echo "  make build  - Build the website (default)"
	@echo "  make clean  - Remove generated files"
	@echo "  make serve  - Build and serve the website locally"
	@echo "  make watch  - Watch content.md and rebuild on changes"
	@echo "  make help   - Show this help message"
