// Главная: фоновое видео героя и блок «Продолжить просмотр».
(function () {
    const video = document.querySelector('.hero_video');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = navigator.connection && navigator.connection.saveData;
    if (video && !reduceMotion && !saveData) {
        video.src = video.dataset.src;
        video.play().catch(() => { /* автозапуск запрещён — остаётся постер */ });
    }

    AB.renderContinue(document.getElementById('continueSlot'));
})();
