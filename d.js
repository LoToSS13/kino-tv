/* Lampa · Диагностика онлайн 1.0 · ES5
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
        if (/^https?:\/\/(?:cors\.(?:nb557|fx666)\.workers\.dev|cors\.nb557\.deno\.net)\//i.test(url)) {
            return label + ' · прокси';
        }
        if (/^https?:\/\/(?:filmixapp\.cyou|filmix\.gg)\//i.test(url)) return 'Filmix · напрямую';
        if (/^https?:\/\/(?:kvk\.zone|rezka\.ag)\//i.test(url)) return 'HDrezka · напрямую';
        if (/^https?:\/\/(?:kodik-api\.com|api\.anilibria\.app)\//i.test(url)) return label + ' · поиск';
        if (key === 'rezka2' && /\/(?:engine\/ajax\/search\.php|search\/\?do=search)/.test(url)) return 'HDrezka · поиск';
        return '';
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
        var d = e.data || {};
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
        L.Select.show({title:'Проверка онлайн · новые сверху', items:rows, onBack:back,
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
