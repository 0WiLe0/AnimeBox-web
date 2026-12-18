// Профиль: «Продолжить», вкладки и их содержимое из локального прогресса.
(function () {
    AB.renderContinue(document.getElementById('continueSlot'));

    const FRAMES = ['f6', 'f14', 'f22', 'f31', 'f40', 'f49', 'f58', 'f67', 'f76', 'f85'];

    // История — просмотренные серии, последние сверху
    const watched = AB.watched().slice().reverse();
    const history = document.getElementById('historyList');
    document.getElementById('historyCount').textContent = watched.length || '';
    if (!watched.length) {
        document.getElementById('historyEmpty').hidden = false;
    } else {
        history.innerHTML = watched.map(ep => `
            <li><a class="ep-card is-watched" href="player.html?ep=${ep}">
                <span class="ep-card_thumb"><img class="ink-img" src="source/img/frames/${FRAMES[(ep - 1) % FRAMES.length]}.jpg" alt="" loading="lazy" width="480" height="270"><span class="ep-card_no">${String(ep).padStart(2, '0')}</span></span>
                <span class="ep-card_title">Клинок, рассекающий демонов</span>
            </a></li>`).join('');
    }

    // Оценки
    const rating = AB.read('rating:kimetsu_no_yaiba', null);
    if (rating) {
        document.getElementById('ratingsList').innerHTML = `
            <li class="row-item">
                <img class="ink-img row-item_img" src="source/img/frames/f22.jpg" alt="" width="480" height="270">
                <span class="row-item_body"><a class="row-item_title" href="anime.html">Клинок, рассекающий демонов</a><span class="muted">1 сезон · 2019</span></span>
                <span class="chip">★ ${rating} / 10</span>
            </li>`;
    } else {
        document.getElementById('ratingsEmpty').hidden = false;
    }

    // Вкладки (WAI-ARIA tabs)
    const tabs = [...document.querySelectorAll('[role="tab"]')];
    function select(tab) {
        tabs.forEach(t => {
            const active = t === tab;
            t.setAttribute('aria-selected', String(active));
            t.tabIndex = active ? 0 : -1;
            document.getElementById(t.getAttribute('aria-controls')).hidden = !active;
        });
    }
    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => select(tab));
        tab.addEventListener('keydown', e => {
            const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
            if (!dir) return;
            const next = tabs[(i + dir + tabs.length) % tabs.length];
            next.focus();
            select(next);
        });
    });
})();
