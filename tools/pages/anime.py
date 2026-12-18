import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
from head import head, FOOTER, scripts

PLAY = '<svg aria-hidden="true" width="12" height="14" viewBox="0 0 12 14"><path d="M0.0234411 13.6112L11.4369 6.68727L0.413574 0L0.0234411 13.6112Z"/></svg>'
FRAMES = ['f6', 'f14', 'f22', 'f31', 'f40', 'f49', 'f58', 'f67', 'f76', 'f85']
TITLES = ['Жестокость', 'Наставник Саконджи Урокодаки', 'Саби и Макомо', 'Последний отбор', 'Мой собственный меч',
          'Мечник, сопровождающий демона', 'Мудзан Кибуцудзи', 'Запах крови', 'Темари и стрелы', 'Вместе навсегда']

eps = ''
for i in range(1, 27):
    title = TITLES[i - 1] if i <= len(TITLES) else f'Серия {i}'
    eps += f'''
            <li><a class="ep-card" href="player.html?ep={i}" data-ep="{i}">
                <span class="ep-card_thumb"><img class="ink-img" src="source/img/frames/{FRAMES[(i - 1) % len(FRAMES)]}.jpg" alt="" loading="lazy" width="480" height="270"><span class="ep-card_no">{i:02d}</span></span>
                <span class="ep-card_title">{title}</span>
            </a></li>'''

stars = ''.join(f'<input type="radio" name="rating" id="star{i}" value="{i}" class="visually-hidden"><label for="star{i}" class="star" title="{i} из 10"><span class="visually-hidden">{i}</span></label>' for i in range(1, 11))

SEASONS = [('f22', '1 сезон', '2019 · 26 серий', True), ('f76', 'Поезд «Бесконечный»', '2020 · фильм', False),
           ('f49', 'Квартал красных фонарей', '2021 · 11 серий', False), ('f40', 'Деревня кузнецов', '2023 · 11 серий', False),
           ('f85', 'Тренировка столпов', '2024 · 8 серий', False)]
seasons = ''
for img, t, sub, cur in SEASONS:
    seasons += f'''
            <{'a href="#episodesTitle"' if cur else 'div aria-disabled="true"'} class="poster{' is-active' if cur else ''}"{' aria-current="true"' if cur else ''}>
                <span class="poster_frame"><img class="ink-img" src="source/img/frames/{img}.jpg" alt="" loading="lazy" width="480" height="270"><span class="poster_badge">{'Вы здесь' if cur else 'Скоро'}</span></span>
                <span class="poster_title">{t}</span>
                <span class="poster_sub">{sub}</span>
            </{'a' if cur else 'div'}>'''

html = head('Клинок, рассекающий демонов — AnimeBox', 'Клинок, рассекающий демонов: описание, 26 серий, хронология и оценка на AnimeBox.', 'pages/anime.css') + f'''
<main id="content" class="page">

    <section class="title-head" aria-labelledby="animeTitle">
        <div class="title-head_banner halftone" aria-hidden="true"></div>
        <div class="title-head_body">
            <img class="title-head_poster" src="source/img/anime/anime_image.png" alt="Постер «Клинок, рассекающий демонов»" width="219" height="308">
            <div class="title-head_info">
                <p class="eyebrow">Сериал · 1 сезон</p>
                <h1 id="animeTitle" class="title-head_title">Клинок, рассекающий демонов</h1>
                <ul class="meta">
                    <li>2019</li><li>26 серий по 24 мин</li><li>ufotable</li><li>18+</li>
                </ul>
                <ul class="chips" aria-label="Жанры">
                    <li class="chip">экшен</li><li class="chip">фэнтези</li><li class="chip">историческое</li><li class="chip">сёнен</li>
                </ul>
                <div class="title-head_actions" id="mainCta">
                    <a class="btn btn--primary btn--lg" href="player.html?ep=1" data-cta>{PLAY}<span data-cta-label>Смотреть с 1 серии</span></a>
                    <a class="btn btn--secondary btn--lg" href="#rateTitle">Оценить</a>
                </div>
                <p class="title-head_progress muted" id="titleProgress" hidden></p>
            </div>
        </div>
    </section>

    <section class="section" aria-labelledby="descrTitle">
        <header class="chapter"><span class="chapter_no">01</span><h2 id="descrTitle">Сюжет</h2></header>
        <div class="descr">
            <p class="prose descr_text" id="descrText">Эпоха Тайсё. Юный Танджиро Камадо живёт в горах и продаёт уголь, чтобы прокормить семью. Однажды, вернувшись домой, он находит родных убитыми демоном, а единственную выжившую — младшую сестру Недзуко — превращённой в демона. Чтобы вернуть ей человеческий облик и отомстить, Танджиро вступает в Корпус истребителей демонов. Его ждут суровые тренировки, смертельный отбор и встреча с тем, кто стоит за всеми бедами, — Мудзаном Кибуцудзи.</p>
            <button type="button" class="link descr_toggle" aria-expanded="false" aria-controls="descrText" hidden>Читать полностью</button>
        </div>
        <details class="details">
            <summary>Подробнее о тайтле</summary>
            <dl class="details_list">
                <dt>Статус</dt><dd>Вышел</dd>
                <dt>Тип</dt><dd>ТВ-сериал</dd>
                <dt>Студия</dt><dd>ufotable</dd>
                <dt>Первоисточник</dt><dd>Манга Коёхару Готогэ</dd>
                <dt>Озвучка</dt><dd>Anilibria, AmiDub</dd>
                <dt>Возраст</dt><dd>18+</dd>
            </dl>
        </details>
    </section>

    <section class="section" aria-labelledby="episodesTitle">
        <header class="chapter"><span class="chapter_no">02</span><h2 id="episodesTitle">Серии</h2><span class="chapter_more muted" id="episodesCount">26 серий</span></header>
        <ol class="episodes" id="episodes">{eps}
        </ol>
        <button type="button" class="btn btn--secondary episodes_more" id="episodesMore">Показать все 26 серий</button>
    </section>

    <section class="section" aria-labelledby="chronoTitle">
        <header class="chapter"><span class="chapter_no">03</span><h2 id="chronoTitle">Хронология</h2></header>
        <div class="rail-row">{seasons}
        </div>
    </section>

    <section class="section" aria-labelledby="rateTitle">
        <header class="chapter"><span class="chapter_no">04</span><h2 id="rateTitle">Ваша оценка</h2></header>
        <fieldset class="rate panel panel--pad">
            <legend class="visually-hidden">Оценка от 1 до 10</legend>
            <div class="stars">{stars}</div>
            <p class="rate_result" aria-live="polite"><span id="rating-value">Оценки пока нет</span></p>
        </fieldset>
    </section>

</main>

<div class="sticky-cta" id="stickyCta">
    <a class="btn btn--primary btn--block btn--lg" href="player.html?ep=1" data-cta>{PLAY}<span data-cta-label>Смотреть с 1 серии</span></a>
</div>
''' + FOOTER + scripts('source/js/progress.js', 'source/js/common.js', 'source/js/anime.js')

(pathlib.Path(__file__).resolve().parents[2] / 'anime.html').write_text(html, encoding='utf-8')
print('anime.html')
