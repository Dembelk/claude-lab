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
