# tg-utils Educational Project Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Создать минимальный учебный проект с Python-модулем, TypeScript-модулем и bash-скриптом, демонстрирующим функцию форматирования сообщений для Telegram.

**Architecture:** Python и TypeScript реализуют одну и ту же функцию `format_message`/`formatMessage` с идентичным контрактом. Тесты проверяют 4 кейса. Bash-скрипт запускает оба набора тестов последовательно и возвращает корректный exit code.

**Tech Stack:** Python 3 + pytest, TypeScript + Vitest + tsx, bash.

---

## Chunk 1: Python-модуль и тесты

### Task 1: Python-тесты (TDD — сначала тесты)

**Files:**
- Create: `python/test_tg_utils.py`
- Create: `python/tg_utils.py` (заглушка)

- [ ] **Step 1: Создать заглушку модуля**

Создать файл `python/tg_utils.py`:

```python
def format_message(text: str, bold: bool = False, italic: bool = False) -> str:
    raise NotImplementedError
```

- [ ] **Step 2: Написать тесты**

Создать файл `python/test_tg_utils.py`:

```python
from tg_utils import format_message


def test_no_flags_returns_text_unchanged():
    assert format_message("hello") == "hello"


def test_bold_wraps_in_asterisks():
    assert format_message("hello", bold=True) == "*hello*"


def test_italic_wraps_in_underscores():
    assert format_message("hello", italic=True) == "_hello_"


def test_bold_and_italic_wraps_both():
    assert format_message("hello", bold=True, italic=True) == "*_hello_*"
```

- [ ] **Step 3: Запустить тесты — убедиться, что падают**

```bash
cd /Users/dembelk/projects/claude-lab
python -m pytest python/ -v
```

Ожидаемый результат: 4 FAILED (NotImplementedError)

- [ ] **Step 4: Реализовать функцию**

Заменить содержимое `python/tg_utils.py`:

```python
def format_message(text: str, bold: bool = False, italic: bool = False) -> str:
    """Форматирует текст для Telegram Markdown.

    Args:
        text: Исходный текст сообщения.
        bold: Если True, оборачивает в *...*
        italic: Если True, оборачивает в _..._

    Returns:
        Отформатированная строка.
    """
    if italic:
        text = f"_{text}_"
    if bold:
        text = f"*{text}*"
    return text
```

- [ ] **Step 5: Запустить тесты — убедиться, что проходят**

```bash
cd /Users/dembelk/projects/claude-lab
python -m pytest python/ -v
```

Ожидаемый результат: 4 passed

- [ ] **Step 6: Коммит**

```bash
cd /Users/dembelk/projects/claude-lab
git add python/tg_utils.py python/test_tg_utils.py
git commit -m "feat(python): add format_message utility with pytest tests"
```

---

## Chunk 2: TypeScript-модуль и тесты

### Task 2: TypeScript окружение

**Files:**
- Create: `typescript/package.json`
- Create: `typescript/tsconfig.json`

- [ ] **Step 1: Создать package.json**

Создать файл `typescript/package.json`:

```json
{
  "name": "tg-utils",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "vitest run"
  },
  "devDependencies": {
    "vitest": "^2.0.0",
    "typescript": "^5.0.0"
  }
}
```

- [ ] **Step 2: Создать tsconfig.json**

Создать файл `typescript/tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "skipLibCheck": true
  }
}
```

- [ ] **Step 3: Установить зависимости**

```bash
cd /Users/dembelk/projects/claude-lab/typescript
npm install
```

Ожидаемый результат: создан `node_modules/` и `package-lock.json`

### Task 3: TypeScript-тесты (TDD — сначала тесты)

**Files:**
- Create: `typescript/tgUtils.ts` (заглушка)
- Create: `typescript/tgUtils.test.ts`

- [ ] **Step 1: Создать заглушку модуля**

Создать файл `typescript/tgUtils.ts`:

```typescript
export function formatMessage(
  text: string,
  bold = false,
  italic = false
): string {
  throw new Error("Not implemented");
}
```

- [ ] **Step 2: Написать тесты**

Создать файл `typescript/tgUtils.test.ts`:

```typescript
import { describe, it, expect } from "vitest";
import { formatMessage } from "./tgUtils";

describe("formatMessage", () => {
  it("returns text unchanged when no flags set", () => {
    expect(formatMessage("hello")).toBe("hello");
  });

  it("wraps text in asterisks when bold=true", () => {
    expect(formatMessage("hello", true)).toBe("*hello*");
  });

  it("wraps text in underscores when italic=true", () => {
    expect(formatMessage("hello", false, true)).toBe("_hello_");
  });

  it("wraps text in both when bold=true and italic=true", () => {
    expect(formatMessage("hello", true, true)).toBe("*_hello_*");
  });
});
```

- [ ] **Step 3: Запустить тесты — убедиться, что падают**

```bash
cd /Users/dembelk/projects/claude-lab/typescript
npm test
```

Ожидаемый результат: 4 failed (Error: Not implemented)

- [ ] **Step 4: Реализовать функцию**

Заменить содержимое `typescript/tgUtils.ts`:

```typescript
/**
 * Форматирует текст для Telegram Markdown.
 *
 * @param text - Исходный текст сообщения
 * @param bold - Если true, оборачивает в *...*
 * @param italic - Если true, оборачивает в _..._
 * @returns Отформатированная строка
 */
export function formatMessage(
  text: string,
  bold = false,
  italic = false
): string {
  if (italic) text = `_${text}_`;
  if (bold) text = `*${text}*`;
  return text;
}
```

- [ ] **Step 5: Запустить тесты — убедиться, что проходят**

```bash
cd /Users/dembelk/projects/claude-lab/typescript
npm test
```

Ожидаемый результат: 4 passed

- [ ] **Step 6: Коммит**

```bash
cd /Users/dembelk/projects/claude-lab
git add typescript/
git commit -m "feat(typescript): add formatMessage utility with vitest tests"
```

---

## Chunk 3: Bash-скрипт и финальная проверка

### Task 4: run_tests.sh

**Files:**
- Create: `run_tests.sh`

- [ ] **Step 1: Создать скрипт**

Создать файл `run_tests.sh`:

```bash
#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
FAILED=0

echo "=== Running Python tests ==="
if python -m pytest "$SCRIPT_DIR/python/" -v; then
  echo "✓ Python tests passed"
else
  echo "✗ Python tests failed"
  FAILED=1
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
```

- [ ] **Step 2: Сделать скрипт исполняемым**

```bash
chmod +x /Users/dembelk/projects/claude-lab/run_tests.sh
```

- [ ] **Step 3: Запустить скрипт — убедиться, что всё проходит**

```bash
cd /Users/dembelk/projects/claude-lab
./run_tests.sh
```

Ожидаемый результат:
```
=== Running Python tests ===
✓ Python tests passed

=== Running TypeScript tests ===
✓ TypeScript tests passed

✓ All tests passed
```

- [ ] **Step 4: Добавить .gitignore**

Создать файл `.gitignore`:

```
typescript/node_modules/
__pycache__/
.pytest_cache/
*.pyc
```

- [ ] **Step 5: Финальный коммит**

```bash
cd /Users/dembelk/projects/claude-lab
git add run_tests.sh .gitignore docs/
git commit -m "feat: add run_tests.sh, .gitignore, and design docs"
```

---

## Критерии готовности

- [ ] `python -m pytest python/ -v` → 4 passed
- [ ] `cd typescript && npm test` → 4 passed
- [ ] `./run_tests.sh` → exit code 0, выводит `✓ All tests passed`
- [ ] В git три осмысленных коммита (Python, TypeScript, bash+docs)
