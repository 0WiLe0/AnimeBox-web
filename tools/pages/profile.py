import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent))
from head import head, FOOTER, scripts

PLAY = '<svg aria-hidden="true" width="12" height="14" viewBox="0 0 12 14"><path d="M0.0234411 13.6112L11.4369 6.68727L0.413574 0L0.0234411 13.6112Z"/></svg>'

TRACKING = [('f49', 'Квартал красных фонарей', '2 сезон · 11 серий', 'Добавлено 3 дня назад'),
            ('f40', 'Деревня кузнецов', '3 сезон · 11 серий', 'Добавлено неделю назад'),
            ('f85', 'Тренировка столпов', '4 сезон · 8 серий', 'Ждёт озвучки')]
track = ''.join(f'''
                <li class="row-item">
                    <img class="ink-img row-item_img" src="source/img/frames/{img}.jpg" alt="" width="480" height="270" loading="lazy">
                    <span class="row-item_body"><span class="row-item_title">{t}</span><span class="muted">{sub}</span></span>
                    <span class="chip">{note}</span>
                </li>''' for img, t, sub, note in TRACKING)

html = head('Профиль WILE — AnimeBox', 'Профиль зрителя WILE на AnimeBox: прогресс, история и оценки.', 'pages/profile.css') + f'''
<main id="content" class="page">

    <section class="p-head" aria-labelledby="nick">
        <div class="p-head_banner halftone" aria-hidden="true"></div>
        <div class="p-head_body">
            <img class="p-head_avatar" src="source/img/profile/ava.png" alt="" width="160" height="160">
            <div class="p-head_info">
                <div class="p-head_name">
                    <h1 id="nick">WILE</h1>
                    <span class="p-head_status"><span class="status-dot" aria-hidden="true"></span>в поисках нового аниме</span>
                </div>
                <ul class="chips" aria-label="Роли">
                    <li class="chip">админ</li><li class="chip">тестер</li>
                </ul>
                <ul class="meta">
                    <li>на AnimeBox с <time datetime="2024-12-14">14.12.2024</time></li>
                    <li><a class="link" href="https://t.me/w_i_l_e" target="_blank" rel="noopener">@w_i_l_e</a></li>
                </ul>
                <p class="p-head_bio">Смотрю аниме с детства, люблю сёнены и красивую анимацию. Делаю AnimeBox, чтобы смотреть было удобно.</p>
            </div>
        </div>
    </section>

    <section class="stats panel panel--pad" aria-label="Статистика">
        <dl class="stats_numbers">
            <div><dt>серий</dt><dd>1205</dd></div>
            <div><dt>тайтлов</dt><dd>12</dd></div>
            <div><dt>оценок</dt><dd>124</dd></div>
        </dl>
        <div class="stats_level">
            <div class="stats_level-head">
                <span class="stats_lvl"><span class="stats_lvl-num">7</span> уровень</span>
                <span class="muted">5 400 / 11 234 XP</span>
            </div>
            <div class="progress" role="progressbar" aria-label="Опыт до 8 уровня" aria-valuemin="0" aria-valuemax="11234" aria-valuenow="5400"><span style="width:48%"></span></div>
        </div>
    </section>

    <section class="section" aria-labelledby="continueTitle">
        <header class="chapter"><span class="chapter_no">01</span><h2 id="continueTitle">Продолжить</h2></header>
        <div id="continueSlot">
            <div class="empty">
                <p><strong>Пока пусто.</strong> Начните смотреть — здесь появится место, где вы остановились.</p>
                <a class="btn btn--primary" href="player.html?ep=1">{PLAY}Смотреть 1 серию</a>
            </div>
        </div>
    </section>

    <section class="section" aria-labelledby="listsTitle">
        <header class="chapter"><span class="chapter_no">02</span><h2 id="listsTitle">Мои списки</h2></header>
        <div class="tabs" role="tablist" aria-labelledby="listsTitle">
            <button type="button" class="tab" role="tab" id="tab-history" aria-controls="panel-history" aria-selected="true">История<sup id="historyCount"></sup></button>
            <button type="button" class="tab" role="tab" id="tab-tracking" aria-controls="panel-tracking" aria-selected="false" tabindex="-1">Отслеживаю<sup>3</sup></button>
            <button type="button" class="tab" role="tab" id="tab-ratings" aria-controls="panel-ratings" aria-selected="false" tabindex="-1">Оценки</button>
        </div>

        <div class="tabpanel" id="panel-history" role="tabpanel" aria-labelledby="tab-history" tabindex="0">
            <ol class="history" id="historyList"></ol>
            <div class="empty" id="historyEmpty" hidden>
                <p>История пуста — серии появятся здесь после просмотра.</p>
                <a class="btn btn--secondary" href="anime.html">Выбрать серию</a>
            </div>
        </div>

        <div class="tabpanel" id="panel-tracking" role="tabpanel" aria-labelledby="tab-tracking" tabindex="0" hidden>
            <ul class="rows">{track}
            </ul>
        </div>

        <div class="tabpanel" id="panel-ratings" role="tabpanel" aria-labelledby="tab-ratings" tabindex="0" hidden>
            <ul class="rows" id="ratingsList"></ul>
            <div class="empty" id="ratingsEmpty" hidden>
                <p>Вы ещё ничего не оценили.</p>
                <a class="btn btn--secondary" href="anime.html#rateTitle">Оценить тайтл</a>
            </div>
        </div>
    </section>

</main>
''' + FOOTER + scripts('source/js/progress.js', 'source/js/common.js', 'source/js/profile.js')

(pathlib.Path(__file__).resolve().parents[2] / 'profile.html').write_text(html, encoding='utf-8')
print('profile.html')
