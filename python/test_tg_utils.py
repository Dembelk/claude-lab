from tg_utils import format_message


def test_no_flags_returns_text_unchanged():
    assert format_message("hello") == "hello"


def test_bold_wraps_in_asterisks():
    assert format_message("hello", bold=True) == "*hello*"


def test_italic_wraps_in_underscores():
    assert format_message("hello", italic=True) == "_hello_"


def test_bold_and_italic_wraps_both():
    assert format_message("hello", bold=True, italic=True) == "*_hello_*"


def test_code_wraps_in_backticks():
    assert format_message("hello", code=True) == "`hello`"


def test_code_and_bold_wraps_both():
    assert format_message("hello", bold=True, code=True) == "*`hello`*"


def test_code_italic_bold_all_flags():
    assert format_message("hello", bold=True, italic=True, code=True) == "*_`hello`_*"
