import sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from head import head, FOOTER, scripts

BOX = (HERE / '_player_box.html').read_text(encoding='utf-8')
ARROW_L = '<svg aria-hidden="true" width="14" height="12" viewBox="0 0 14 12"><path d="M0 6l6-6v4h8v4H6v4z"/></svg>'
ARROW_R = '<svg aria-hidden="true" width="14" height="12" viewBox="0 0 14 12"><path d="M14 6L8 0v4H0v4h8v4z"/></svg>'
SEARCH = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 19 19" fill="none"><circle cx="8" cy="8" r="6.5" stroke="#141414" stroke-width="2"/><path d="M13 13l5 5" stroke="#141414" stroke-width="2"/></svg>'

eps = ''.join(f'<li><button type="button" class="ep-num" data-episode="{i}" aria-label="Серия {i}">{i}</button></li>' for i in range(1, 27))

html = head('Плеер — AnimeBox', 'Смотреть «Клинок, рассекающий демонов» онлайн на AnimeBox.', 'pages/player.css',
            '\n    <link href="https://vjs.zencdn.net/8.3.0/video-js.css" rel="stylesheet">') + f'''
<main id="content" class="page watch-page">

    <section class="watch" aria-labelledby="titleMain">
        {BOX.strip()}

        <div class="watch_bar">
            <div class="watch_title">
                <p class="eyebrow">Серия <span id="nowEpisode">1</span> из 26 · <span id="nowVoice">Anilibria</span></p>
                <h1 class="title_main" id="titleMain" data-nametitle="kimetsu_no_yaiba"><a href="anime.html">Клинок, рассекающий демонов</a></h1>
            </div>
            <div class="watch_nav">
                <button type="button" class="btn btn--secondary btn--sm" id="prevEp">{ARROW_L}<span>Пред.</span></button>
                <button type="button" class="btn btn--primary btn--sm" id="nextEp"><span>След. серия</span>{ARROW_R}</button>
            </div>
        </div>
    </section>

    <aside class="controls" aria-label="Серии и настройки">
        <section class="ctl panel" aria-labelledby="seriesTitle">
            <div class="ctl_head">
                <h2 id="seriesTitle">Серии</h2>
                <span class="muted" id="seasonProgressText">0 / 26</span>
            </div>
            <div class="progress" role="progressbar" aria-label="Просмотрено серий" aria-valuemin="0" aria-valuemax="26" aria-valuenow="0"><span id="seasonProgress" style="width:0"></span></div>
            <form class="field" role="search" id="searchSeriesForm">
                <label for="searchSeriesInput" class="visually-hidden">Перейти к серии по номеру</label>
                {SEARCH}
                <input id="searchSeriesInput" type="number" inputmode="numeric" min="1" max="26" placeholder="Номер серии" autocomplete="off">
            </form>
            <ol class="ep-grid" id="episodeContainer">{eps}</ol>
        </section>

        <section class="ctl panel" aria-label="Настройки просмотра">
            <div class="ctl_group">
                <h2 class="ctl_label" id="voiceLabel">Озвучка</h2>
                <div class="segmented" role="group" aria-labelledby="voiceLabel">
                    <button type="button" data-voice="Anilibria" aria-pressed="true">Anilibria</button>
                    <button type="button" data-voice="AmiDub" aria-pressed="false">AmiDub</button>
                </div>
            </div>
            <div class="ctl_group">
                <h2 class="ctl_label" id="qualityLabel">Качество</h2>
                <div class="segmented" role="group" aria-labelledby="qualityLabel">
                    <button type="button" data-quality="1080" aria-pressed="true">1080p</button>
                    <button type="button" data-quality="720" aria-pressed="false">720p</button>
                    <button type="button" data-quality="480" aria-pressed="false">480p</button>
                </div>
            </div>
            <button type="button" class="switch" role="switch" aria-checked="false" id="autoplaySwitch">
                Автовоспроизведение
                <span class="switch_track" aria-hidden="true"></span>
            </button>
            <p class="ctl_hint muted">Пробел — пауза · ← → — 5 сек · F — экран · M — звук</p>
        </section>

        <a class="next-card panel" id="nextCard" href="player.html?ep=2">
            <span class="next-card_thumb"><img class="ink-img" id="nextThumb" src="source/img/frames/f14.jpg" alt="" width="480" height="270"></span>
            <span class="next-card_body">
                <span class="eyebrow">Дальше</span>
                <span class="next-card_title" id="nextTitle">Серия 2</span>
            </span>
        </a>
    </aside>

</main>
''' + FOOTER + scripts('source/js/progress.js', 'source/js/common.js', 'https://vjs.zencdn.net/8.3.0/video.min.js', 'source/js/player.js')

(HERE.parents[1] / 'player.html').write_text(html, encoding='utf-8')
print('player.html')
