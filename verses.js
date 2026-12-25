'use strict';

// Curated public-domain anthology of 138 classical short slices:
// - 48 Tang poetry couplets (唐詩)
// - 32 Song ci lines (宋詞)
// - 24 Zhuangzi short passages (莊子)
// - 34 Edo-period classical haiku with original text, reading, literal gloss & kigo (江戶俳句)
//
// Strictly literal glosses only — zero preaching or commentary.
// Every entry carries verified author, era, and work title.
const VERSES = [
  // =========================================================
  // 唐詩 (48)
  // =========================================================
  {
    id: 'wangwei-zhongnan',
    form: 'tang',
    lines: ['行到水窮處，', '坐看雲起時。'],
    author: { zh: '王維', en: 'Wang Wei' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《終南別業》', en: 'Zhongnan Retreat' },
    gloss: {
      zh: '走到溪水盡頭處，便坐下來看雲霧升起。',
      en: 'Walking to where the water ends, I sit and watch the clouds begin to rise.'
    },
    query: '"行到水窮處" "坐看雲起時" 王維 終南別業 全詩 寫作背景'
  },
  {
    id: 'wangwei-shizhi',
    form: 'tang',
    lines: ['大漠孤煙直，', '長河落日圓。'],
    author: { zh: '王維', en: 'Wang Wei' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《使至塞上》', en: 'Mission to the Frontier' },
    gloss: {
      zh: '遼闊大漠中一縷孤煙筆直升起，長河盡頭落日圓渾。',
      en: 'Over the vast desert a lone plume of smoke rises straight; above the long river the setting sun hangs round.'
    },
    query: '"大漠孤煙直" "長河落日圓" 王維 使至塞上 全詩 寫作背景'
  },
  {
    id: 'wangwei-shanju',
    form: 'tang',
    lines: ['明月松間照，', '清泉石上流。'],
    author: { zh: '王維', en: 'Wang Wei' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《山居秋暝》', en: 'Autumn Dusk in the Mountains' },
    gloss: {
      zh: '明亮的月光穿過松林灑落，清澈泉水在石頭上流動。',
      en: 'Bright moonlight shines through the pines; a clear spring flows across the stones.'
    },
    query: '"明月松間照" "清泉石上流" 王維 山居秋暝 全詩 寫作背景'
  },
  {
    id: 'wangwei-niaoming',
    form: 'tang',
    lines: ['人閒桂花落，', '夜靜春山空。'],
    author: { zh: '王維', en: 'Wang Wei' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《鳥鳴澗》', en: 'Bird-Song Stream' },
    gloss: {
      zh: '人閒靜時桂花悄然飄落，夜深山靜，春山顯得空曠。',
      en: 'In stillness, osmanthus blossoms fall; the night is quiet, the spring hills empty.'
    },
    query: '"人閒桂花落" "夜靜春山空" 王維 鳥鳴澗 全詩 寫作背景'
  },
  {
    id: 'wangwei-zhuliguan',
    form: 'tang',
    lines: ['深林人不知，', '明月來相照。'],
    author: { zh: '王維', en: 'Wang Wei' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《竹里館》', en: 'Bamboo Grove Pavilion' },
    gloss: {
      zh: '深林裡沒有旁人知曉，唯有明月前來相照。',
      en: 'Deep in the grove no one knows I am here; only the bright moon comes to shine on me.'
    },
    query: '"深林人不知" "明月來相照" 王維 竹里館 全詩 寫作背景'
  },
  {
    id: 'wangwei-luchai',
    form: 'tang',
    lines: ['返景入深林，', '復照青苔上。'],
    author: { zh: '王維', en: 'Wang Wei' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《鹿柴》', en: 'Deer Park' },
    gloss: {
      zh: '夕陽餘光斜射入幽深樹林，又照在青苔之上。',
      en: 'Returning sunlight enters the deep forest, shining once more upon the green moss.'
    },
    query: '"返景入深林" "復照青苔上" 王維 鹿柴 全詩 寫作背景'
  },
  {
    id: 'wangwei-yuaner',
    form: 'tang',
    lines: ['勸君更盡一杯酒，', '西出陽關無故人。'],
    author: { zh: '王維', en: 'Wang Wei' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《送元二使安西》', en: 'Seeing Yuan Er Off to Anxi' },
    gloss: {
      zh: '請你再喝完這一杯酒，向西出了陽關便再無老朋友了。',
      en: 'Empty one more cup of wine with me—west beyond Yangguan Pass, there are no old friends.'
    },
    query: '"勸君更盡一杯酒" "西出陽關無故人" 王維 送元二使安西 全詩 寫作背景'
  },
  {
    id: 'wangwei-wangchuan',
    form: 'tang',
    lines: ['渡頭餘落日，', '墟里上孤煙。'],
    author: { zh: '王維', en: 'Wang Wei' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《輞川閒居贈裴秀才迪》', en: 'To Pei Di at Wangchuan' },
    gloss: {
      zh: '渡口邊還留著夕陽餘暉，村落間升起一縷孤煙。',
      en: 'The setting sun lingers at the ferry landing; a single thread of smoke rises over the village.'
    },
    query: '"渡頭餘落日" "墟里上孤煙" 王維 輞川閒居贈裴秀才迪 全詩 寫作背景'
  },
  {
    id: 'libai-yuexia',
    form: 'tang',
    lines: ['舉杯邀明月，', '對影成三人。'],
    author: { zh: '李白', en: 'Li Bai' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《月下獨酌·其一》', en: 'Drinking Alone Beneath the Moon' },
    gloss: {
      zh: '舉起酒杯邀請明月，加上我的影子，湊成了三個人。',
      en: 'I raise my cup to invite the bright moon; together with my shadow, we become three.'
    },
    query: '"舉杯邀明月" "對影成三人" 李白 月下獨酌 全詩 寫作背景'
  },
  {
    id: 'libai-jingting',
    form: 'tang',
    lines: ['相看兩不厭，', '只有敬亭山。'],
    author: { zh: '李白', en: 'Li Bai' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《獨坐敬亭山》', en: 'Sitting Alone on Jingting Mountain' },
    gloss: {
      zh: '彼此相望怎麼也看不膩的，只有眼前的敬亭山。',
      en: 'Looking at each other without ever growing tired—only Mount Jingting and I.'
    },
    query: '"相看兩不厭" "只有敬亭山" 李白 獨坐敬亭山 全詩 寫作背景'
  },
  {
    id: 'libai-guangling',
    form: 'tang',
    lines: ['孤帆遠影碧空盡，', '唯見長江天際流。'],
    author: { zh: '李白', en: 'Li Bai' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《黃鶴樓送孟浩然之廣陵》', en: 'Seeing Meng Haoran Off at Yellow Crane Tower' },
    gloss: {
      zh: '孤帆遠去的影子消失在碧空盡頭，只看見長江水向天邊奔流。',
      en: 'The lone sail’s distant shadow vanishes in the blue sky; only the Yangtze flows on to the horizon.'
    },
    query: '"孤帆遠影碧空盡" "唯見長江天際流" 李白 黃鶴樓送孟浩然之廣陵 全詩 寫作背景'
  },
  {
    id: 'libai-baidi',
    form: 'tang',
    lines: ['兩岸猿聲啼不住，', '輕舟已過萬重山。'],
    author: { zh: '李白', en: 'Li Bai' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《早發白帝城》', en: 'Leaving Baidi City at Dawn' },
    gloss: {
      zh: '兩岸猿猴啼聲尚未停歇，輕快的小舟已經掠過萬重山嶺。',
      en: 'Before the gibbons’ cries on both banks cease, the light boat has already slipped past ten thousand hills.'
    },
    query: '"兩岸猿聲啼不住" "輕舟已過萬重山" 李白 早發白帝城 全詩 寫作背景'
  },
  {
    id: 'libai-xuanzhou',
    form: 'tang',
    lines: ['抽刀斷水水更流，', '舉杯消愁愁更愁。'],
    author: { zh: '李白', en: 'Li Bai' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《宣州謝朓樓餞別校書叔雲》', en: 'Farewell at Xie Tiao Pavilion' },
    gloss: {
      zh: '拔刀斬水，水反而流得更急；舉杯消愁，愁反而更深。',
      en: 'Draw a sword to cut the water and it flows faster still; raise a cup to drown sorrow and sorrow deepens.'
    },
    query: '"抽刀斷水水更流" "舉杯消愁愁更愁" 李白 宣州謝朓樓餞別校書叔雲 全詩 寫作背景'
  },
  {
    id: 'libai-yelang',
    form: 'tang',
    lines: ['我寄愁心與明月，', '隨風直到夜郎西。'],
    author: { zh: '李白', en: 'Li Bai' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《聞王昌齡左遷龍標遙有此寄》', en: 'Sent from Afar to Wang Changling' },
    gloss: {
      zh: '我把憂愁的心意託付給明月，隨著清風一路送到夜郎以西。',
      en: 'I entrust my worried heart to the bright moon, to drift with the wind straight west of Yelang.'
    },
    query: '"我寄愁心與明月" "隨風直到夜郎西" 李白 聞王昌齡左遷龍標 全詩 寫作背景'
  },
  {
    id: 'libai-emei',
    form: 'tang',
    lines: ['夜發清溪向三峽，', '思君不見下渝州。'],
    author: { zh: '李白', en: 'Li Bai' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《峨眉山月歌》', en: 'Song of the Emei Mountain Moon' },
    gloss: {
      zh: '連夜從清溪出發駛向三峽，思念著卻看不見月影，順流下到渝州。',
      en: 'Setting out from Qingxi at night toward the Three Gorges, longing for you unseen as the boat descends to Yuzhou.'
    },
    query: '"夜發清溪向三峽" "思君不見下渝州" 李白 峨眉山月歌 全詩 寫作背景'
  },
  {
    id: 'libai-luocheng',
    form: 'tang',
    lines: ['此夜曲中聞折柳，', '何人不起故園情。'],
    author: { zh: '李白', en: 'Li Bai' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《春夜洛城聞笛》', en: 'Hearing a Flute on a Spring Night in Luoyang' },
    gloss: {
      zh: '今夜笛曲中聽見《折楊柳》，有誰能不泛起思鄉之情。',
      en: 'Hearing the Willow-Breaking tune in the night air, whose heart would not stir for home?'
    },
    query: '"此夜曲中聞折柳" "何人不起故園情" 李白 春夜洛城聞笛 全詩 寫作背景'
  },
  {
    id: 'libai-shanzhong',
    form: 'tang',
    lines: ['桃花流水窅然去，', '別有天地非人間。'],
    author: { zh: '李白', en: 'Li Bai' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《山中問答》', en: 'Question and Answer in the Mountains' },
    gloss: {
      zh: '桃花隨著流水幽遠地漂去，這裡另有一番天地，不屬人間。',
      en: 'Peach blossoms drift far away upon flowing water; here lies another heaven and earth beyond the mortal world.'
    },
    query: '"桃花流水窅然去" "別有天地非人間" 李白 山中問答 全詩 寫作背景'
  },
  {
    id: 'libai-yujie',
    form: 'tang',
    lines: ['卻下水晶簾，', '玲瓏望秋月。'],
    author: { zh: '李白', en: 'Li Bai' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《玉階怨》', en: 'Jade-Steps Lament' },
    gloss: {
      zh: '退回房中放下水晶簾，隔著通透的簾幕望著秋月。',
      en: 'She lets down the crystal blind, gazing softly through its shimmer at the autumn moon.'
    },
    query: '"卻下水晶簾" "玲瓏望秋月" 李白 玉階怨 全詩 寫作背景'
  },
  {
    id: 'dufu-luye',
    form: 'tang',
    lines: ['星垂平野闊，', '月湧大江流。'],
    author: { zh: '杜甫', en: 'Du Fu' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《旅夜書懷》', en: 'Thoughts on a Night Journey' },
    gloss: {
      zh: '星斗低垂顯得原野愈加遼闊，月光隨滾滾江水湧動奔流。',
      en: 'Stars hang low over the vast open plain; the moon surges upon the rolling Yangtze.'
    },
    query: '"星垂平野闊" "月湧大江流" 杜甫 旅夜書懷 全詩 寫作背景'
  },
  {
    id: 'dufu-denggao',
    form: 'tang',
    lines: ['無邊落木蕭蕭下，', '不盡長江滾滾來。'],
    author: { zh: '杜甫', en: 'Du Fu' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《登高》', en: 'Climbing the Heights' },
    gloss: {
      zh: '無邊的落葉蕭蕭飄落，奔流不盡的長江滾滾而來。',
      en: 'Boundless falling leaves rustle downward; the endless Yangtze comes rolling on.'
    },
    query: '"無邊落木蕭蕭下" "不盡長江滾滾來" 杜甫 登高 全詩 寫作背景'
  },
  {
    id: 'dufu-jueju',
    form: 'tang',
    lines: ['窗含西嶺千秋雪，', '門泊東吳萬里船。'],
    author: { zh: '杜甫', en: 'Du Fu' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《絕句》', en: 'Quatrain' },
    gloss: {
      zh: '窗框裡框住了西嶺千年積雪，門前停泊著來自東吳萬里遠航的船隻。',
      en: 'The window frames the eternal snows of the western ridge; by the gate waits a boat bound ten thousand miles east.'
    },
    query: '"窗含西嶺千秋雪" "門泊東吳萬里船" 杜甫 絕句 全詩 寫作背景'
  },
  {
    id: 'dufu-chunwang',
    form: 'tang',
    lines: ['感時花濺淚，', '恨別鳥驚心。'],
    author: { zh: '杜甫', en: 'Du Fu' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《春望》', en: 'Spring View' },
    gloss: {
      zh: '感傷時局見花也落淚，痛恨別離聽鳥鳴也驚心。',
      en: 'Grieving the times, flowers draw tears; aching from parting, birds startle the heart.'
    },
    query: '"感時花濺淚" "恨別鳥驚心" 杜甫 春望 全詩 寫作背景'
  },
  {
    id: 'dufu-yueye',
    form: 'tang',
    lines: ['露從今夜白，', '月是故鄉明。'],
    author: { zh: '杜甫', en: 'Du Fu' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《月夜憶舍弟》', en: 'Thinking of My Brothers on a Moonlit Night' },
    gloss: {
      zh: '從今夜白露節氣開始轉涼，月亮總是故鄉的最明亮。',
      en: 'Dew turns white from this very night; the moon still shines brightest over home.'
    },
    query: '"露從今夜白" "月是故鄉明" 杜甫 月夜憶舍弟 全詩 寫作背景'
  },
  {
    id: 'dufu-chunyexiyu',
    form: 'tang',
    lines: ['隨風潛入夜，', '潤物細無聲。'],
    author: { zh: '杜甫', en: 'Du Fu' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《春夜喜雨》', en: 'Welcome Rain on a Spring Night' },
    gloss: {
      zh: '隨著春風在夜裡悄悄降臨，細密無聲地滋潤萬物。',
      en: 'Slipping into night upon the breeze, it nourishes all things finely, without a sound.'
    },
    query: '"隨風潛入夜" "潤物細無聲" 杜甫 春夜喜雨 全詩 寫作背景'
  },
  {
    id: 'dufu-jiangnan',
    form: 'tang',
    lines: ['正是江南好風景，', '落花時節又逢君。'],
    author: { zh: '杜甫', en: 'Du Fu' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《江南逢李龜年》', en: 'Meeting Li Guinian in the South' },
    gloss: {
      zh: '正值江南暮春好風景，在落花時節與你再次重逢。',
      en: 'Just when Jiangnan’s scenery is finest, in the season of falling blossoms, I meet you once again.'
    },
    query: '"正是江南好風景" "落花時節又逢君" 杜甫 江南逢李龜年 全詩 寫作背景'
  },
  {
    id: 'dufu-weiba',
    form: 'tang',
    lines: ['人生不相見，', '動如參與商。'],
    author: { zh: '杜甫', en: 'Du Fu' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《贈衛八處士》', en: 'To Retired Scholar Wei Ba' },
    gloss: {
      zh: '人在世上難得相見，往往像參星與商星此起彼落。',
      en: 'In life we seldom meet, drifting apart like Orion and Antares in the sky.'
    },
    query: '"人生不相見" "動如參與商" 杜甫 贈衛八處士 全詩 寫作背景'
  },
  {
    id: 'dufu-kezhi',
    form: 'tang',
    lines: ['花徑不曾緣客掃，', '蓬門今始為君開。'],
    author: { zh: '杜甫', en: 'Du Fu' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《客至》', en: 'A Guest Arrives' },
    gloss: {
      zh: '長滿落花的小徑未曾因客人清掃，這扇蓬草門今天才為你打開。',
      en: 'The flower-strewn path was never swept for guests; this humble gate opens today for you.'
    },
    query: '"花徑不曾緣客掃" "蓬門今始為君開" 杜甫 客至 全詩 寫作背景'
  },
  {
    id: 'baijuyi-wenliu',
    form: 'tang',
    lines: ['晚來天欲雪，', '能飲一杯無？'],
    author: { zh: '白居易', en: 'Bai Juyi' },
    era: { zh: '中唐', en: 'Mid Tang' },
    title: { zh: '《問劉十九》', en: 'Inviting Liu Shijiu' },
    gloss: {
      zh: '傍晚天色看來將要下雪，能不能過來喝一杯酒呢？',
      en: 'Evening comes and the sky looks like snow—would you come drink a cup with me?'
    },
    query: '"晚來天欲雪" "能飲一杯無" 白居易 問劉十九 全詩 寫作背景'
  },
  {
    id: 'baijuyi-mujiang',
    form: 'tang',
    lines: ['一道殘陽鋪水中，', '半江瑟瑟半江紅。'],
    author: { zh: '白居易', en: 'Bai Juyi' },
    era: { zh: '中唐', en: 'Mid Tang' },
    title: { zh: '《暮江吟》', en: 'Evening River Song' },
    gloss: {
      zh: '一道夕陽斜鋪在江面上，一半江水呈碧玉青，一半染成緋紅。',
      en: 'A beam of late sun spreads across the water, turning half the river jade-green and half crimson.'
    },
    query: '"一道殘陽鋪水中" "半江瑟瑟半江紅" 白居易 暮江吟 全詩 寫作背景'
  },
  {
    id: 'baijuyi-pipaxing',
    form: 'tang',
    lines: ['同是天涯淪落人，', '相逢何必曾相識。'],
    author: { zh: '白居易', en: 'Bai Juyi' },
    era: { zh: '中唐', en: 'Mid Tang' },
    title: { zh: '《琵琶行》', en: 'Song of the Pipa' },
    gloss: {
      zh: '同樣是流落天涯的人，相逢了又何必從前曾經相識。',
      en: 'Both of us adrift at the ends of the earth—meeting here, need we ever have known each other before?'
    },
    query: '"同是天涯淪落人" "相逢何必曾相識" 白居易 琵琶行 全詩 寫作背景'
  },
  {
    id: 'menghaoran-jiande',
    form: 'tang',
    lines: ['野曠天低樹，', '江清月近人。'],
    author: { zh: '孟浩然', en: 'Meng Haoran' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《宿建德江》', en: 'Anchoring on the Jiande River' },
    gloss: {
      zh: '原野空曠，遠天似乎比近處樹木還低；江水澄澈，倒映的明月離人很近。',
      en: 'The plain is wide and the sky dips lower than the trees; the river is clear and the moon draws near.'
    },
    query: '"野曠天低樹" "江清月近人" 孟浩然 宿建德江 全詩 寫作背景'
  },
  {
    id: 'lishangyin-jinse',
    form: 'tang',
    lines: ['此情可待成追憶，', '只是當時已惘然。'],
    author: { zh: '李商隱', en: 'Li Shangyin' },
    era: { zh: '晚唐', en: 'Late Tang' },
    title: { zh: '《錦瑟》', en: 'The Patterned Zither' },
    gloss: {
      zh: '這段情意哪需等到成為回憶才惆悵，早在當時就已經恍惚茫然。',
      en: 'Need such feeling wait to become a memory? Even as it happened, it already felt faint and lost.'
    },
    query: '"此情可待成追憶" "只是當時已惘然" 李商隱 錦瑟 全詩 寫作背景'
  },
  {
    id: 'lishangyin-yeyu',
    form: 'tang',
    lines: ['何當共剪西窗燭，', '卻話巴山夜雨時。'],
    author: { zh: '李商隱', en: 'Li Shangyin' },
    era: { zh: '晚唐', en: 'Late Tang' },
    title: { zh: '《夜雨寄北》', en: 'Written on a Rainy Night to the North' },
    gloss: {
      zh: '何時才能一起在西窗下剪燭花，回頭談起今晚巴山的夜雨呢？',
      en: 'When shall we trim the candle together by the western window, speaking back to this rainy night in the Ba mountains?'
    },
    query: '"何當共剪西窗燭" "卻話巴山夜雨時" 李商隱 夜雨寄北 全詩 寫作背景'
  },
  {
    id: 'lishangyin-leyou',
    form: 'tang',
    lines: ['夕陽無限好，', '只是近黃昏。'],
    author: { zh: '李商隱', en: 'Li Shangyin' },
    era: { zh: '晚唐', en: 'Late Tang' },
    title: { zh: '《登樂遊原》', en: 'Ascending Leyou Plain' },
    gloss: {
      zh: '夕陽餘暉極美，只是已經接近黃昏了。',
      en: 'The evening sun is endlessly fine, only it stands close to dusk.'
    },
    query: '"夕陽無限好" "只是近黃昏" 李商隱 登樂遊原 全詩 寫作背景'
  },
  {
    id: 'lishangyin-wuti',
    form: 'tang',
    lines: ['身無彩鳳雙飛翼，', '心有靈犀一點通。'],
    author: { zh: '李商隱', en: 'Li Shangyin' },
    era: { zh: '晚唐', en: 'Late Tang' },
    title: { zh: '《無題·昨夜星辰》', en: 'Untitled (Last Night’s Stars)' },
    gloss: {
      zh: '身上沒有彩鳳的雙翼可以並飛，心裡卻像靈犀角般一點即通。',
      en: 'Our bodies lack a phoenix’s paired wings, yet our hearts share a single thread of silent understanding.'
    },
    query: '"身無彩鳳雙飛翼" "心有靈犀一點通" 李商隱 無題 全詩 寫作背景'
  },
  {
    id: 'dumu-qiuxi',
    form: 'tang',
    lines: ['銀燭秋光冷畫屏，', '輕羅小扇撲流螢。'],
    author: { zh: '杜牧', en: 'Du Mu' },
    era: { zh: '晚唐', en: 'Late Tang' },
    title: { zh: '《秋夕》', en: 'Autumn Evening' },
    gloss: {
      zh: '銀燭映出冷清的秋光與畫屏，手執輕薄絲扇撲向飛過的流螢。',
      en: 'Silver candle and autumn chill touch the painted screen; a light silk fan reaches for drifting fireflies.'
    },
    query: '"銀燭秋光冷畫屏" "輕羅小扇撲流螢" 杜牧 秋夕 全詩 寫作背景'
  },
  {
    id: 'dumu-yangzhou',
    form: 'tang',
    lines: ['二十四橋明月夜，', '玉人何處教吹簫？'],
    author: { zh: '杜牧', en: 'Du Mu' },
    era: { zh: '晚唐', en: 'Late Tang' },
    title: { zh: '《寄揚州韓綽判官》', en: 'Sent to Magistrate Han Chuo in Yangzhou' },
    gloss: {
      zh: '二十四橋月色明亮的夜晚，那如玉般的人兒在何處教吹簫聲？',
      en: 'Beneath the bright moon over Twenty-Four Bridges, where now does the fair one teach the flute?'
    },
    query: '"二十四橋明月夜" "玉人何處教吹簫" 杜牧 寄揚州韓綽判官 全詩 寫作背景'
  },
  {
    id: 'dumu-shanxing',
    form: 'tang',
    lines: ['停車坐愛楓林晚，', '霜葉紅於二月花。'],
    author: { zh: '杜牧', en: 'Du Mu' },
    era: { zh: '晚唐', en: 'Late Tang' },
    title: { zh: '《山行》', en: 'Mountain Walk' },
    gloss: {
      zh: '停下車來是因為喜愛傍晚楓林，霜打的紅楓比二月春花更紅。',
      en: 'I halt the carriage for love of the maple woods at dusk; frosted leaves gleam redder than second-month blossoms.'
    },
    query: '"停車坐愛楓林晚" "霜葉紅於二月花" 杜牧 山行 全詩 寫作背景'
  },
  {
    id: 'zhangji-fengqiao',
    form: 'tang',
    lines: ['姑蘇城外寒山寺，', '夜半鐘聲到客船。'],
    author: { zh: '張繼', en: 'Zhang Ji' },
    era: { zh: '中唐', en: 'Mid Tang' },
    title: { zh: '《楓橋夜泊》', en: 'Mooring at Night by Maple Bridge' },
    gloss: {
      zh: '蘇州城外的寒山寺，半夜敲響的鐘聲傳到了旅人的船上。',
      en: 'From Hanshan Temple outside Suzhou’s walls, the midnight bell reaches the traveler’s boat.'
    },
    query: '"姑蘇城外寒山寺" "夜半鐘聲到客船" 張繼 楓橋夜泊 全詩 寫作背景'
  },
  {
    id: 'liuzongyuan-jiangxue',
    form: 'tang',
    lines: ['孤舟蓑笠翁，', '獨釣寒江雪。'],
    author: { zh: '柳宗元', en: 'Liu Zongyuan' },
    era: { zh: '中唐', en: 'Mid Tang' },
    title: { zh: '《江雪》', en: 'River Snow' },
    gloss: {
      zh: '一葉孤舟裡披著蓑衣戴著斗笠的老翁，獨自在寒江飄雪中垂釣。',
      en: 'In a lone boat, an old man in straw cloak and bamboo hat fishes alone in the cold river snow.'
    },
    query: '"孤舟蓑笠翁" "獨釣寒江雪" 柳宗元 江雪 全詩 寫作背景'
  },
  {
    id: 'liuyuxi-wuyi',
    form: 'tang',
    lines: ['舊時王謝堂前燕，', '飛入尋常百姓家。'],
    author: { zh: '劉禹錫', en: 'Liu Yuxi' },
    era: { zh: '中唐', en: 'Mid Tang' },
    title: { zh: '《烏衣巷》', en: 'Black-Robe Lane' },
    gloss: {
      zh: '昔日棲息在王氏、謝氏大宅屋簷下的燕子，如今飛進了平常百姓家。',
      en: 'Swallows that once nested by the halls of the Wang and Xie clans now fly into ordinary homes.'
    },
    query: '"舊時王謝堂前燕" "飛入尋常百姓家" 劉禹錫 烏衣巷 全詩 寫作背景'
  },
  {
    id: 'weiyingwu-chuzhou',
    form: 'tang',
    lines: ['春潮帶雨晚來急，', '野渡無人舟自橫。'],
    author: { zh: '韋應物', en: 'Wei Yingwu' },
    era: { zh: '中唐', en: 'Mid Tang' },
    title: { zh: '《滁州西澗》', en: 'West Stream at Chuzhou' },
    gloss: {
      zh: '春潮挾著晚雨變得湍急，荒野渡口無人，一艘空船自行橫漂。',
      en: 'Evening rain quickens the spring tide; at the deserted ferry, a boat drifts sideways on its own.'
    },
    query: '"春潮帶雨晚來急" "野渡無人舟自橫" 韋應物 滁州西澗 全詩 寫作背景'
  },
  {
    id: 'zhangruoxu-chunjiang-1',
    form: 'tang',
    lines: ['春江潮水連海平，', '海上明月共潮生。'],
    author: { zh: '張若虛', en: 'Zhang Ruoxu' },
    era: { zh: '初唐', en: 'Early Tang' },
    title: { zh: '《春江花月夜》', en: 'Spring River in the Flower Moon Night' },
    gloss: {
      zh: '春日江潮與大海齊平，海上的明月隨著漲潮一同升起。',
      en: 'The spring river’s tide rises level with the sea; over the sea the bright moon is born with the tide.'
    },
    query: '"春江潮水連海平" "海上明月共潮生" 張若虛 春江花月夜 全詩 寫作背景'
  },
  {
    id: 'zhangruoxu-chunjiang-2',
    form: 'tang',
    lines: ['江畔何人初見月？', '江月何年初照人？'],
    author: { zh: '張若虛', en: 'Zhang Ruoxu' },
    era: { zh: '初唐', en: 'Early Tang' },
    title: { zh: '《春江花月夜》', en: 'Spring River in the Flower Moon Night' },
    gloss: {
      zh: '江邊究竟是誰最初看見月亮？江上的明月又是哪一年開始照耀世人？',
      en: 'Who on the riverbank first saw the moon? In what year did the river moon first shine upon a person?'
    },
    query: '"江畔何人初見月" "江月何年初照人" 張若虛 春江花月夜 全詩 寫作背景'
  },
  {
    id: 'cuihao-huanghe',
    form: 'tang',
    lines: ['晴川歷歷漢陽樹，', '芳草萋萋鸚鵡洲。'],
    author: { zh: '崔顥', en: 'Cui Hao' },
    era: { zh: '盛唐', en: 'High Tang' },
    title: { zh: '《黃鶴樓》', en: 'Yellow Crane Tower' },
    gloss: {
      zh: '晴空江水對岸，漢陽的樹木歷歷在目；鸚鵡洲上芳草長得茂盛。',
      en: 'Clear across the sunlit river stand the trees of Hanyang; lush fragrant grass covers Parrot Isle.'
    },
    query: '"晴川歷歷漢陽樹" "芳草萋萋鸚鵡洲" 崔顥 黃鶴樓 全詩 寫作背景'
  },
  {
    id: 'liuchangqing-fengxue',
    form: 'tang',
    lines: ['柴門聞犬吠，', '風雪夜歸人。'],
    author: { zh: '劉長卿', en: 'Liu Changqing' },
    era: { zh: '中唐', en: 'Mid Tang' },
    title: { zh: '《逢雪宿芙蓉山主人》', en: 'Sheltering from Snow at Furong Mountain' },
    gloss: {
      zh: '柴門外傳來犬吠聲，原來是風雪夜裡歸家的人。',
      en: 'By the brushwood gate a dog begins to bark—someone comes home through the windy snow.'
    },
    query: '"柴門聞犬吠" "風雪夜歸人" 劉長卿 逢雪宿芙蓉山主人 全詩 寫作背景'
  },
  {
    id: 'qianqi-xiangling',
    form: 'tang',
    lines: ['曲終人不見，', '江上數峰青。'],
    author: { zh: '錢起', en: 'Qian Qi' },
    era: { zh: '中唐', en: 'Mid Tang' },
    title: { zh: '《省試湘靈鼓瑟》', en: 'The Xiang River Goddess Playing the Zither' },
    gloss: {
      zh: '樂曲結束，彈奏的人已不見蹤影，只剩下江面上幾座青綠的山峰。',
      en: 'The melody ends and the player is gone; over the river stand a few green peaks.'
    },
    query: '"曲終人不見" "江上數峰青" 錢起 省試湘靈鼓瑟 全詩 寫作背景'
  },
  {
    id: 'wentingyun-shangshan',
    form: 'tang',
    lines: ['雞聲茅店月，', '人跡板橋霜。'],
    author: { zh: '溫庭筠', en: 'Wen Tingyun' },
    era: { zh: '晚唐', en: 'Late Tang' },
    title: { zh: '《商山早行》', en: 'Early Departure from Shangshan' },
    gloss: {
      zh: '茅店上空殘月照著雞啼聲，覆滿寒霜的木板橋上印著早行的腳印。',
      en: 'Rooster crow, thatched inn, moon; footprints, plank bridge, frost.'
    },
    query: '"雞聲茅店月" "人跡板橋霜" 溫庭筠 商山早行 全詩 寫作背景'
  },

  // =========================================================
  // 宋詞 (32)
  // =========================================================
  {
    id: 'sushi-shuidiao-1',
    form: 'song',
    lines: ['但願人長久，', '千里共嬋娟。'],
    author: { zh: '蘇軾', en: 'Su Shi' },
    era: { zh: '北宋 · 1076', en: 'Northern Song · 1076' },
    title: { zh: '《水調歌頭·明月幾時有》', en: 'Prelude to Water Melody' },
    gloss: {
      zh: '只願彼此都能平安長久，即便相隔千里也共賞這輪明月。',
      en: 'May we both endure long, sharing this same luminous moon across a thousand miles.'
    },
    query: '"但願人長久" "千里共嬋娟" 蘇軾 水調歌頭 全詞 寫作背景'
  },
  {
    id: 'sushi-shuidiao-2',
    form: 'song',
    lines: ['人有悲歡離合，', '月有陰晴圓缺，', '此事古難全。'],
    author: { zh: '蘇軾', en: 'Su Shi' },
    era: { zh: '北宋 · 1076', en: 'Northern Song · 1076' },
    title: { zh: '《水調歌頭·明月幾時有》', en: 'Prelude to Water Melody' },
    gloss: {
      zh: '人有悲歡與離合，月有陰晴與圓缺，這些事從古至今難以十全十美。',
      en: 'People know sorrow and joy, parting and meeting; the moon dims and brightens, waxes and wanes—since ancient times never whole.'
    },
    query: '"人有悲歡離合" "月有陰晴圓缺" 蘇軾 水調歌頭 全詞 寫作背景'
  },
  {
    id: 'sushi-dingfengbo-1',
    form: 'song',
    lines: ['竹杖芒鞋輕勝馬，誰怕？', '一蓑煙雨任平生。'],
    author: { zh: '蘇軾', en: 'Su Shi' },
    era: { zh: '北宋 · 1082', en: 'Northern Song · 1082' },
    title: { zh: '《定風波·莫聽穿林打葉聲》', en: 'Calming the Waves' },
    gloss: {
      zh: '拄著竹杖、穿著草鞋比騎馬還要輕快，怕什麼？一件蓑衣足以走過一生的煙雨。',
      en: 'A bamboo staff and straw sandals feel lighter than a horse—who is afraid? One straw cloak for a lifetime of mist and rain.'
    },
    query: '"竹杖芒鞋輕勝馬" "一蓑煙雨任平生" 蘇軾 定風波 全詞 寫作背景'
  },
  {
    id: 'sushi-dingfengbo-2',
    form: 'song',
    lines: ['回首向來蕭瑟處，歸去，', '也無風雨也無晴。'],
    author: { zh: '蘇軾', en: 'Su Shi' },
    era: { zh: '北宋 · 1082', en: 'Northern Song · 1082' },
    title: { zh: '《定風波·莫聽穿林打葉聲》', en: 'Calming the Waves' },
    gloss: {
      zh: '回頭望向剛才風雨蕭瑟的地方，踏上歸途，既沒有風雨，也沒有放晴。',
      en: 'Looking back to where the wind blew bleakly, I turn homeward—neither rain nor wind, nor clearing sky.'
    },
    query: '"回首向來蕭瑟處" "也無風雨也無晴" 蘇軾 定風波 全詞 寫作背景'
  },
  {
    id: 'sushi-jiangchengzi',
    form: 'song',
    lines: ['十年生死兩茫茫，', '不思量，自難忘。'],
    author: { zh: '蘇軾', en: 'Su Shi' },
    era: { zh: '北宋 · 1075', en: 'Northern Song · 1075' },
    title: { zh: '《江城子·乙卯正月二十日夜記夢》', en: 'Riverside Town (Dreaming of My Late Wife)' },
    gloss: {
      zh: '十年來生死相隔兩兩茫茫，不去刻意想念，卻也自然難以忘懷。',
      en: 'Ten years between the living and the dead, both lost in mist; I do not try to remember, yet cannot forget.'
    },
    query: '"十年生死兩茫茫" "不思量，自難忘" 蘇軾 江城子 全詞 寫作背景'
  },
  {
    id: 'sushi-niannujiao',
    form: 'song',
    lines: ['大江東去，浪淘盡，', '千古風流人物。'],
    author: { zh: '蘇軾', en: 'Su Shi' },
    era: { zh: '北宋 · 1082', en: 'Northern Song · 1082' },
    title: { zh: '《念奴嬌·赤壁懷古》', en: 'Meditation on Red Cliff' },
    gloss: {
      zh: '大江滾滾向東奔流，江浪沖盡了千古以來無數傑出的人物。',
      en: 'The great river runs eastward, its waves washing away the gifted figures of a thousand ages.'
    },
    query: '"大江東去，浪淘盡" 蘇軾 念奴嬌 赤壁懷古 全詞 寫作背景'
  },
  {
    id: 'sushi-linjiangxian',
    form: 'song',
    lines: ['小舟從此逝，', '江海寄餘生。'],
    author: { zh: '蘇軾', en: 'Su Shi' },
    era: { zh: '北宋 · 1082', en: 'Northern Song · 1082' },
    title: { zh: '《臨江仙·夜飲東坡醒復醉》', en: 'Immortal by the River' },
    gloss: {
      zh: '願乘一葉小舟從此離去，將餘生寄託於江湖大海之間。',
      en: 'Let a small boat slip away from here, entrusting the rest of life to river and sea.'
    },
    query: '"小舟從此逝" "江海寄餘生" 蘇軾 臨江仙 全詞 寫作背景'
  },
  {
    id: 'sushi-busuanzi',
    form: 'song',
    lines: ['揀盡寒枝不肯棲，', '寂寞沙洲冷。'],
    author: { zh: '蘇軾', en: 'Su Shi' },
    era: { zh: '北宋', en: 'Northern Song' },
    title: { zh: '《卜算子·黃州定慧院寓居作》', en: 'Song of Divination (Huangzhou)' },
    gloss: {
      zh: '挑遍寒冷的樹枝也不肯棲息，孤零零落在清冷的沙洲上。',
      en: 'Choosing among winter branches yet refusing to roost, alone on the chill sandbar.'
    },
    query: '"揀盡寒枝不肯棲" "寂寞沙洲冷" 蘇軾 卜算子 全詞 寫作背景'
  },
  {
    id: 'xinqiji-qingyuan',
    form: 'song',
    lines: ['眾裡尋他千百度，驀然回首，', '那人卻在，燈火闌珊處。'],
    author: { zh: '辛棄疾', en: 'Xin Qiji' },
    era: { zh: '南宋', en: 'Southern Song' },
    title: { zh: '《青玉案·元夕》', en: 'Green Jade Table (Lantern Night)' },
    gloss: {
      zh: '在人群中尋覓了千百回，忽然回頭，那人正站在燈火稀疏零落的地方。',
      en: 'Searching the crowd a thousand times, suddenly turning around—there stands that figure where the lanterns thin and fade.'
    },
    query: '"眾裡尋他千百度" "燈火闌珊處" 辛棄疾 青玉案 元夕 全詞 寫作背景'
  },
  {
    id: 'xinqiji-chounuer',
    form: 'song',
    lines: ['而今識盡愁滋味，欲說還休。', '欲說還休，卻道天涼好個秋。'],
    author: { zh: '辛棄疾', en: 'Xin Qiji' },
    era: { zh: '南宋', en: 'Southern Song' },
    title: { zh: '《醜奴兒·書博山道中壁》', en: 'Written on a Wall Along Boshan Road' },
    gloss: {
      zh: '如今嚐遍了憂愁的滋味，想說卻又停住；只說一句：天氣轉涼，真是個好秋天。',
      en: 'Now having tasted all of sorrow, I start to speak and stop—saying only: cool weather, what a fine autumn.'
    },
    query: '"而今識盡愁滋味" "卻道天涼好個秋" 辛棄疾 醜奴兒 全詞 寫作背景'
  },
  {
    id: 'xinqiji-xijiangyue',
    form: 'song',
    lines: ['明月別枝驚鵲，', '清風半夜鳴蟬。'],
    author: { zh: '辛棄疾', en: 'Xin Qiji' },
    era: { zh: '南宋', en: 'Southern Song' },
    title: { zh: '《西江月·夜行黃沙道中》', en: 'Moon over the West River' },
    gloss: {
      zh: '明月越上樹枝驚起喜鵲，半夜的清風送來蟬鳴聲。',
      en: 'The bright moon clears a branch, startling a magpie; the midnight breeze carries the hum of cicadas.'
    },
    query: '"明月別枝驚鵲" "清風半夜鳴蟬" 辛棄疾 西江月 全詞 寫作背景'
  },
  {
    id: 'xinqiji-hexinlang',
    form: 'song',
    lines: ['我見青山多嫵媚，', '料青山見我應如是。'],
    author: { zh: '辛棄疾', en: 'Xin Qiji' },
    era: { zh: '南宋', en: 'Southern Song' },
    title: { zh: '《賀新郎·甚矣吾衰矣》', en: 'Congratulating the Bridegroom' },
    gloss: {
      zh: '我看著青山覺得分外秀美，想來青山看我大概也是如此。',
      en: 'To my eyes the green hills look enchanting; I imagine to the green hills I must look much the same.'
    },
    query: '"我見青山多嫵媚" "料青山見我應如是" 辛棄疾 賀新郎 全詞 寫作背景'
  },
  {
    id: 'xinqiji-pozhenzi',
    form: 'song',
    lines: ['醉裡挑燈看劍，', '夢回吹角連營。'],
    author: { zh: '辛棄疾', en: 'Xin Qiji' },
    era: { zh: '南宋', en: 'Southern Song' },
    title: { zh: '《破陣子·為陳同甫賦壯詞以寄之》', en: 'Dance of the Cavalry' },
    gloss: {
      zh: '醉意中撥亮燈芯端詳寶劍，夢裡回到號角響徹的連綿軍營。',
      en: 'In wine I trim the lamp to gaze upon my sword; in dreams I return to bugles sounding across linked camps.'
    },
    query: '"醉裡挑燈看劍" "夢回吹角連營" 辛棄疾 破陣子 全詞 寫作背景'
  },
  {
    id: 'liqingzhao-yijianmei',
    form: 'song',
    lines: ['此情無計可消除，', '才下眉頭，卻上心頭。'],
    author: { zh: '李清照', en: 'Li Qingzhao' },
    era: { zh: '宋代', en: 'Song Dynasty' },
    title: { zh: '《一剪梅·紅藕香殘玉簟秋》', en: 'A Twig of Plum' },
    gloss: {
      zh: '這份情緒沒有辦法消除，才剛從眉頭鬆開，又湧上了心頭。',
      en: 'No way exists to clear away this feeling; no sooner does it leave my brows than it rises in my heart.'
    },
    query: '"此情無計可消除" "才下眉頭，卻上心頭" 李清照 一剪梅 全詞 寫作背景'
  },
  {
    id: 'liqingzhao-shengshengman',
    form: 'song',
    lines: ['梧桐更兼細雨，', '到黃昏、點點滴滴。'],
    author: { zh: '李清照', en: 'Li Qingzhao' },
    era: { zh: '南宋', en: 'Southern Song' },
    title: { zh: '《聲聲慢·尋尋覓覓》', en: 'Slow, Slow Tune' },
    gloss: {
      zh: '梧桐葉上再加上細雨，到了黃昏仍點點滴滴響著。',
      en: 'Paulownia leaves coupled with fine rain, dripping drop by drop into dusk.'
    },
    query: '"梧桐更兼細雨" "到黃昏、點點滴滴" 李清照 聲聲慢 全詞 寫作背景'
  },
  {
    id: 'liqingzhao-rumengling',
    form: 'song',
    lines: ['知否，知否？', '應是綠肥紅瘦。'],
    author: { zh: '李清照', en: 'Li Qingzhao' },
    era: { zh: '北宋', en: 'Northern Song' },
    title: { zh: '《如夢令·昨夜雨疏風驟》', en: 'Like a Dream' },
    gloss: {
      zh: '知道嗎，知道嗎？此時應當是綠葉繁茂、紅花凋減了。',
      en: 'Do you know, do you know? By now the green must be lush and the red grown thin.'
    },
    query: '"知否，知否" "應是綠肥紅瘦" 李清照 如夢令 全詞 寫作背景'
  },
  {
    id: 'liqingzhao-zuihuayin',
    form: 'song',
    lines: ['莫道不銷魂，簾捲西風，', '人比黃花瘦。'],
    author: { zh: '李清照', en: 'Li Qingzhao' },
    era: { zh: '北宋', en: 'Northern Song' },
    title: { zh: '《醉花陰·薄霧濃雲愁永晝》', en: 'Tipsy in the Flower Shade' },
    gloss: {
      zh: '別說不令人黯然神傷，西風捲起門簾時，人影比窗前黃菊還要消瘦。',
      en: 'Do not say it fails to undo the soul: as the west wind lifts the blind, one grows thinner than the yellow chrysanthemums.'
    },
    query: '"莫道不銷魂" "人比黃花瘦" 李清照 醉花陰 全詞 寫作背景'
  },
  {
    id: 'liqingzhao-wulingchun',
    form: 'song',
    lines: ['只恐雙溪舴艋舟，', '載不動許多愁。'],
    author: { zh: '李清照', en: 'Li Qingzhao' },
    era: { zh: '南宋', en: 'Southern Song' },
    title: { zh: '《武陵春·風住塵香花已盡》', en: 'Spring in Wuling' },
    gloss: {
      zh: '只怕雙溪那艘蚱蜢般的小船，承載不動這麼多的愁緒。',
      en: 'I only fear the little grasshopper boat on Twin Streams cannot carry so heavy a weight of sorrow.'
    },
    query: '"只恐雙溪舴艋舟" "載不動許多愁" 李清照 武陵春 全詞 寫作背景'
  },
  {
    id: 'yanshu-huanxisha',
    form: 'song',
    lines: ['無可奈何花落去，', '似曾相識燕歸來。'],
    author: { zh: '晏殊', en: 'Yan Shu' },
    era: { zh: '北宋', en: 'Northern Song' },
    title: { zh: '《浣溪沙·一曲新詞酒一杯》', en: 'Silk-Washing Stream' },
    gloss: {
      zh: '無可挽回地看著花瓣飄落，像是曾經見過的燕子又飛回來了。',
      en: 'Helplessly the blossoms fall away; a swallow that seems familiar returns.'
    },
    query: '"無可奈何花落去" "似曾相識燕歸來" 晏殊 浣溪沙 全詞 寫作背景'
  },
  {
    id: 'yanshu-dielianhua',
    form: 'song',
    lines: ['昨夜西風凋碧樹，', '獨上高樓，望盡天涯路。'],
    author: { zh: '晏殊', en: 'Yan Shu' },
    era: { zh: '北宋', en: 'Northern Song' },
    title: { zh: '《蝶戀花·檻菊愁煙蘭泣露》', en: 'Butterflies in Love with Flowers' },
    gloss: {
      zh: '昨夜西風吹凋了碧綠的樹木，獨自登上高樓，望盡延伸到天邊的路。',
      en: 'Last night the west wind withered the green trees; alone I climb the tall tower, gazing to the very end of the road.'
    },
    query: '"昨夜西風凋碧樹" "望盡天涯路" 晏殊 蝶戀花 全詞 寫作背景'
  },
  {
    id: 'liuyong-yulinling-1',
    form: 'song',
    lines: ['今宵酒醒何處？', '楊柳岸、曉風殘月。'],
    author: { zh: '柳永', en: 'Liu Yong' },
    era: { zh: '北宋', en: 'Northern Song' },
    title: { zh: '《雨霖鈴·寒蟬淒切》', en: 'Bells Ringing in the Rain' },
    gloss: {
      zh: '今晚酒醒時會在何處呢？大概就在楊柳河岸邊，面對拂曉微風與殘月。',
      en: 'Where will I wake from wine tonight? Along a willow-lined bank, beneath morning wind and waning moon.'
    },
    query: '"今宵酒醒何處" "楊柳岸、曉風殘月" 柳永 雨霖鈴 全詞 寫作背景'
  },
  {
    id: 'liuyong-dielianhua',
    form: 'song',
    lines: ['衣帶漸寬終不悔，', '為伊消得人憔悴。'],
    author: { zh: '柳永', en: 'Liu Yong' },
    era: { zh: '北宋', en: 'Northern Song' },
    title: { zh: '《蝶戀花·佇倚危樓風細細》', en: 'Butterflies in Love with Flowers' },
    gloss: {
      zh: '衣帶日漸寬鬆始終不悔，為了那個人就算人漸憔悴也甘願。',
      en: 'Though my sash grows looser I never regret it; for that person I am willing to grow thin and worn.'
    },
    query: '"衣帶漸寬終不悔" "為伊消得人憔悴" 柳永 蝶戀花 全詞 寫作背景'
  },
  {
    id: 'ouyangxiu-yulouchun',
    form: 'song',
    lines: ['人生自是有情痴，', '此恨不關風與月。'],
    author: { zh: '歐陽修', en: 'Ouyang Xiu' },
    era: { zh: '北宋', en: 'Northern Song' },
    title: { zh: '《玉樓春·尊前擬把歸期說》', en: 'Spring in Jade Pavilion' },
    gloss: {
      zh: '人生本來就有深情與執著，這份遺憾其實與清風明月無關。',
      en: 'Human life naturally carries devotion and longing; this ache has nothing to do with wind or moon.'
    },
    query: '"人生自是有情痴" "此恨不關風與月" 歐陽修 玉樓春 全詞 寫作背景'
  },
  {
    id: 'ouyangxiu-dielianhua',
    form: 'song',
    lines: ['雨橫風狂三月暮，', '門掩黃昏，無計留春住。'],
    author: { zh: '歐陽修', en: 'Ouyang Xiu' },
    era: { zh: '北宋', en: 'Northern Song' },
    title: { zh: '《蝶戀花·庭院深深深幾許》', en: 'Butterflies in Love with Flowers' },
    gloss: {
      zh: '三月末風狂雨驟，門扉掩上了黃昏，無計可施留下春天。',
      en: 'Slanting rain and wild wind close the third month; the door shuts on dusk, with no way to keep the spring.'
    },
    query: '"雨橫風狂三月暮" "門掩黃昏" 歐陽修 蝶戀花 全詞 寫作背景'
  },
  {
    id: 'qinguan-queqiaoxian',
    form: 'song',
    lines: ['兩情若是久長時，', '又豈在朝朝暮暮。'],
    author: { zh: '秦觀', en: 'Qin Guan' },
    era: { zh: '北宋', en: 'Northern Song' },
    title: { zh: '《鵲橋仙·纖雲弄巧》', en: 'Immortal at the Magpie Bridge' },
    gloss: {
      zh: '彼此的情意若是能長長久久，又何必在於每一天朝夕相伴。',
      en: 'If two hearts hold fast through time, need they stay together every morning and evening?'
    },
    query: '"兩情若是久長時" "又豈在朝朝暮暮" 秦觀 鵲橋仙 全詞 寫作背景'
  },
  {
    id: 'hezhu-qingyuan',
    form: 'song',
    lines: ['試問閒愁都幾許？', '一川煙草，滿城風絮，梅子黃時雨。'],
    author: { zh: '賀鑄', en: 'He Zhu' },
    era: { zh: '北宋', en: 'Northern Song' },
    title: { zh: '《青玉案·凌波不過橫塘路》', en: 'Green Jade Table' },
    gloss: {
      zh: '若問閒愁究竟有多少？滿川煙霧裡的芳草、滿城飛舞的柳絮，還有梅子轉黃時的綿雨。',
      en: 'If you ask how deep idle sorrow runs: a plain of misty grass, a city of drifting catkins, and rain when the plums turn yellow.'
    },
    query: '"一川煙草，滿城風絮，梅子黃時雨" 賀鑄 青玉案 全詞 寫作背景'
  },
  {
    id: 'jiangkui-yangzhouman',
    form: 'song',
    lines: ['二十四橋仍在，', '波心蕩、冷月無聲。'],
    author: { zh: '姜夔', en: 'Jiang Kui' },
    era: { zh: '南宋 · 1176', en: 'Southern Song · 1176' },
    title: { zh: '《揚州慢·淮左名都》', en: 'Slow Tune of Yangzhou' },
    gloss: {
      zh: '二十四橋依然還在，水波中央輕輕蕩著一輪無聲的冷月。',
      en: 'Twenty-Four Bridges still remains; in the ripples, a cold moon sways without a sound.'
    },
    query: '"二十四橋仍在" "冷月無聲" 姜夔 揚州慢 全詞 寫作背景'
  },
  {
    id: 'jiangjie-yumeiren',
    form: 'song',
    lines: ['悲歡離合總無情，', '一任階前、點滴到天明。'],
    author: { zh: '蔣捷', en: 'Jiang Jie' },
    era: { zh: '宋末元初', en: 'Late Song / Early Yuan' },
    title: { zh: '《虞美人·聽雨》', en: 'Listening to Rain' },
    gloss: {
      zh: '悲歡離合總是無情，就隨階前的雨聲一滴一滴落到天亮吧。',
      en: 'Joy, grief, parting, and reunion remain indifferent—let the rain outside the steps drip on until daybreak.'
    },
    query: '"悲歡離合總無情" "點滴到天明" 蔣捷 虞美人 聽雨 全詞 寫作背景'
  },
  {
    id: 'fanzhongyan-sumuzhe',
    form: 'song',
    lines: ['碧雲天，黃葉地，', '秋色連波，波上寒煙翠。'],
    author: { zh: '范仲淹', en: 'Fan Zhongyan' },
    era: { zh: '北宋', en: 'Northern Song' },
    title: { zh: '《蘇幕遮·懷舊》', en: 'Recalling the Past' },
    gloss: {
      zh: '藍天白雲，滿地黃葉，秋色一路連向江波，江面上浮起一層微寒的翠綠煙霧。',
      en: 'Blue-cloud sky, yellow-leaf earth; autumn color meets the waves, cold green mist drifting above them.'
    },
    query: '"碧雲天，黃葉地" "波上寒煙翠" 范仲淹 蘇幕遮 全詞 寫作背景'
  },
  {
    id: 'yanjidao-linjiangxian',
    form: 'song',
    lines: ['當時明月在，', '曾照彩雲歸。'],
    author: { zh: '晏幾道', en: 'Yan Jidao' },
    era: { zh: '北宋', en: 'Northern Song' },
    title: { zh: '《臨江仙·夢後樓臺高鎖》', en: 'Immortal by the River' },
    gloss: {
      zh: '當年的那輪明月仍在天邊，曾經照耀著她像彩雲般歸去。',
      en: 'The bright moon of that time is still there; once it lit the painted clouds on their way home.'
    },
    query: '"當時明月在" "曾照彩雲歸" 晏幾道 臨江仙 全詞 寫作背景'
  },
  {
    id: 'wangguan-busuanzi',
    form: 'song',
    lines: ['水是眼波橫，', '山是眉峰聚。'],
    author: { zh: '王觀', en: 'Wang Guan' },
    era: { zh: '北宋', en: 'Northern Song' },
    title: { zh: '《卜算子·送鮑浩然之浙東》', en: 'Seeing Bao Haoran Off to East Zhejiang' },
    gloss: {
      zh: '江水像是橫溢的眼波，遠山像是輕輕蹙起的雙眉。',
      en: 'The water is the glance of flowing eyes; the hills are brows drawn gently together.'
    },
    query: '"水是眼波橫" "山是眉峰聚" 王觀 卜算子 全詞 寫作背景'
  },
  {
    id: 'zhangxian-tianxianzi',
    form: 'song',
    lines: ['沙上並禽池上暝，', '雲破月來花弄影。'],
    author: { zh: '張先', en: 'Zhang Xian' },
    era: { zh: '北宋', en: 'Northern Song' },
    title: { zh: '《天仙子·水調數聲持酒聽》', en: 'Heavenly Fairy' },
    gloss: {
      zh: '沙洲上的水鳥雙雙棲息，池塘漸入暮色；雲層散開，月光灑下，花朵輕擺出影子。',
      en: 'Pairs of birds settle on the sand as dusk falls over the pond; clouds part, the moon comes through, and blossoms play with their shadows.'
    },
    query: '"雲破月來花弄影" 張先 天仙子 全詞 寫作背景'
  },

  // =========================================================
  // 莊子 (24)
  // =========================================================
  {
    id: 'zhuangzi-yema',
    form: 'zhuangzi',
    lines: ['野馬也，塵埃也，', '生物之以息相吹也。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·逍遙遊》', en: 'Zhuangzi · Free and Easy Wandering' },
    gloss: {
      zh: '春日浮動的氣流與微塵，都是萬物彼此以氣息吹動而成的。',
      en: 'Shimmering heat waves and motes of dust—living things blowing one another along with their breath.'
    },
    query: '"野馬也，塵埃也" "生物之以息相吹也" 莊子 逍遙遊 原文'
  },
  {
    id: 'zhuangzi-cangcang',
    form: 'zhuangzi',
    lines: ['天之蒼蒼，其正色邪？', '其遠而無所至極邪？'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·逍遙遊》', en: 'Zhuangzi · Free and Easy Wandering' },
    gloss: {
      zh: '天空呈現深蒼色，那是它原本的顏色嗎？還是因為太遙遠、沒有盡頭的緣故？',
      en: 'The deep blue of the sky—is that its true color, or simply because it stretches far away without end?'
    },
    query: '"天之蒼蒼，其正色邪" 莊子 逍遙遊 原文'
  },
  {
    id: 'zhuangzi-jiaoliao',
    form: 'zhuangzi',
    lines: ['鷦鷯巢於深林，不過一枝；', '偃鼠飲河，不過滿腹。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·逍遙遊》', en: 'Zhuangzi · Free and Easy Wandering' },
    gloss: {
      zh: '鷦鷯在深林築巢，只用到一根樹枝；鼴鼠到河邊喝水，只喝滿自己的肚子。',
      en: 'The wren nesting in the deep forest takes no more than one branch; the mole drinking from the river takes only a bellyful.'
    },
    query: '"鷦鷯巢於深林" "偃鼠飲河" 莊子 逍遙遊 原文'
  },
  {
    id: 'zhuangzi-wanwu-yi',
    form: 'zhuangzi',
    lines: ['天地與我並生，', '而萬物與我為一。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·齊物論》', en: 'Zhuangzi · Discussion on Making All Things Equal' },
    gloss: {
      zh: '天地和我同時共生，萬物和我合為一體。',
      en: 'Heaven and earth were born alongside me, and the ten thousand things and I are one.'
    },
    query: '"天地與我並生" "萬物與我為一" 莊子 齊物論 原文'
  },
  {
    id: 'zhuangzi-dakuai-yiqi',
    form: 'zhuangzi',
    lines: ['夫大塊噫氣，', '其名為風。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·齊物論》', en: 'Zhuangzi · Discussion on Making All Things Equal' },
    gloss: {
      zh: '大地吐出的一口氣息，它的名字就叫做風。',
      en: 'The Great Clod belches out its breath, and its name is the wind.'
    },
    query: '"夫大塊噫氣，其名為風" 莊子 齊物論 原文'
  },
  {
    id: 'zhuangzi-hudie',
    form: 'zhuangzi',
    lines: ['昔者莊周夢為胡蝶，', '栩栩然胡蝶也。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·齊物論》', en: 'Zhuangzi · Discussion on Making All Things Equal' },
    gloss: {
      zh: '從前莊周夢見自己化成一隻蝴蝶，栩栩如生、自在飛舞的蝴蝶。',
      en: 'Once Zhuang Zhou dreamed he was a butterfly, fluttering about vividly as a butterfly.'
    },
    query: '"昔者莊周夢為胡蝶" 莊子 齊物論 原文'
  },
  {
    id: 'zhuangzi-dadao',
    form: 'zhuangzi',
    lines: ['大道不稱，', '大辯不言。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·齊物論》', en: 'Zhuangzi · Discussion on Making All Things Equal' },
    gloss: {
      zh: '至大的道無法以名稱稱謂，至高的辯論不在於多言。',
      en: 'The Great Way carries no label; great disputation does not speak.'
    },
    query: '"大道不稱，大辯不言" 莊子 齊物論 原文'
  },
  {
    id: 'zhuangzi-fangsheng',
    form: 'zhuangzi',
    lines: ['方生方死，方死方生；', '方可方不可，方不可方可。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·齊物論》', en: 'Zhuangzi · Discussion on Making All Things Equal' },
    gloss: {
      zh: '正值誕生也正走向消亡，正值消亡也正蘊含誕生；以為如此，同時也有不如此之處。',
      en: 'Just being born is just dying, just dying is just being born; just admissible is just inadmissible.'
    },
    query: '"方生方死，方死方生" 莊子 齊物論 原文'
  },
  {
    id: 'zhuangzi-wusheng',
    form: 'zhuangzi',
    lines: ['吾生也有涯，', '而知也無涯。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·養生主》', en: 'Zhuangzi · The Secret of Caring for Life' },
    gloss: {
      zh: '我的生命是有邊界的，而知識卻沒有盡頭。',
      en: 'My life has a limit, while knowing has no limit.'
    },
    query: '"吾生也有涯，而知也無涯" 莊子 養生主 原文'
  },
  {
    id: 'zhuangzi-xushi',
    form: 'zhuangzi',
    lines: ['虛室生白，', '吉祥止止。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·人間世》', en: 'Zhuangzi · In the World of Men' },
    gloss: {
      zh: '空靜的屋室裡自然映出亮光，美好安寧的氣息停留其中。',
      en: 'In an empty room, brightness is born; good fortune settles where stillness rests.'
    },
    query: '"虛室生白，吉祥止止" 莊子 人間世 原文'
  },
  {
    id: 'zhuangzi-wuyong',
    form: 'zhuangzi',
    lines: ['人皆知有用之用，', '而莫知無用之用也。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·人間世》', en: 'Zhuangzi · In the World of Men' },
    gloss: {
      zh: '人人都知道有用的用處，卻沒有人察覺無用也有它的用處。',
      en: 'Everyone knows the use of the useful, yet no one knows the use of the useless.'
    },
    query: '"人皆知有用之用，而莫知無用之用也" 莊子 人間世 原文'
  },
  {
    id: 'zhuangzi-zhishui',
    form: 'zhuangzi',
    lines: ['人莫鑑於流水，', '而鑑於止水。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·德充符》', en: 'Zhuangzi · The Sign of Virtue Complete' },
    gloss: {
      zh: '沒有人會拿流動的水來照見自己，而是對著靜止的水面照見自己。',
      en: 'No one looks for their reflection in running water; people look into still water.'
    },
    query: '"人莫鑑於流水，而鑑於止水" 莊子 德充符 原文'
  },
  {
    id: 'zhuangzi-xiangru',
    form: 'zhuangzi',
    lines: ['相濡以沫，', '不如相忘於江湖。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·大宗師》', en: 'Zhuangzi · The Great and Venerable Teacher' },
    gloss: {
      zh: '泉水乾涸時彼此用口沫濡濕對方，不如在寬闊的江湖裡各自安然相忘。',
      en: 'Better than moistening one another with froth on dry ground is forgetting one another in the wide rivers and lakes.'
    },
    query: '"相濡以沫，不如相忘於江湖" 莊子 大宗師 原文'
  },
  {
    id: 'zhuangzi-dakuai-zai',
    form: 'zhuangzi',
    lines: ['夫大塊載我以形，勞我以生，', '佚我以老，息我以死。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·大宗師》', en: 'Zhuangzi · The Great and Venerable Teacher' },
    gloss: {
      zh: '大地賦予我形體，以生命讓我勞作，以年老讓我安逸，以死亡讓我歇息。',
      en: 'The Great Clod burdens me with form, labors me with life, eases me in old age, and rests me in death.'
    },
    query: '"夫大塊載我以形" 莊子 大宗師 原文'
  },
  {
    id: 'zhuangzi-yuxiangzao',
    form: 'zhuangzi',
    lines: ['魚相造乎水，', '人相造乎道。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·大宗師》', en: 'Zhuangzi · The Great and Venerable Teacher' },
    gloss: {
      zh: '魚群在水中各得其所，人在道之中也自然相安。',
      en: 'Fish thrive among each other in water; people thrive among each other in the Way.'
    },
    query: '"魚相造乎水，人相造乎道" 莊子 大宗師 原文'
  },
  {
    id: 'zhuangzi-ruojing',
    form: 'zhuangzi',
    lines: ['至人之用心若鏡，', '不將不迎，應而不藏。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·應帝王》', en: 'Zhuangzi · Fit for Emperors and Kings' },
    gloss: {
      zh: '至人運用心念如同一面鏡子，不送行、不迎候，隨來映照而不留存。',
      en: 'The perfected person uses the mind like a mirror: neither chasing nor welcoming, responding without storing away.'
    },
    query: '"至人之用心若鏡" "不將不迎，應而不藏" 莊子 應帝王 原文'
  },
  {
    id: 'zhuangzi-jingwa',
    form: 'zhuangzi',
    lines: ['井蛙不可以語於海者，拘於虛也；', '夏蟲不可以語於冰者，篤於時也。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·秋水》', en: 'Zhuangzi · Autumn Floods' },
    gloss: {
      zh: '井底的蛙無法與牠談大海，是受限於所處的空間；夏天的蟲無法與牠談冰，是受限於所處的時節。',
      en: 'You cannot speak of the sea to a well-frog, bound by its space; you cannot speak of ice to a summer insect, bound by its season.'
    },
    query: '"井蛙不可以語於海者" "夏蟲不可以語於冰者" 莊子 秋水 原文'
  },
  {
    id: 'zhuangzi-zifeiyu',
    form: 'zhuangzi',
    lines: ['子非魚，', '安知魚之樂？'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·秋水》', en: 'Zhuangzi · Autumn Floods' },
    gloss: {
      zh: '你並不是魚，怎麼知道魚的快樂呢？',
      en: 'You are not a fish—how do you know the joy of fish?'
    },
    query: '"子非魚，安知魚之樂" 莊子 秋水 原文'
  },
  {
    id: 'zhuangzi-yongzhi',
    form: 'zhuangzi',
    lines: ['用志不分，', '乃凝於神。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·達生》', en: 'Zhuangzi · Mastering Life' },
    gloss: {
      zh: '心意集中而不分散，精神便能凝聚到極為純粹的境地。',
      en: 'When intent is undivided, the spirit gathers into stillness.'
    },
    query: '"用志不分，乃凝於神" 莊子 達生 原文'
  },
  {
    id: 'zhuangzi-danruoshui',
    form: 'zhuangzi',
    lines: ['君子之交淡若水，', '小人之交甘若醴。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·山木》', en: 'Zhuangzi · The Mountain Tree' },
    gloss: {
      zh: '君子的交情平淡如水，小人的交情甘甜如甜酒。',
      en: 'The fellowship of the noble is clear and light as water; that of the petty is sweet as rich wine.'
    },
    query: '"君子之交淡若水" 莊子 山木 原文'
  },
  {
    id: 'zhuangzi-songjun',
    form: 'zhuangzi',
    lines: ['送君者皆自崖而反，', '君自此遠矣。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·山木》', en: 'Zhuangzi · The Mountain Tree' },
    gloss: {
      zh: '送行的人都到岸邊便折返了，你將從此走向遠方。',
      en: 'All who see you off turn back at the shore; from here you go on far ahead.'
    },
    query: '"送君者皆自崖而反，君自此遠矣" 莊子 山木 原文'
  },
  {
    id: 'zhuangzi-damei',
    form: 'zhuangzi',
    lines: ['天地有大美而不言，', '四時有明法而不議。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·知北遊》', en: 'Zhuangzi · Knowledge Wandered North' },
    gloss: {
      zh: '天地有著廣大的美卻不開口言說，四季有著分明的秩序卻不加議論。',
      en: 'Heaven and earth possess great beauty yet do not speak; the four seasons keep clear laws yet do not argue.'
    },
    query: '"天地有大美而不言" "四時有明法而不議" 莊子 知北遊 原文'
  },
  {
    id: 'zhuangzi-baiju',
    form: 'zhuangzi',
    lines: ['人生天地之間，', '若白駒之過隙，忽然而已。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·知北遊》', en: 'Zhuangzi · Knowledge Wandered North' },
    gloss: {
      zh: '人活在天地之間，就像白駒飛越門縫一般，轉眼之間罷了。',
      en: 'Human life between heaven and earth passes like a white colt glimpsed through a crack in a wall—just a flash.'
    },
    query: '"若白駒之過隙，忽然而已" 莊子 知北遊 原文'
  },
  {
    id: 'zhuangzi-wangyan',
    form: 'zhuangzi',
    lines: ['筌者所以在魚，得魚而忘筌；', '言者所以在意，得意而忘言。'],
    author: { zh: '莊周', en: 'Zhuang Zhou' },
    era: { zh: '戰國', en: 'Warring States' },
    title: { zh: '《莊子·外物》', en: 'Zhuangzi · External Things' },
    gloss: {
      zh: '魚籠是用來捕魚的，捉到魚便忘了魚籠；語言是用來傳意的，領會了意便忘了語言。',
      en: 'The trap exists for the fish; once you catch the fish, forget the trap. Words exist for meaning; once you grasp the meaning, forget the words.'
    },
    query: '"得魚而忘筌" "得意而忘言" 莊子 外物 原文'
  },

  // =========================================================
  // 江戶古典俳句 (34)
  // =========================================================
  {
    id: 'basho-furuike',
    form: 'haiku',
    lines: ['古池や', '蛙飛びこむ', '水の音'],
    reading: 'furuike ya / kawazu tobikomu / mizu no oto',
    kigo: { zh: '蛙', en: 'kawazu (frog)' },
    season: 'spring',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期 · 1686', en: 'Early Edo · 1686' },
    title: { zh: '《蛙合》', en: 'Kawazu-awase (Frog Contest)' },
    gloss: {
      zh: '古池邊，青蛙躍入水中，一聲水響。',
      en: 'An ancient pond—a frog jumps in; the sound of water.'
    },
    query: '"古池や 蛙飛びこむ 水の音" 松尾芭蕉 句意 背景'
  },
  {
    id: 'basho-shizukasa',
    form: 'haiku',
    lines: ['閑さや', '岩にしみ入る', '蝉の声'],
    reading: 'shizukasa ya / iwa ni shimiiru / semi no koe',
    kigo: { zh: '蝉', en: 'semi (cicada)' },
    season: 'summer',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期 · 1689', en: 'Early Edo · 1689' },
    title: { zh: '《奥の細道》', en: 'Oku no Hosomichi' },
    gloss: {
      zh: '如此靜謐，連蟬鳴也彷彿滲進了山岩之中。',
      en: 'Stillness—sinking into the rocks, the voice of cicadas.'
    },
    query: '"閑さや 岩にしみ入る 蝉の声" 松尾芭蕉 奥の細道 背景'
  },
  {
    id: 'basho-natsukusa',
    form: 'haiku',
    lines: ['夏草や', '兵どもが', '夢の跡'],
    reading: 'natsukusa ya / tsuwamono-domo ga / yume no ato',
    kigo: { zh: '夏草', en: 'natsukusa (summer grass)' },
    season: 'summer',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期 · 1689', en: 'Early Edo · 1689' },
    title: { zh: '《奥の細道》', en: 'Oku no Hosomichi' },
    gloss: {
      zh: '一片茂盛的夏草啊，那是往昔武士們夢境的遺痕。',
      en: 'Summer grasses—all that remains of warriors’ dreams.'
    },
    query: '"夏草や 兵どもが 夢の跡" 松尾芭蕉 奥の細道 背景'
  },
  {
    id: 'basho-samidare',
    form: 'haiku',
    lines: ['五月雨を', 'あつめて早し', '最上川'],
    reading: 'samidare o / atsumete hayashi / mogami-gawa',
    kigo: { zh: '五月雨', en: 'samidare (early summer rain)' },
    season: 'summer',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期 · 1689', en: 'Early Edo · 1689' },
    title: { zh: '《奥の細道》', en: 'Oku no Hosomichi' },
    gloss: {
      zh: '匯聚了梅雨季所有雨水的最上川，奔流得飛快。',
      en: 'Gathering all the fifth-month rains, how swift the Mogami River runs.'
    },
    query: '"五月雨を あつめて早し 最上川" 松尾芭蕉 奥の細道 背景'
  },
  {
    id: 'basho-araumi',
    form: 'haiku',
    lines: ['荒海や', '佐渡によこたふ', '天河'],
    reading: 'araumi ya / sado ni yokotau / ama no gawa',
    kigo: { zh: '天河', en: 'ama no gawa (Milky Way)' },
    season: 'autumn',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期 · 1689', en: 'Early Edo · 1689' },
    title: { zh: '《奥の細道》', en: 'Oku no Hosomichi' },
    gloss: {
      zh: '洶湧的荒海之上，銀河橫跨向佐渡島。',
      en: 'A wild sea—stretching across to Sado Island, the River of Heaven.'
    },
    query: '"荒海や 佐渡によこたふ 天河" 松尾芭蕉 奥の細道 背景'
  },
  {
    id: 'basho-tabiniyande',
    form: 'haiku',
    lines: ['旅に病んで', '夢は枯野を', 'かけ廻る'],
    reading: 'tabi ni yande / yume wa kareno o / kakemeguru',
    kigo: { zh: '枯野', en: 'kareno (withered field)' },
    season: 'winter',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期 · 1694', en: 'Early Edo · 1694' },
    title: { zh: '《笈日記》', en: 'Oi Nikki' },
    gloss: {
      zh: '在旅途中病倒了，夢境仍在枯黃的原野間奔馳。',
      en: 'Falling ill on a journey, my dreams wander round across withered fields.'
    },
    query: '"旅に病んで 夢は枯野を かけ廻る" 松尾芭蕉 辞世 句意 背景'
  },
  {
    id: 'basho-akifukaki',
    form: 'haiku',
    lines: ['秋深き', '隣は何を', 'する人ぞ'],
    reading: 'aki fukaki / tonari wa nani o / suru hito zo',
    kigo: { zh: '秋深し', en: 'aki fukaki (deep autumn)' },
    season: 'autumn',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期 · 1694', en: 'Early Edo · 1694' },
    title: { zh: '《笈日記》', en: 'Oi Nikki' },
    gloss: {
      zh: '深秋時節，隔壁住著的究竟是做什麼的人呢？',
      en: 'Deep autumn—my neighbor, I wonder what sort of life they live.'
    },
    query: '"秋深き 隣は何を する人ぞ" 松尾芭蕉 笈日記 背景'
  },
  {
    id: 'basho-yukuharu',
    form: 'haiku',
    lines: ['行く春や', '鳥啼き魚の', '目は涙'],
    reading: 'yuku haru ya / tori naki uo no / me wa namida',
    kigo: { zh: '行く春', en: 'yuku haru (passing spring)' },
    season: 'spring',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期 · 1689', en: 'Early Edo · 1689' },
    title: { zh: '《奥の細道》', en: 'Oku no Hosomichi' },
    gloss: {
      zh: '春天將盡離去，連鳥兒也在啼鳴，魚的眼裡彷彿也含著淚。',
      en: 'Spring departs—birds cry out, and tears stand in the eyes of fish.'
    },
    query: '"行く春や 鳥啼き魚の 目は涙" 松尾芭蕉 奥の細道 背景'
  },
  {
    id: 'basho-sumiregusa',
    form: 'haiku',
    lines: ['山路来て', '何やらゆかし', 'すみれ草'],
    reading: 'yamaji kite / nani yara yukashi / sumiregusa',
    kigo: { zh: '菫草', en: 'sumiregusa (wild violet)' },
    season: 'spring',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期 · 1685', en: 'Early Edo · 1685' },
    title: { zh: '《野ざらし紀行》', en: 'Nozarashi Kikō' },
    gloss: {
      zh: '沿著山路走來，路邊的小堇花莫名散發著令人眷戀的氣韻。',
      en: 'Coming down a mountain path, somehow quietly endearing—a clump of wild violets.'
    },
    query: '"山路来て 何やらゆかし すみれ草" 松尾芭蕉 野ざらし紀行 背景'
  },
  {
    id: 'basho-kareeda',
    form: 'haiku',
    lines: ['枯枝に', '烏のとまりけり', '秋の暮'],
    reading: 'kareeda ni / karasu no tomarikeri / aki no kure',
    kigo: { zh: '秋の暮', en: 'aki no kure (autumn dusk)' },
    season: 'autumn',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期', en: 'Early Edo' },
    title: { zh: '《曠野》', en: 'Arano' },
    gloss: {
      zh: '一隻烏鴉停棲在枯枝上，正值秋日的暮色。',
      en: 'On a bare branch a crow has come to perch—autumn evening.'
    },
    query: '"枯枝に 烏のとまりけり 秋の暮" 松尾芭蕉 句意 背景'
  },
  {
    id: 'basho-hatsushigure',
    form: 'haiku',
    lines: ['初しぐれ', '猿も小蓑を', 'ほしげ也'],
    reading: 'hatsushigure / saru mo komino o / hoshige nari',
    kigo: { zh: '初時雨', en: 'hatsushigure (first winter drizzle)' },
    season: 'winter',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期', en: 'Early Edo' },
    title: { zh: '《猿蓑》', en: 'Sarumino' },
    gloss: {
      zh: '初冬的第一場冷雨，連山猴也看起來想要一件小蓑衣似的。',
      en: 'First winter drizzle—even the monkey seems to wish for a little straw cloak.'
    },
    query: '"初しぐれ 猿も小蓑を ほしげ也" 松尾芭蕉 猿蓑 背景'
  },
  {
    id: 'basho-konomichi',
    form: 'haiku',
    lines: ['此道や', '行く人なしに', '秋の暮'],
    reading: 'kono michi ya / yuku hito nashi ni / aki no kure',
    kigo: { zh: '秋の暮', en: 'aki no kure (autumn dusk)' },
    season: 'autumn',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期 · 1694', en: 'Early Edo · 1694' },
    title: { zh: '《笈日記》', en: 'Oi Nikki' },
    gloss: {
      zh: '這條路上啊，再也沒有行人走過，唯有秋日的暮色。',
      en: 'Along this road no one walks—only autumn dusk.'
    },
    query: '"此道や 行く人なしに 秋の暮" 松尾芭蕉 笈日記 背景'
  },
  {
    id: 'basho-nazuna',
    form: 'haiku',
    lines: ['よく見れば', '薺花さく', '垣ねかな'],
    reading: 'yoku mireba / nazuna hana saku / kakine kana',
    kigo: { zh: '薺の花', en: 'nazuna no hana (shepherd’s purse blossom)' },
    season: 'spring',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期', en: 'Early Edo' },
    title: { zh: '《続虚栗》', en: 'Zoku Minashiguri' },
    gloss: {
      zh: '仔細一看，矮籬腳邊竟悄悄開著不起眼的薺菜花。',
      en: 'Looking closely by the hedge, tiny shepherd’s-purse blossoms are in bloom.'
    },
    query: '"よく見れば 薺花さく 垣ねかな" 松尾芭蕉 句意 背景'
  },
  {
    id: 'basho-ishiyama',
    form: 'haiku',
    lines: ['石山の', '石より白し', '秋の風'],
    reading: 'ishiyama no / ishi yori shiroshi / aki no kaze',
    kigo: { zh: '秋の風', en: 'aki no kaze (autumn wind)' },
    season: 'autumn',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期 · 1689', en: 'Early Edo · 1689' },
    title: { zh: '《奥の細道》', en: 'Oku no Hosomichi' },
    gloss: {
      zh: '拂過石山的秋風，比山上的白石還要更白。',
      en: 'Whiter than the pale rocks of Ishiyama—the wind of autumn.'
    },
    query: '"石山の 石より白し 秋の風" 松尾芭蕉 奥の細道 背景'
  },
  {
    id: 'basho-umegaka',
    form: 'haiku',
    lines: ['梅が香に', 'のつと日の出る', '山路かな'],
    reading: 'ume ga ka ni / notto hi no deru / yamaji kana',
    kigo: { zh: '梅が香', en: 'ume ga ka (plum blossom scent)' },
    season: 'spring',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期 · 1694', en: 'Early Edo · 1694' },
    title: { zh: '《炭俵》', en: 'Sumidawara' },
    gloss: {
      zh: '一陣梅花清香中，太陽忽然從山路間躍了出來。',
      en: 'Through the scent of plum blossoms, the sun suddenly pops up along the mountain path.'
    },
    query: '"梅が香に のつと日の出る 山路かな" 松尾芭蕉 炭俵 背景'
  },
  {
    id: 'basho-byogan',
    form: 'haiku',
    lines: ['病雁の', '夜さむに落ちて', '旅ねかな'],
    reading: 'byōgan no / yosamu ni ochite / tabine kana',
    kigo: { zh: '夜寒', en: 'yosamu (cold autumn night)' },
    season: 'autumn',
    author: { zh: '松尾芭蕉', en: 'Matsuo Bashō' },
    era: { zh: '江戶前期', en: 'Early Edo' },
    title: { zh: '《猿蓑》', en: 'Sarumino' },
    gloss: {
      zh: '一隻生病的野雁在秋夜寒風裡落宿，正如我在旅途中的孤眠。',
      en: 'A sick wild goose drops into the cold night—resting on a journey.'
    },
    query: '"病雁の 夜さむに落ちて 旅ねかな" 松尾芭蕉 猿蓑 背景'
  },
  {
    id: 'buson-nanohana',
    form: 'haiku',
    lines: ['菜の花や', '月は東に', '日は西に'],
    reading: 'nanohana ya / tsuki wa higashi ni / hi wa nishi ni',
    kigo: { zh: '菜の花', en: 'nanohana (rapeseed blossom)' },
    season: 'spring',
    author: { zh: '與謝蕪村', en: 'Yosa Buson' },
    era: { zh: '江戶中期', en: 'Mid Edo' },
    title: { zh: '《蕪村句集》', en: 'Buson Kushū' },
    gloss: {
      zh: '一望無際的油菜花田啊，月亮在東邊升起，夕陽在西邊落下。',
      en: 'Field of mustard blossoms—the moon stands in the east, the sun in the west.'
    },
    query: '"菜の花や 月は東に 日は西に" 与謝蕪村 蕪村句集 背景'
  },
  {
    id: 'buson-harunoumi',
    form: 'haiku',
    lines: ['春の海', 'ひねもすのたり', 'のたりかな'],
    reading: 'haru no umi / hinemosu notari / notari kana',
    kigo: { zh: '春の海', en: 'haru no umi (spring sea)' },
    season: 'spring',
    author: { zh: '與謝蕪村', en: 'Yosa Buson' },
    era: { zh: '江戶中期', en: 'Mid Edo' },
    title: { zh: '《蕪村句集》', en: 'Buson Kushū' },
    gloss: {
      zh: '春天的海面，一整天都緩緩地、輕輕地起伏著。',
      en: 'The spring sea—all day long, gently swelling, swelling.'
    },
    query: '"春の海 ひねもすのたり のたりかな" 与謝蕪村 蕪村句集 背景'
  },
  {
    id: 'buson-samidare',
    form: 'haiku',
    lines: ['さみだれや', '大河を前に', '家二軒'],
    reading: 'samidare ya / taiga o mae ni / ie niken',
    kigo: { zh: '五月雨', en: 'samidare (early summer rain)' },
    season: 'summer',
    author: { zh: '與謝蕪村', en: 'Yosa Buson' },
    era: { zh: '江戶中期', en: 'Mid Edo' },
    title: { zh: '《蕪村句集》', en: 'Buson Kushū' },
    gloss: {
      zh: '連綿的梅雨中，奔騰大河面前佇立著兩間小屋。',
      en: 'Early summer rain—facing the wide flooded river, just two houses.'
    },
    query: '"さみだれや 大河を前に 家二軒" 与謝蕪村 蕪村句集 背景'
  },
  {
    id: 'buson-aosagi',
    form: 'haiku',
    lines: ['夕風や', '水青鷺の', '脛を打つ'],
    reading: 'yūkaze ya / mizu aosagi no / sune o utsu',
    kigo: { zh: '青鷺', en: 'aosagi (grey heron)' },
    season: 'summer',
    author: { zh: '與謝蕪村', en: 'Yosa Buson' },
    era: { zh: '江戶中期', en: 'Mid Edo' },
    title: { zh: '《蕪村句集》', en: 'Buson Kushū' },
    gloss: {
      zh: '傍晚的風吹來，水波輕拍著蒼鷺修長的小腿。',
      en: 'Evening breeze—rippling water laps against the grey heron’s shins.'
    },
    query: '"夕風や 水青鷺の 脛を打つ" 与謝蕪村 蕪村句集 背景'
  },
  {
    id: 'buson-ekisui',
    form: 'haiku',
    lines: ['易水に', '葱流るる', '寒さかな'],
    reading: 'ekisui ni / nebuka nagaruru / samusa kana',
    kigo: { zh: '葱・寒し', en: 'nebuka / samusa (winter leek & chill)' },
    season: 'winter',
    author: { zh: '與謝蕪村', en: 'Yosa Buson' },
    era: { zh: '江戶中期', en: 'Mid Edo' },
    title: { zh: '《蕪村句集》', en: 'Buson Kushū' },
    gloss: {
      zh: '寒冷的易水河面上，一根青蔥漂流而過的涼意啊。',
      en: 'Down the Yi River a scallion drifts along—what a biting chill.'
    },
    query: '"易水に 葱流るる 寒さかな" 与謝蕪村 蕪村句集 背景'
  },
  {
    id: 'buson-botan',
    form: 'haiku',
    lines: ['牡丹散りて', '打ち重なりぬ', '二三片'],
    reading: 'botan chirite / uchikasanarinu / nisanpen',
    kigo: { zh: '牡丹散る', en: 'botan chiru (falling peony)' },
    season: 'summer',
    author: { zh: '與謝蕪村', en: 'Yosa Buson' },
    era: { zh: '江戶中期', en: 'Mid Edo' },
    title: { zh: '《蕪村句集》', en: 'Buson Kushū' },
    gloss: {
      zh: '牡丹謝了，兩三片花瓣輕輕相疊著落在地上。',
      en: 'A peony falls, two or three petals coming to rest one upon another.'
    },
    query: '"牡丹散りて 打ち重なりぬ 二三片" 与謝蕪村 蕪村句集 背景'
  },
  {
    id: 'buson-hanaibara',
    form: 'haiku',
    lines: ['愁ひつつ', '岡にのぼれば', '花いばら'],
    reading: 'ureitsutsu / oka ni noboreba / hana ibara',
    kigo: { zh: '花いばら', en: 'hana ibara (wild rose blossom)' },
    season: 'summer',
    author: { zh: '與謝蕪村', en: 'Yosa Buson' },
    era: { zh: '江戶中期', en: 'Mid Edo' },
    title: { zh: '《蕪村句集》', en: 'Buson Kushū' },
    gloss: {
      zh: '心懷惆悵走上小山丘，野薔薇正開著白花。',
      en: 'Climbing the hill in quiet gloom, wild briar roses in bloom.'
    },
    query: '"愁ひつつ 岡にのぼれば 花いばら" 与謝蕪村 蕪村句集 背景'
  },
  {
    id: 'buson-shiraume',
    form: 'haiku',
    lines: ['しら梅に', '明くる夜ばかりと', 'なりにけり'],
    reading: 'shiraume ni / akuru yo bakari to / narinikeri',
    kigo: { zh: '白梅', en: 'shiraume (white plum blossom)' },
    season: 'spring',
    author: { zh: '與謝蕪村', en: 'Yosa Buson' },
    era: { zh: '江戶中期 · 1783', en: 'Mid Edo · 1783' },
    title: { zh: '《から檜葉》', en: 'Karahiba' },
    gloss: {
      zh: '只剩下迎向白梅花開、漸漸破曉的夜晚了。',
      en: 'Now there are only nights breaking to dawn among white plum blossoms.'
    },
    query: '"しら梅に 明くる夜ばかりと なりにけり" 与謝蕪村 辞世 背景'
  },
  {
    id: 'issa-tsuyunoyo',
    form: 'haiku',
    lines: ['露の世は', '露の世ながら', 'さりながら'],
    reading: 'tsuyu no yo wa / tsuyu no yo nagara / sarinagara',
    kigo: { zh: '露', en: 'tsuyu (autumn dew)' },
    season: 'autumn',
    author: { zh: '小林一茶', en: 'Kobayashi Issa' },
    era: { zh: '江戶後期 · 1819', en: 'Late Edo · 1819' },
    title: { zh: '《おらが春》', en: 'Oraga Haru' },
    gloss: {
      zh: '這朝露般短暫的世間，雖然終究如露水般易逝，然而……',
      en: 'A world of dew is a world of dew—and yet, and yet.'
    },
    query: '"露の世は 露の世ながら さりながら" 小林一茶 おらが春 背景'
  },
  {
    id: 'issa-yasegaeru',
    form: 'haiku',
    lines: ['やせ蛙', '負けるな一茶', 'これに有り'],
    reading: 'yasegaeru / makeruna issa / kore ni ari',
    kigo: { zh: '蛙', en: 'kawazu / kaeru (frog)' },
    season: 'spring',
    author: { zh: '小林一茶', en: 'Kobayashi Issa' },
    era: { zh: '江戶後期', en: 'Late Edo' },
    title: { zh: '《七番日記》', en: 'Shichiban Nikki' },
    gloss: {
      zh: '瘦小的青蛙呀，別輸了，一茶就在這裡為你加油。',
      en: 'Skinny little frog, don’t give up—Issa is right here.'
    },
    query: '"やせ蛙 負けるな一茶 これに有り" 小林一茶 七番日記 背景'
  },
  {
    id: 'issa-suzumenoko',
    form: 'haiku',
    lines: ['雀の子', 'そこのけそこのけ', '御馬が通る'],
    reading: 'suzume no ko / sokonoke sokonoke / o-uma ga tōru',
    kigo: { zh: '雀の子', en: 'suzume no ko (baby sparrow)' },
    season: 'spring',
    author: { zh: '小林一茶', en: 'Kobayashi Issa' },
    era: { zh: '江戶後期 · 1819', en: 'Late Edo · 1819' },
    title: { zh: '《おらが春》', en: 'Oraga Haru' },
    gloss: {
      zh: '小麻雀快讓開、快讓開，大馬要經過囉。',
      en: 'Baby sparrow, move aside, move aside—a noble horse is passing.'
    },
    query: '"雀の子 そこのけそこのけ 御馬が通る" 小林一茶 おらが春 背景'
  },
  {
    id: 'issa-katatsumuri',
    form: 'haiku',
    lines: ['かたつむり', 'そろそろ登れ', '富士の山'],
    reading: 'katatsumuri / sorosoro nobore / fuji no yama',
    kigo: { zh: '蝸牛', en: 'katatsumuri (snail)' },
    season: 'summer',
    author: { zh: '小林一茶', en: 'Kobayashi Issa' },
    era: { zh: '江戶後期', en: 'Late Edo' },
    title: { zh: '《八番日記》', en: 'Hachiban Nikki' },
    gloss: {
      zh: '小蝸牛啊，就這樣慢慢地、慢慢地往富士山爬上去吧。',
      en: 'Snail, climb slowly, slowly up Mount Fuji.'
    },
    query: '"かたつむり そろそろ登れ 富士の山" 小林一茶 八番日記 背景'
  },
  {
    id: 'issa-yukigoshaku',
    form: 'haiku',
    lines: ['これがまあ', 'つひの栖か', '雪五尺'],
    reading: 'kore ga mā / tsui no sumika ka / yuki goshaku',
    kigo: { zh: '雪', en: 'yuki (snow)' },
    season: 'winter',
    author: { zh: '小林一茶', en: 'Kobayashi Issa' },
    era: { zh: '江戶後期', en: 'Late Edo' },
    title: { zh: '《株番》', en: 'Kabuban' },
    gloss: {
      zh: '這地方就是我最後的歸宿了嗎？積雪足足有五尺深。',
      en: 'So this, then, is my final home—five feet of snow.'
    },
    query: '"これがまあ つひの栖か 雪五尺" 小林一茶 株番 背景'
  },
  {
    id: 'issa-yukidoke',
    form: 'haiku',
    lines: ['雪とけて', '村一ぱいの', '子どもかな'],
    reading: 'yuki tokete / mura ippai no / kodomo kana',
    kigo: { zh: '雪解', en: 'yukidoke (melting snow)' },
    season: 'spring',
    author: { zh: '小林一茶', en: 'Kobayashi Issa' },
    era: { zh: '江戶後期', en: 'Late Edo' },
    title: { zh: '《七番日記》', en: 'Shichiban Nikki' },
    gloss: {
      zh: '積雪融化了，整個村子瞬間滿滿都是孩子們的身影啊。',
      en: 'The snow melts—and suddenly the whole village brims with children.'
    },
    query: '"雪とけて 村一ぱいの 子どもかな" 小林一茶 七番日記 背景'
  },
  {
    id: 'chiyoni-asagao',
    form: 'haiku',
    lines: ['朝顔に', 'つるべとられて', 'もらひ水'],
    reading: 'asagao ni / tsurube torarete / morai-mizu',
    kigo: { zh: '朝顔', en: 'asagao (morning glory)' },
    season: 'autumn',
    author: { zh: '加賀千代女', en: 'Kaga no Chiyo-ni' },
    era: { zh: '江戶中期', en: 'Mid Edo' },
    title: { zh: '《千代尼句集》', en: 'Chiyo-ni Kushū' },
    gloss: {
      zh: '牽牛花纏住了井邊水桶，便向鄰居借點水用吧。',
      en: 'The well-bucket claimed by morning glories—I go to borrow water.'
    },
    query: '"朝顔に つるべとられて もらひ水" 加賀千代女 句意 背景'
  },
  {
    id: 'kyorai-ouou',
    form: 'haiku',
    lines: ['応々と', 'いへど叩くや', '雪の門'],
    reading: 'ō-ō to / iedo tataku ya / yuki no kado',
    kigo: { zh: '雪', en: 'yuki (snow)' },
    season: 'winter',
    author: { zh: '向井去來', en: 'Mukai Kyorai' },
    era: { zh: '江戶前期', en: 'Early Edo' },
    title: { zh: '《猿蓑》', en: 'Sarumino' },
    gloss: {
      zh: '雖然喊著「來了、來了」，大雪裡的敲門聲還是響個不停。',
      en: '“Coming, coming!” I call out—yet still the knocking at the snow-bound gate.'
    },
    query: '"応々と いへど叩くや 雪の門" 向井去来 猿蓑 背景'
  },
  {
    id: 'ransetsu-umeichirin',
    form: 'haiku',
    lines: ['梅一輪', '一輪ほどの', '暖かさ'],
    reading: 'ume ichirin / ichirin hodo no / atatakasa',
    kigo: { zh: '梅', en: 'ume (plum blossom)' },
    season: 'spring',
    author: { zh: '服部嵐雪', en: 'Hattori Ransetsu' },
    era: { zh: '江戶前期', en: 'Early Edo' },
    title: { zh: '《玄峰集》', en: 'Genpōshū' },
    gloss: {
      zh: '開了一朵梅花，天氣便恰好透出一朵花那麼一點點的暖意。',
      en: 'One plum blossom opens—just one blossom’s worth of warmth.'
    },
    query: '"梅一輪 一輪ほどの 暖かさ" 服部嵐雪 玄峰集 背景'
  },
  {
    id: 'kikaku-meigetsu',
    form: 'haiku',
    lines: ['名月や', '畳の上に', '松の影'],
    reading: 'meigetsu ya / tatami no ue ni / matsu no kage',
    kigo: { zh: '名月', en: 'meigetsu (harvest moon)' },
    season: 'autumn',
    author: { zh: '寶井其角', en: 'Takarai Kikaku' },
    era: { zh: '江戶前期', en: 'Early Edo' },
    title: { zh: '《五元集》', en: 'Gogenshū' },
    gloss: {
      zh: '中秋明月照進屋裡，在榻榻米上映出清晰的松影。',
      en: 'Harvest moon—upon the tatami mat lies the shadow of a pine.'
    },
    query: '"名月や 畳の上に 松の影" 宝井其角 五元集 背景'
  }
];

if (typeof module !== 'undefined') module.exports = { VERSES };
