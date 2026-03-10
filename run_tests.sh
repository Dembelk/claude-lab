#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FAILED=0

echo "=== Running Python tests ==="
PYTEST_BIN="$SCRIPT_DIR/python/.venv/bin/pytest"
if [ ! -x "$PYTEST_BIN" ]; then
  echo "✗ Python tests failed: venv not found — run: python -m venv python/.venv && python/.venv/bin/pip install pytest"
  FAILED=1
else
  if "$PYTEST_BIN" "$SCRIPT_DIR/python/" -v; then
    echo "✓ Python tests passed"
  else
    echo "✗ Python tests failed"
    FAILED=1
  fi
fi

echo ""
echo "=== Running TypeScript tests ==="
if (cd "$SCRIPT_DIR/typescript" && npx vitest run); then
  echo "✓ TypeScript tests passed"
else
  echo "✗ TypeScript tests failed"
  FAILED=1
fi

echo ""
if [ $FAILED -eq 0 ]; then
  echo "✓ All tests passed"
  exit 0
else
  echo "✗ Tests failed"
  exit 1
fi
