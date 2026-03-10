# Design: флаг `code` в tg_utils

**Дата:** 2026-03-10
**Статус:** Approved

## Цель

Добавить параметр `code` в `format_message` / `formatMessage` для оборачивания текста в inline code (backtick) в Telegram Markdown.

## Сигнатуры

```python
# Python
def format_message(text: str, bold: bool = False, italic: bool = False, code: bool = False) -> str
```

```typescript
// TypeScript
function formatMessage(text: string, bold = false, italic = false, code = false): string
```

## Логика применения флагов

Порядок: `code` → `italic` → `bold` (каждый новый флаг — внешний слой).

| code  | italic | bold  | Результат         |
|-------|--------|-------|-------------------|
| False | False  | False | `text`            |
| True  | False  | False | `` `text` ``      |
| False | True   | False | `_text_`          |
| False | False  | True  | `*text*`          |
| True  | True   | False | `` _`text`_ ``    |
| True  | False  | True  | `` *`text`* ``    |
| True  | True   | True  | `` *_`text`_* ``  |

## Новые тесты (3 на каждый язык)

1. `code=True` → `` `hello` ``
2. `code=True, bold=True` → `` *`hello`* ``
3. `code=True, italic=True, bold=True` → `` *_`hello`_* ``

## Файлы для изменения

- `python/tg_utils.py` — добавить параметр `code`, применить первым
- `python/test_tg_utils.py` — 3 новых теста
- `typescript/tgUtils.ts` — аналогично
- `typescript/tgUtils.test.ts` — 3 новых теста

## Критерии готовности

- [ ] Python: параметр добавлен, применяется первым
- [ ] Python: 3 новых теста зелёные, старые 4 не сломаны
- [ ] TypeScript: параметр добавлен, применяется первым
- [ ] TypeScript: 3 новых теста зелёные, старые 4 не сломаны
- [ ] Коммит с осмысленным описанием
