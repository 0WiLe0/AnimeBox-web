// Плеер AnimeBox: Video.js + собственные контролы и панель серий/настроек.
// Источник: HLS с сервера (source/server/anime/<тайтл>/<озвучка>/<серия>/<качество>/output.m3u8).
// Пока сервера нет, при ошибке загрузки включается демо-ролик.

const DEMO_SOURCE = { src: 'source/video/op_kinok1.mp4', type: 'video/mp4' };
const FRAMES = ['f6', 'f14', 'f22', 'f31', 'f40', 'f49', 'f58', 'f67', 'f76', 'f85'];

const player = videojs('my-video', {
    autoplay: false,
    preload: 'metadata',
    fluid: true,
    controls: false,
    playsinline: true
});

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const animeName = AB.anime;
const EPISODE_COUNT = $$('.ep-num').length;

const ui = {
    play: $('#playerPlay'),
    pause: $('#playerStop'),
    box: $('.player_box'),
    status: $('.player_status'),
    seek: $('.progress-container_player'),
    seekBar: $('.progress-bar_player'),
    time: $('.time_player'),
    volumeBtn: $('#volumeBtn'),
    volumeSlider: $('.volume-slider'),
    volumeFill: $('.volume-fill'),
    volumeThumb: $('.volume-thumb'),
    qualityBtn: $('#qualityBtn'),
    qualityMenu: $('.quality-menu'),
    autoplay: $('#autoplaySwitch'),
    search: $('#searchSeriesInput'),
    nowEpisode: $('#nowEpisode'),
    nowVoice: $('#nowVoice')
};

// Серия из адреса (?ep=N), иначе последняя просмотренная, иначе первая
const requested = parseInt(new URLSearchParams(location.search).get('ep'), 10);
const last = AB.last();
let currentEpisode = requested >= 1 && requested <= EPISODE_COUNT ? requested : (last ? last.ep : 1);
let currentQuality = '1080';
let currentVoice = $('[data-voice][aria-pressed="true"]')?.dataset.voice || 'Anilibria';
let volumeLevel = 0.5;
let usingDemo = false;
let isAutoplayEnabled = AB.read('autoplayEnabled', false) === true;

function formatTime(sec) {
    if (!isFinite(sec)) sec = 0;
    return `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
}

function showStatus(html, { sticky = false } = {}) {
    ui.status.innerHTML = html;
    ui.status.hidden = !html;
    clearTimeout(showStatus.timer);
    if (html && !sticky) showStatus.timer = setTimeout(() => { ui.status.hidden = true; }, 5000);
}

function syncPlayButtons() {
    const paused = player.paused();
    ui.play.hidden = !paused;
    ui.pause.hidden = paused;
}

// ---------- Источник ----------

function setVideoSource({ keepTime = false, startAt = 0 } = {}) {
    const time = keepTime ? player.currentTime() : startAt;
    const wasPlaying = !player.paused();

    usingDemo = false;
    player.src({
        src: `source/server/anime/${animeName}/${currentVoice}/${currentEpisode}/${currentQuality}/output.m3u8`,
        type: 'application/x-mpegURL'
    });
    player.one('loadedmetadata', () => {
        if (time) player.currentTime(time);
        if (wasPlaying) player.play();
    });
}

// Нет HLS на сервере → демо-ролик и понятное сообщение вместо технической ошибки
player.on('error', () => {
    if (usingDemo) {
        showStatus('Не удалось загрузить видео. Проверьте соединение и попробуйте ещё раз.', { sticky: true });
        return;
    }
    usingDemo = true;
    player.error(null);
    player.src(DEMO_SOURCE);
    if (!ui.status.hidden && ui.status.querySelector('[data-resume]')) return; // не перекрываем «Продолжить с …»
    showStatus(`Демо-режим: серия ${currentEpisode} ещё не загружена на сервер, показан пример.`);
});

player.on('waiting', () => ui.box.classList.add('is-loading'));
['playing', 'canplay', 'error'].forEach(e => player.on(e, () => ui.box.classList.remove('is-loading')));

// ---------- Серии ----------

function renderEpisode() {
    ui.nowEpisode.textContent = currentEpisode;
    ui.nowVoice.textContent = currentVoice;
    document.title = `Серия ${currentEpisode} — Клинок, рассекающий демонов — AnimeBox`;
    history.replaceState(null, '', `?ep=${currentEpisode}`);

    $$('.ep-num').forEach(btn => {
        const active = Number(btn.dataset.episode) === currentEpisode;
        btn.classList.toggle('is-current', active);
        if (active) btn.setAttribute('aria-current', 'true'); else btn.removeAttribute('aria-current');
    });
    const current = $('.ep-num.is-current');
    if (current) current.scrollIntoView({ block: 'nearest', inline: 'nearest' });

    $('#prevEp').disabled = currentEpisode <= 1;
    $('#nextEp').disabled = currentEpisode >= EPISODE_COUNT;

    // Карточка «Дальше»
    const next = currentEpisode + 1;
    const card = $('#nextCard');
    card.hidden = next > EPISODE_COUNT;
    card.href = `player.html?ep=${next}`;
    card.dataset.episode = next;
    $('#nextTitle').textContent = `Серия ${next}`;
    $('#nextThumb').src = `source/img/frames/${FRAMES[(next - 1) % FRAMES.length]}.jpg`;
}

function changeEpisode(episode, opts = {}) {
    const next = parseInt(episode, 10);
    if (isNaN(next) || next < 1 || next > EPISODE_COUNT) return;
    currentEpisode = next;
    AB.setLast(currentEpisode, opts.startAt || 0);
    renderEpisode();
    setVideoSource(opts);
}

function setPressed(attr, value) {
    $$(`[data-${attr}]`).forEach(btn => {
        const active = btn.dataset[attr] === value;
        if (btn.getAttribute('role') === 'menuitemradio') btn.setAttribute('aria-checked', String(active));
        else btn.setAttribute('aria-pressed', String(active));
        btn.classList.toggle('quality-active', attr === 'quality' && active);
    });
}

function changeQuality(quality) {
    currentQuality = quality;
    setPressed('quality', quality);
    setVideoSource({ keepTime: true });
    toggleQualityMenu(false);
}

function changeVoice(voice) {
    currentVoice = voice;
    setPressed('voice', voice);
    ui.nowVoice.textContent = voice;
    setVideoSource({ keepTime: true });
}

// Делегирование: один обработчик на все кнопки серий/качества/озвучки
document.addEventListener('click', event => {
    const nextCard = event.target.closest('#nextCard');
    if (nextCard) {
        event.preventDefault();
        changeEpisode(nextCard.dataset.episode);
        player.one('loadedmetadata', () => player.play());
        return;
    }
    const episodeBtn = event.target.closest('[data-episode]');
    if (episodeBtn) return changeEpisode(episodeBtn.dataset.episode);
    const qualityBtn = event.target.closest('[data-quality]');
    if (qualityBtn) return changeQuality(qualityBtn.dataset.quality);
    const voiceBtn = event.target.closest('[data-voice]');
    if (voiceBtn) return changeVoice(voiceBtn.dataset.voice);
    const resume = event.target.closest('[data-resume]');
    if (resume) {
        player.currentTime(Number(resume.dataset.resume));
        player.play();
        ui.status.hidden = true;
    }
});

$('#prevEp').addEventListener('click', () => changeEpisode(currentEpisode - 1));
$('#nextEp').addEventListener('click', () => changeEpisode(currentEpisode + 1));

// ---------- Воспроизведение ----------

function togglePlay() {
    if (player.paused()) player.play(); else player.pause();
}

ui.play.addEventListener('click', togglePlay);
ui.pause.addEventListener('click', togglePlay);
player.on('play', syncPlayButtons);
player.on('pause', syncPlayButtons);
player.on('click', togglePlay);

player.on('ended', () => {
    syncPlayButtons();
    AB.markWatched(currentEpisode);
    renderProgress();
    if (isAutoplayEnabled && currentEpisode < EPISODE_COUNT) {
        changeEpisode(currentEpisode + 1);
        player.one('loadedmetadata', () => player.play());
    }
});

// ---------- Перемотка (мышь, палец, клавиатура) ----------

function seekTo(clientX) {
    const rect = ui.seek.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    if (isFinite(player.duration())) player.currentTime(percent * player.duration());
}

ui.seek.addEventListener('pointerdown', event => {
    ui.seek.setPointerCapture(event.pointerId);
    seekTo(event.clientX);
});
ui.seek.addEventListener('pointermove', event => {
    if (ui.seek.hasPointerCapture(event.pointerId)) seekTo(event.clientX);
});
ui.seek.addEventListener('keydown', event => {
    const step = { ArrowLeft: -5, ArrowRight: 5, PageDown: -30, PageUp: 30 }[event.key];
    if (step) {
        event.preventDefault();
        event.stopPropagation();
        player.currentTime(player.currentTime() + step);
    }
});

let lastSaved = 0;
player.on('timeupdate', () => {
    const duration = player.duration();
    const current = player.currentTime();
    const percent = duration ? (current / duration) * 100 : 0;
    ui.seekBar.style.width = percent + '%';
    ui.seek.setAttribute('aria-valuenow', Math.round(percent));
    ui.seek.setAttribute('aria-valuetext', `${formatTime(current)} из ${formatTime(duration)}`);
    ui.time.textContent = `${formatTime(current)} / ${formatTime(duration)}`;

    // Место остановки — раз в 5 секунд
    if (Math.abs(current - lastSaved) > 5) {
        lastSaved = current;
        AB.setLast(currentEpisode, current);
    }
    // Серия считается просмотренной после 25 %
    if (duration && current >= duration * 0.25 && !AB.watched().includes(currentEpisode)) {
        AB.markWatched(currentEpisode);
        renderProgress();
    }
});

// ---------- Громкость ----------

function updateVolume(level) {
    volumeLevel = Math.max(0, Math.min(1, level));
    ui.volumeFill.style.height = ui.volumeThumb.style.bottom = `${volumeLevel * 100}%`;
    ui.volumeSlider.setAttribute('aria-valuenow', Math.round(volumeLevel * 100));
    player.volume(volumeLevel);
    player.muted(volumeLevel === 0);
}

function toggleVolumeSlider(force) {
    const open = typeof force === 'boolean' ? force : ui.volumeSlider.hidden;
    ui.volumeSlider.hidden = !open;
    ui.volumeBtn.setAttribute('aria-expanded', String(open));
}

function volumeFromPointer(event) {
    const rect = ui.volumeSlider.getBoundingClientRect();
    updateVolume((rect.bottom - event.clientY) / rect.height);
}

ui.volumeBtn.addEventListener('click', () => toggleVolumeSlider());
ui.volumeSlider.addEventListener('pointerdown', event => {
    ui.volumeSlider.setPointerCapture(event.pointerId);
    volumeFromPointer(event);
});
ui.volumeSlider.addEventListener('pointermove', event => {
    if (ui.volumeSlider.hasPointerCapture(event.pointerId)) volumeFromPointer(event);
});
ui.volumeSlider.addEventListener('keydown', event => {
    const step = { ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05 }[event.key];
    if (step) {
        event.preventDefault();
        event.stopPropagation();
        updateVolume(volumeLevel + step);
    }
});
$('.volue_adj').addEventListener('wheel', event => {
    event.preventDefault();
    updateVolume(volumeLevel + (event.deltaY > 0 ? -0.05 : 0.05));
}, { passive: false });

if (window.matchMedia('(hover: hover)').matches) {
    $('.volue_adj').addEventListener('mouseenter', () => toggleVolumeSlider(true));
    $('.volue_adj').addEventListener('mouseleave', () => toggleVolumeSlider(false));
}

// ---------- Меню качества в плеере ----------

function toggleQualityMenu(force) {
    const open = typeof force === 'boolean' ? force : ui.qualityMenu.hidden;
    ui.qualityMenu.hidden = !open;
    ui.qualityBtn.setAttribute('aria-expanded', String(open));
    if (open) ui.qualityMenu.querySelector('[aria-checked="true"]')?.focus();
}

ui.qualityBtn.addEventListener('click', () => toggleQualityMenu());

document.addEventListener('pointerdown', event => {
    if (!event.target.closest('.quality_wrap')) toggleQualityMenu(false);
    if (!event.target.closest('.volue_adj')) toggleVolumeSlider(false);
});

// ---------- Полноэкранный режим и PiP ----------

function toggleFullScreen() {
    if (document.fullscreenElement) return document.exitFullscreen();
    if (ui.box.requestFullscreen) return ui.box.requestFullscreen();
    const video = ui.box.querySelector('video');
    if (video && video.webkitEnterFullscreen) video.webkitEnterFullscreen(); // iOS Safari
}

$('#fullscreenBtn').addEventListener('click', toggleFullScreen);
document.addEventListener('fullscreenchange', () => {
    ui.box.classList.toggle('is-fullscreen', document.fullscreenElement === ui.box);
});

const pipBtn = $('#pipBtn');
if (!document.pictureInPictureEnabled) {
    pipBtn.hidden = true;
} else {
    pipBtn.addEventListener('click', () => {
        const video = ui.box.querySelector('video');
        if (document.pictureInPictureElement) return document.exitPictureInPicture();
        if (video.readyState < 2) return showStatus('Видео ещё загружается…');
        video.requestPictureInPicture().catch(() => showStatus('Не удалось включить «картинку в картинке».'));
    });
}

// ---------- Горячие клавиши ----------

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        toggleQualityMenu(false);
        toggleVolumeSlider(false);
        return;
    }
    if (event.target.closest('input, textarea, select, button, a, [role="slider"], dialog')) return;

    const keyActions = {
        Space: togglePlay,
        KeyK: togglePlay,
        ArrowLeft: () => player.currentTime(player.currentTime() - 5),
        ArrowRight: () => player.currentTime(player.currentTime() + 5),
        ArrowUp: () => updateVolume(volumeLevel + 0.05),
        ArrowDown: () => updateVolume(volumeLevel - 0.05),
        KeyF: toggleFullScreen,
        KeyM: () => player.muted(!player.muted()),
        KeyN: () => changeEpisode(currentEpisode + 1)
    };

    if (keyActions[event.code] && !event.repeat) {
        event.preventDefault();
        keyActions[event.code]();
    }
});

// ---------- Автоскрытие контролов (только над плеером) ----------

let hideTimer;
function showControls() {
    ui.box.classList.remove('controls-hidden');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
        if (!player.paused() && !ui.box.contains(document.activeElement)) ui.box.classList.add('controls-hidden');
    }, 3000);
}
['pointermove', 'pointerdown', 'focusin'].forEach(e => ui.box.addEventListener(e, showControls));
player.on('pause', showControls);
player.on('play', showControls);

// ---------- Автовоспроизведение ----------

function renderAutoplay() {
    ui.autoplay.setAttribute('aria-checked', String(isAutoplayEnabled));
}
ui.autoplay.addEventListener('click', () => {
    isAutoplayEnabled = !isAutoplayEnabled;
    AB.write('autoplayEnabled', isAutoplayEnabled);
    renderAutoplay();
});

// ---------- Переход к серии по номеру ----------

$('#searchSeriesForm').addEventListener('submit', event => {
    event.preventDefault();
    const n = parseInt(ui.search.value, 10);
    if (n >= 1 && n <= EPISODE_COUNT) {
        changeEpisode(n);
        ui.search.value = '';
    } else if (window.showToast) {
        window.showToast(`Серии с номером «${ui.search.value}» нет`);
    }
});

// ---------- Прогресс сезона ----------

function renderProgress() {
    const watched = AB.watched();
    $$('.ep-num').forEach(btn => btn.classList.toggle('is-watched', watched.includes(Number(btn.dataset.episode))));
    $('#seasonProgress').style.width = `${(watched.length / EPISODE_COUNT) * 100}%`;
    $('.ctl .progress').setAttribute('aria-valuenow', watched.length);
    $('#seasonProgressText').textContent = `${watched.length} / ${EPISODE_COUNT}`;
}

// ---------- Старт ----------

updateVolume(volumeLevel);
renderAutoplay();
renderProgress();
syncPlayButtons();
renderEpisode();
setVideoSource();
AB.setLast(currentEpisode, last && last.ep === currentEpisode ? last.time : 0);

// Предложить продолжить с места остановки
if (last && last.ep === currentEpisode && last.time > 10) {
    showStatus(`Вы остановились на ${formatTime(last.time)}. <button type="button" class="status_btn" data-resume="${last.time}">Продолжить</button>`, { sticky: true });
}
