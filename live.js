/* Lampa ES5. Динамические ряды по результатам штатного парсера.
 * Работает с настроенными пользователем парсером и TorrServer.
 * Проверка каталога не добавляет раздачи в TorrServer. */
(function (L) {
    'use strict';
    if (!L || window.kaDynamic) return;
    var name = 'kaDynamic', results = {}, waiting = {}, active = false;
    var queue = [], running = 0, stamp = 0, session = 0, lastError = '';
    var rows = [
        {id:'new', label:'Киноновинки', url:'discover/movie', opts:{'with_release_type':'4|5','sort_by':'popularity.desc'}},
        {id:'tv', label:'Сериалы', url:'trending/tv/week', tv:true},
        {id:'rus', label:'На русском языке', url:'discover/movie', opts:{'with_original_language':'ru','sort_by':'popularity.desc'}},
        {id:'world', label:'Зарубежное кино', url:'trending/movie/week', world:true}
    ];
    function day(offset) { return new Date(Date.now() - offset * 86400000).toISOString().slice(0,10); }
    function config() {
        if (!L.ContentRows || !L.Api || !L.Api.list || !L.Torserver || !L.Parser || !L.Parser.get || !L.Torrent || !L.Torrent.start) return 'В этой сборке Lampa недоступны торренты или ряды на главной.';
        if (L.Account && L.Account.Permit && L.Account.Permit.child) return 'В детском профиле подборки отключены.';
        if (!L.Torserver.url()) return 'Укажи адрес TorrServer в настройках Lampa.';
        var kind = L.Storage.field('parser_torrent_type');
        if (kind !== 'torrserver' && !(kind && (L.Storage.field(kind+'_url') || L.Storage.field(kind+'_url_two')))) return 'В настройках «Парсер» выбери TorrServer или свой настроенный парсер.';
        return '';
    }
    function clean(s) {
        return String(s || '').toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/g,' ').replace(/^ +| +$/g,'');
    }
    function select(movie, list) {
        var date = (movie.first_air_date || movie.release_date || '').slice(0,4);
        var tv = !!movie.first_air_date;
        var titles = [movie.title, movie.original_title].map(clean).filter(Boolean);
        return (list || []).filter(function (hit) {
            var title = String(hit.Title || ''), text = ' ' + clean(title) + ' ';
            if (!(Number(hit.Seeders) > 0) || !/^magnet:\?xt=urn:btih:[a-z0-9]{32,40}(?:&|$)/i.test(hit.MagnetUri||'')) return false;
            if (!titles.some(function (t) { return text.indexOf(' ' + t + ' ') >= 0; })) return false;
            if (!tv && (!date || text.indexOf(' ' + date + ' ') < 0)) return false;
            if (tv && /\b(?:19|20)\d{2}\b/.test(title) && text.indexOf(' ' + date + ' ') < 0) return false;
            if (tv && !/(?:сезон|сери[яи]|эпизод|season|s\d{1,2}\b|s\d{1,2}e\d+)/i.test(title)) return false;
            if (!tv && /(?:сезон|season|s\d{1,2}e\d+)/i.test(title)) return false;
            if (/camrip|hdcam|telesync|\bts\b|трейлер|trailer|реклам|ставк|казино|\b(?:4k|2160p|av1|dts|xxx|3d|hdr|remux)\b|18\+ xxx/i.test(title)) return false;
            if (!/(720|1080)[pi]/i.test(title)) return false;
            if (movie.original_language !== 'ru' && !/(?:дубл|озвуч|рус|перевод|двухголос|многоголос|\b(?:rus|dub|mvo|dvo|avo|d)\b)/i.test(title)) return false;
            return true;
        }).sort(function (a,b) {
            function score(h) {return (/1080p/i.test(h.Title) ? 30 : 0) + (/264|avc/i.test(h.Title) ? 30 : 0) + Math.min(100,Number(h.Seeders));}
            return score(b) - score(a);
        });
    }
    function lookup(movie, done) {
        var sent = false, timeout;
        function end(items, error) {
            if (sent) return;
            sent = true;
            clearTimeout(timeout);
            done(items, error);
        }
        timeout = setTimeout(function () { end([], true); }, 7500);
        try {
            L.Parser.get({search: movie.title, movie: movie, from_search:true, other:true}, function (res) {
                end(select(movie, res && Array.isArray(res.Results) ? res.Results : []));
            }, function () { end([], true); });
        } catch (err) { end([], true); }
    }
    function open(movie) {
        if (active) return;
        if (config()) return L.Noty.show(config());
        active = true;
        var place = L.Activity.active();
        var before = (L.Controller.enabled() || {}).name || 'content';
        L.Noty.show('Проверяю раздачи…');
        lookup(movie, function (items, error) {
            active = false;
            setTimeout(pump, 200);
            if (L.Activity.active() !== place || (L.Controller.enabled() || {}).name !== before) return;
            if (!items.length) return L.Noty.show(error ? 'Парсер не ответил' : 'Подходящих раздач больше нет');
            function back() { L.Controller.toggle(before); }
            function run(hit) {
                var info = {title: movie.title, MagnetUri:hit.MagnetUri, poster:movie.poster_path && L.Api.img ? L.Api.img(movie.poster_path) : ''};
                L.Torrent.start(info, movie);
                if (L.Torrent.back) L.Torrent.back(back);
            }
            if (!movie.first_air_date) return run(items[0]);
            var choices = items.slice(0,24).map(function (hit) {
                return {title:hit.Title.replace(/[<>&]/g,' ').slice(0,115),subtitle:'Раздают: ' + Number(hit.Seeders), hit:hit};
            });
            L.Select.show({title:'Выбери сезон или раздачу', items:choices, onBack:back, onSelect:function (item) { run(item.hit); }});
        });
    }
    function card(m) {
        var c = {};
        Object.keys(m).forEach(function(k) { c[k] = m[k]; });
        c.params = {emit:{onlyEnter:function(){open(m);}}};
        return c;
    }
    function build(row) {
        return {title:row.label + ' · Есть раздачи', total_pages:1, results:(results[row.id] || []).map(card),
            card_events:{onEnter:function(target, data){ var film=(results[row.id]||[]).filter(function(m){return m.id===data.id;})[0]; if(film)open(film); }}};
    }
    function deliver(row) {
        var jobs = waiting[row.id] || [];
        if (row.pending && results[row.id].length && L.ContentRows.attach && L.ContentRows.remove) {
            row.pending = false;
            L.ContentRows.remove(row.spec);
            L.ContentRows.add(row.spec);
        }
        waiting[row.id] = [];
        jobs.forEach(function(done) { done(build(row)); });
    }
    function pump() {
        if (!queue.length || running >= 2 || active) return;
        var job = queue.shift(), sid = session;
        running++;
        lookup(job.movie, function(items, error) {
            running--;
            if (session === sid && items.length) {
                var list = results[job.row.id];
                if (!list.some(function(m){return m.id === job.movie.id;})) list.push(job.movie);
                if (list.length === 3) deliver(job.row);
            }
            if (!queue.length && running === 0) rows.forEach(deliver);
            if (error) lastError = 'Часть запросов осталась без ответа.';
            setTimeout(pump, 240);
        });
        if (running > 0 && running < 2) pump();
    }
    function refresh() {
        if (Date.now() - stamp < 1800000 || config()) return;
        stamp = Date.now(); session++; queue = []; lastError = '';
        var sid = session, packs = [], left = rows.length;
        rows.forEach(function (row, index) {
            results[row.id] = [];
            var params = {source:'tmdb',url:row.url,page:1,filter:{'include_adult':'false'}};
            Object.keys(row.opts || {}).forEach(function(k){params.filter[k]=row.opts[k];});
            if (row.id === 'new') {params.filter['release_date.gte']=day(180);params.filter['release_date.lte']=day(0);}
            var sent = false, timer = setTimeout(function(){finish();}, 5500);
            function finish(data) {
                if (sent || sid !== session) return;
                sent = true; clearTimeout(timer);
                var cards = data && Array.isArray(data.results) ? data.results : [];
                packs[index] = cards.filter(function(m){
                    var d = row.tv ? m.first_air_date : m.release_date;
                    return m.id && !m.adult && m.poster_path && (m.title || m.name) && d && d <= day(0) && (!row.world || m.original_language !== 'ru');
                }).slice(0,10).map(function(m) {
                    var c={id:m.id,source:'tmdb',poster_path:m.poster_path,backdrop_path:m.backdrop_path,title:m.title||m.name,original_title:m.original_title||m.original_name,original_language:m.original_language,release_date:m.release_date||m.first_air_date,genres:[]};
                    if(row.tv){c.first_air_date=m.first_air_date;c.name=c.title;c.original_name=m.original_name||c.title;}
                    return c;
                });
                if (--left) return;
                for(var i=0;i<10;i++) packs.forEach(function(p,j){if(p[i])queue.push({movie:p[i],row:rows[j]});});
                pump();
            }
            try { L.Api.list(params,finish,function(){finish();}); } catch(e) { finish(); }
        });
    }
    function load(row, done) {
        if (config()) return done();
        refresh();
        if ((results[row.id] || []).length >= 3 || (!queue.length && !running && (results[row.id] || []).length)) return done(build(row));
        var finished = false;
        function flush(data){if(!finished){finished=true;done(data);}}
        (waiting[row.id] || (waiting[row.id]=[])).push(flush);
        setTimeout(function(){if (!finished && !(results[row.id]||[]).length) row.pending=true; flush(build(row));}, 2300);
    }
    function status() {
        var error = config();
        if(error) return L.Noty.show(error);
        refresh();
        if (!active) pump();
        var count = rows.reduce(function(sum,r){return sum+(results[r.id]||[]).length;},0);
        L.Select.show({
            title:'Доступность раздач',
            items:[{title:'Показать подборки на главной',subtitle:'Найдено: '+count+'. '+(running||queue.length?'Идёт проверка…':lastError),key:'home'},
            {title:'Проверить заново',key:'refresh'}],
            onBack:function(){L.Controller.toggle('menu');},
            onSelect:function(it){
                if(it.key==='refresh'){stamp=0;refresh();L.Controller.toggle('menu');L.Noty.show('Проверка запущена');}
                else if((L.Activity.active()||{}).component==='main') { L.Controller.toggle('content'); L.Activity.refresh(); }
                else L.Activity.push({component:'main',url:'',page:1,title:L.Lang.translate('title_main')});
            }
        });
    }
    function menu(){
        if(document.getElementById('ka-live'))return;
        var list=$('.menu .menu__list').first();
        if(!list.length)return;
        var btn=$('<li id="ka-live" class="menu__item selector"><div class="menu__ico">▶</div><div class="menu__text">Есть раздачи</div></li>');
        btn.on('hover:enter',status);list.append(btn);
    }
    window[name]='0.1';
    if(L.ContentRows && L.ContentRows.add) rows.forEach(function(row,index){
        row.spec={name:'ka_live_'+row.id,title:row.label+' · Есть раздачи',screen:['main'],index:index,
            call:function(){if(!config())return function(done){load(row,done);};}};
        L.ContentRows.add(row.spec);
    });
    L.Listener.follow('full', function(e){
        if (e.type !== 'complite' || config() || !e.data || !e.data.movie || !e.body) return;
        var src=e.data.movie, isTv=!!(src.first_air_date || src.original_name);
        if(src.adult || !(src.title || src.name) || e.body.find('.ka-choose').length) return;
        var anchor=e.body.find('.view--torrent').first();
        if(!anchor.length)return;
        var play=$('<div class="full-start__button selector ka-choose"><span>▶ Подобрать раздачу</span></div>');
        play.on('hover:enter', function(){
            var film={id:src.id, title:src.title||src.name, original_title:src.original_title||src.original_name, original_language:src.original_language,
                release_date:src.release_date||src.first_air_date,poster_path:src.poster_path,source:src.source||'tmdb',genres:[]};
            if(isTv){film.first_air_date=src.first_air_date||src.release_date||'0000';film.name=film.title;film.original_name=film.original_title||film.title;}
            open(film);
        });
        anchor.after(play);
    });
    L.Listener.follow('app',function(e){if(e.type==='ready')menu();});
    if(window.appready)menu();
})(window.Lampa);
