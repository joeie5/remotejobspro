#!/usr/bin/env bash
# Exit on error
set -o errexit

# Install Python dependencies
pip install -r requirements.txt

# Install Playwright Chromium and its system dependencies
# (Render's Ubuntu environment may need --with-deps)
playwright install --with-deps chromium

echo "Build complete!"
