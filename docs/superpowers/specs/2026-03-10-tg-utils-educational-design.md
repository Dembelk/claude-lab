# Design: Учебный проект tg-utils

**Дата:** 2026-03-10
**Статус:** Approved

## Цель

Минимальный учебный проект в репозитории claude-lab, демонстрирующий:
- Python-модуль с функцией и тестами (pytest)
- TypeScript-модуль с тестами (Vitest)
- Bash-скрипт для запуска обоих наборов тестов

## Структура файлов

```
claude-lab/
├── python/
│   ├── tg_utils.py
│   └── test_tg_utils.py
├── typescript/
│   ├── tgUtils.ts
│   ├── tgUtils.test.ts
│   ├── package.json
│   └── tsconfig.json
└── run_tests.sh
```

## Функция format_message / formatMessage

### Python

```python
def format_message(text: str, bold: bool = False, italic: bool = False) -> str
```

### TypeScript

```typescript
function formatMessage(text: string, bold = false, italic = false): string
```

### Логика

| bold  | italic | Результат       |
|-------|--------|-----------------|
| False | False  | `text`          |
| True  | False  | `*text*`        |
| False | True   | `_text_`        |
| True  | True   | `*_text_*`      |

## Тесты (4 кейса на каждый язык)

1. Без флагов — текст не меняется
2. `bold=True` — `*hello*`
3. `italic=True` — `_hello_`
4. Оба флага — `*_hello_*`

## run_tests.sh

- Запускает `pytest python/`
- Запускает `npx vitest run` в директории `typescript/`
- Выводит итог: `✓ All tests passed` или `✗ Tests failed`
- Завершается с exit code 0 (успех) или 1 (провал)

## Критерии готовности

- [ ] `python/tg_utils.py` реализован
- [ ] `python/test_tg_utils.py` — 4 теста, все зелёные
- [ ] `typescript/tgUtils.ts` реализован
- [ ] `typescript/tgUtils.test.ts` — 4 теста, все зелёные
- [ ] `run_tests.sh` запускает оба набора и выводит корректный итог
- [ ] Три осмысленных коммита: Python, TypeScript, bash+docs
