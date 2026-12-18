// Прогресс просмотра — общий для главной, тайтла, профиля и плеера.
// До появления API хранится в localStorage.
window.AB = (function () {
    const ANIME = 'kimetsu_no_yaiba';
    const TOTAL = 26;

    function read(key, fallback) {
        try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
    }
    function write(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* приватный режим */ }
    }

    const api = {
        anime: ANIME,
        total: TOTAL,
        watched: () => read(`watched:${ANIME}`, []),
        markWatched(ep) {
            const list = api.watched();
            if (!list.includes(ep)) { list.push(ep); write(`watched:${ANIME}`, list); }
        },
        last: () => read(`last:${ANIME}`, null), // { ep, time }
        setLast: (ep, time) => write(`last:${ANIME}`, { ep, time: Math.floor(time || 0) }),
        read,
        write,
        // Подписи для кнопок «Смотреть / Продолжить»
        cta() {
            const last = api.last();
            if (!last) return { ep: 1, label: 'Смотреть с 1 серии', short: 'Смотреть', resume: false };
            return { ep: last.ep, label: `Продолжить · серия ${last.ep}`, short: `Серия ${last.ep}`, resume: true };
        }
    };

    // Карточка «Продолжить просмотр»; без прогресса остаётся пустое состояние из разметки
    api.renderContinue = function (slot) {
        const last = api.last();
        if (!slot || !last) return;
        const watched = api.watched().length;
        const percent = Math.round((watched / TOTAL) * 100);
        slot.innerHTML = `
        <a class="continue panel" href="player.html?ep=${last.ep}">
            <span class="continue_thumb"><img class="ink-img" src="source/img/frames/f31.jpg" alt="" width="480" height="270"><span class="continue_play" aria-hidden="true">▶</span></span>
            <span class="continue_body">
                <span class="eyebrow">Серия ${last.ep} из ${TOTAL}</span>
                <span class="continue_title">Клинок, рассекающий демонов</span>
                <span class="progress" role="progressbar" aria-label="Просмотрено серий" aria-valuemin="0" aria-valuemax="${TOTAL}" aria-valuenow="${watched}"><span style="width:${percent}%"></span></span>
                <span class="muted">Просмотрено ${watched} из ${TOTAL}</span>
            </span>
            <span class="btn btn--primary continue_btn">Продолжить</span>
        </a>`;
    };

    // Все элементы с data-cta получают актуальную ссылку и подпись
    document.querySelectorAll('[data-cta]').forEach(el => {
        const c = api.cta();
        el.href = `player.html?ep=${c.ep}`;
        const label = el.querySelector('[data-cta-label]');
        if (label) label.textContent = el.dataset.cta === 'short' ? c.short : c.label;
    });

    return api;
})();
