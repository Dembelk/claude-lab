/**
 * Форматирует текст для Telegram Markdown.
 *
 * @param text - Исходный текст сообщения
 * @param bold - Если true, оборачивает в *...*
 * @param italic - Если true, оборачивает в _..._
 * @returns Отформатированная строка
 * @example formatMessage("hi", true, true) // "*_hi_*" (italic applied before bold)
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
