/* Киноархив для Lampa. Прямые MP4 из открытой коллекции Internet Archive.
   Страница записи: https://archive.org/details/ + первый сегмент пути. */
(function () {
    'use strict';
    if (window.kinoArchiveTV) return;
    var films = [
        ["Белое солнце пустыни (1969)", "WhiteSunOfTheDesert/WhiteSunOfTheDesert.mp4", "480"],
        ["Вечера на хуторе близ Диканьки (1961)", "EveningsOnTheFarmNearDikankaThe/vechera_na_hutore_bliz_dikanki.mp4", "480"],
        ["Старик Хоттабыч (1956)", "ldManHotabych1956/staric_hotabych1956.mp4", "480"],
        ["Москва — Кассиопея (1973)", "FromMoscowToCassiopeiamoskva-kassiopeya/Moskva-Kassiopeya.mp4", "480"],
        ["Отроки во Вселенной (1974)", "TeenagersInTheUniverseotrokiVoVselennoj/OtrokiVoVselennoj.mp4", "480"],
        ["Чиполлино", "Chipollino/chipollino.mp4", "480"],
        ["Стеклянная гармоника (1968)", "glass-harmonica-russian-animation/Glass%20Harmonica%20%28Russian%20Animation%29.mp4", "480"],
        ["Планета бурь (1961)", "planeta.bur.-1961/Planeta%20bur%20%281961%29%2Fmp4%2FPlaneta.bur.1961.mp4", "572"],
        ["Иван Грозный. Часть 1 (1944)", "IvanTheTerriblePartOne/Ivan%20the%20Terrible%20Part%20One.mp4", "720"],
        ["Поручик Киже (1934)", "LieutenantKizhe_0/Lieutenant_Kizhe_English_subtitles.mp4", "384"],
        ["Аэроград (1935)", "aerograd/Aerograd.mp4", "480"],
        ["Балтийцы (1937)", "Baltiytsi/Baltiytsi_.mp4", "524"],
        ["Три песни о Ленине (1934)", "threesongsoflenin/three_songs_of_lenin.mp4", "480"],
        ["Генерал (1926)", "The_General_Buster_Keaton/The_General.mp4", "480"],
        ["Фестиваль Чарли Чаплина", "charlie_chaplin_film_fest/charlie_chaplin_film_fest_512kb.mp4", "240"],
        ["Его девушка Пятница (1940) · EN", "his_girl_friday/his_girl_friday.mp4", "480"],
        ["Книга джунглей (1942) · EN", "JungleBook/Jungle_Book.mp4", "480"]
    ];
    var current = 0, previous = 'menu', busy = false;
    function catalog() {
        Lampa.Select.show({
            title: 'Киноархив · Internet Archive',
            items: films.map(function (film, i) {
                return { title: film[0], subtitle: 'MP4 · ' + film[2] + 'p', selected: current === i, idx: i };
            }),
            onBack: function () { Lampa.Controller.toggle(previous); },
            onSelect: function (item) {
                current = item.idx;
                play(films[current]);
            }
        });
    }
    function play(film) {
        if (busy) return;
        busy = true;
        var box = document.createElement('div');
        var video = document.createElement('video');
        var info = document.createElement('div');
        var key = 'kino_archive_' + film[1].split('/')[0];
        var hide, timeout, saved = 0, done = false, started = false;
        box.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:2147483647;background:black;color:white;';
        video.style.cssText = 'width:100%;height:100%;display:block;object-fit:contain;';
        info.style.cssText = 'position:absolute;bottom:5%;left:5%;right:5%;padding:1em;font-size:1.4em;background:rgba(0,0,0,0.8);white-space:pre-line;';
        box.appendChild(video);
        box.appendChild(info);
        document.body.appendChild(box);
        function clock(t) {
            t = Math.floor(t || 0);
            return Math.floor(t / 60) + ':' + (t % 60 < 10 ? '0' : '') + (t % 60);
        }
        function show(msg) {
            clearTimeout(hide);
            info.style.display = 'block';
            info.textContent = film[0] + '   ·   ' + (msg || clock(video.currentTime) + ' / ' + clock(video.duration)) +
                '\nOK — пауза или пуск     ← →  30 сек.     Назад — к фильмам';
            if (!video.paused && !msg) hide = setTimeout(function () { info.style.display = 'none'; }, 3200);
        }
        function remember(finished) {
            try {
                if (finished) localStorage.removeItem(key);
                else if (video.currentTime > 8 && isFinite(video.duration) && video.duration > video.currentTime + 10)
                    localStorage.setItem(key, String(Math.floor(video.currentTime)));
            } catch (ignore) {}
        }
        function close(msg, finished) {
            if (done) return;
            done = true;
            clearTimeout(timeout);
            clearTimeout(hide);
            window.removeEventListener('keydown', remote, true);
            remember(finished);
            video.onerror = video.onpause = video.onplaying = video.onwaiting = video.onloadedmetadata = video.ontimeupdate = video.onended = null;
            video.pause();
            video.removeAttribute('src');
            video.load();
            document.body.removeChild(box);
            busy = false;
            setTimeout(function () {
                catalog();
                if (msg) Lampa.Noty.show(msg);
            }, 120);
        }
        function start() {
            var task = video.play();
            if (task && task.catch) task.catch(function () {
                if (!done && video.paused) show('Для запуска нажмите OK');
            });
        }
        function remote(e) {
            var c = e.keyCode;
            if ([13,32,37,38,39,40,415,19,10252,10009,461,27,8,413,412,417].indexOf(c) < 0) return;
            e.preventDefault();
            e.stopImmediatePropagation();
            if ([10009,461,27,8,413].indexOf(c) >= 0) return close();
            if (c === 37 || c === 39 || c === 412 || c === 417) {
                if (video.duration > 0) video.currentTime = Math.max(0, Math.min(video.duration - 1, video.currentTime + (c === 37 || c === 412 ? -30 : 30)));
            } else if (c === 415) start();
            else if (c === 19) video.pause();
            else if (c === 13 || c === 32 || c === 10252) {
                if (video.paused) start(); else video.pause();
            }
            show();
        }
        window.addEventListener('keydown', remote, true);
        video.onloadedmetadata = function () {
            try { saved = Number(localStorage.getItem(key)); } catch (ignore) {}
            if (saved > 0 && saved < video.duration - 10) video.currentTime = saved;
        };
        video.onplaying = function () { started = true; clearTimeout(timeout); show(); };
        video.onwaiting = function () { show('Загрузка…'); };
        video.onpause = function () { remember(false); show(); };
        video.ontimeupdate = function () {
            if (Math.abs(video.currentTime - saved) > 20) { saved = video.currentTime; remember(false); }
        };
        video.onended = function () { close('', true); };
        video.onerror = function () {
            var n = video.error ? video.error.code : 0;
            close(n === 2 ? 'Ошибка сети при загрузке MP4' : n === 3 ? 'Телевизор не смог декодировать видео' :
                'Не удалось открыть MP4. Код плеера ' + n);
        };
        show('Подключение к Internet Archive…');
        timeout = setTimeout(function () { if (!started) close('Видео не запустилось за 45 секунд'); }, 45000);
        video.src = 'https://archive.org/download/' + film[1];
        start();
    }
    function install() {
        if (document.getElementById('kino-archive-tv')) return;
        var list = $('.menu .menu__list').first();
        if (!list.length) list = $('.menu__list').first();
        if (!list.length) return;
        var btn = $('<li class="menu__item selector" id="kino-archive-tv"><div class="menu__ico"><svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M3 4h18v16H3z M9 8v8l7-4z" fill="currentColor" fill-rule="evenodd"/></svg></div><div class="menu__text">Киноархив</div></li>');
        btn.on('hover:enter', function () {
            previous = (Lampa.Controller.enabled() || {}).name || 'menu';
            catalog();
        });
        list.append(btn);
    }
    window.kinoArchiveTV = true;
    Lampa.Listener.follow('app', function (e) { if (e.type === 'ready') install(); });
    if (window.appready) install();
    var count = 0, timer = setInterval(function () {
        install();
        if (document.getElementById('kino-archive-tv') || ++count > 40) clearInterval(timer);
    }, 500);
})();
