#!/bin/bash
# Build script to convert content.md to HTML using pandoc

set -e  # Exit on error

# Configuration
INPUT_FILE="content.md"
OUTPUT_FILE="index.html"
CSS_FILE="style.css"
JS_FILE="copy-code.js"

echo "Building website from ${INPUT_FILE}..."

# Check if input file exists
if [ ! -f "$INPUT_FILE" ]; then
  echo "Error: ${INPUT_FILE} not found!"
  exit 1
fi

# Extract the first line and remove the leading '# ' to use as title
TITLE=$(head -n 1 "$INPUT_FILE" | sed 's/^# *//')

# Convert markdown to HTML using pandoc
pandoc "$INPUT_FILE" \
  --from markdown \
  --to html5 \
  --standalone \
  --css="$CSS_FILE" \
  --include-after-body=<(echo "<script src='${JS_FILE}'></script>") \
  --metadata title="$TITLE" \
  -o "$OUTPUT_FILE"

echo "✓ Successfully generated ${OUTPUT_FILE}"
echo ""
echo "To view the website:"
echo "  - Open ${OUTPUT_FILE} in your browser, or"
echo "  - Run: python3 -m http.server 8000"
echo "  - Then visit: http://localhost:8000"
