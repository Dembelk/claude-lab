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
