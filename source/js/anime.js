// Страница тайтла: оценка, просмотренные серии, «показать все», свёрнутое описание, липкая кнопка.
(function () {
    // Оценка
    const KEY = 'rating:kimetsu_no_yaiba';
    const value = document.getElementById('rating-value');
    const show = v => { value.textContent = v ? `Ваша оценка: ${v} из 10` : 'Оценки пока нет'; };
    const saved = AB.read(KEY, null);
    if (saved) document.getElementById('star' + saved).checked = true;
    show(saved);
    document.querySelectorAll('input[name="rating"]').forEach(input => input.addEventListener('change', () => {
        AB.write(KEY, input.value);
        show(input.value);
    }));

    // Просмотренные и текущая серия
    const watched = AB.watched();
    const last = AB.last();
    document.querySelectorAll('.ep-card').forEach(card => {
        const ep = Number(card.dataset.ep);
        if (watched.includes(ep)) {
            card.classList.add('is-watched');
            card.setAttribute('aria-label', `Серия ${ep}, просмотрена`);
        }
        if (last && last.ep === ep) card.classList.add('is-active');
    });
    if (watched.length) {
        const p = document.getElementById('titleProgress');
        p.hidden = false;
        p.textContent = `Просмотрено ${watched.length} из ${AB.total} серий`;
    }

    // Сначала 8 серий, остальные по кнопке
    const list = document.getElementById('episodes');
    const more = document.getElementById('episodesMore');
    list.classList.add('is-collapsed');
    more.addEventListener('click', () => {
        list.classList.remove('is-collapsed');
        more.remove();
        list.querySelectorAll('.ep-card')[8].focus();
    });

    // Описание: сворачиваем, только если оно реально длинное
    const text = document.getElementById('descrText');
    const toggle = document.querySelector('.descr_toggle');
    text.classList.add('is-clamped');
    if (text.scrollHeight > text.clientHeight + 4) {
        toggle.hidden = false;
        toggle.addEventListener('click', () => {
            const open = text.classList.toggle('is-clamped') === false;
            toggle.setAttribute('aria-expanded', String(open));
            toggle.textContent = open ? 'Свернуть' : 'Читать полностью';
        });
    } else {
        text.classList.remove('is-clamped');
    }

    // Липкая кнопка на телефоне — когда основная ушла за экран
    const sticky = document.getElementById('stickyCta');
    const main = document.getElementById('mainCta');
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
            sticky.classList.toggle('is-visible', !entry.isIntersecting && entry.boundingClientRect.top < 0);
        }).observe(main);
    }
})();
