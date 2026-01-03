#!/bin/bash
# Wrapper to run MCP server via podman
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
exec podman run --rm -i -v "${SCRIPT_DIR}":/app:Z -w /app node:22-alpine node dist/index.js
