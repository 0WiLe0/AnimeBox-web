import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
from head import head, FOOTER, scripts

PLAY = '<svg aria-hidden="true" width="12" height="14" viewBox="0 0 12 14"><path d="M0.0234411 13.6112L11.4369 6.68727L0.413574 0L0.0234411 13.6112Z"/></svg>'

SEASONS = [
    ('f22', '1 сезон', '2019 · 26 серий', 'anime.html', True),
    ('f76', 'Поезд «Бесконечный»', '2020 · фильм', None, False),
    ('f49', 'Квартал красных фонарей', '2021 · 11 серий', None, False),
    ('f40', 'Деревня кузнецов', '2023 · 11 серий', None, False),
    ('f85', 'Тренировка столпов', '2024 · 8 серий', None, False),
]

cards = ''
for img, title, sub, href, available in SEASONS:
    tag = 'a' if href else 'div'
    attrs = f' href="{href}"' if href else ' aria-disabled="true"'
    badge = '<span class="poster_badge">Смотреть</span>' if available else '<span class="poster_badge">Скоро</span>'
    cards += f'''
                <{tag} class="poster"{attrs}>
                    <span class="poster_frame">
                        <img class="ink-img" src="source/img/frames/{img}.jpg" alt="" loading="lazy" width="480" height="270">
                        {badge}
                    </span>
                    <span class="poster_title">{title}</span>
                    <span class="poster_sub">{sub}</span>
                </{tag}>'''

html = head('AnimeBox — смотри аниме онлайн', 'AnimeBox — авторский сервис для просмотра аниме. Сейчас: «Клинок, рассекающий демонов».', 'pages/main.css') + f'''
<main id="content" class="page">

    <section class="hero panel on-dark" aria-labelledby="heroTitle">
        <div class="hero_media halftone">
            <video class="hero_video" muted loop playsinline preload="none" poster="source/img/main/hero_poster.jpg" aria-hidden="true" data-src="source/video/hero.mp4"></video>
        </div>
        <div class="hero_body">
            <p class="eyebrow">Сейчас на AnimeBox</p>
            <h1 id="heroTitle" class="hero_title">Клинок, рассекающий демонов</h1>
            <ul class="meta">
                <li>2019</li><li>26 серий</li><li>ufotable</li><li>18+</li>
            </ul>
            <ul class="chips" aria-label="Жанры">
                <li class="chip">экшен</li><li class="chip">фэнтези</li><li class="chip">историческое</li><li class="chip">сёнен</li>
            </ul>
            <div class="hero_actions">
                <a class="btn btn--primary btn--lg" href="player.html?ep=1" data-cta>{PLAY}<span data-cta-label>Смотреть с 1 серии</span></a>
                <a class="btn btn--secondary btn--lg" href="anime.html">О тайтле</a>
            </div>
        </div>
    </section>

    <section class="section" aria-labelledby="continueTitle">
        <header class="chapter">
            <span class="chapter_no">01</span>
            <h2 id="continueTitle">Продолжить просмотр</h2>
        </header>
        <div id="continueSlot">
            <div class="empty">
                <p><strong>Вы ещё ничего не смотрели.</strong> Начните с первой серии — прогресс сохранится здесь.</p>
                <a class="btn btn--primary" href="player.html?ep=1">{PLAY}Смотреть 1 серию</a>
            </div>
        </div>
    </section>

    <section class="section" aria-labelledby="chronoTitle">
        <header class="chapter">
            <span class="chapter_no">02</span>
            <h2 id="chronoTitle">Хронология франшизы</h2>
            <a class="chapter_more" href="anime.html">О тайтле</a>
        </header>
        <div class="rail-row">{cards}
        </div>
    </section>

    <section class="section about" aria-labelledby="aboutTitle">
        <header class="chapter">
            <span class="chapter_no">03</span>
            <h2 id="aboutTitle">Об AnimeBox</h2>
        </header>
        <div class="about_grid">
            <div class="about_logo">
                <img src="source/img/main/main_logo.svg" alt="AnimeBox beta — смотри и наслаждайся!" width="400" height="220">
            </div>
            <div class="about_text">
                <p class="about_lead">Авторский сервис без лишнего шума: только аниме, чистый плеер и ваш прогресс.</p>
                <p class="muted">Мы в бета-версии — тестируем платформу и добавляем функции. Нашли ошибку или есть идея? Напишите нам.</p>
                <button type="button" class="btn btn--secondary" data-open-report>Сообщить о проблеме</button>
            </div>
            <div class="about_stat panel panel--pad">
                <span class="about_num">120</span>
                <span class="eyebrow">зрителей в бете</span>
            </div>
        </div>
    </section>

</main>
''' + FOOTER + scripts('source/js/progress.js', 'source/js/common.js', 'source/js/main.js')

out = pathlib.Path(__file__).resolve().parents[2] / 'main.html'
out.write_text(html, encoding='utf-8')
print('main.html')
