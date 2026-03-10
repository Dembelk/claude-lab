# tg_utils: флаг `code` Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Добавить параметр `code` в `format_message`/`formatMessage` для оборачивания текста в inline code (backtick) Telegram Markdown.

**Architecture:** Параметр `code` добавляется к обеим функциям как последний keyword-аргумент. Применяется первым (innermost), до `italic` и `bold`. Обратная совместимость сохраняется — все существующие 4 теста продолжают проходить.

**Tech Stack:** Python 3.11 + pytest, TypeScript + Vitest, git.

**Spec:** `docs/superpowers/specs/2026-03-10-tg-utils-code-flag-design.md`

---

## Chunk 1: Python

### Task 1: Python — тесты для флага `code`

**Files:**
- Modify: `python/test_tg_utils.py`

- [ ] **Step 1: Добавить 3 failing теста в `python/test_tg_utils.py`**

Дописать в конец файла:

```python
def test_code_wraps_in_backticks():
    assert format_message("hello", code=True) == "`hello`"


def test_code_and_bold_wraps_both():
    assert format_message("hello", bold=True, code=True) == "*`hello`*"


def test_code_italic_bold_all_flags():
    assert format_message("hello", bold=True, italic=True, code=True) == "*_`hello`_*"
```

- [ ] **Step 2: Убедиться, что тесты падают**

```bash
cd /Users/dembelk/projects/claude-lab
python -m pytest python/test_tg_utils.py -v
```

Ожидается: 4 PASSED, 3 FAILED (TypeError или AssertionError).

---

### Task 2: Python — реализация флага `code`

**Files:**
- Modify: `python/tg_utils.py`

- [ ] **Step 3: Добавить параметр `code` и применить его первым**

Заменить содержимое `python/tg_utils.py`:

```python
def format_message(text: str, bold: bool = False, italic: bool = False, code: bool = False) -> str:
    """Форматирует текст для Telegram Markdown.

    Args:
        text: Исходный текст сообщения.
        bold: Если True, оборачивает в *...*
        italic: Если True, оборачивает в _..._
        code: Если True, оборачивает в `...` (inline code)

    Returns:
        Отформатированная строка.
    """
    if code:
        text = f"`{text}`"
    if italic:
        text = f"_{text}_"
    if bold:
        text = f"*{text}*"
    return text
```

- [ ] **Step 4: Запустить все Python-тесты**

```bash
cd /Users/dembelk/projects/claude-lab
python -m pytest python/test_tg_utils.py -v
```

Ожидается: 7 PASSED, 0 FAILED.

- [ ] **Step 5: Коммит Python-части**

```bash
cd /Users/dembelk/projects/claude-lab
git add python/tg_utils.py python/test_tg_utils.py
git commit -m "feat(python): add code flag for inline code formatting in format_message"
```

---

## Chunk 2: TypeScript

### Task 3: TypeScript — тесты для флага `code`

**Files:**
- Modify: `typescript/tgUtils.test.ts`

- [ ] **Step 6: Добавить 3 failing теста в `typescript/tgUtils.test.ts`**

Дописать внутрь блока `describe("formatMessage", () => { ... })` перед закрывающей скобкой:

```typescript
  it("wraps text in backticks when code=true", () => {
    expect(formatMessage("hello", false, false, true)).toBe("`hello`");
  });

  it("wraps text in backticks and asterisks when code=true and bold=true", () => {
    expect(formatMessage("hello", true, false, true)).toBe("*`hello`*");
  });

  it("applies all three flags: code innermost, then italic, then bold", () => {
    expect(formatMessage("hello", true, true, true)).toBe("*_`hello`_*");
  });
```

- [ ] **Step 7: Убедиться, что тесты падают**

```bash
cd /Users/dembelk/projects/claude-lab/typescript
npx vitest run
```

Ожидается: 4 passed, 3 failed.

---

### Task 4: TypeScript — реализация флага `code`

**Files:**
- Modify: `typescript/tgUtils.ts`

- [ ] **Step 8: Добавить параметр `code` и применить его первым**

Заменить содержимое `typescript/tgUtils.ts`:

```typescript
/**
 * Форматирует текст для Telegram Markdown.
 *
 * @param text - Исходный текст сообщения
 * @param bold - Если true, оборачивает в *...*
 * @param italic - Если true, оборачивает в _..._
 * @param code - Если true, оборачивает в `...` (inline code)
 * @returns Отформатированная строка
 * @example formatMessage("hi", true, true, true) // "*_`hi`_*"
 */
export function formatMessage(
  text: string,
  bold = false,
  italic = false,
  code = false
): string {
  if (code) text = `\`${text}\``;
  if (italic) text = `_${text}_`;
  if (bold) text = `*${text}*`;
  return text;
}
```

- [ ] **Step 9: Запустить все TypeScript-тесты**

```bash
cd /Users/dembelk/projects/claude-lab/typescript
npx vitest run
```

Ожидается: 7 passed, 0 failed.

- [ ] **Step 10: Коммит TypeScript-части**

```bash
cd /Users/dembelk/projects/claude-lab
git add typescript/tgUtils.ts typescript/tgUtils.test.ts
git commit -m "feat(typescript): add code flag for inline code formatting in formatMessage"
```

---

## Chunk 3: Финал

### Task 5: Финальная проверка и обновление документации

**Files:**
- Modify: `docs/superpowers/specs/2026-03-10-tg-utils-educational-design.md`

- [ ] **Step 11: Запустить полный run_tests.sh**

```bash
cd /Users/dembelk/projects/claude-lab
bash run_tests.sh
```

Ожидается: `✓ All tests passed` (или аналог), exit code 0.

- [ ] **Step 12: Коммит design doc**

```bash
cd /Users/dembelk/projects/claude-lab
git add docs/superpowers/specs/2026-03-10-tg-utils-code-flag-design.md docs/superpowers/plans/2026-03-10-tg-utils-code-flag.md
git commit -m "docs: add spec and plan for tg_utils code flag"
```
