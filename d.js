/* Lampa · Диагностика онлайн 1.1 · ES5
 * Only reads Lampa events. No network requests, no persistent log.
 * Store only fixed labels, response codes and counts in memory.
 */
(function (L, $) {
    'use strict';
    if (!L || !$ || !L.Listener || window.kinoTvDiagnostics) return;
    window.kinoTvDiagnostics = true;
    var history = [], buttons = '', lastCard = 0;
    var names = {filmix:'Filmix', rezka2:'HDrezka', cdnvideohub:'CDNVideoHub',
        collaps:'Collaps', kodik:'Kodik', anilibria2:'AniLibria', fancdn:'FanCDN',
        fanserials:'FanSerials', lumex:'Lumex', vibix:'Vibix', kinobase:'Kinobase'};
    function identify(url) {
        if (/^https?:\/\/plapi\.cdnvideohub\.com\//i.test(url)) {
            if (url.indexOf('/playlist?') >= 0) return 'CDNVideoHub · список';
            if (url.indexOf('/video/') >= 0) return 'CDNVideoHub · ссылка';
        }
        var active = L.Activity.active() || {};
        if (active.component !== 'online_mod') return '';
        var key = L.Storage.get('online_mod_balanser','');
        var label = Object.prototype.hasOwnProperty.call(names,key) ? names[key] : 'Онлайн';
        var path = url.split(/[?#]/)[0];
        if (/^https?:\/\/(?:cors\.(?:nb557|fx666)\.workers\.dev|cors\.nb557\.deno\.net|apn-latest\.onrender\.com|cors557\.deno\.dev)\//i.test(url)) {
            if (key === 'filmix' && /\/search$/.test(path)) return 'Filmix · поиск API';
            if (key === 'filmix' && /\/suggestions$/.test(path)) return 'Filmix · поиск на сайте';
            if (key === 'rezka2' && /\/search\.(?:php|txt)$/.test(path)) return 'HDrezka · быстрый поиск';
            return label + ' · прокси';
        }
        if (key === 'rezka2' || /^https?:\/\/(?:kvk\.zone|rezka\.ag)\//i.test(url)) {
            if (/\/engine\/ajax\/search\.php$/i.test(path)) return 'HDrezka · быстрый поиск';
            if (/\/search\/\?do=search/i.test(url)) return 'HDrezka · полный поиск';
            if (/\/(?:films|series|cartoons|animation)\/.*\.html$/i.test(path)) return 'HDrezka · карточка';
        }
        if (/^https?:\/\/(?:filmixapp\.cyou|filmix\.gg)\//i.test(url)) return 'Filmix · напрямую';
        if (/^https?:\/\/(?:kvk\.zone|rezka\.ag)\//i.test(url)) return 'HDrezka · напрямую';
        if (/^https?:\/\/kodik-api\.com\//i.test(url)) {
            if (/[?&]kinopoisk_id=/.test(url)) return 'Kodik · Кинопоиск';
            if (/[?&]imdb_id=/.test(url)) return 'Kodik · IMDb';
            return 'Kodik · название';
        }
        if (/^https?:\/\/api\.anilibria\.app\//i.test(url)) return /\/anime\/releases\//.test(path) ? 'AniLibria · серии' : 'AniLibria · поиск';
        return '';
    }
    function hdResult(text, label) {
        if (typeof text !== 'string') return 'Вместо текста пришли другие данные';
        if (!text.trim()) return 'Пустой ответ';
        // Inspect text only. Do not render the source HTML or load embedded resources.
        var s = text.slice(0, 600000).replace(/\n/g,'');
        if (/b-player__restricted__block_message/i.test(s)) return 'Источник ограничил просмотр';
        if (/id=["']check-form["']|необходимо авторизоваться/i.test(s)) return 'Сайт запрашивает вход';
        if (/cf-chl-|challenge-platform|<title>\s*Just a moment|<span>MIRROR<\/span>|проверка браузера/i.test(s)) return 'Сайт запрашивает проверку';
        if (/403 Forbidden|access denied|доступ запрещ[её]н|доступ ограничен/i.test(s)) return 'В тексте ответа отказ в доступе';
        if (/class=["']error-code["']|<title>\s*(?:40\d|50\d)\b/i.test(s)) return 'Сайт вернул страницу ошибки';
        if (label === 'HDrezka · карточка') {
            if (/\.initCDN(?:Series|Movies)Events\(/.test(s)) return 'Есть данные плеера';
            if (/id=["']translators-list["']/.test(s)) return 'Есть список озвучек';
            return 'Данные плеера не распознаны';
        }
        if (label === 'HDrezka · полный поиск') {
            var blocks = (s.match(/b-content__inline_item-link/g) || []).length;
            return blocks ? 'Блоков с результатами — ' + blocks : 'Блоки результатов не найдены';
        }
        if (label !== 'HDrezka · быстрый поиск') return 'Текстовый ответ сайта';
        var exact = (s.match(/<li><a href=.*?<\/li>/g) || []).length;
        var titles = (s.match(/class\s*=\s*["'][^"']*\benty\b[^"']*["']/gi) || []).length;
        if (exact && titles) return 'Строк Онлайн+ — ' + exact + ' · заголовков — ' + titles;
        if (titles) return 'Заголовков — ' + titles + ' · шаблон Онлайн+ не совпал';
        if (exact) return 'Строк — ' + exact + ' · без ожидаемых заголовков';
        if (/ничего не найдено|нет результатов|ничего не нашли|ничего не найден/i.test(s)) return 'Сайт сообщил о пустой выдаче';
        if (/<(?:html|body|!doctype)\b/i.test(s)) return 'Вместо списка пришла веб-страница';
        return 'Формат списка не распознан';
    }
    function describe(e, ok, label) {
        if (!ok) {
            var err = e.error || {}, code = Number(err.status);
            if (err.statusText === 'timeout' || e.exception === 'timeout') return 'Истекло время ожидания';
            if (err.statusText === 'abort' || e.exception === 'abort') return '';
            if (e.exception === 'parsererror') return 'Не удалось разобрать ответ';
            if (code === 403) return 'HTTP 403 · отказано в доступе';
            if (code === 401) return 'HTTP 401 · нужна авторизация';
            if (code === 429) return 'HTTP 429 · слишком много запросов';
            return code >= 100 && code < 600 ? 'HTTP ' + code : 'Нет HTTP-кода · сеть, TLS или CORS';
        }
        if (label.indexOf('HDrezka · ') === 0) return hdResult(e.data, label);
        var d = e.data || {};
        if (label === 'AniLibria · серии' && Array.isArray(d.episodes)) return 'Серий — ' + d.episodes.length;
        if (label.indexOf('Filmix · поиск') === 0 && !Array.isArray(d) && !Array.isArray(d.posts)) {
            return d.error ? 'Сервис сообщил об ошибке' : 'Ответ без списка фильмов';
        }
        if (label === 'CDNVideoHub · список') return Array.isArray(d.items) ? 'Записей в списке — ' + d.items.length : 'Список не получен';
        if (label === 'CDNVideoHub · ссылка') {
            var s = d.sources || {}, keys = ['hlsUrl','mpeg2kUrl','mpeg4kUrl','mpegQhdUrl','mpegFullHdUrl','mpegHighUrl','mpegMediumUrl','mpegLowUrl','mpegLowestUrl','mpegTinyUrl'];
            return keys.some(function(k){return !!s[k];}) ? 'Есть адрес видео' : 'Нет подходящего адреса видео';
        }
        var items = Array.isArray(d) ? d : d.posts || d.results;
        return Array.isArray(items) ? 'Записей в ответе — ' + items.length : 'Ответ получен';
    }
    function listen(event, ok) {
        L.Listener.follow(event, function(e) {
            try {
                var label = identify(String(e.params.url || ''));
                if (!label) return;
                var result = describe(e, ok, label);
                if (!result) return;
                history.unshift({title:label, subtitle:result});
                if (history.length > 12) history.pop();
            } catch (ignore) {}
        });
    }
    listen('request_error', false);
    // This spelling is used by Lampa.Reguest.
    listen('request_secuses', true);
    L.Listener.follow('full', function(e) {
        if (e.type !== 'complite') return;
        var card = ++lastCard;
        setTimeout(function(){
            try {
                if (card !== lastCard) return;
                var list = e.object.activity.render().find('.view--online_mod');
                var found = [];
                list.each(function(){
                    var s = $(this).attr('data-subtitle') || '';
                    var version = s.match(/\d\d\.\d\d\.\d{4}/);
                    found.push((s.indexOf('Онлайн+') >= 0 ? 'Онлайн+' : 'Мод') + (version ? ' ' + version[0] : ''));
                });
                buttons = found.length > 1 ? 'Несколько кнопок · ' + found.join(' / ') : found.join('');
            } catch (ignore) {}
        }, 350);
    });
    function back() { L.Controller.toggle('menu'); }
    function show() {
        var rows = history.slice();
        if (!rows.length) rows.push({title:'Пока нет результатов', subtitle:'Попробуйте открыть видео через Онлайн+ или Онлайн Мод'});
        if (buttons) rows.unshift({title:'Кнопки в последней карточке', subtitle:buttons});
        rows.push({title:'Очистить журнал проверки', clearLog:true});
        L.Select.show({title:'Проверка онлайн 1.1 · новые сверху', items:rows, onBack:back,
            onSelect:function(row){if (row && row.clearLog) history = []; back();}});
    }
    function menu() {
        if (document.getElementById('kino-tv-diag')) return;
        var list = $('.menu .menu__list').first();
        if (!list.length) list = $('.menu__list').first();
        var item = $('<li class="menu__item selector" id="kino-tv-diag"><div class="menu__ico"><svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M2 12h5l3-8 4 16 3-8h5" fill="none" stroke="currentColor" stroke-width="2"/></svg></div><div class="menu__text">Проверка онлайн</div></li>');
        item.on('hover:enter', show);
        list.append(item);
    }
    L.Listener.follow('app',function(e){if(e.type === 'ready') menu();});
    if (window.appready) menu();
})(window.Lampa, window.jQuery || window.$);
