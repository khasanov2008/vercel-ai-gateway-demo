/* =========================================
   🎵 MUSIQLARNI SHU YERGA QO'SHING!
   =========================================
   
   Har bir musiqa uchun:
   - title: Qo'shiq nomi
   - artist: Ijrochi
   - album: Albom nomi
   - cover: Rasm fayli (masalan: "img/1.jpg")
   - bg: Orqa fon rasmi (masalan: "img/bg1.jpg")
   - lyrics: Qo'shiq matni (\n yangi qator)
   - audio: MP3 fayl (masalan: "music/1.mp3")
   - duration: Davomiyligi soniyalarda (3:30 = 210)
   
   ========================================= */

const songs = [
    {
        //1 chi
        title: "Трава у дома (1983)",
        artist: "Земляне",
        album: "есня - 83. Финал",
        cover: "Foto/1..jpg",
        bg: "Foto/1..jpg",
        lyrics: "Земля в иллюминаторе,\nЗемля в иллюминаторе,\nЗемля в иллюминаторе видна…\nКак сын грустит о матери,\nКак сын грустит о матери,\nГрустим мы о Земле – она одна.\n\nА звёзды тем не менее,\nА звёзды тем не менее\nЧуть ближе, но всё так же холодны.\nИ как в часы затмения,\nИ как в часы затмения\nЖдём света и земные видим сны.\n\nИ снится нам не рокот космодрома,\nНе эта ледяная синева,\nА снится нам трава, трава у дома,\nЗелёная, зелёная трава.\n\nА мы летим орбитами,\nПутями неизбитыми,\nПрошит метеоритами простор.\nОправдан риск и мужество,\nКосмическая музыка\nВплывает в деловой наш разговор.\n\nВ какой-то дымке матовой,\nЗемля в иллюминаторе –\nВечерняя и ранняя заря.\nА сын грустит о матери,\nА сын грустит о матери,\nЖдёт сына мать, а сыновей – Земля.\n\nИ снится нам не рокот космодрома,\nНе эта ледяная синева,\nА снится нам трава, трава у дома,\nЗелёная, зелёная трава.",
        audio: "Musiqalar/1.mp3",
        duration: 279
    },
    {
        // 2-chi
        title: "Шудың бойында",
        artist: "Ахан Отыншиев",
        album: "Шудың бойында",
        cover: "Foto/2..jpg",
        bg: "Foto/2..jpg",
        lyrics: "Жаңбыр жаңбыр жау\nБәрі мәңгі тұрмайды\nСол өмірлік сәт\nЕсімдеде қалмайды\n\nШудың бойында сені іздедім\nБәрі ойымда, үміт үзбедім\nОт боп күйгеннен мені іздедің\nСенің мойныңда менің іздерім\n\nЖаным мені тап\nЕнді мұнда келмейсін\nӘттен әттен қап\nСені қалай көрмеймін\n\nШудың бойында сені іздедім\nБәрі ойымда, үміт үзбедім\nОт боп күйгеннен мені іздедің\nСенің мойныңда менің іздерім\n\nЖаңбыр жаңбыр жау\nБәрі мәңгі тұрмайды\nСол өмірлік сәт\nЕсімдеде қалмайды\n\nШудың бойында сені іздедім\nБәрі ойымда, үміт үзбедім\nОт боп күйгеннен мені іздедің\nСенің мойныңда менің іздерім\n\nШудың бойында сені іздедім\nБәрі ойымда, үміт үзбедім\nОт боп күйгеннен мені іздедің\nСенің мойныңда менің іздерім",
        audio: "Musiqalar/2..mp3",
        duration: 300
    },
    {
        // 3-chi
        title: "Федерико Феллини (Премьера клипа)",
        artist: "Galibri & Mavik",
        album: "(Премьера клипа)",
        cover: "Foto/3..jpg",
        bg: "Foto/3...jpg",
        lyrics: "Я как Федерико Феллини!\nДайте Оскар этой Богине.\nСловно кукла Барби на витрине,\nХочет главную роль в картине.\n\nОй вай, война, эти чёрные глаза,\nОй вай, война, я уже схожу с ума.\nОна точит динамит,\nЩа рванет - не подходи.\nВсе внутри меня горит,\nНу ка, бармен, повтори!\n(Да)\n\nТы такая одна,\nТы так беспощадна.\nХочу к тебе подкатить,\nНо маловероятно.\nВсе внутри меня горит,\nНу ка, бармен, повтори!\nОй бы, щас бы,\nНам с тобою на Бали.\n\nЯ как Федерико Феллини!\nДайте Оскар этой Богине.\nСловно кукла Барби на витрине,\nХочет главную роль в картине.\n\nБудь моей, моей, моей!\nИ нам светят тысячи огней.\nИ получим мы свой Оскар,\nУлетим за семь морей.\n(За семь морей, давай)\n\nЯ как Федерико Феллини!\nДайте Оскар этой Богине.\nСловно кукла Барби на витрине,\nХочет главную роль в картине.",
        audio: "Musiqalar/3..mp3",
        duration: 179
    },
    {
        // 4-chi
        title: "Figaro Cavatina",
        artist: "André Rieu ",
        album: "Figaro",
        cover: "Foto/4..jpg",
        bg: "Foto/4..jpg",
        lyrics: "Largo al factotum della città.\nPresto a bottega che l'alba è già.\nAh, che bel vivere, che bel piacere\nper un barbiere di qualità! di qualità!\n\nAh, bravo Figaro!\nBravo, bravissimo!\nFortunatissimo per verità!\n\nPronto a far tutto,\nla notte e il giorno\nsempre d'intorno in giro sta.\nMiglior cuccagna per un barbiere,\nvita più nobile, no, non si da.\n\nRasori e pettini\nlancette e forbici,\nal mio comando\ntutto qui sta.\nV'è la risorsa,\npoi, del mestiere\ncolla donnetta... col cavaliere...\n\nTutti mi chiedono, tutti mi vogliono,\ndonne, ragazzi, vecchi, fanciulle:\nQua la parrucca... Presto la barba...\nQua la sanguigna...\nPresto il biglietto...\nQua la parrucca, presto la barba,\nPresto il biglietto, ehi!\n\nFigaro! Figaro! Figaro!, ecc.\nAhimè, che furia!\nAhimè, che folla!\nUno alla volta, per carità!\nEhi, Figaro! Son qua.\nFigaro qua, Figaro là,\nFigaro su, Figaro giù.\n\nPronto prontissimo son come il fulmine:\nsono il factotum della città.\nAh, bravo Figaro! Bravo, bravissimo;\na te fortuna non mancherà.\n\n--- English Translation ---\n\nMake way for the factotum of the city,\nHurrying to his shop for it's already dawn.\nAh, what a fine life, what fine pleasure\nFor a barber of quality!\n\nAh, bravo Figaro!\nBravo, bravissimo!\nMost fortunate indeed!\n\nReady to do everything\nNight and day,\nAlways on the move.\nA cushier fate for a barber,\nA more noble life, is not to be had.\n\nRazors and combs,\nLancets and scissors,\nAt my command\nEverything's there.\nHere are the tools\nOf my trade\nWith the ladies...with the gentlemen...\n\nEveryone asks for me, everyone wants me,\nLadies, young lads, old men, young girls:\nHere is the wig... The beard is ready...\nHere are the leeches...\nThe note is ready...\nHere is the wig, the beard is ready,\nThe note is ready, hey!\n\nFigaro! Figaro! Figaro!, etc.\nDear me, what frenzy!\nDear me, what a crowd!\nOne at a time, for pity's sake!\nHey, Figaro! I'm here.\nFigaro here, Figaro there,\nFigaro up, Figaro down.\n\nSwifter and swifter, I'm like a thunderbolt:\nI'm the factotum of the city.\nAh, bravo Figaro! Bravo, bravissimo,\nYou'll never lack for luck!",        audio: "music/4.mp3",
        audio: "Musiqalar/4..mp3",
        duration: 292
    },
    {
        // 5-chi
        title: "Алла Пугачёва - Позови меня с собой",
        artist: "Алла Пугачёва",
        album: "1997 год.",
        cover: "Foto/5..jpg",
        bg: "Foto/5..jpg",
        lyrics: "Снова от меня ветер злых перемен тебя уносит,\nНе оставив мне даже тени взамен,\nИ он не спросит, -\nМожет быть, хочу улететь я с тобой\nЖелтой осенней листвой,\nПтицей за синей мечтой.\n\nПозови меня с собой,\nЯ приду сквозь злые ночи,\nЯ отправлюсь за тобой,\nЧто бы путь мне не пророчил,\nЯ приду туда, где ты\nНарисуешь в небе солнце,\nГде разбитые мечты\nОбретают снова силу высоты.\n\nСколько я искала тебя сквозь года\nв толпе прохожих,\nДумала, - ты будешь со мной навсегда,\nНо ты уходишь,\nТы теперь в толпе не узнаешь меня,\nТолько, как прежде любя, я отпускаю тебя.\n\nПозови меня с собой,\nЯ приду сквозь злые ночи,\nЯ отправлюсь за тобой,\nЧто бы путь мне не пророчил,\nЯ приду туда, где ты\nНарисуешь в небе солнце,\nГде разбитые мечты\nОбретают снова силу высоты.\n\nКаждый раз, как только спускается ночь\nНа спящий город,\nЯ бегу из дома бессонного прочь\nВ тоску и холод,\nЯ ищу среди снов безликих тебя,\nНо в двери нового дня,\nЯ вновь иду без тебя.\n\nПозови меня с собой,\nЯ приду сквозь злые ночи,\nЯ отправлюсь за тобой,\nЧто бы путь мне не пророчил,\nЯ приду туда, где ты\nНарисуешь в небе солнце,\nГде разбитые мечты\nОбретают снова силу высоты.",
        audio: "Musiqalar/5..mp3",
        duration: 263
    },
    {
        // 6-chi
        title: "ВИА 'Ялла' - песня \"Музыкальная чайхана\"",
        artist: "ВИА Ялла",
        album: "1988",
        cover: "Foto/6..jpg",
        bg: "Foto/6..jpg",
        lyrics: "Наливай, чайханщик, чаю\nВместо крепкого вина.\nЯ вам музыку сыграю,\nЗдесь всем нравится она.\nНа Востоке, на Востоке\nЧто за небо без Луны?\nНа Востоке, на Востоке\nЧто за жизнь без чайханы?\nЧто за жизнь без чайханы?\n\nПиала идет по кругу,\nАксакалы смотрят в мир.\nРады гостю, рады другу,\nЗдесь застолье, но не пир.\nНа Востоке, на Востоке\nЧто за небо без луны?\nНа Востоке, на Востоке\nЧто за жизнь без чайханы?\nНа Востоке, на Востоке\nЧто за небо без Луны?\nНа Востоке, на Востоке\nЧто за жизнь без чайханы?\n\nХоть бывает здесь и тесно,\nЧайхана не чудо-рай.\nЧтобы песня стала песней,\nС нами вместе напевай:\n\"Чай-ха-на-ха-на чай, чай-ха-на-ха-на чай\nЧай-ха-на-ха-на чай, чай-ха-на-ха-на чай\"\n\nНа Востоке, на Востоке\nЧто за жизнь без чайханы?\nНа Востоке, на Востоке\nЧто за небо без Луны?\nНа Востоке, на Востоке\nЧто за жизнь без чайханы?\nЧто за жизнь без чайханы?",
        audio: "Musiqalar/6..mp3",
        duration: 226
    },
    {
        // 7-chi
        title: "Alexander Rybak - \"Котик\" / \"Kotik\" ",
        artist: "Alexander Rybak ",
        album: "Kotik",
        cover: "Foto/7..jpg",
        bg: "Foto/7..jpg",
        lyrics: "Давно решил, что не влюблюсь я больше никогда,\nИ тут, явилась ты, мой котик.. котик.. котик… котик…\nБыл не зависим, а сейчас так скучно без тебя,\nТы сердце разрываешь, с моей душой играешь….\n\nИ я не против, пусть смеются люди надо мной,\nНо стоит только мне уснуть, мой зайчик… зайчик… зайчик…\nТы тут как тут и вырастают крылья за спиной,\nИ над землей летая, я об одном мечтаю….\n\nПр.:А, может, может быть, сможем,\nМы разорвать оковы сна и вместе будем навсегда…\nИ может любовь поможет,\nВ реальность превратить волшебный сон, в котором только мы вдвоем..!\n\nС утра до ночи не могу не думать о тебе,\nЛожусь пораньше спать мой котик..котик..котик..котик..\nЧто б на короткий миг побыть с тобой наедине,\nКручусь, уснуть пытаюсь, но тут же просыпаюсь…\n\nИ пусть твердят, что мы не будем вместе никогда,\nЧто так бывает лишь во сне мой зайчик..зайчик..зайчик..\nНо для тебя, я сдвину горы, осушу моря…\nОдно я точно знаю, лишь о тебе мечтаю…\n\nПр.:И может, может быть, сможем,\nМы разорвать оковы сна и вместе будем навсегда…\nИ может любовь поможет,\nВ реальность превратить волшебный сон, в котором только мы вдвоем..!\n\nИ вот однажды утром, не успел открыть глаза,\nА ты стоишь передо мной мой котик…котик…котик…\nС тех пор твою ладонь не отпускаю никогда…\nС тех пор я точно знаю, что я не зря мечтаю…\n\nЯ с детства очень верил, что бывают чудеса,\nИ ты одно из них мой зайчик…зайчик…зайчик…зайчик…\nС тех пор твою ладонь не отпускаю никогда,\nТеперь я точно знаю, что я не зря мечтаю.....",
        audio: "Musiqalar/7..mp3",
        duration: 217
    },
    {
        // 8-chi
        title: "Ұланғасыр Қами - Қызыл раушан",
        artist: "Ұланғасыр Қами",
        album: "Қызыл раушан",
        cover: "Foto/8..jpg",
        bg: "Foto/8..jpg",
        lyrics: "«Белые розы» тербеткен би алаңы,\nШатунов сүйген ол гүлдер – қиял әні.\nАл менің сүйген аруым – қызыл раушан,\nГүлім – әсем, раушан.\n\nҚайырмасы:\nЖанымды менің жаулаған қызыл раушан,\nБақытқа сені балар ем қызым болсаң.\nӨзіңе арайлым,\nБағым деп қараймын.\n\nЖанымды менің жаулаған қызыл раушан,\nҚалардай болам көз жазып жүзімді алсам.\nНәп-нәзік бұралған,\nӨзіңсің гүл-арман.\n\nБіз биледік әуенге «Ласковый май»,\nБаста тұрмас аяулы жастығым-ай.\nҚызыл раушан – құлпырған сенсің бағым,\nСенсің,\nСенші,\nЖаным.",
        audio: "Musiqalar/8..mp3",
        duration: 198
    },
    {
        // 9-chi
        title: "ХАБИБ - Ягода малинка",
        artist: "ХАБИБ ",
        album: "Ягода малинка",
        cover: "Foto/9..jpg",
        bg: "Foto/9..jpg",
        lyrics: "Всем девчонкам посвящается\n\nЯгода Малинка оп-оп-оп\nКрутит головой залетает в топ\nТакая ты грустинка\nХолодная как льдинка\nХлопает глазами\nВ лево в право в потолок\n\nЯгода Малинка оп-оп-оп\nКрутит головой залетает в топ\nТакая ты грустинка\nХолодная как льдинка\nХлопает глазами\nВ лево в право в потолок\n\nНомер один девочка Краш\nНе ем уже день не сплю уже два\nНомер один сказка моя\nГде же мой Джинн загадал бы тебя\nРеки реки реки в реках ты у меня\nВот бы ща с тобою траляля тополя\nПойдем со мной в кино\nА хочешь не в кино\nДа да хоть на Луну мне все равно\n\nЯгода Малинка оп-оп-оп\nКрутит головой залетает в топ\nТакая ты грустинка\nХолодная как льдинка\nХлопает глазами\nВ лево в право в потолок\nЯгода Малинка оп-оп-оп\nКрутит головой залетает в топ\nТакая ты грустинка\nХолодная как льдинка\nХлопает глазами\nВ лево в право в потолок\n\nАй яй яй яй Ягода Малинка\nОй ёй ёй ёй ты моя грустинка\nНомер один сказка моя\nГде же мой Джинн загадал бы тебя\nРеки реки реки в реках ты у меня\nВот бы ща с тобою траляля тополя\nПойдем со мной в кино\nА хочешь не в кино\nДа да хоть на Луну мне все равно\n\nЯгода Малинка оп-оп-оп\nКрутит головой залетает в топ\nТакая ты грустинка\nХолодная как льдинка\nХлопает глазами\nВ лево в право в потолок\n\nЯгода Малинка оп-оп-оп\nКрутит головой залетает в топ\nТакая ты грустинка\nХолодная как льдинка\nХлопает глазами\nВ лево в право в потолок\n\nАй яй яй яй Ягода Малинка\nОй ёй ёй ёй ты моя грустинка\nАй яй яй яй Ягода Малинка\nОй ёй ёй ёй ёй",
        audio: "Musiqalar/9..mp3",
        duration: 147
    },
    {
        // 10-chi
        title: "Jah Khalib – Доча | ПРЕМЬЕРА ТРЕКА",
        artist: "Jah Khalib",
        album: "Доча",
        cover: "Foto/10..jpg",
        bg: "Foto/10..jpg",
        lyrics: "Что ты видишь в своих снах?\nТам наверное весна,\nИ плывут облака?\nВ твоих миленьких глазах\nИ, надеюсь, в твоих снах,\nГде-то рядом есть я,\nИ я одна из причин, по которой ты улыбаешься.\n\nКак это прекрасно быть отцом!\nКак это прекрасно быть отцом!\nСтою на земле, но невесом,\nЯ думаю: готов отдать тебе всё целиком,\nкогда я смотрю на твое лицо\nЯ пою: о, Боже!\nКак ты на меня похожа,\nЯ счастлив, когда ты тоже,\nВедь это чувство до дрожи\n\nЧто ты видишь в своих снах?\nТам наверное весна,\nИ плывут облака?\nВ твоих миленьких глазах\nИ, надеюсь, в твоих снах,\nГде-то рядом есть я,\nИ я одна из причин, по которой ты улыбаешься.\n\nКак это прекрасно - быть отцом, особенно твоим\nЯ видел всю планету, но в тебе есть целый мир.\nТы еще не умеешь, но мы часто говорим\nС тобою нахожу себя другим\nИ я спускаюсь со сцены, и смываю грим\nПеред тобой без масок я верю, что любим\nПеред тобой я тот, кто я есть, золото теряет вес\nКогда мы лишь глазами говорим\nИз грубого, типичного брутала, наглеца,\nЯ превращаюсь в твоего миленького отца\nИ словно за мгновение пролетают месяца,\nВ тебе я постоянно наблюдаю чудеса\nИ пою: О, Боже, да!\nКак ты на меня похожа, да,\nЯ счастлив, когда ты тоже да,\nИ это чувство до дрожи…\n\nЧто ты видишь в своих снах?\nТам наверное весна,\nИ плывут облака?\nВ твоих миленьких глазах\nИ, надеюсь, в твоих снах,\nГде-то рядом есть я,\nИ я одна из причин, по которой ты улыбаешься.",
        audio: "Musiqalar/10..mp3",
        duration: 150
    },
    {
        // 11-chi
        title: "AbroBey – Bolalik",
        artist: "AbroBey",
        album: "Bolalik ",
        cover: "Foto/11..jpg",
        bg: "Foto/11..jpg",
        lyrics: "Bolalik zoʻr boʻlardi,\nSovuq suv ichsam, onam urardi.\nDod yigʻlab qochardim,\nJahl qilsam hamma kulardi.\n\nBolalik zoʻr boʻlardi,\nYiqilsam, yugurib otam kelardi.\nBir erkalab oʻpardi,\nYiqilganim shu on unutardim.\n\nEslayman oʻsha damlarni,\nBurchakka bekinib devorga chizardim.\nOʻyinchoqlarim faqat buzardim,\nYangi yilda kuni boʻyi archa bezardim.\n\nOʻsha eski bogʻcha, opam uxlamoqchi.\nMen esa qochmoqchiman, qizlar aytmoqchi.\nLekin baribir qochardim, befoyda ushlash,\nHech kimga yoqmasdi “obed”da uxlash.\n\nHamma yasardi pistolet “buxanka”dan,\nBekinmachoq oʻynaganda qochardik bir chekkadan.\nOʻynardik “don-don-ziki” bitta chertkidan,\nVarraklar yasardik “Aygen” paketlardan.\n\nHayajonli xotiralar: maktabda ilk kun,\nTayoqcha chizishni oʻrgandim 3 kun.\nUstozim kirganda aytardik joʻr boʻlib:\n”Assalomu alaykum!”\n\nHar kun tayyorgarlik, Alifbe bayrami,\nA harfi tushgandi she’r yodlagani.\nQizlarning salonga ilk bor kirgani,\nOnalar pul yigʻardi video chaqirgani.\n\nSinfdoshim edi birinchi sevgim,\nHozir ham qiziq, goh kelar koʻrgim.\nOʻsha onlarni kelar qaytargim,\nSogʻindim bugun yoshligim.\n\nFutbol oʻynardik chiqib oqishdan,\nDarvoza boʻlardi yarimta gʻishtdan.\nCharchab esladim bugun chiqib ishdan,\nOʻynarman ertaga, boʻshab tashvishdan.\n\nVaqt tez oʻtarkan, ulgʻaydik ancha,\nKoʻrsatdi onamning oqargan sochi.\nOqlayman otamning hamma ishonchin,\nIshladi bizlar uchun charchagancha.\n\nHech biri savmadi onam sevgancha,\nHech kim berolmadi otam bergancha.\nKoʻp adashdim tushunib yetgunimcha,\nTuring yonimda dunyo turgancha.",
        audio: "Musiqalar/11..mp3",
        duration: 161
    },
    {
        // 12-chi
        title: "Ohunjon Madaliev - Ketgim kelmayapti Onajon",
        artist: "Ohunjon Madaliev",
        album: "Onajon",
        cover: "Foto/12..jpg",
        bg: "Foto/12..jpg",
        lyrics: "Shamollar uyg‘ondi - barg hayajonda.\n\nHatto yer ostida qo‘zg‘aldi ilon,\n\nDunyo ko‘zlarini ochayotganda\n\nKetgim kelmayapti, onajon.\n\nO‘ngirlarda kezar muzdek havolar,\n\nIshqalab qobog‘in ko‘tarar osmon.\n\nMana shu bog‘larni ko‘rmasdan turib,\n\nKetgim kelmayapti, onajon.\n\nQizlarning ovozi kelyapti munis,\n\nIshq desam - daftarga sachrab ketdi qon.\n\nSuymasa suymapti bir chiroyli qiz,\n\nDunyoda qiz kammi, onajon.\n\nBegunoh bittadir, u ham osmonda.\n\nQo‘lga chivin qo‘ndi - quvmoqqa yo‘q jon,\n\nChivinlar, chumchuqlar yurgan jahonda\n\nMenga joy yo‘qmidi, onajon?\n\nGarchand mungli qo‘shiqlar aytdim,\n\nGarchand azob ko‘rdim mudom bepoyon,\n\nMen hali dunyodan to‘ygan yo‘q edim,\n\nDunyo to‘ydimikan mendan, onajon?",
        audio: "Musiqalar/12..mp3",
        duration: 295
    },
    {
        // 13-chi
        title: "Алла Пугачёва - Миллион алых роз ",
        artist: "Алла Пугачёва",
        album: "1983",
        cover: "Foto/13..jpg",
        bg: "Foto/13..jpg",
        lyrics: "Жил-был художник один,\nДомик имел и холсты,\nНо он актрису любил,\nТу, что любила цветы.\nОн тогда продал свой дом,\nПродал картины и кров\nИ на все деньги купил\nЦелое море цветов.\n\nМиллион, миллион, миллион алых роз\nИз окна, из окна, из окна видишь ты.\nКто влюблен, кто влюблен, кто влюблен и всерьез.\nСвою жизнь для тебя превратит в цветы.\n\nУтром ты встанешь у окна:\nМожет сошла ты с ума?\nКак продолжение сна - площадь цветами полна.\nПохолодеет душа,\n«Что за богач здесь чудит?»\nА под окном, чуть дыша,\nБедный художник стоит.\n\nМиллион, миллион, миллион алых роз\nИз окна, из окна, из окна видишь ты.\nКто влюблен, кто влюблен, кто влюблен и всерьез.\nСвою жизнь для тебя превратит в цветы.\n\nВстреча была коротка:\nВ ночь ее поезд увез,\nНо в ее жизни была песня безумная роз.\nПрожил художник один,\nМного он бед перенес,\nНо в его жизни была целая площадь цветов.\n\nМиллион, миллион, миллион алых роз\nИз окна, из окна, из окна видишь ты.\nКто влюблен, кто влюблен, кто влюблен и всерьез.\nСвою жизнь для тебя превратит в цветы.",
        audio: "Musiqalar/13..mp3",
        duration: 391
    },
    {
        // 14-chi
        title: "❤️❤️АХ, КАКАЯ ЖЕНЩИНА❤️❤️ - Группа ФРИСТАЙЛ",
        artist: "Группа ФРИСТАЙЛ",
        album: "👌👌👌",
        cover: "Foto/14..jpg",
        bg: "Foto/14..jpg",
        lyrics: "В шумном зале ресторана\nСредь веселья и обмана\nПристань загулявшего поэта\nВозле столика напротив\nТы сидишь вполоборота\nВся в луче ночного света\nТак само случилось вдруг\nЧто слова сорвались с губ\nЗакружили голову хмельную\nАх какая женщина, какая женщина.\nМне б такую,\nАх какая женщина, какая женщина.\nМне б такую.\n\nПол не чуя под собою\nМежду небом и землёю\nКак во сне с тобой танцую\nАромат духов так манит\nОпьяняет и дурманит\nАх как сладко в нём тону я\nТак близки наши тела\nИ безумные слова\nБез стыда тебе шепчу я\n\nАх какая женщина, какая женщина.\nМне б такую,\nАх какая женщина, какая женщина.\nМне б такую.\n\nТы уйдёшь с другим я знаю\nОн тебя давно ласкает\nИ тебя домой не провожу я\nЖжёт в груди сильней огня\nНе моя ты не моя\nТак зачем же я ревную\nСколько ж нужно мне вина\nЧтоб из памяти прогнать\nИ забыть мечту свою шальную\n\nАх какая женщина, какая женщина.\nМне б такую,\nАх какая женщина, какая женщина.\nМне б такую.\n\nАх какая женщина, какая женщина.\nМне б такую,\nАх какая женщина, какая женщина.",
        audio: "Musiqalar/14..mp3",
        duration: 308
    },
    {
        //15-chi
        title: "【DLEJ】Vaqtinchalik shamol ✦ 나는 잠시 머문 바람",
        artist: "【DLEJ】",
        album: "나는 잠시 머문 바람",
        cover: "Foto/15..jpg",
        bg: "Foto/15..jpg",
        lyrics: "A—aaah—\nEh-heey—eh-heey—\n\nTog‘lar uzoq turar,\no‘zini baland demas,\n\nDaryolar uzoq oqar,\nqayerga yetishini aytmas.\n\nFaqat inson qalbi\nso‘rayverar yana va yana,\n\nNima topish uchun\nbu yo‘ldan yuraman?\n\nA—aaah—\n\nHavoga tarqalgan nafas,\nshamol bo‘sh daladan o‘tadi,\n\nHech narsa qoldirmaydi,\nortiga qayrilib qaramaydi.\n\nBulutlar osmon kezadi,\nhech qayerda to‘xtab qolmaydi,\n\nUshlamoqchi bo‘lgan qo‘llarda\nhech narsa qolmaydi.\n\nBo‘sh qolgan qalbga esa\nbutun dunyo sig‘adi.\n\nEh-heey—eh-heey—\n\nYashash degani\nbiror narsa qo‘shish emas,\n\nQatlam-qatlam\nqo‘yib ketish yo‘lidir.\n\nA—aaah—\n\nBir barg tushsa,\no‘rmon yana jim bo‘ladi,\n\nBir to‘lqin o‘tsa,\ndaryo yana tiniqlashadi.\n\nInsonning g‘ami ham\nbundan farq qilmaydi.\n\nEh-heey—eh-heey—\n\nKo‘p narsaga ega bo‘lish\ndunyoni keng qilmaydi,\n\nHech narsa bo‘lmaganda esa\nosmon ko‘rinadi.\n\nA—aaah—\n\nTog‘ ham menman,\ndaryo ham menman,\n\nOqayotgan nafas ham menman,\n\nBu keng olam ichida\nmen — vaqtincha kelgan shamolman.\n\nEh-heey—eh-heey—\n\nShamol bo‘lib,\ntuproq bo‘lib,\n\nYana tabiatga\nqaytib boraman.",
        audio: "Musiqalar/15..mp3",
        duration: 200
    },
    {
        // 16-chi
        title: "Muhriddin Xoliqov - Oyning o'n beshi qorong'u",
        artist: "Muhriddin Xoliqov",
        album: "Oyning o'n beshi qorong'u",
        cover: "Foto/16..jpg",
        bg: "Foto/16..jpg",
        lyrics: "Tog'u toshlarning chiroyi,\nLola gul ohu bilan.\nXasta ko'nglimni quvonchi,\nUl kamon abru bilan.\nNaylayin dardimga parvo,\nQilmading kulgu bilan.\nDardi hijron ezdi bag'rim,\nNaylayin shomu sabo.\nShul ekan sevgan sevishgan,\nQismati jabru jafo.\nQanchalar yozdim yurak qon,\nXiyla orzu bo'lmas ado.\nZaxmati ishq dard erursan,\nZaxmati sherdur davo.\nChunki og'uning shifosi,\nDeydilar og'u bilan.\nBog'ladim mehrim ipini,\nKo'nglima yot deb o'ylamang.\nOshkora ishqu dardim,\nSizkuya deb o'ylamang.\nG'ayratini yorsa aslo,\nKi hayo deb o'ylaman.\nYorni men jonim deb aytsam,\nIltifot deb o'ylamang.\nU yashar mensiz va lekin,\nMen tirikman u bilan.\nOyning o'n beshi qorong'u,\nO'n beshi yog'du bilan!",
        audio: "Musiqalar/16..m4a",
        duration: 257
    },
    {
        // 17-chi
        title: "Talıb Tale & Zeynəb Həsəni - Səbr Elə",
        artist: "Talıb Tale & Zeynəb Həsəni",
        album: "Səbr Elə",
        cover: "Foto/17..jpg",
        bg: "Foto/17..jpg",
         lyrics: "Həyatin çox çətin anları var.\nYolunun eniş yoxuşları var.\nSoyuğu boranları qarı var,\nHər qışın sonda bir baharı var.\n\nSevgidir nurlu ümid yolumuz,\nTikanlı olsada sağ solumuz.\nHəyat oyunundaki rolumuz,\nQovuşan iki aşiq sonumuz.\n\nBir azca səbr elə canım mənim,\nQarşıda sənlə gözəl günlərim.\nArzularım çox inamım mənim,\nSənə bağlı bütün ümidlərim.\n\nBelədir qış dalınca yaz olar,\nPis günün ömrü dedilər az olar,\nDurular sular bulanmaz olar,\nQara günlər ağ bəm-bəyaz olar.\n\nBu həyat mənalıdır, deyil boş,\nMənzil xoş olar niyyətimiz xoş.\nKönlümüz olsa eşq ilə sərxoş,\nKeçəcək birgə illərimiz xoş.",
        audio: "Musiqalar/17..mp3",
        duration: 228
    },
    {
        // 18-chi
        title: "Indila - Dernière Danse",
        artist: "Indila ",
        album: "Dernière Danse",
        cover: "Foto/18..jpg",
        bg: "Foto/18..jpg",
        lyrics: "Ô ma douce souffrance\nPourquoi s'acharner? Tu r'commences\nJe n'suis qu'un être sans importance\nSans lui, je suis un peu paro\nJe déambule seule dans l'métro\nUne dernière danse\nPour oublier ma peine immense\nJe veux m'enfuir que tout r'commence\nÔ ma douce souffrance\n\nJ'remue le ciel, le jour, la nuit\nJe danse avec le vent, la pluie\nUn peu d'amour, un brin de miel\nEt je danse, danse, danse, danse, danse, danse, danse\nEt dans le bruit, je cours et j'ai peur\nEst-ce mon tour ? Revient la douleur\nDans tout Paris, je m’abandonne\nEt je m'envole, vole, vole, vole, vole, vole, vole\n\nQue d’espérance\nSur ce chemin en ton absence\nJ'ai beau trimer, sans toi ma vie n'est qu'un décor qui brille, vide de sens\n\nJ'remue le ciel, le jour, la nuit\nJe danse avec le vent, la pluie\nUn peu d'amour, un brin de miel\nEt je danse, danse, danse, danse, danse, danse, danse\nEt dans le bruit, je cours et j'ai peur\nEst-ce mon tour ? Revient la douleur\nDans tout Paris, je m’abandonne\nEt je m'envole, vole, vole, vole, vole, vole, vole\n\nDans cette douce souffrance\nDont j'ai payé toutes les offenses\nÉcoute comme mon cœur est immense\nJe suis une enfant du monde\n\nJ'remue le ciel, le jour, la nuit\nJe danse avec le vent, la pluie\nUn peu d'amour, un brin de miel\nEt je danse, danse, danse, danse, danse, danse, danse\nEt dans le bruit, je cours et j'ai peur\nEst-ce mon tour ? Revient la douleur\nDans tout Paris, je m’abandonne\nEt je m'envole, vole, vole, vole, vole, vole, vole",
        audio: "Musiqalar/18..mp3",
        duration: 214
    },
    {
        //19-chi
        title: "Adele - Set Fire to the Rain",
        artist: "Adele",
        album: "Set Fire to the Rain",
        cover: "Foto/19..jpg",
        bg: "Foto/19..jpg",
        lyrics: "I let it fall, my heart\nAnd as it fell you rose to claim it\nIt was dark and I was over\nUntil you kissed my lips and you saved me\n\nMy hands, they're strong\nBut my knees were far too weak\nTo stand in your arms\nWithout falling to your feet\n\nBut there's a side to you\nThat I never knew, never knew\nAll the things you'd say\nThey were never true, never true\nAnd the games you play\nYou would always win, always win\n\nBut I set fire to the rain\nWatched it pour as I touched your face\nLet it burn while I cry\n'Cause I heard it screaming out your name\n\nWhen laying with you\nI could stay there, close my eyes\nFeel you here forever\nYou and me, together, nothing gets better\n\n'Cause there's a side to you\nThat I never knew, never knew\nAll the things you'd say\nThey were never true, never true\nAnd the games you'd play\nYou would always win, always win\n\nBut I set fire to the rain\nWatched it pour as I touched your face\nLet it burn while I cry\n'Cause I heard it screaming out your name\n\nI set fire to the rain\nAnd I threw us into the flames\nWhere I felt somethin' die\n'Cause I knew that there was the last time\nThe last time\n\nSometimes I wake up by the door\nThat heart you've caught must be waiting for you\nEven now when we're already over\nI can't help myself from looking for you\n\nI set fire to the rain\nWatched it pour as I touched your face\nLet it burn while I cry\n'Cause I heard it screaming out your name\n\nI set fire to the rain\nAnd I threw us into the flames\nWhere I felt something die\n'Cause I knew that there was the last time\nThe last time\n\nLet it burn\nLet it burn",
        audio: "Musiqalar/19..mp3",
        duration: 239
    },
    {
        title: "Billie Eilish, Khalid - lovely (Lyrics)",
        artist: "Billie Eilish, Khalid ",
        album: "lovely (Lyrics)",
        cover: "Foto/20..jpg",
        bg: "Foto/20..jpg",
        lyrics: "Thought I found a way\nThought I found a way out (found)\nBut you never go away (never go away)\nSo I guess I gotta stay now\n\nOh, I hope some day I'll make it out of here\nEven if it takes all night or a hundred years\nNeed a place to hide, but I can't find one near\nWanna feel alive, outside I can't fight my fear\n\nIsn't it lovely, all alone?\nHeart made of glass, my mind of stone\nTear me to pieces, skin to bone\nHello, welcome home\n\nWalkin' out of time\nLookin' for a better place (lookin' for a better place)\nSomething's on my mind (mind)\nAlways in my head space\n\nBut I know some day I'll make it out of here\nEven if it takes all night or a hundred years\nNeed a place to hide, but I can't find one near\nWanna feel alive, outside I can't fight my fear\n\nIsn't it lovely, all alone?\nHeart made of glass, my mind of stone\nTear me to pieces, skin to bone\nHello, welcome home\n\nWhoa, yeah\nYeah, ah\nWhoa, whoa\nHello, welcome home",
        audio: "Musiqalar/20..mp3",
        duration: 200
    },
];

// O'ZGARUVCHILAR
let isPlaying = false;
let progressInterval;

/* =========================================
   🛠️ O'ZGARUVCHILAR VA ELEMENTLAR
   ========================================= */
let currentIndex = 0;

const audio = document.getElementById('audio');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressBar = document.getElementById('progressBar');
const cover = document.getElementById('cover');
const vinyl = document.getElementById('vinyl');
const title = document.getElementById('title');
const album = document.getElementById('album');
const lyrics = document.getElementById('lyrics');
const playlist = document.getElementById('playlist');
const bgLayer = document.getElementById('bgLayer');
const clockEl = document.getElementById('clock');
const dateEl = document.getElementById('date');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');

/* =========================================
   ⏰ SOAT VA VAQT FORMATLASH
   ========================================= */
function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                   'July', 'August', 'September', 'October', 'November', 'December'];
    
    clockEl.textContent = `${h}:${m}:${s}`;
    dateEl.textContent = `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}`;
}
setInterval(updateClock, 1000);
updateClock();

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

/* =========================================
   🎵 MUSIQANI YUKLASH (AVTOPLAY YO'Q)
   ========================================= */
function loadSong(index) {
    const song = songs[index];
    
    title.textContent = song.title;
    album.textContent = song.album;
    lyrics.textContent = song.lyrics;
    cover.src = song.cover;
    bgLayer.style.backgroundImage = `url('${song.bg}')`;
    
    // Audio manbasini yangilash
    audio.src = song.audio;
    audio.load(); // Yangi faylni yuklash
    
    // UI ni tiklash
    progressBar.value = 0;
    currentTimeEl.textContent = '0:00';
    totalTimeEl.textContent = formatTime(song.duration);
    
    updatePlaylist();
}

/* =========================================
   ▶️ PLAY / PAUSE (HAQIQIY AUDIO BILAN)
   ========================================= */
function togglePlay() {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}

/* =========================================
   🔗 AUDIO EVENTLAR (MUAMMONI HAL QILADI)
   ========================================= */
// Musiqa boshlanganda
audio.addEventListener('play', () => {
    playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
    vinyl.classList.add('playing');
});

// Musiqa to'xtaganda
audio.addEventListener('pause', () => {
    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    vinyl.classList.remove('playing');
});

// Vaqt o'zgarishi (PROGRESS BAR)
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const percent = (audio.currentTime / audio.duration) * 100;
        progressBar.value = percent;
        currentTimeEl.textContent = formatTime(audio.currentTime);
        totalTimeEl.textContent = formatTime(audio.duration);
    }
});

// Musiqa tugaganda
audio.addEventListener('ended', () => {
    nextSong();
});

// Xatolik bo'lsa (fayl topilmasa)
audio.addEventListener('error', () => {
    console.warn('⚠️ Audio fayl topilmadi:', songs[currentIndex].audio);
    audio.pause();
});

/* =========================================
   ⏩ PROGRESS BAR NI SURISH
   ========================================= */
progressBar.addEventListener('input', function() {
    if (audio.duration) {
        const seekTime = (this.value / 100) * audio.duration;
        audio.currentTime = seekTime;
    }
});

/* =========================================
   ⏭️ OLDINGI / KEYINGI QO'SHIQ
   ========================================= */
function nextSong() {
    currentIndex = (currentIndex + 1) % songs.length;
    loadSong(currentIndex);
    audio.play();
}

function prevSong() {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    loadSong(currentIndex);
    audio.play();
}

/* =========================================
   📋 PLAYLISTNI CHIZISH
   ========================================= */
function updatePlaylist() {
    playlist.innerHTML = songs.map((song, i) => `
        <div class="song-card ${i === currentIndex ? 'active' : ''}" onclick="selectSong(${i})">
            <img src="${song.cover}" alt="${song.title}" class="card-img">
            <div class="card-title">${song.title}</div>
            <div class="card-artist">${song.artist}</div>
            <div class="card-duration">${formatTime(song.duration)}</div>
        </div>
    `).join('');
}

function selectSong(index) {
    currentIndex = index;
    loadSong(currentIndex);
    audio.play();
}

/* =========================================
   🖱️ TUGMALAR VA BOSHLASH
   ========================================= */
playBtn.addEventListener('click', togglePlay);
nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

// Dastlabki yuklash (AVTOPLAY YO'Q!)
loadSong(0);