/* Киноархив 2.0 · Lampa · ES5. Обложки загружаются с внешних сайтов.
   Карточка записи Internet Archive: https://archive.org/details/ + первый сегмент пути.
   Файл видео: путь, высота, сезон, серия. Номер 0 обозначает фильм. */
(function () {
    'use strict';
    if (window.kinoArchiveTV) return;
    var library = [
        {"id":0,"title":"Белое солнце пустыни","year":1969,"poster":"https://upload.wikimedia.org/wikipedia/en/d/dd/Beloe_Solntse_Pustyni_DVD.jpg","language":"","files":[["WhiteSunOfTheDesert/WhiteSunOfTheDesert.mp4",480,0,0]]},
        {"id":1,"title":"Вечера на хуторе близ Диканьки","year":1961,"poster":"https://upload.wikimedia.org/wikipedia/ru/4/42/%D0%92%D0%B5%D1%87%D0%B5%D1%80%D0%B0_%D0%BD%D0%B0_%D1%85%D1%83%D1%82%D0%BE%D1%80%D0%B5_%D0%B1%D0%BB%D0%B8%D0%B7_%D0%94%D0%B8%D0%BA%D0%B0%D0%BD%D1%8C%D0%BA%D0%B8_%28%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%2C_1961%29_%D0%BF%D0%BB%D0%B0%D0%BA%D0%B0%D1%82.jpg","language":"","files":[["EveningsOnTheFarmNearDikankaThe/vechera_na_hutore_bliz_dikanki.mp4",480,0,0]]},
        {"id":2,"title":"Старик Хоттабыч","year":1956,"poster":"https://upload.wikimedia.org/wikipedia/ru/1/14/%D0%A1%D1%82%D0%B0%D1%80%D0%B8%D0%BA_%D0%A5%D0%BE%D1%82%D1%82%D0%B0%D0%B1%D1%8B%D1%87_%28%D0%BF%D0%BE%D1%81%D1%82%D0%B5%D1%80%29.jpg","language":"","files":[["ldManHotabych1956/staric_hotabych1956.mp4",480,0,0]]},
        {"id":3,"title":"Москва — Кассиопея","year":1973,"poster":"https://upload.wikimedia.org/wikipedia/ru/4/44/%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0_%E2%80%94_%D0%9A%D0%B0%D1%81%D1%81%D0%B8%D0%BE%D0%BF%D0%B5%D1%8F.jpg","language":"","files":[["FromMoscowToCassiopeiamoskva-kassiopeya/Moskva-Kassiopeya.mp4",480,0,0]]},
        {"id":4,"title":"Отроки во Вселенной","year":1974,"poster":"https://upload.wikimedia.org/wikipedia/ru/3/3e/Otroki_vo_vsel.jpg","language":"","files":[["TeenagersInTheUniverseotrokiVoVselennoj/OtrokiVoVselennoj.mp4",480,0,0]]},
        {"id":5,"title":"Чиполлино","year":1961,"poster":"https://upload.wikimedia.org/wikipedia/ru/e/ec/%D0%A7%D0%B8%D0%BF%D0%BE%D0%BB%D0%BB%D0%B8%D0%BD%D0%BE_%28%D0%BC%D1%83%D0%BB%D1%8C%D1%82%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%29.jpg","language":"","files":[["Chipollino/chipollino.mp4",480,0,0]]},
        {"id":6,"title":"Стеклянная гармоника","year":1968,"poster":"https://upload.wikimedia.org/wikipedia/ru/f/f9/Steklyannaya_garmonika.jpg","language":"","files":[["glass-harmonica-russian-animation/Glass%20Harmonica%20%28Russian%20Animation%29.mp4",480,0,0]]},
        {"id":7,"title":"Планета бурь","year":1961,"poster":"https://upload.wikimedia.org/wikipedia/en/a/ac/Planeta_Bur_original_poster.jpg","language":"","files":[["planeta.bur.-1961/Planeta%20bur%20%281961%29%2Fmp4%2FPlaneta.bur.1961.mp4",572,0,0]]},
        {"id":8,"title":"Иван Грозный. Часть 1","year":1944,"poster":"https://upload.wikimedia.org/wikipedia/en/8/8c/Ivan_Groznyj_poster.jpg","language":"","files":[["IvanTheTerriblePartOne/Ivan%20the%20Terrible%20Part%20One.mp4",720,0,0]]},
        {"id":9,"title":"Поручик Киже","year":1934,"poster":"https://kinopoiskapiunofficial.tech/images/posters/kp_small/43133.jpg","language":"","files":[["LieutenantKizhe_0/Lieutenant_Kizhe_English_subtitles.mp4",384,0,0]]},
        {"id":10,"title":"Аэроград","year":1935,"poster":"https://kinopoiskapiunofficial.tech/images/posters/kp_small/43418.jpg","language":"","files":[["aerograd/Aerograd.mp4",480,0,0]]},
        {"id":11,"title":"Балтийцы","year":1937,"poster":"https://kinopoiskapiunofficial.tech/images/posters/kp_small/46024.jpg","language":"","files":[["Baltiytsi/Baltiytsi_.mp4",524,0,0]]},
        {"id":12,"title":"Три песни о Ленине","year":1934,"poster":"https://kinopoiskapiunofficial.tech/images/posters/kp_small/42302.jpg","language":"","files":[["threesongsoflenin/three_songs_of_lenin.mp4",480,0,0]]},
        {"id":13,"title":"Генерал","year":1926,"poster":"https://upload.wikimedia.org/wikipedia/commons/c/cd/The_general_movie_poster.jpg","language":"","files":[["The_General_Buster_Keaton/The_General.mp4",480,0,0]]},
        {"id":14,"title":"Фестиваль Чарли Чаплина","year":1941,"poster":"https://kinopoiskapiunofficial.tech/images/posters/kp_small/2117.jpg","language":"","files":[["charlie_chaplin_film_fest/charlie_chaplin_film_fest_512kb.mp4",240,0,0]]},
        {"id":15,"title":"Его девушка Пятница","year":1940,"poster":"https://images.metahub.space/poster/medium/tt0032599/img","language":"EN","files":[["his_girl_friday/his_girl_friday.mp4",480,0,0]]},
        {"id":16,"title":"Книга джунглей","year":1942,"poster":"https://upload.wikimedia.org/wikipedia/ru/5/5f/%D0%9F%D0%BE%D1%81%D1%82%D0%B5%D1%80_%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D0%B0_%C2%AB%D0%9A%D0%BD%D0%B8%D0%B3%D0%B0_%D0%B4%D0%B6%D1%83%D0%BD%D0%B3%D0%BB%D0%B5%D0%B9%C2%BB_%281942%29.jpg","language":"EN","files":[["JungleBook/Jungle_Book.mp4",480,0,0]]},
        {"id":17,"title":"Гостья из будущего","year":1984,"poster":"https://kinopoiskapiunofficial.tech/images/posters/kp_small/77185.jpg","language":"","files":[["guest-from-the-future-2160p/%D0%93%D0%BE%D1%81%D1%82%D1%8C%D1%8F%20%D0%B8%D0%B7%20%D0%B1%D1%83%D0%B4%D1%83%D1%89%D0%B5%D0%B3%D0%BE%20-%201%20%D1%81%D0%B5%D1%80%D0%B8%D1%8F%20HD%204K.mp4",480,1,1],["guest-from-the-future-2160p/%D0%93%D0%BE%D1%81%D1%82%D1%8C%D1%8F%20%D0%B8%D0%B7%20%D0%B1%D1%83%D0%B4%D1%83%D1%89%D0%B5%D0%B3%D0%BE%20-%202%20%D1%81%D0%B5%D1%80%D0%B8%D1%8F%20HD%204K.mp4",480,1,2],["guest-from-the-future-2160p/%D0%93%D0%BE%D1%81%D1%82%D1%8C%D1%8F%20%D0%B8%D0%B7%20%D0%B1%D1%83%D0%B4%D1%83%D1%89%D0%B5%D0%B3%D0%BE%20-%203%20%D1%81%D0%B5%D1%80%D0%B8%D1%8F%20HD%204K.mp4",480,1,3],["guest-from-the-future-2160p/%D0%93%D0%BE%D1%81%D1%82%D1%8C%D1%8F%20%D0%B8%D0%B7%20%D0%B1%D1%83%D0%B4%D1%83%D1%89%D0%B5%D0%B3%D0%BE%20-%204%20%D1%81%D0%B5%D1%80%D0%B8%D1%8F%20HD%204K.mp4",480,1,4],["guest-from-the-future-2160p/%D0%93%D0%BE%D1%81%D1%82%D1%8C%D1%8F%20%D0%B8%D0%B7%20%D0%B1%D1%83%D0%B4%D1%83%D1%89%D0%B5%D0%B3%D0%BE%20-%205%20%D1%81%D0%B5%D1%80%D0%B8%D1%8F%20HD%204K.mp4",480,1,5]]},
        {"id":18,"title":"Семнадцать мгновений весны","year":1973,"poster":"https://upload.wikimedia.org/wikipedia/ru/f/fe/%D0%A1%D0%B5%D0%BC%D0%BD%D0%B0%D0%B4%D1%86%D0%B0%D1%82%D1%8C_%D0%BC%D0%B3%D0%BD%D0%BE%D0%B2%D0%B5%D0%BD%D0%B8%D0%B9_%D0%B2%D0%B5%D1%81%D0%BD%D1%8B.jpg","language":"","files":[["12_20250425/%D0%A1%D0%B5%D0%BC%D0%BD%D0%B0%D0%B4%D1%86%D0%B0%D1%82%D1%8C%20%D0%BC%D0%B3%D0%BD%D0%BE%D0%B2%D0%B5%D0%BD%D0%B8%D0%B9%20%D0%B2%D0%B5%D1%81%D0%BD%D1%8B-01.mp4",480,1,1],["12_20250425/%D0%A1%D0%B5%D0%BC%D0%BD%D0%B0%D0%B4%D1%86%D0%B0%D1%82%D1%8C%20%D0%BC%D0%B3%D0%BD%D0%BE%D0%B2%D0%B5%D0%BD%D0%B8%D0%B9%20%D0%B2%D0%B5%D1%81%D0%BD%D1%8B-02.mp4",480,1,2],["12_20250425/%D0%A1%D0%B5%D0%BC%D0%BD%D0%B0%D0%B4%D1%86%D0%B0%D1%82%D1%8C%20%D0%BC%D0%B3%D0%BD%D0%BE%D0%B2%D0%B5%D0%BD%D0%B8%D0%B9%20%D0%B2%D0%B5%D1%81%D0%BD%D1%8B-03.mp4",480,1,3],["12_20250425/%D0%A1%D0%B5%D0%BC%D0%BD%D0%B0%D0%B4%D1%86%D0%B0%D1%82%D1%8C%20%D0%BC%D0%B3%D0%BD%D0%BE%D0%B2%D0%B5%D0%BD%D0%B8%D0%B9%20%D0%B2%D0%B5%D1%81%D0%BD%D1%8B-04.mp4",480,1,4],["12_20250425/%D0%A1%D0%B5%D0%BC%D0%BD%D0%B0%D0%B4%D1%86%D0%B0%D1%82%D1%8C%20%D0%BC%D0%B3%D0%BD%D0%BE%D0%B2%D0%B5%D0%BD%D0%B8%D0%B9%20%D0%B2%D0%B5%D1%81%D0%BD%D1%8B-05.mp4",480,1,5],["12_20250425/%D0%A1%D0%B5%D0%BC%D0%BD%D0%B0%D0%B4%D1%86%D0%B0%D1%82%D1%8C%20%D0%BC%D0%B3%D0%BD%D0%BE%D0%B2%D0%B5%D0%BD%D0%B8%D0%B9%20%D0%B2%D0%B5%D1%81%D0%BD%D1%8B-06.mp4",480,1,6],["12_20250425/%D0%A1%D0%B5%D0%BC%D0%BD%D0%B0%D0%B4%D1%86%D0%B0%D1%82%D1%8C%20%D0%BC%D0%B3%D0%BD%D0%BE%D0%B2%D0%B5%D0%BD%D0%B8%D0%B9%20%D0%B2%D0%B5%D1%81%D0%BD%D1%8B-07.mp4",480,1,7],["12_20250425/%D0%A1%D0%B5%D0%BC%D0%BD%D0%B0%D0%B4%D1%86%D0%B0%D1%82%D1%8C%20%D0%BC%D0%B3%D0%BD%D0%BE%D0%B2%D0%B5%D0%BD%D0%B8%D0%B9%20%D0%B2%D0%B5%D1%81%D0%BD%D1%8B-08.mp4",480,1,8],["12_20250425/%D0%A1%D0%B5%D0%BC%D0%BD%D0%B0%D0%B4%D1%86%D0%B0%D1%82%D1%8C%20%D0%BC%D0%B3%D0%BD%D0%BE%D0%B2%D0%B5%D0%BD%D0%B8%D0%B9%20%D0%B2%D0%B5%D1%81%D0%BD%D1%8B-09.mp4",480,1,9],["12_20250425/%D0%A1%D0%B5%D0%BC%D0%BD%D0%B0%D0%B4%D1%86%D0%B0%D1%82%D1%8C%20%D0%BC%D0%B3%D0%BD%D0%BE%D0%B2%D0%B5%D0%BD%D0%B8%D0%B9%20%D0%B2%D0%B5%D1%81%D0%BD%D1%8B-10.mp4",480,1,10],["12_20250425/%D0%A1%D0%B5%D0%BC%D0%BD%D0%B0%D0%B4%D1%86%D0%B0%D1%82%D1%8C%20%D0%BC%D0%B3%D0%BD%D0%BE%D0%B2%D0%B5%D0%BD%D0%B8%D0%B9%20%D0%B2%D0%B5%D1%81%D0%BD%D1%8B-11.mp4",480,1,11],["12_20250425/%D0%A1%D0%B5%D0%BC%D0%BD%D0%B0%D0%B4%D1%86%D0%B0%D1%82%D1%8C%20%D0%BC%D0%B3%D0%BD%D0%BE%D0%B2%D0%B5%D0%BD%D0%B8%D0%B9%20%D0%B2%D0%B5%D1%81%D0%BD%D1%8B-12.mp4",480,1,12]]},
        {"id":19,"title":"Место встречи изменить нельзя","year":1979,"poster":"https://upload.wikimedia.org/wikipedia/en/2/2f/Mvdvd.jpg","language":"","files":[["1979-hdtvrip-720p-com-1/%D0%9C%D0%B5%D1%81%D1%82%D0%BE%20%D0%B2%D1%81%D1%82%D1%80%D0%B5%D1%87%D0%B8%20%D0%B8%D0%B7%D0%BC%D0%B5%D0%BD%D0%B8%D1%82%D1%8C%20%D0%BD%D0%B5%D0%BB%D1%8C%D0%B7%D1%8F%20%281979%29%20HDTVRip%20720p%20com%20-%20%D1%81%D0%B5%D1%80%D0%B8%D1%8F%201.mp4",480,1,1],["1979-hdtvrip-720p-com-2/%D0%9C%D0%B5%D1%81%D1%82%D0%BE%20%D0%B2%D1%81%D1%82%D1%80%D0%B5%D1%87%D0%B8%20%D0%B8%D0%B7%D0%BC%D0%B5%D0%BD%D0%B8%D1%82%D1%8C%20%D0%BD%D0%B5%D0%BB%D1%8C%D0%B7%D1%8F%20%281979%29%20HDTVRip%20720p%20com%20-%20%D1%81%D0%B5%D1%80%D0%B8%D1%8F%202.mp4",480,1,2],["1979-hdtvrip-720p-com-3/%D0%9C%D0%B5%D1%81%D1%82%D0%BE%20%D0%B2%D1%81%D1%82%D1%80%D0%B5%D1%87%D0%B8%20%D0%B8%D0%B7%D0%BC%D0%B5%D0%BD%D0%B8%D1%82%D1%8C%20%D0%BD%D0%B5%D0%BB%D1%8C%D0%B7%D1%8F%20%281979%29%20HDTVRip%20720p%20com%20-%20%D1%81%D0%B5%D1%80%D0%B8%D1%8F%203.mp4",480,1,3],["1979-hdtvrip-720p-com-4/%D0%9C%D0%B5%D1%81%D1%82%D0%BE%20%D0%B2%D1%81%D1%82%D1%80%D0%B5%D1%87%D0%B8%20%D0%B8%D0%B7%D0%BC%D0%B5%D0%BD%D0%B8%D1%82%D1%8C%20%D0%BD%D0%B5%D0%BB%D1%8C%D0%B7%D1%8F%20%281979%29%20HDTVRip%20720p%20com%20-%20%D1%81%D0%B5%D1%80%D0%B8%D1%8F%204.mp4",480,1,4],["1979-hdtvrip-720p-com-5/%D0%9C%D0%B5%D1%81%D1%82%D0%BE%20%D0%B2%D1%81%D1%82%D1%80%D0%B5%D1%87%D0%B8%20%D0%B8%D0%B7%D0%BC%D0%B5%D0%BD%D0%B8%D1%82%D1%8C%20%D0%BD%D0%B5%D0%BB%D1%8C%D0%B7%D1%8F%20%281979%29%20HDTVRip%20720p%20com%20-%20%D1%81%D0%B5%D1%80%D0%B8%D1%8F%205.mp4",480,1,5]]},
        {"id":20,"title":"Ну, погоди!","year":1969,"poster":"https://kinopoiskapiunofficial.tech/images/posters/kp_small/46483.jpg","language":"","files":[["NuPogody/Nu_Pogody%21E01.BDRip.1080p.by_genkasper.mp4",480,1,1],["NuPogody/Nu_Pogody%21E02.BDRip.1080p.by_genkasper.mp4",480,1,2],["NuPogody/Nu_Pogody%21E03.BDRip.1080p.by_genkasper.mp4",480,1,3],["NuPogody/Nu_Pogody%21E04.BDRip.1080p.by_genkasper.mp4",480,1,4],["NuPogody/Nu_Pogody%21E05.BDRip.1080p.by_genkasper.mp4",480,1,5],["NuPogody/Nu_Pogody%21E06.BDRip.1080p.by_genkasper.mp4",480,1,6],["NuPogody/Nu_Pogody%21E07.BDRip.1080p.by_genkasper.mp4",480,1,7],["NuPogody/Nu_Pogody%21E08.BDRip.1080p.by_genkasper.mp4",480,1,8],["NuPogody/Nu_Pogody%21E09.BDRip.1080p.by_genkasper.mp4",480,1,9],["NuPogody/Nu_Pogody%21E10.BDRip.1080p.by_genkasper.mp4",480,1,10],["NuPogody/Nu_Pogody%21E11.BDRip.1080p.by_genkasper.mp4",480,1,11],["NuPogody/Nu_Pogody%21E12.BDRip.1080p.by_genkasper.mp4",480,1,12],["NuPogody/Nu_Pogody%21E13.BDRip.1080p.by_genkasper.mp4",480,1,13],["NuPogody/Nu_Pogody%21E14.BDRip.1080p.by_genkasper.mp4",480,1,14],["NuPogody/Nu_Pogody%21E15.BDRip.1080p.by_genkasper.mp4",480,1,15],["NuPogody/Nu_Pogody%21E16.BDRip.1080p.by_genkasper.mp4",480,1,16]]},
        {"id":21,"title":"Семейка Аддамс","year":1964,"poster":"https://kinopoiskapiunofficial.tech/images/posters/kp_small/229550.jpg","language":"","files":[["the-addams-family__season-1/The%20Addams%20Family%20--%201x01%20--%20The%20Addams%20Family%20Goes%20to%20School.mp4",480,1,1],["the-addams-family__season-1/The%20Addams%20Family%20--%201x02%20--%20Morticia%20and%20the%20Psychologist.mp4",480,1,2],["the-addams-family__season-1/The%20Addams%20Family%20--%201x03%20--%20Fester%27s%20Punctured%20Romance.mp4",480,1,3],["the-addams-family__season-1/The%20Addams%20Family%20--%201x04%20--%20Gomez%2C%20the%20Politician.mp4",480,1,4],["the-addams-family__season-1/The%20Addams%20Family%20--%201x05%20--%20The%20Addams%20Family%20Tree.mp4",480,1,5],["the-addams-family__season-1/The%20Addams%20Family%20--%201x06%20--%20Morticia%20Joins%20the%20Ladies%27%20League.mp4",480,1,6],["the-addams-family__season-1/The%20Addams%20Family%20--%201x07%20--%20Halloween%20With%20the%20Addams%20Family.mp4",480,1,7],["the-addams-family__season-1/The%20Addams%20Family%20--%201x08%20--%20Green-Eyed%20Gomez.mp4",480,1,8],["the-addams-family__season-1/The%20Addams%20Family%20--%201x09%20--%20The%20New%20Neighbors%20Meet%20the%20Addams%20Family.mp4",480,1,9],["the-addams-family__season-1/The%20Addams%20Family%20--%201x10%20--%20Wednesday%20Leaves%20Home.mp4",480,1,10],["the-addams-family__season-1/The%20Addams%20Family%20--%201x11%20--%20The%20Addams%20Family%20Meets%20the%20VIPs.mp4",480,1,11],["the-addams-family__season-1/The%20Addams%20Family%20--%201x12%20--%20Morticia%2C%20the%20Matchmaker.mp4",480,1,12],["the-addams-family__season-1/The%20Addams%20Family%20--%201x13%20--%20Lurch%20Learns%20to%20Dance.mp4",480,1,13],["the-addams-family__season-1/The%20Addams%20Family%20--%201x14%20--%20Art%20and%20the%20Addams%20Family.mp4",480,1,14],["the-addams-family__season-1/The%20Addams%20Family%20--%201x15%20--%20The%20Addams%20Family%20Meets%20a%20Beatnik.mp4",480,1,15],["the-addams-family__season-1/The%20Addams%20Family%20--%201x16%20--%20The%20Addams%20Family%20Meets%20the%20Undercover%20Man.mp4",480,1,16],["the-addams-family__season-1/The%20Addams%20Family%20--%201x17%20--%20Mother%20Lurch%20Visits%20the%20Addams%20Family.mp4",480,1,17],["the-addams-family__season-1/The%20Addams%20Family%20--%201x18%20--%20Uncle%20Fester%27s%20Illness.mp4",480,1,18],["the-addams-family__season-1/The%20Addams%20Family%20--%201x19%20--%20The%20Addams%20Family%20Splurges.mp4",480,1,19],["the-addams-family__season-1/The%20Addams%20Family%20--%201x20%20--%20Cousin%20Itt%20Visits%20the%20Addams%20Family.mp4",480,1,20],["the-addams-family__season-1/The%20Addams%20Family%20--%201x21%20--%20The%20Addams%20Family%20in%20Court.mp4",480,1,21],["the-addams-family__season-1/The%20Addams%20Family%20--%201x22%20--%20Amnesia%20in%20the%20Addams%20Family.mp4",480,1,22],["the-addams-family__season-1/The%20Addams%20Family%20--%201x23%20--%20Thing%20is%20Missing.mp4",480,1,23],["the-addams-family__season-1/The%20Addams%20Family%20--%201x24%20--%20Crisis%20in%20the%20Addams%20Family.mp4",480,1,24],["the-addams-family__season-1/The%20Addams%20Family%20--%201x25%20--%20Lurch%20and%20His%20Harpsichord.mp4",480,1,25],["the-addams-family__season-1/The%20Addams%20Family%20--%201x26%20--%20Morticia%2C%20the%20Breadwinner.mp4",480,1,26],["the-addams-family__season-1/The%20Addams%20Family%20--%201x27%20--%20The%20Addams%20Family%20and%20the%20Spacemen.mp4",480,1,27],["the-addams-family__season-1/The%20Addams%20Family%20--%201x28%20--%20My%20Son%2C%20the%20Chimp.mp4",480,1,28],["the-addams-family__season-1/The%20Addams%20Family%20--%201x29%20--%20Morticia%27s%20Favorite%20Charity.mp4",480,1,29],["the-addams-family__season-1/The%20Addams%20Family%20--%201x30%20--%20Progress%20and%20the%20Addams%20Family.mp4",480,1,30],["the-addams-family__season-1/The%20Addams%20Family%20--%201x31%20--%20Uncle%20Fester%27s%20Toupee.mp4",480,1,31],["the-addams-family__season-1/The%20Addams%20Family%20--%201x32%20--%20Cousin%20Itt%20and%20the%20Vocational%20Counselor.mp4",480,1,32],["the-addams-family__season-1/The%20Addams%20Family%20--%201x33%20--%20Lurch%2C%20the%20Teenage%20Idol.mp4",480,1,33],["the-addams-family__season-1/The%20Addams%20Family%20--%201x34%20--%20The%20Winning%20of%20Morticia%20Addams.mp4",480,1,34],["the-addams-family__season-2/The%20Addams%20Family%20--%202x01%20--%20My%20Fair%20Cousin%20Itt.mp4",480,2,1],["the-addams-family__season-2/The%20Addams%20Family%20--%202x02%20--%20Morticia%27s%20Romance%20%28part%201%29.mp4",480,2,2],["the-addams-family__season-2/The%20Addams%20Family%20--%202x03%20--%20Morticia%27s%20Romance%20%28part%202%29.mp4",480,2,3],["the-addams-family__season-2/The%20Addams%20Family%20--%202x04%20--%20Morticia%20Meets%20Royalty.mp4",480,2,4],["the-addams-family__season-2/The%20Addams%20Family%20--%202x05%20--%20Gomez%2C%20the%20People%27s%20Choice.mp4",480,2,5],["the-addams-family__season-2/The%20Addams%20Family%20--%202x06%20--%20Cousin%20Itt%27s%20Problem.mp4",480,2,6],["the-addams-family__season-2/The%20Addams%20Family%20--%202x07%20--%20Halloween%20-%20Addams%27%20Style.mp4",480,2,7],["the-addams-family__season-2/The%20Addams%20Family%20--%202x08%20--%20Morticia%2C%20the%20Writer.mp4",480,2,8],["the-addams-family__season-2/The%20Addams%20Family%20--%202x09%20--%20Morticia%2C%20the%20Sculptress.mp4",480,2,9],["the-addams-family__season-2/The%20Addams%20Family%20--%202x10%20--%20Gomez%2C%20the%20Reluctant%20Lover.mp4",480,2,10],["the-addams-family__season-2/The%20Addams%20Family%20--%202x11%20--%20Feud%20in%20the%20Addams%20Family.mp4",480,2,11],["the-addams-family__season-2/The%20Addams%20Family%20--%202x12%20--%20Gomez%2C%20the%20Cat%20Burglar.mp4",480,2,12],["the-addams-family__season-2/The%20Addams%20Family%20--%202x13%20--%20Portrait%20of%20Gomez.mp4",480,2,13],["the-addams-family__season-2/The%20Addams%20Family%20--%202x14%20--%20Morticia%27s%20Dilemma.mp4",480,2,14],["the-addams-family__season-2/The%20Addams%20Family%20--%202x15%20--%20Christmas%20with%20the%20Addams%20Family.mp4",480,2,15],["the-addams-family__season-2/The%20Addams%20Family%20--%202x16%20--%20Uncle%20Fester%2C%20Tycoon.mp4",480,2,16],["the-addams-family__season-2/The%20Addams%20Family%20--%202x17%20--%20Morticia%20%26%20Gomez%20vs%20Fester%20%26%20Grandmama.mp4",480,2,17],["the-addams-family__season-2/The%20Addams%20Family%20--%202x18%20--%20Fester%20Goes%20on%20a%20Diet.mp4",480,2,18],["the-addams-family__season-2/The%20Addams%20Family%20--%202x19%20--%20The%20Great%20Treasure%20Hunt.mp4",480,2,19],["the-addams-family__season-2/The%20Addams%20Family%20--%202x20%20--%20Ophelia%20Finds%20Romance.mp4",480,2,20],["the-addams-family__season-2/The%20Addams%20Family%20--%202x21%20--%20Pugsley%27s%20Allowance.mp4",480,2,21],["the-addams-family__season-2/The%20Addams%20Family%20--%202x22%20--%20Happy%20Birthday%2C%20Grandma%20Frump.mp4",480,2,22],["the-addams-family__season-2/The%20Addams%20Family%20--%202x23%20--%20Morticia%2C%20the%20Decorator.mp4",480,2,23],["the-addams-family__season-2/The%20Addams%20Family%20--%202x24%20--%20Ophelia%20Visits%20Morticia.mp4",480,2,24],["the-addams-family__season-2/The%20Addams%20Family%20--%202x25%20--%20Addams%20Cum%20Laude.mp4",480,2,25],["the-addams-family__season-2/The%20Addams%20Family%20--%202x26%20--%20Cat%20Addams.mp4",480,2,26],["the-addams-family__season-2/The%20Addams%20Family%20--%202x27%20--%20Lurch%27s%20Little%20Helper.mp4",480,2,27],["the-addams-family__season-2/The%20Addams%20Family%20--%202x28%20--%20The%20Addams%20Policy.mp4",480,2,28],["the-addams-family__season-2/The%20Addams%20Family%20--%202x29%20--%20Lurch%27s%20Grand%20Romance.mp4",480,2,29],["the-addams-family__season-2/The%20Addams%20Family%20--%202x30%20--%20Ophelia%27s%20Career.mp4",480,2,30]]},
        {"id":22,"title":"Шерлок Холмс","year":1954,"poster":"https://kinopoiskapiunofficial.tech/images/posters/kp_small/689113.jpg","language":"EN","files":[["SherlockHolmes1954/Sherlock%20Holmes%2001%20The%20Case%20of%20the%20Cunningham%20Heritage.mp4",360,1,1],["SherlockHolmes1954/Sherlock%20Holmes%2002%20The%20Case%20Of%20Lady%20Beryl.mp4",360,1,2],["SherlockHolmes1954/Sherlock%20Holmes%2003%20The%20Case%20of%20the%20Pennsylvania%20Gun.mp4",360,1,3],["SherlockHolmes1954/Sherlock%20Holmes%2004%20The%20Case%20Of%20The%20Texas%20Cowgirl.mp4",360,1,4],["SherlockHolmes1954/Sherlock%20Holmes%2005%20The%20Case%20Of%20The%20Belligerent%20Ghost.mp4",360,1,5],["SherlockHolmes1954/Sherlock%20Holmes%2006%20The%20Case%20Of%20The%20Shy%20Ballerina.mp4",360,1,6],["SherlockHolmes1954/Sherlock%20Holmes%2007%20The%20Case%20Of%20The%20Winthrop%20Legend.mp4",360,1,7],["SherlockHolmes1954/Sherlock%20Holmes%2008%20The%20Case%20Of%20The%20Blind%20Man%27s%20Bluff.mp4",360,1,8],["SherlockHolmes1954/Sherlock%20Holmes%2009%20The%20Case%20Of%20Harry%20Crocker.mp4",360,1,9],["SherlockHolmes1954/Sherlock%20Holmes%2010%20Mother%20Hubbard.mp4",360,1,10],["SherlockHolmes1954/Sherlock%20Holmes%2011%20Red%20Headed%20League.mp4",360,1,11],["SherlockHolmes1954/Sherlock%20Holmes%2012%20Shoeless%20Engineer.mp4",360,1,12],["SherlockHolmes1954/Sherlock%20Holmes%2013%20Split%20Ticket.mp4",360,1,13],["SherlockHolmes1954/Sherlock%20Holmes%2014%20French%20Interpreter.mp4",360,1,14],["SherlockHolmes1954/Sherlock%20Holmes%2015%20Singing%20Violin.mp4",360,1,15],["SherlockHolmes1954/Sherlock%20Holmes%2016%20The%20Case%20Of%20The%20Greystone%20Insription.mp4",360,1,16],["SherlockHolmes1954/Sherlock%20Holmes%2017%20The%20Case%20Of%20The%20Laughing%20Mummy.mp4",360,1,17],["SherlockHolmes1954/Sherlock%20Holmes%2018%20The%20Case%20Of%20The%20Thistle%20Killer.mp4",360,1,18],["SherlockHolmes1954/Sherlock%20Holmes%2019%20The%20Case%20Of%20The%20Vanished%20Detective.mp4",360,1,19],["SherlockHolmes1954/Sherlock%20Holmes%2020%20The%20Case%20Of%20The%20Careless%20Suffragette.mp4",360,1,20],["SherlockHolmes1954/Sherlock%20Holmes%2021%20The%20Case%20Of%20The%20Reluctant%20Carpenter.mp4",360,1,21],["SherlockHolmes1954/Sherlock%20Holmes%2022%20The%20Case%20Of%20The%20Deadly%20Prophecy.mp4",360,1,22],["SherlockHolmes1954/Sherlock%20Holmes%2023%20The%20Case%20Of%20The%20Deadly%20Pudding.mp4",360,1,23],["SherlockHolmes1954/Sherlock%20Holmes%2024%20The%20Case%20Of%20The%20Night%20Train%20Riddle.mp4",360,1,24],["SherlockHolmes1954/Sherlock%20Holmes%2025%20The%20Case%20Of%20The%20Violent%20Suitor.mp4",360,1,25],["SherlockHolmes1954/Sherlock%20Holmes%2026%20The%20Case%20Of%20The%20Baker%20Street%20Nursemaids.mp4",360,1,26],["SherlockHolmes1954/Sherlock%20Holmes%2027%20The%20Case%20Of%20The%20Perfect%20Husband.mp4",360,1,27],["SherlockHolmes1954/Sherlock%20Holmes%2028%20The%20Case%20Of%20The%20Jolly%20Hangman.mp4",360,1,28],["SherlockHolmes1954/Sherlock%20Holmes%2029%20The%20Case%20Of%20The%20Impostor%20Mystery.mp4",360,1,29],["SherlockHolmes1954/Sherlock%20Holmes%2030%20The%20Case%20Of%20The%20Eiffel%20Tower.mp4",360,1,30],["SherlockHolmes1954/Sherlock%20Holmes%2031%20The%20Case%20Of%20The%20Exhumed%20Client.mp4",360,1,31],["SherlockHolmes1954/Sherlock%20Holmes%2032%20The%20Case%20Of%20The%20Impromptu%20Performance.mp4",360,1,32],["SherlockHolmes1954/Sherlock%20Holmes%2033%20The%20Case%20of%20the%20Baker%20Street%20Bachelors.mp4",360,1,33],["SherlockHolmes1954/Sherlock%20Holmes%2034%20The%20Case%20of%20the%20Royal%20Murder.mp4",360,1,34],["SherlockHolmes1954/Sherlock%20Holmes%2035%20The%20Case%20of%20the%20Haunted%20Gainsborough.mp4",360,1,35],["SherlockHolmes1954/Sherlock%20Holmes%2036%20The%20Case%20of%20the%20Neurotic%20Detective.mp4",360,1,36],["SherlockHolmes1954/Sherlock%20Holmes%2037%20The%20Case%20of%20the%20Unlucky%20Gambler.mp4",360,1,37],["SherlockHolmes1954/Sherlock%20Holmes%2038%20The%20Case%20of%20the%20Diamond%20Tooth.mp4",360,1,38],["SherlockHolmes1954/Sherlock%20Holmes%2039%20The%20Case%20of%20the%20Tyrant%27s%20Daughter.mp4",360,1,39]]},
        {"id":41,"title":"Нежность к ревущему зверю","year":1982,"poster":"https://upload.wikimedia.org/wikipedia/ru/5/59/%D0%9D%D0%B5%D0%B6%D0%BD%D0%BE%D1%81%D1%82%D1%8C_%D0%BA_%D1%80%D0%B5%D0%B2%D1%83%D1%89%D0%B5%D0%BC%D1%83_%D0%B7%D0%B2%D0%B5%D1%80%D1%8E_%28%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%29.jpg","language":"","files":[["TendernessToRoaringAnimal1/nezhnost.k.revuschemu.zverju.1.mp4",480,1,1],["TendernessToRoaringAnimal2/nezhnost.k.revuschemu.zverju.2.mp4",480,1,2],["TendernessToRoaringAnimal3/nezhnost.k.revuschemu.zverju.3.mp4",480,1,3]]},
        {"id":23,"title":"Брат","year":1997,"poster":"https://upload.wikimedia.org/wikipedia/ru/0/08/%D0%91%D1%80%D0%B0%D1%82_%D0%BF%D0%BE%D1%81%D1%82%D0%B5%D1%80.jpg","language":"","files":[["1997_20210704/%D0%91%D1%80%D0%B0%D1%82%20%281997%29.ia.mp4",1080,0,0]]},
        {"id":24,"title":"Брат 2","year":2000,"poster":"https://upload.wikimedia.org/wikipedia/ru/2/25/Brat2_poster.jpg","language":"","files":[["2-720_202208/%D0%91%D1%80%D0%B0%D1%82%202_720.mp4",480,0,0]]},
        {"id":25,"title":"Русский ковчег","year":2002,"poster":"https://upload.wikimedia.org/wikipedia/ru/9/98/%D0%A4%D0%B8%D0%BB%D1%8C%D0%BC_%D0%A0%D1%83%D1%81%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D0%BE%D0%B2%D1%87%D0%B5%D0%B3.jpg","language":"","files":[["russian-ark-2002/Russian%20Ark%20%282002%29%20USA%20Kino%20Lorber%20Bluray.mp4",480,0,0]]},
        {"id":26,"title":"Кин-дза-дза!","year":1986,"poster":"https://upload.wikimedia.org/wikipedia/ru/0/0e/%D0%9A%D0%B8%D0%BD-%D0%B4%D0%B7%D0%B0-%D0%B4%D0%B7%D0%B0%21.jpg","language":"","files":[["1986-._202101/%D0%9A%D0%B8%D0%BD-%D0%B4%D0%B7%D0%B0-%D0%B4%D0%B7%D0%B0%21%20%28%D0%BA%D0%BE%D0%BC%D0%B5%D0%B4%D0%B8%D1%8F%2C%20%D1%80%D0%B5%D0%B6.%20%D0%93%D0%B5%D0%BE%D1%80%D0%B3%D0%B8%D0%B9%20%D0%94%D0%B0%D0%BD%D0%B5%D0%BB%D0%B8%D1%8F%2C%201986%20%D0%B3.%29.ia.mp4",1080,0,0]]},
        {"id":27,"title":"Сталкер","year":1979,"poster":"https://upload.wikimedia.org/wikipedia/en/d/d4/Stalker_poster.jpg","language":"","files":[["1979-./%D0%A1%D1%82%D0%B0%D0%BB%D0%BA%D0%B5%D1%80%20%28%D1%84%D0%B0%D0%BD%D1%82%D0%B0%D1%81%D1%82%D0%B8%D0%BA%D0%B0%2C%20%D1%80%D0%B5%D0%B6.%20%D0%90%D0%BD%D0%B4%D1%80%D0%B5%D0%B9%20%D0%A2%D0%B0%D1%80%D0%BA%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9%2C%201979%20%D0%B3.%29.mp4",720,0,0]]},
        {"id":29,"title":"Зеркало","year":1974,"poster":"https://upload.wikimedia.org/wikipedia/ru/d/dc/%D0%97%D0%B5%D1%80%D0%BA%D0%B0%D0%BB%D0%BE_%28DVDcover%29.gif","language":"","files":[["1974-._202101/%D0%97%D0%B5%D1%80%D0%BA%D0%B0%D0%BB%D0%BE%20%28%D0%B4%D1%80%D0%B0%D0%BC%D0%B0%2C%20%D1%80%D0%B5%D0%B6.%20%D0%90%D0%BD%D0%B4%D1%80%D0%B5%D0%B9%20%D0%A2%D0%B0%D1%80%D0%BA%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9%2C%201974%20%D0%B3.%29.mp4",720,0,0]]},
        {"id":30,"title":"Иди и смотри","year":1985,"poster":"https://upload.wikimedia.org/wikipedia/en/0/08/Come_and_See_%28poster%29.jpg","language":"","files":[["come.-and.-see.-1985/Come%20And%20See%20%281985%29%2FCome.And.See.1985.ia.mp4",524,0,0]]},
        {"id":31,"title":"Караван смерти","year":1991,"poster":"https://kinopoiskapiunofficial.tech/images/posters/kp_small/44715.jpg","language":"","files":[["KaravanSmertitheCaravanOfDeath/Karavan_smerti.mp4",480,0,0]]},
        {"id":32,"title":"Горячая точка","year":1998,"poster":"https://upload.wikimedia.org/wikipedia/ru/2/2e/%D0%91%D0%BE%D0%B5%D0%B2%D0%B8%D0%BA_%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D1%8F_%D0%93%D0%BE%D1%80%D1%8F%D1%87%D0%B0%D1%8F_%D0%A2%D0%BE%D1%87%D0%BA%D0%B0_1998.jpg","language":"","files":[["GoryachayaTochkaflashpoint/Goryachaya_tochka.mp4",480,0,0]]},
        {"id":34,"title":"Дом на холме призраков","year":1959,"poster":"https://images.metahub.space/poster/medium/tt0051744/img","language":"EN","files":[["house_on_haunted_hill_ipod/house_on_haunted_hill.mp4",480,0,0]]},
        {"id":35,"title":"Прелюдия к убийству","year":1946,"poster":"https://upload.wikimedia.org/wikipedia/ru/8/8d/%D0%9F%D1%80%D0%B5%D0%BB%D1%8E%D0%B4%D0%B8%D1%8F_%D0%BA_%D1%83%D0%B1%D0%B8%D0%B9%D1%81%D1%82%D0%B2%D1%83.jpg","language":"EN","files":[["dressed_to_kill/dressed_to_kill.mp4",480,0,0]]},
        {"id":36,"title":"Форсаж","year":1954,"poster":"https://upload.wikimedia.org/wikipedia/en/b/b3/The_Fast_and_the_Furious_%281955_film%29.jpg","language":"EN","files":[["TheFastandtheFuriousJohnIreland1954goofyrip/TheFastandtheFuriousJohnIreland1954goofyrip.mp4",480,0,0]]}
    ];
    var L = Lampa, busy = false, lookup = {}, component = 'kino_archive_tv';
    var groups = [
        ['ru', 'Отечественное кино', [23,24,26,0,25,27,29,30,31,32]],
        ['series', 'Сериалы', [17,19,21,18,20,22,41]],
        ['world', 'Зарубежное кино', [16,15,13,34,36,35,14]],
        ['family', 'Для всей семьи', [1,2,3,4,5,6,7]],
        ['history', 'История на экране', [8,9,10,11,12]]
    ];
    library.forEach(function (m) { lookup[m.id] = m; });
    function read(key) {
        try { return localStorage.getItem(key) || ''; } catch (e) { return ''; }
    }
    function write(key, value) {
        try { localStorage.setItem(key, String(value)); } catch (e) {}
    }
    function positionKey(m, f) {
        return f[2] ? 'ka_ep_' + m.id + '_' + f[2] + '_' + f[3] : 'kino_archive_' + f[0].split('/')[0];
    }
    function last(m) {
        return m.files[Number(read('ka_last_' + m.id))] || m.files[0];
    }
    function episodeLabel(m, f) {
        return (m.files[m.files.length - 1][2] > 1 ? 'Сезон ' + f[2] + ' · ' : '') + 'Серия ' + f[3];
    }
    function note(m, f) {
        write('ka_last_' + m.id, m.files.indexOf(f));
    }
    function updateCard(m, f, ended) {
        var next = m.files[m.files.indexOf(f) + 1];
        if (ended && next) note(m, next);
        if (ended) write('ka_seen_' + positionKey(m, f), 1);
        var badges = document.querySelectorAll('.ka-badge-' + m.id);
        for (var i = 0; i < badges.length; i++) badges[i].textContent = badge(m);
    }
    function badge(m) {
        var f = last(m), seconds = Number(read(positionKey(m, f)));
        if (seconds > 0) return '▶ ' + (f[2] ? f[2] + '×' + f[3] + ' · ' : '') + Math.floor(seconds / 60) + ' мин';
        if (read('ka_seen_' + positionKey(m, f))) return '✓ Просмотрено';
        if (f[2]) return (m.files.indexOf(f) ? episodeLabel(m, f) : m.files.length + ' ' + plural(m.files.length)) + (m.language ? ' · EN' : '');
        return (m.language ? 'EN · ' : '') + f[1] + 'p';
    }
    function plural(n) {
        return n % 100 >= 11 && n % 100 <= 14 ? 'серий' : n % 10 === 1 ? 'серия' : n % 10 >= 2 && n % 10 <= 4 ? 'серии' : 'серий';
    }
    function openTitle(m) {
        if (busy || !m) return;
        var back = (L.Controller.enabled() || {}).name || 'content';
        function restore() { L.Controller.toggle(back); }
        if (!m.files[0][2]) return play(m, m.files[0], restore);
        var season = last(m)[2];
        var seasons = m.files[m.files.length - 1][2];
        function episodes() {
            var choices = m.files.filter(function (f) { return f[2] === season; }).map(function (f) {
                var seconds = Number(read(positionKey(m, f)));
                var status = seconds > 0 ? 'Продолжить с ' + Math.floor(seconds / 60) + ' мин' :
                    read('ka_seen_' + positionKey(m, f)) ? 'Просмотрено' : f[1] + 'p';
                return { title: 'Серия ' + f[3], subtitle: status, file: f, selected: last(m) === f };
            });
            L.Select.show({
                title: m.title + (seasons > 1 ? ' · Сезон ' + season : ''),
                items: choices,
                onBack: seasons > 1 ? pickSeason : restore,
                onSelect: function (it) {
                    play(m, it.file, function (ended) {
                        if (ended) { season = last(m)[2]; episodes(); }
                        else restore();
                    });
                }
            });
        }
        function pickSeason() {
            var options = [];
            for (var i = 1; i <= seasons; i++) options.push({ title: 'Сезон ' + i, number: i, selected: i === season });
            L.Select.show({title: m.title, items: options, onBack: restore, onSelect: function (it) { season = it.number; episodes(); }});
        }
        if (seasons > 1) pickSeason(); else episodes();
    }
    function decorate(m, root) {
        var frame = root && root.querySelector && root.querySelector('.card__view');
        if (!frame || frame.querySelector('.ka-badge-' + m.id)) return;
        var tag = document.createElement('span');
        tag.className = 'ka-badge-' + m.id;
        tag.style.cssText = 'position:absolute;bottom:.55em;left:.55em;background:rgba(9,18,26,.87);color:#fff;padding:.32em .55em;font-size:.79em;border-radius:.36em;line-height:1.15;z-index:2;pointer-events:none;';
        tag.textContent = badge(m);
        frame.appendChild(tag);
        var image = frame.querySelector('img');
        if (image) image.addEventListener('error', function fallback() {
            image.removeEventListener('error', fallback);
            image.onerror = null;
            image.src = 'https://archive.org/services/img/' + m.files[0][0].split('/')[0];
        });
    }
    function card(m) {
        var data = {
            id: 873400000 + m.id, kaId: m.id, source: component, title: m.title,
            poster: m.poster, img: m.poster, release_date: m.year + '-01-01',
            params: { emit: {
                onlyEnter: function () { openTitle(m); },
                onCreate: function () { decorate(m, this.html); }
            }}
        };
        if (m.files[0][2]) { data.name = m.title; data.original_name = m.title; data.first_air_date = data.release_date; }
        if (L.Maker && L.Maker.module) {
            var mask = L.Maker.module('Card');
            if (mask && mask.only && mask.MASK && mask.MASK.Card && mask.MASK.Callback && mask.MASK.Release) {
                data.params.module = mask.only('Card', 'Release', 'Callback');
            }
        }
        return data;
    }
    function line(g) {
        return {
            title: 'Киноархив · ' + g[1], kaRow: true, total_pages: 1, nomore: true,
            results: g[2].map(function (id) { return lookup[id]; }).filter(Boolean).map(card),
            card_events: { onEnter: function (target, data) { openTitle(lookup[data.kaId]); } }
        };
    }
    function lines() {
        return groups.map(line).filter(function (g) { return g.results.length; });
    }
    function home() {
        if (L.ContentRows && typeof L.ContentRows.add === 'function') {
            groups.forEach(function (g, i) {
                L.ContentRows.add({name: 'kino_archive_' + g[0], title: 'Киноархив · ' + g[1], index: i, screen: ['main'],
                    call: function () { return function (done) { done(line(g)); }; }
                });
            });
        } else if (L.Api && typeof L.Api.main === 'function') {
            var original = L.Api.main;
            L.Api.main = function (params, done, fail) {
                return original.call(this, params, function (rows) {
                    if (Array.isArray(rows) && !rows.some(function (r) { return r.kaRow; })) rows = lines().concat(rows);
                    done(rows);
                }, fail);
            };
        }
    }
    function archive(object) {
        if (L.Maker && L.Maker.make) {
            var main = L.Maker.make('Main', object);
            main.use({onCreate: function () { this.build(lines()); }, onNext: function (resolve, reject) { reject(); }});
            return main;
        }
        var legacy = new L.InteractionMain(object);
        legacy.create = function () { this.build(lines()); };
        return legacy;
    }
    function play(movie, file, after) {
        if (busy) return;
        busy = true;
        var box = document.createElement('div');
        var video = document.createElement('video');
        var info = document.createElement('div');
        var key = positionKey(movie, file);
        var label = movie.title + (file[2] ? ' · ' + episodeLabel(movie, file) : '');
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
            info.textContent = label + '   ·   ' + (msg || clock(video.currentTime) + ' / ' + clock(video.duration)) +
                '\nOK — пауза или пуск     ← →  30 сек.     Назад — к обложкам';
            if (!video.paused && !msg) hide = setTimeout(function () { info.style.display = 'none'; }, 3200);
        }
        function remember(finished) {
            try {
                if (finished || (video.duration > 20 && video.currentTime > video.duration - 10)) localStorage.removeItem(key);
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
            if (started) { remember(finished); updateCard(movie, file, finished); }
            video.onerror = video.onpause = video.onplaying = video.onwaiting = video.onloadedmetadata = video.ontimeupdate = video.onended = null;
            video.pause();
            video.removeAttribute('src');
            video.load();
            document.body.removeChild(box);
            busy = false;
            setTimeout(function () {
                after(!!finished);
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
        video.onplaying = function () { if (!started) note(movie, file); started = true; clearTimeout(timeout); show(); };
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
        video.src = 'https://archive.org/download/' + file[0];
        start();
    }

    function menu() {
        if (document.getElementById('kino-archive-tv')) return;
        var list = $('.menu .menu__list').first();
        if (!list.length) list = $('.menu__list').first();
        if (!list.length) return;
        var btn = $('<li class="menu__item selector" id="kino-archive-tv"><div class="menu__ico"><svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M3 4h18v16H3z M9 8v8l7-4z" fill="currentColor" fill-rule="evenodd"/></svg></div><div class="menu__text">Киноархив</div></li>');
        btn.on('hover:enter', function () {
            if ((L.Activity.active() || {}).component === component) return L.Controller.toggle('content');
            L.Activity.push({component: component, title: 'Киноархив', url: '', page: 1});
        });
        list.append(btn);
    }
    L.Component.add(component, archive);
    window.kinoArchiveTV = '2.0';
    home();
    L.Listener.follow('app', function (e) { if (e.type === 'ready') menu(); });
    if (window.appready) menu();
    var count = 0, timer = setInterval(function () {
        menu();
        if (document.getElementById('kino-archive-tv') || ++count > 40) clearInterval(timer);
    }, 500);
})();
