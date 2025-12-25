#!/usr/bin/env bash
set -euo pipefail

echo "[INFO] Installing dependencies (npm workspaces)..."
npm install

echo "[INFO] Starting development servers (frontend + backend)..."
npm run dev
