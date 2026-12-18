"""Общие куски разметки для внутренних страниц (используется при пересборке страниц)."""

FONTS = '''    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Oswald:wght@500;600;700&display=swap" rel="stylesheet">'''


def head(title, description, page_css, extra=''):
    return f'''<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <meta name="description" content="{description}">
    <meta name="theme-color" content="#f6f5f1">
    <link rel="icon" href="source/img/favicon.svg" type="image/svg+xml">
{FONTS}
    <link rel="stylesheet" href="source/css/ds.css">
    <link rel="stylesheet" href="source/css/{page_css}">{extra}
</head>
<body class="app">
<!-- nav:start -->
<!-- nav:end -->
'''


FOOTER = '''<footer class="footer">
    <span class="footer_brand">AnimeBox</span>
    <span>Бета 0.2 · авторский проект Wile</span>
    <button type="button" class="link" data-open-report>Сообщить о проблеме</button>
</footer>
'''


def scripts(*names):
    tags = ''.join(f'<script src="{n}"></script>\n' for n in names)
    return tags + '</body>\n</html>\n'
