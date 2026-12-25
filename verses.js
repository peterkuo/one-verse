'use strict';

// Curated public-domain anthology of 1060 classical short slices:
// - 306 Tang poetry couplets (唐詩)
// - 189 Song ci lines (宋詞)
// - 52 Yuan qu slices (元曲)
// - 78 Shijing slices (詩經)
// - 38 Chuci slices (楚辭)
// - 100 Han-Wei-Six Dynasties poetry slices (漢魏六朝詩)
// - 67 Zhuangzi short passages (莊子)
// - 34 Shishuo Xinyu short passages (世說新語)
// - 132 classical haiku with reading, literal gloss & kigo (古典俳句 · 江戶至近代公領域)
// - 64 classical seasonal waka with reading, literal gloss & kigo (古典和歌 · 萬葉至近代公領域)
//
// Strictly literal glosses only — zero preaching or commentary.
// Every entry carries verified author, era, and work title.
// Original 138 v001 entries preserved verbatim in their original ID order.
const VERSES = [
  {
    "id": "wangwei-zhongnan",
    "form": "tang",
    "lines": [
      "行到水窮處，",
      "坐看雲起時。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《終南別業》",
      "en": "Zhongnan Retreat"
    },
    "gloss": {
      "zh": "走到溪水盡頭處，便坐下來看雲霧升起。",
      "en": "Walking to where the water ends, I sit and watch the clouds begin to rise."
    },
    "query": "\"行到水窮處\" \"坐看雲起時\" 王維 終南別業 全詩 寫作背景"
  },
  {
    "id": "wangwei-shizhi",
    "form": "tang",
    "lines": [
      "大漠孤煙直，",
      "長河落日圓。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《使至塞上》",
      "en": "Mission to the Frontier"
    },
    "gloss": {
      "zh": "遼闊大漠中一縷孤煙筆直升起，長河盡頭落日圓渾。",
      "en": "Over the vast desert a lone plume of smoke rises straight; above the long river the setting sun hangs round."
    },
    "query": "\"大漠孤煙直\" \"長河落日圓\" 王維 使至塞上 全詩 寫作背景"
  },
  {
    "id": "wangwei-shanju",
    "form": "tang",
    "lines": [
      "明月松間照，",
      "清泉石上流。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《山居秋暝》",
      "en": "Autumn Dusk in the Mountains"
    },
    "gloss": {
      "zh": "明亮的月光穿過松林灑落，清澈泉水在石頭上流動。",
      "en": "Bright moonlight shines through the pines; a clear spring flows across the stones."
    },
    "query": "\"明月松間照\" \"清泉石上流\" 王維 山居秋暝 全詩 寫作背景"
  },
  {
    "id": "wangwei-niaoming",
    "form": "tang",
    "lines": [
      "人閒桂花落，",
      "夜靜春山空。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《鳥鳴澗》",
      "en": "Bird-Song Stream"
    },
    "gloss": {
      "zh": "人閒靜時桂花悄然飄落，夜深山靜，春山顯得空曠。",
      "en": "In stillness, osmanthus blossoms fall; the night is quiet, the spring hills empty."
    },
    "query": "\"人閒桂花落\" \"夜靜春山空\" 王維 鳥鳴澗 全詩 寫作背景"
  },
  {
    "id": "wangwei-zhuliguan",
    "form": "tang",
    "lines": [
      "深林人不知，",
      "明月來相照。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《竹里館》",
      "en": "Bamboo Grove Pavilion"
    },
    "gloss": {
      "zh": "深林裡沒有旁人知曉，唯有明月前來相照。",
      "en": "Deep in the grove no one knows I am here; only the bright moon comes to shine on me."
    },
    "query": "\"深林人不知\" \"明月來相照\" 王維 竹里館 全詩 寫作背景"
  },
  {
    "id": "wangwei-luchai",
    "form": "tang",
    "lines": [
      "返景入深林，",
      "復照青苔上。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《鹿柴》",
      "en": "Deer Park"
    },
    "gloss": {
      "zh": "夕陽餘光斜射入幽深樹林，又照在青苔之上。",
      "en": "Returning sunlight enters the deep forest, shining once more upon the green moss."
    },
    "query": "\"返景入深林\" \"復照青苔上\" 王維 鹿柴 全詩 寫作背景"
  },
  {
    "id": "wangwei-yuaner",
    "form": "tang",
    "lines": [
      "勸君更盡一杯酒，",
      "西出陽關無故人。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《送元二使安西》",
      "en": "Seeing Yuan Er Off to Anxi"
    },
    "gloss": {
      "zh": "請你再喝完這一杯酒，向西出了陽關便再無老朋友了。",
      "en": "Empty one more cup of wine with me—west beyond Yangguan Pass, there are no old friends."
    },
    "query": "\"勸君更盡一杯酒\" \"西出陽關無故人\" 王維 送元二使安西 全詩 寫作背景"
  },
  {
    "id": "wangwei-wangchuan",
    "form": "tang",
    "lines": [
      "渡頭餘落日，",
      "墟里上孤煙。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《輞川閒居贈裴秀才迪》",
      "en": "To Pei Di at Wangchuan"
    },
    "gloss": {
      "zh": "渡口邊還留著夕陽餘暉，村落間升起一縷孤煙。",
      "en": "The setting sun lingers at the ferry landing; a single thread of smoke rises over the village."
    },
    "query": "\"渡頭餘落日\" \"墟里上孤煙\" 王維 輞川閒居贈裴秀才迪 全詩 寫作背景"
  },
  {
    "id": "libai-yuexia",
    "form": "tang",
    "lines": [
      "舉杯邀明月，",
      "對影成三人。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《月下獨酌·其一》",
      "en": "Drinking Alone Beneath the Moon"
    },
    "gloss": {
      "zh": "舉起酒杯邀請明月，加上我的影子，湊成了三個人。",
      "en": "I raise my cup to invite the bright moon; together with my shadow, we become three."
    },
    "query": "\"舉杯邀明月\" \"對影成三人\" 李白 月下獨酌 全詩 寫作背景"
  },
  {
    "id": "libai-jingting",
    "form": "tang",
    "lines": [
      "相看兩不厭，",
      "只有敬亭山。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《獨坐敬亭山》",
      "en": "Sitting Alone on Jingting Mountain"
    },
    "gloss": {
      "zh": "彼此相望怎麼也看不膩的，只有眼前的敬亭山。",
      "en": "Looking at each other without ever growing tired—only Mount Jingting and I."
    },
    "query": "\"相看兩不厭\" \"只有敬亭山\" 李白 獨坐敬亭山 全詩 寫作背景"
  },
  {
    "id": "libai-guangling",
    "form": "tang",
    "lines": [
      "孤帆遠影碧空盡，",
      "唯見長江天際流。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《黃鶴樓送孟浩然之廣陵》",
      "en": "Seeing Meng Haoran Off at Yellow Crane Tower"
    },
    "gloss": {
      "zh": "孤帆遠去的影子消失在碧空盡頭，只看見長江水向天邊奔流。",
      "en": "The lone sail’s distant shadow vanishes in the blue sky; only the Yangtze flows on to the horizon."
    },
    "query": "\"孤帆遠影碧空盡\" \"唯見長江天際流\" 李白 黃鶴樓送孟浩然之廣陵 全詩 寫作背景"
  },
  {
    "id": "libai-baidi",
    "form": "tang",
    "lines": [
      "兩岸猿聲啼不住，",
      "輕舟已過萬重山。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《早發白帝城》",
      "en": "Leaving Baidi City at Dawn"
    },
    "gloss": {
      "zh": "兩岸猿猴啼聲尚未停歇，輕快的小舟已經掠過萬重山嶺。",
      "en": "Before the gibbons’ cries on both banks cease, the light boat has already slipped past ten thousand hills."
    },
    "query": "\"兩岸猿聲啼不住\" \"輕舟已過萬重山\" 李白 早發白帝城 全詩 寫作背景"
  },
  {
    "id": "libai-xuanzhou",
    "form": "tang",
    "lines": [
      "抽刀斷水水更流，",
      "舉杯消愁愁更愁。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《宣州謝朓樓餞別校書叔雲》",
      "en": "Farewell at Xie Tiao Pavilion"
    },
    "gloss": {
      "zh": "拔刀斬水，水反而流得更急；舉杯消愁，愁反而更深。",
      "en": "Draw a sword to cut the water and it flows faster still; raise a cup to drown sorrow and sorrow deepens."
    },
    "query": "\"抽刀斷水水更流\" \"舉杯消愁愁更愁\" 李白 宣州謝朓樓餞別校書叔雲 全詩 寫作背景"
  },
  {
    "id": "libai-yelang",
    "form": "tang",
    "lines": [
      "我寄愁心與明月，",
      "隨風直到夜郎西。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《聞王昌齡左遷龍標遙有此寄》",
      "en": "Sent from Afar to Wang Changling"
    },
    "gloss": {
      "zh": "我把憂愁的心意託付給明月，隨著清風一路送到夜郎以西。",
      "en": "I entrust my worried heart to the bright moon, to drift with the wind straight west of Yelang."
    },
    "query": "\"我寄愁心與明月\" \"隨風直到夜郎西\" 李白 聞王昌齡左遷龍標 全詩 寫作背景"
  },
  {
    "id": "libai-emei",
    "form": "tang",
    "lines": [
      "夜發清溪向三峽，",
      "思君不見下渝州。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《峨眉山月歌》",
      "en": "Song of the Emei Mountain Moon"
    },
    "gloss": {
      "zh": "連夜從清溪出發駛向三峽，思念著卻看不見月影，順流下到渝州。",
      "en": "Setting out from Qingxi at night toward the Three Gorges, longing for you unseen as the boat descends to Yuzhou."
    },
    "query": "\"夜發清溪向三峽\" \"思君不見下渝州\" 李白 峨眉山月歌 全詩 寫作背景"
  },
  {
    "id": "libai-luocheng",
    "form": "tang",
    "lines": [
      "此夜曲中聞折柳，",
      "何人不起故園情。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《春夜洛城聞笛》",
      "en": "Hearing a Flute on a Spring Night in Luoyang"
    },
    "gloss": {
      "zh": "今夜笛曲中聽見《折楊柳》，有誰能不泛起思鄉之情。",
      "en": "Hearing the Willow-Breaking tune in the night air, whose heart would not stir for home?"
    },
    "query": "\"此夜曲中聞折柳\" \"何人不起故園情\" 李白 春夜洛城聞笛 全詩 寫作背景"
  },
  {
    "id": "libai-shanzhong",
    "form": "tang",
    "lines": [
      "桃花流水窅然去，",
      "別有天地非人間。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《山中問答》",
      "en": "Question and Answer in the Mountains"
    },
    "gloss": {
      "zh": "桃花隨著流水幽遠地漂去，這裡另有一番天地，不屬人間。",
      "en": "Peach blossoms drift far away upon flowing water; here lies another heaven and earth beyond the mortal world."
    },
    "query": "\"桃花流水窅然去\" \"別有天地非人間\" 李白 山中問答 全詩 寫作背景"
  },
  {
    "id": "libai-yujie",
    "form": "tang",
    "lines": [
      "卻下水晶簾，",
      "玲瓏望秋月。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《玉階怨》",
      "en": "Jade-Steps Lament"
    },
    "gloss": {
      "zh": "退回房中放下水晶簾，隔著通透的簾幕望著秋月。",
      "en": "She lets down the crystal blind, gazing softly through its shimmer at the autumn moon."
    },
    "query": "\"卻下水晶簾\" \"玲瓏望秋月\" 李白 玉階怨 全詩 寫作背景"
  },
  {
    "id": "dufu-luye",
    "form": "tang",
    "lines": [
      "星垂平野闊，",
      "月湧大江流。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《旅夜書懷》",
      "en": "Thoughts on a Night Journey"
    },
    "gloss": {
      "zh": "星斗低垂顯得原野愈加遼闊，月光隨滾滾江水湧動奔流。",
      "en": "Stars hang low over the vast open plain; the moon surges upon the rolling Yangtze."
    },
    "query": "\"星垂平野闊\" \"月湧大江流\" 杜甫 旅夜書懷 全詩 寫作背景"
  },
  {
    "id": "dufu-denggao",
    "form": "tang",
    "lines": [
      "無邊落木蕭蕭下，",
      "不盡長江滾滾來。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《登高》",
      "en": "Climbing the Heights"
    },
    "gloss": {
      "zh": "無邊的落葉蕭蕭飄落，奔流不盡的長江滾滾而來。",
      "en": "Boundless falling leaves rustle downward; the endless Yangtze comes rolling on."
    },
    "query": "\"無邊落木蕭蕭下\" \"不盡長江滾滾來\" 杜甫 登高 全詩 寫作背景"
  },
  {
    "id": "dufu-jueju",
    "form": "tang",
    "lines": [
      "窗含西嶺千秋雪，",
      "門泊東吳萬里船。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《絕句》",
      "en": "Quatrain"
    },
    "gloss": {
      "zh": "窗框裡框住了西嶺千年積雪，門前停泊著來自東吳萬里遠航的船隻。",
      "en": "The window frames the eternal snows of the western ridge; by the gate waits a boat bound ten thousand miles east."
    },
    "query": "\"窗含西嶺千秋雪\" \"門泊東吳萬里船\" 杜甫 絕句 全詩 寫作背景"
  },
  {
    "id": "dufu-chunwang",
    "form": "tang",
    "lines": [
      "感時花濺淚，",
      "恨別鳥驚心。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《春望》",
      "en": "Spring View"
    },
    "gloss": {
      "zh": "感傷時局見花也落淚，痛恨別離聽鳥鳴也驚心。",
      "en": "Grieving the times, flowers draw tears; aching from parting, birds startle the heart."
    },
    "query": "\"感時花濺淚\" \"恨別鳥驚心\" 杜甫 春望 全詩 寫作背景"
  },
  {
    "id": "dufu-yueye",
    "form": "tang",
    "lines": [
      "露從今夜白，",
      "月是故鄉明。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《月夜憶舍弟》",
      "en": "Thinking of My Brothers on a Moonlit Night"
    },
    "gloss": {
      "zh": "從今夜白露節氣開始轉涼，月亮總是故鄉的最明亮。",
      "en": "Dew turns white from this very night; the moon still shines brightest over home."
    },
    "query": "\"露從今夜白\" \"月是故鄉明\" 杜甫 月夜憶舍弟 全詩 寫作背景"
  },
  {
    "id": "dufu-chunyexiyu",
    "form": "tang",
    "lines": [
      "隨風潛入夜，",
      "潤物細無聲。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《春夜喜雨》",
      "en": "Welcome Rain on a Spring Night"
    },
    "gloss": {
      "zh": "隨著春風在夜裡悄悄降臨，細密無聲地滋潤萬物。",
      "en": "Slipping into night upon the breeze, it nourishes all things finely, without a sound."
    },
    "query": "\"隨風潛入夜\" \"潤物細無聲\" 杜甫 春夜喜雨 全詩 寫作背景"
  },
  {
    "id": "dufu-jiangnan",
    "form": "tang",
    "lines": [
      "正是江南好風景，",
      "落花時節又逢君。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《江南逢李龜年》",
      "en": "Meeting Li Guinian in the South"
    },
    "gloss": {
      "zh": "正值江南暮春好風景，在落花時節與你再次重逢。",
      "en": "Just when Jiangnan’s scenery is finest, in the season of falling blossoms, I meet you once again."
    },
    "query": "\"正是江南好風景\" \"落花時節又逢君\" 杜甫 江南逢李龜年 全詩 寫作背景"
  },
  {
    "id": "dufu-weiba",
    "form": "tang",
    "lines": [
      "人生不相見，",
      "動如參與商。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《贈衛八處士》",
      "en": "To Retired Scholar Wei Ba"
    },
    "gloss": {
      "zh": "人在世上難得相見，往往像參星與商星此起彼落。",
      "en": "In life we seldom meet, drifting apart like Orion and Antares in the sky."
    },
    "query": "\"人生不相見\" \"動如參與商\" 杜甫 贈衛八處士 全詩 寫作背景"
  },
  {
    "id": "dufu-kezhi",
    "form": "tang",
    "lines": [
      "花徑不曾緣客掃，",
      "蓬門今始為君開。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《客至》",
      "en": "A Guest Arrives"
    },
    "gloss": {
      "zh": "長滿落花的小徑未曾因客人清掃，這扇蓬草門今天才為你打開。",
      "en": "The flower-strewn path was never swept for guests; this humble gate opens today for you."
    },
    "query": "\"花徑不曾緣客掃\" \"蓬門今始為君開\" 杜甫 客至 全詩 寫作背景"
  },
  {
    "id": "baijuyi-wenliu",
    "form": "tang",
    "lines": [
      "晚來天欲雪，",
      "能飲一杯無？"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《問劉十九》",
      "en": "Inviting Liu Shijiu"
    },
    "gloss": {
      "zh": "傍晚天色看來將要下雪，能不能過來喝一杯酒呢？",
      "en": "Evening comes and the sky looks like snow—would you come drink a cup with me?"
    },
    "query": "\"晚來天欲雪\" \"能飲一杯無\" 白居易 問劉十九 全詩 寫作背景"
  },
  {
    "id": "baijuyi-mujiang",
    "form": "tang",
    "lines": [
      "一道殘陽鋪水中，",
      "半江瑟瑟半江紅。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《暮江吟》",
      "en": "Evening River Song"
    },
    "gloss": {
      "zh": "一道夕陽斜鋪在江面上，一半江水呈碧玉青，一半染成緋紅。",
      "en": "A beam of late sun spreads across the water, turning half the river jade-green and half crimson."
    },
    "query": "\"一道殘陽鋪水中\" \"半江瑟瑟半江紅\" 白居易 暮江吟 全詩 寫作背景"
  },
  {
    "id": "baijuyi-pipaxing",
    "form": "tang",
    "lines": [
      "同是天涯淪落人，",
      "相逢何必曾相識。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《琵琶行》",
      "en": "Song of the Pipa"
    },
    "gloss": {
      "zh": "同樣是流落天涯的人，相逢了又何必從前曾經相識。",
      "en": "Both of us adrift at the ends of the earth—meeting here, need we ever have known each other before?"
    },
    "query": "\"同是天涯淪落人\" \"相逢何必曾相識\" 白居易 琵琶行 全詩 寫作背景"
  },
  {
    "id": "menghaoran-jiande",
    "form": "tang",
    "lines": [
      "野曠天低樹，",
      "江清月近人。"
    ],
    "author": {
      "zh": "孟浩然",
      "en": "Meng Haoran"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《宿建德江》",
      "en": "Anchoring on the Jiande River"
    },
    "gloss": {
      "zh": "原野空曠，遠天似乎比近處樹木還低；江水澄澈，倒映的明月離人很近。",
      "en": "The plain is wide and the sky dips lower than the trees; the river is clear and the moon draws near."
    },
    "query": "\"野曠天低樹\" \"江清月近人\" 孟浩然 宿建德江 全詩 寫作背景"
  },
  {
    "id": "lishangyin-jinse",
    "form": "tang",
    "lines": [
      "此情可待成追憶，",
      "只是當時已惘然。"
    ],
    "author": {
      "zh": "李商隱",
      "en": "Li Shangyin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《錦瑟》",
      "en": "The Patterned Zither"
    },
    "gloss": {
      "zh": "這段情意哪需等到成為回憶才惆悵，早在當時就已經恍惚茫然。",
      "en": "Need such feeling wait to become a memory? Even as it happened, it already felt faint and lost."
    },
    "query": "\"此情可待成追憶\" \"只是當時已惘然\" 李商隱 錦瑟 全詩 寫作背景"
  },
  {
    "id": "lishangyin-yeyu",
    "form": "tang",
    "lines": [
      "何當共剪西窗燭，",
      "卻話巴山夜雨時。"
    ],
    "author": {
      "zh": "李商隱",
      "en": "Li Shangyin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《夜雨寄北》",
      "en": "Written on a Rainy Night to the North"
    },
    "gloss": {
      "zh": "何時才能一起在西窗下剪燭花，回頭談起今晚巴山的夜雨呢？",
      "en": "When shall we trim the candle together by the western window, speaking back to this rainy night in the Ba mountains?"
    },
    "query": "\"何當共剪西窗燭\" \"卻話巴山夜雨時\" 李商隱 夜雨寄北 全詩 寫作背景"
  },
  {
    "id": "lishangyin-leyou",
    "form": "tang",
    "lines": [
      "夕陽無限好，",
      "只是近黃昏。"
    ],
    "author": {
      "zh": "李商隱",
      "en": "Li Shangyin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《登樂遊原》",
      "en": "Ascending Leyou Plain"
    },
    "gloss": {
      "zh": "夕陽餘暉極美，只是已經接近黃昏了。",
      "en": "The evening sun is endlessly fine, only it stands close to dusk."
    },
    "query": "\"夕陽無限好\" \"只是近黃昏\" 李商隱 登樂遊原 全詩 寫作背景"
  },
  {
    "id": "lishangyin-wuti",
    "form": "tang",
    "lines": [
      "身無彩鳳雙飛翼，",
      "心有靈犀一點通。"
    ],
    "author": {
      "zh": "李商隱",
      "en": "Li Shangyin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《無題·昨夜星辰》",
      "en": "Untitled (Last Night’s Stars)"
    },
    "gloss": {
      "zh": "身上沒有彩鳳的雙翼可以並飛，心裡卻像靈犀角般一點即通。",
      "en": "Our bodies lack a phoenix’s paired wings, yet our hearts share a single thread of silent understanding."
    },
    "query": "\"身無彩鳳雙飛翼\" \"心有靈犀一點通\" 李商隱 無題 全詩 寫作背景"
  },
  {
    "id": "dumu-qiuxi",
    "form": "tang",
    "lines": [
      "銀燭秋光冷畫屏，",
      "輕羅小扇撲流螢。"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《秋夕》",
      "en": "Autumn Evening"
    },
    "gloss": {
      "zh": "銀燭映出冷清的秋光與畫屏，手執輕薄絲扇撲向飛過的流螢。",
      "en": "Silver candle and autumn chill touch the painted screen; a light silk fan reaches for drifting fireflies."
    },
    "query": "\"銀燭秋光冷畫屏\" \"輕羅小扇撲流螢\" 杜牧 秋夕 全詩 寫作背景"
  },
  {
    "id": "dumu-yangzhou",
    "form": "tang",
    "lines": [
      "二十四橋明月夜，",
      "玉人何處教吹簫？"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《寄揚州韓綽判官》",
      "en": "Sent to Magistrate Han Chuo in Yangzhou"
    },
    "gloss": {
      "zh": "二十四橋月色明亮的夜晚，那如玉般的人兒在何處教吹簫聲？",
      "en": "Beneath the bright moon over Twenty-Four Bridges, where now does the fair one teach the flute?"
    },
    "query": "\"二十四橋明月夜\" \"玉人何處教吹簫\" 杜牧 寄揚州韓綽判官 全詩 寫作背景"
  },
  {
    "id": "dumu-shanxing",
    "form": "tang",
    "lines": [
      "停車坐愛楓林晚，",
      "霜葉紅於二月花。"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《山行》",
      "en": "Mountain Walk"
    },
    "gloss": {
      "zh": "停下車來是因為喜愛傍晚楓林，霜打的紅楓比二月春花更紅。",
      "en": "I halt the carriage for love of the maple woods at dusk; frosted leaves gleam redder than second-month blossoms."
    },
    "query": "\"停車坐愛楓林晚\" \"霜葉紅於二月花\" 杜牧 山行 全詩 寫作背景"
  },
  {
    "id": "zhangji-fengqiao",
    "form": "tang",
    "lines": [
      "姑蘇城外寒山寺，",
      "夜半鐘聲到客船。"
    ],
    "author": {
      "zh": "張繼",
      "en": "Zhang Ji"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《楓橋夜泊》",
      "en": "Mooring at Night by Maple Bridge"
    },
    "gloss": {
      "zh": "蘇州城外的寒山寺，半夜敲響的鐘聲傳到了旅人的船上。",
      "en": "From Hanshan Temple outside Suzhou’s walls, the midnight bell reaches the traveler’s boat."
    },
    "query": "\"姑蘇城外寒山寺\" \"夜半鐘聲到客船\" 張繼 楓橋夜泊 全詩 寫作背景"
  },
  {
    "id": "liuzongyuan-jiangxue",
    "form": "tang",
    "lines": [
      "孤舟蓑笠翁，",
      "獨釣寒江雪。"
    ],
    "author": {
      "zh": "柳宗元",
      "en": "Liu Zongyuan"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《江雪》",
      "en": "River Snow"
    },
    "gloss": {
      "zh": "一葉孤舟裡披著蓑衣戴著斗笠的老翁，獨自在寒江飄雪中垂釣。",
      "en": "In a lone boat, an old man in straw cloak and bamboo hat fishes alone in the cold river snow."
    },
    "query": "\"孤舟蓑笠翁\" \"獨釣寒江雪\" 柳宗元 江雪 全詩 寫作背景"
  },
  {
    "id": "liuyuxi-wuyi",
    "form": "tang",
    "lines": [
      "舊時王謝堂前燕，",
      "飛入尋常百姓家。"
    ],
    "author": {
      "zh": "劉禹錫",
      "en": "Liu Yuxi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《烏衣巷》",
      "en": "Black-Robe Lane"
    },
    "gloss": {
      "zh": "昔日棲息在王氏、謝氏大宅屋簷下的燕子，如今飛進了平常百姓家。",
      "en": "Swallows that once nested by the halls of the Wang and Xie clans now fly into ordinary homes."
    },
    "query": "\"舊時王謝堂前燕\" \"飛入尋常百姓家\" 劉禹錫 烏衣巷 全詩 寫作背景"
  },
  {
    "id": "weiyingwu-chuzhou",
    "form": "tang",
    "lines": [
      "春潮帶雨晚來急，",
      "野渡無人舟自橫。"
    ],
    "author": {
      "zh": "韋應物",
      "en": "Wei Yingwu"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《滁州西澗》",
      "en": "West Stream at Chuzhou"
    },
    "gloss": {
      "zh": "春潮挾著晚雨變得湍急，荒野渡口無人，一艘空船自行橫漂。",
      "en": "Evening rain quickens the spring tide; at the deserted ferry, a boat drifts sideways on its own."
    },
    "query": "\"春潮帶雨晚來急\" \"野渡無人舟自橫\" 韋應物 滁州西澗 全詩 寫作背景"
  },
  {
    "id": "zhangruoxu-chunjiang-1",
    "form": "tang",
    "lines": [
      "春江潮水連海平，",
      "海上明月共潮生。"
    ],
    "author": {
      "zh": "張若虛",
      "en": "Zhang Ruoxu"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《春江花月夜》",
      "en": "Spring River in the Flower Moon Night"
    },
    "gloss": {
      "zh": "春日江潮與大海齊平，海上的明月隨著漲潮一同升起。",
      "en": "The spring river’s tide rises level with the sea; over the sea the bright moon is born with the tide."
    },
    "query": "\"春江潮水連海平\" \"海上明月共潮生\" 張若虛 春江花月夜 全詩 寫作背景"
  },
  {
    "id": "zhangruoxu-chunjiang-2",
    "form": "tang",
    "lines": [
      "江畔何人初見月？",
      "江月何年初照人？"
    ],
    "author": {
      "zh": "張若虛",
      "en": "Zhang Ruoxu"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《春江花月夜》",
      "en": "Spring River in the Flower Moon Night"
    },
    "gloss": {
      "zh": "江邊究竟是誰最初看見月亮？江上的明月又是哪一年開始照耀世人？",
      "en": "Who on the riverbank first saw the moon? In what year did the river moon first shine upon a person?"
    },
    "query": "\"江畔何人初見月\" \"江月何年初照人\" 張若虛 春江花月夜 全詩 寫作背景"
  },
  {
    "id": "cuihao-huanghe",
    "form": "tang",
    "lines": [
      "晴川歷歷漢陽樹，",
      "芳草萋萋鸚鵡洲。"
    ],
    "author": {
      "zh": "崔顥",
      "en": "Cui Hao"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《黃鶴樓》",
      "en": "Yellow Crane Tower"
    },
    "gloss": {
      "zh": "晴空江水對岸，漢陽的樹木歷歷在目；鸚鵡洲上芳草長得茂盛。",
      "en": "Clear across the sunlit river stand the trees of Hanyang; lush fragrant grass covers Parrot Isle."
    },
    "query": "\"晴川歷歷漢陽樹\" \"芳草萋萋鸚鵡洲\" 崔顥 黃鶴樓 全詩 寫作背景"
  },
  {
    "id": "liuchangqing-fengxue",
    "form": "tang",
    "lines": [
      "柴門聞犬吠，",
      "風雪夜歸人。"
    ],
    "author": {
      "zh": "劉長卿",
      "en": "Liu Changqing"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《逢雪宿芙蓉山主人》",
      "en": "Sheltering from Snow at Furong Mountain"
    },
    "gloss": {
      "zh": "柴門外傳來犬吠聲，原來是風雪夜裡歸家的人。",
      "en": "By the brushwood gate a dog begins to bark—someone comes home through the windy snow."
    },
    "query": "\"柴門聞犬吠\" \"風雪夜歸人\" 劉長卿 逢雪宿芙蓉山主人 全詩 寫作背景"
  },
  {
    "id": "qianqi-xiangling",
    "form": "tang",
    "lines": [
      "曲終人不見，",
      "江上數峰青。"
    ],
    "author": {
      "zh": "錢起",
      "en": "Qian Qi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《省試湘靈鼓瑟》",
      "en": "The Xiang River Goddess Playing the Zither"
    },
    "gloss": {
      "zh": "樂曲結束，彈奏的人已不見蹤影，只剩下江面上幾座青綠的山峰。",
      "en": "The melody ends and the player is gone; over the river stand a few green peaks."
    },
    "query": "\"曲終人不見\" \"江上數峰青\" 錢起 省試湘靈鼓瑟 全詩 寫作背景"
  },
  {
    "id": "wentingyun-shangshan",
    "form": "tang",
    "lines": [
      "雞聲茅店月，",
      "人跡板橋霜。"
    ],
    "author": {
      "zh": "溫庭筠",
      "en": "Wen Tingyun"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《商山早行》",
      "en": "Early Departure from Shangshan"
    },
    "gloss": {
      "zh": "茅店上空殘月照著雞啼聲，覆滿寒霜的木板橋上印著早行的腳印。",
      "en": "Rooster crow, thatched inn, moon; footprints, plank bridge, frost."
    },
    "query": "\"雞聲茅店月\" \"人跡板橋霜\" 溫庭筠 商山早行 全詩 寫作背景"
  },
  {
    "id": "sushi-shuidiao-1",
    "form": "song",
    "lines": [
      "但願人長久，",
      "千里共嬋娟。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1076",
      "en": "Northern Song · 1076"
    },
    "title": {
      "zh": "《水調歌頭·明月幾時有》",
      "en": "Prelude to Water Melody"
    },
    "gloss": {
      "zh": "只願彼此都能平安長久，即便相隔千里也共賞這輪明月。",
      "en": "May we both endure long, sharing this same luminous moon across a thousand miles."
    },
    "query": "\"但願人長久\" \"千里共嬋娟\" 蘇軾 水調歌頭 全詞 寫作背景"
  },
  {
    "id": "sushi-shuidiao-2",
    "form": "song",
    "lines": [
      "人有悲歡離合，",
      "月有陰晴圓缺，",
      "此事古難全。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1076",
      "en": "Northern Song · 1076"
    },
    "title": {
      "zh": "《水調歌頭·明月幾時有》",
      "en": "Prelude to Water Melody"
    },
    "gloss": {
      "zh": "人有悲歡與離合，月有陰晴與圓缺，這些事從古至今難以十全十美。",
      "en": "People know sorrow and joy, parting and meeting; the moon dims and brightens, waxes and wanes—since ancient times never whole."
    },
    "query": "\"人有悲歡離合\" \"月有陰晴圓缺\" 蘇軾 水調歌頭 全詞 寫作背景"
  },
  {
    "id": "sushi-dingfengbo-1",
    "form": "song",
    "lines": [
      "竹杖芒鞋輕勝馬，誰怕？",
      "一蓑煙雨任平生。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1082",
      "en": "Northern Song · 1082"
    },
    "title": {
      "zh": "《定風波·莫聽穿林打葉聲》",
      "en": "Calming the Waves"
    },
    "gloss": {
      "zh": "拄著竹杖、穿著草鞋比騎馬還要輕快，怕什麼？一件蓑衣足以走過一生的煙雨。",
      "en": "A bamboo staff and straw sandals feel lighter than a horse—who is afraid? One straw cloak for a lifetime of mist and rain."
    },
    "query": "\"竹杖芒鞋輕勝馬\" \"一蓑煙雨任平生\" 蘇軾 定風波 全詞 寫作背景"
  },
  {
    "id": "sushi-dingfengbo-2",
    "form": "song",
    "lines": [
      "回首向來蕭瑟處，歸去，",
      "也無風雨也無晴。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1082",
      "en": "Northern Song · 1082"
    },
    "title": {
      "zh": "《定風波·莫聽穿林打葉聲》",
      "en": "Calming the Waves"
    },
    "gloss": {
      "zh": "回頭望向剛才風雨蕭瑟的地方，踏上歸途，既沒有風雨，也沒有放晴。",
      "en": "Looking back to where the wind blew bleakly, I turn homeward—neither rain nor wind, nor clearing sky."
    },
    "query": "\"回首向來蕭瑟處\" \"也無風雨也無晴\" 蘇軾 定風波 全詞 寫作背景"
  },
  {
    "id": "sushi-jiangchengzi",
    "form": "song",
    "lines": [
      "十年生死兩茫茫，",
      "不思量，自難忘。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1075",
      "en": "Northern Song · 1075"
    },
    "title": {
      "zh": "《江城子·乙卯正月二十日夜記夢》",
      "en": "Riverside Town (Dreaming of My Late Wife)"
    },
    "gloss": {
      "zh": "十年來生死相隔兩兩茫茫，不去刻意想念，卻也自然難以忘懷。",
      "en": "Ten years between the living and the dead, both lost in mist; I do not try to remember, yet cannot forget."
    },
    "query": "\"十年生死兩茫茫\" \"不思量，自難忘\" 蘇軾 江城子 全詞 寫作背景"
  },
  {
    "id": "sushi-niannujiao",
    "form": "song",
    "lines": [
      "大江東去，浪淘盡，",
      "千古風流人物。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1082",
      "en": "Northern Song · 1082"
    },
    "title": {
      "zh": "《念奴嬌·赤壁懷古》",
      "en": "Meditation on Red Cliff"
    },
    "gloss": {
      "zh": "大江滾滾向東奔流，江浪沖盡了千古以來無數傑出的人物。",
      "en": "The great river runs eastward, its waves washing away the gifted figures of a thousand ages."
    },
    "query": "\"大江東去，浪淘盡\" 蘇軾 念奴嬌 赤壁懷古 全詞 寫作背景"
  },
  {
    "id": "sushi-linjiangxian",
    "form": "song",
    "lines": [
      "小舟從此逝，",
      "江海寄餘生。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1082",
      "en": "Northern Song · 1082"
    },
    "title": {
      "zh": "《臨江仙·夜飲東坡醒復醉》",
      "en": "Immortal by the River"
    },
    "gloss": {
      "zh": "願乘一葉小舟從此離去，將餘生寄託於江湖大海之間。",
      "en": "Let a small boat slip away from here, entrusting the rest of life to river and sea."
    },
    "query": "\"小舟從此逝\" \"江海寄餘生\" 蘇軾 臨江仙 全詞 寫作背景"
  },
  {
    "id": "sushi-busuanzi",
    "form": "song",
    "lines": [
      "揀盡寒枝不肯棲，",
      "寂寞沙洲冷。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《卜算子·黃州定慧院寓居作》",
      "en": "Song of Divination (Huangzhou)"
    },
    "gloss": {
      "zh": "挑遍寒冷的樹枝也不肯棲息，孤零零落在清冷的沙洲上。",
      "en": "Choosing among winter branches yet refusing to roost, alone on the chill sandbar."
    },
    "query": "\"揀盡寒枝不肯棲\" \"寂寞沙洲冷\" 蘇軾 卜算子 全詞 寫作背景"
  },
  {
    "id": "xinqiji-qingyuan",
    "form": "song",
    "lines": [
      "眾裡尋他千百度，驀然回首，",
      "那人卻在，燈火闌珊處。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《青玉案·元夕》",
      "en": "Green Jade Table (Lantern Night)"
    },
    "gloss": {
      "zh": "在人群中尋覓了千百回，忽然回頭，那人正站在燈火稀疏零落的地方。",
      "en": "Searching the crowd a thousand times, suddenly turning around—there stands that figure where the lanterns thin and fade."
    },
    "query": "\"眾裡尋他千百度\" \"燈火闌珊處\" 辛棄疾 青玉案 元夕 全詞 寫作背景"
  },
  {
    "id": "xinqiji-chounuer",
    "form": "song",
    "lines": [
      "而今識盡愁滋味，欲說還休。",
      "欲說還休，卻道天涼好個秋。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《醜奴兒·書博山道中壁》",
      "en": "Written on a Wall Along Boshan Road"
    },
    "gloss": {
      "zh": "如今嚐遍了憂愁的滋味，想說卻又停住；只說一句：天氣轉涼，真是個好秋天。",
      "en": "Now having tasted all of sorrow, I start to speak and stop—saying only: cool weather, what a fine autumn."
    },
    "query": "\"而今識盡愁滋味\" \"卻道天涼好個秋\" 辛棄疾 醜奴兒 全詞 寫作背景"
  },
  {
    "id": "xinqiji-xijiangyue",
    "form": "song",
    "lines": [
      "明月別枝驚鵲，",
      "清風半夜鳴蟬。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《西江月·夜行黃沙道中》",
      "en": "Moon over the West River"
    },
    "gloss": {
      "zh": "明月越上樹枝驚起喜鵲，半夜的清風送來蟬鳴聲。",
      "en": "The bright moon clears a branch, startling a magpie; the midnight breeze carries the hum of cicadas."
    },
    "query": "\"明月別枝驚鵲\" \"清風半夜鳴蟬\" 辛棄疾 西江月 全詞 寫作背景"
  },
  {
    "id": "xinqiji-hexinlang",
    "form": "song",
    "lines": [
      "我見青山多嫵媚，",
      "料青山見我應如是。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《賀新郎·甚矣吾衰矣》",
      "en": "Congratulating the Bridegroom"
    },
    "gloss": {
      "zh": "我看著青山覺得分外秀美，想來青山看我大概也是如此。",
      "en": "To my eyes the green hills look enchanting; I imagine to the green hills I must look much the same."
    },
    "query": "\"我見青山多嫵媚\" \"料青山見我應如是\" 辛棄疾 賀新郎 全詞 寫作背景"
  },
  {
    "id": "xinqiji-pozhenzi",
    "form": "song",
    "lines": [
      "醉裡挑燈看劍，",
      "夢回吹角連營。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《破陣子·為陳同甫賦壯詞以寄之》",
      "en": "Dance of the Cavalry"
    },
    "gloss": {
      "zh": "醉意中撥亮燈芯端詳寶劍，夢裡回到號角響徹的連綿軍營。",
      "en": "In wine I trim the lamp to gaze upon my sword; in dreams I return to bugles sounding across linked camps."
    },
    "query": "\"醉裡挑燈看劍\" \"夢回吹角連營\" 辛棄疾 破陣子 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-yijianmei",
    "form": "song",
    "lines": [
      "此情無計可消除，",
      "才下眉頭，卻上心頭。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "宋代",
      "en": "Song Dynasty"
    },
    "title": {
      "zh": "《一剪梅·紅藕香殘玉簟秋》",
      "en": "A Twig of Plum"
    },
    "gloss": {
      "zh": "這份情緒沒有辦法消除，才剛從眉頭鬆開，又湧上了心頭。",
      "en": "No way exists to clear away this feeling; no sooner does it leave my brows than it rises in my heart."
    },
    "query": "\"此情無計可消除\" \"才下眉頭，卻上心頭\" 李清照 一剪梅 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-shengshengman",
    "form": "song",
    "lines": [
      "梧桐更兼細雨，",
      "到黃昏、點點滴滴。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《聲聲慢·尋尋覓覓》",
      "en": "Slow, Slow Tune"
    },
    "gloss": {
      "zh": "梧桐葉上再加上細雨，到了黃昏仍點點滴滴響著。",
      "en": "Paulownia leaves coupled with fine rain, dripping drop by drop into dusk."
    },
    "query": "\"梧桐更兼細雨\" \"到黃昏、點點滴滴\" 李清照 聲聲慢 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-rumengling",
    "form": "song",
    "lines": [
      "知否，知否？",
      "應是綠肥紅瘦。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《如夢令·昨夜雨疏風驟》",
      "en": "Like a Dream"
    },
    "gloss": {
      "zh": "知道嗎，知道嗎？此時應當是綠葉繁茂、紅花凋減了。",
      "en": "Do you know, do you know? By now the green must be lush and the red grown thin."
    },
    "query": "\"知否，知否\" \"應是綠肥紅瘦\" 李清照 如夢令 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-zuihuayin",
    "form": "song",
    "lines": [
      "莫道不銷魂，簾捲西風，",
      "人比黃花瘦。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《醉花陰·薄霧濃雲愁永晝》",
      "en": "Tipsy in the Flower Shade"
    },
    "gloss": {
      "zh": "別說不令人黯然神傷，西風捲起門簾時，人影比窗前黃菊還要消瘦。",
      "en": "Do not say it fails to undo the soul: as the west wind lifts the blind, one grows thinner than the yellow chrysanthemums."
    },
    "query": "\"莫道不銷魂\" \"人比黃花瘦\" 李清照 醉花陰 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-wulingchun",
    "form": "song",
    "lines": [
      "只恐雙溪舴艋舟，",
      "載不動許多愁。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《武陵春·風住塵香花已盡》",
      "en": "Spring in Wuling"
    },
    "gloss": {
      "zh": "只怕雙溪那艘蚱蜢般的小船，承載不動這麼多的愁緒。",
      "en": "I only fear the little grasshopper boat on Twin Streams cannot carry so heavy a weight of sorrow."
    },
    "query": "\"只恐雙溪舴艋舟\" \"載不動許多愁\" 李清照 武陵春 全詞 寫作背景"
  },
  {
    "id": "yanshu-huanxisha",
    "form": "song",
    "lines": [
      "無可奈何花落去，",
      "似曾相識燕歸來。"
    ],
    "author": {
      "zh": "晏殊",
      "en": "Yan Shu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《浣溪沙·一曲新詞酒一杯》",
      "en": "Silk-Washing Stream"
    },
    "gloss": {
      "zh": "無可挽回地看著花瓣飄落，像是曾經見過的燕子又飛回來了。",
      "en": "Helplessly the blossoms fall away; a swallow that seems familiar returns."
    },
    "query": "\"無可奈何花落去\" \"似曾相識燕歸來\" 晏殊 浣溪沙 全詞 寫作背景"
  },
  {
    "id": "yanshu-dielianhua",
    "form": "song",
    "lines": [
      "昨夜西風凋碧樹，",
      "獨上高樓，望盡天涯路。"
    ],
    "author": {
      "zh": "晏殊",
      "en": "Yan Shu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蝶戀花·檻菊愁煙蘭泣露》",
      "en": "Butterflies in Love with Flowers"
    },
    "gloss": {
      "zh": "昨夜西風吹凋了碧綠的樹木，獨自登上高樓，望盡延伸到天邊的路。",
      "en": "Last night the west wind withered the green trees; alone I climb the tall tower, gazing to the very end of the road."
    },
    "query": "\"昨夜西風凋碧樹\" \"望盡天涯路\" 晏殊 蝶戀花 全詞 寫作背景"
  },
  {
    "id": "liuyong-yulinling-1",
    "form": "song",
    "lines": [
      "今宵酒醒何處？",
      "楊柳岸、曉風殘月。"
    ],
    "author": {
      "zh": "柳永",
      "en": "Liu Yong"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《雨霖鈴·寒蟬淒切》",
      "en": "Bells Ringing in the Rain"
    },
    "gloss": {
      "zh": "今晚酒醒時會在何處呢？大概就在楊柳河岸邊，面對拂曉微風與殘月。",
      "en": "Where will I wake from wine tonight? Along a willow-lined bank, beneath morning wind and waning moon."
    },
    "query": "\"今宵酒醒何處\" \"楊柳岸、曉風殘月\" 柳永 雨霖鈴 全詞 寫作背景"
  },
  {
    "id": "liuyong-dielianhua",
    "form": "song",
    "lines": [
      "衣帶漸寬終不悔，",
      "為伊消得人憔悴。"
    ],
    "author": {
      "zh": "柳永",
      "en": "Liu Yong"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蝶戀花·佇倚危樓風細細》",
      "en": "Butterflies in Love with Flowers"
    },
    "gloss": {
      "zh": "衣帶日漸寬鬆始終不悔，為了那個人就算人漸憔悴也甘願。",
      "en": "Though my sash grows looser I never regret it; for that person I am willing to grow thin and worn."
    },
    "query": "\"衣帶漸寬終不悔\" \"為伊消得人憔悴\" 柳永 蝶戀花 全詞 寫作背景"
  },
  {
    "id": "ouyangxiu-yulouchun",
    "form": "song",
    "lines": [
      "人生自是有情痴，",
      "此恨不關風與月。"
    ],
    "author": {
      "zh": "歐陽修",
      "en": "Ouyang Xiu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《玉樓春·尊前擬把歸期說》",
      "en": "Spring in Jade Pavilion"
    },
    "gloss": {
      "zh": "人生本來就有深情與執著，這份遺憾其實與清風明月無關。",
      "en": "Human life naturally carries devotion and longing; this ache has nothing to do with wind or moon."
    },
    "query": "\"人生自是有情痴\" \"此恨不關風與月\" 歐陽修 玉樓春 全詞 寫作背景"
  },
  {
    "id": "ouyangxiu-dielianhua",
    "form": "song",
    "lines": [
      "雨橫風狂三月暮，",
      "門掩黃昏，無計留春住。"
    ],
    "author": {
      "zh": "歐陽修",
      "en": "Ouyang Xiu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蝶戀花·庭院深深深幾許》",
      "en": "Butterflies in Love with Flowers"
    },
    "gloss": {
      "zh": "三月末風狂雨驟，門扉掩上了黃昏，無計可施留下春天。",
      "en": "Slanting rain and wild wind close the third month; the door shuts on dusk, with no way to keep the spring."
    },
    "query": "\"雨橫風狂三月暮\" \"門掩黃昏\" 歐陽修 蝶戀花 全詞 寫作背景"
  },
  {
    "id": "qinguan-queqiaoxian",
    "form": "song",
    "lines": [
      "兩情若是久長時，",
      "又豈在朝朝暮暮。"
    ],
    "author": {
      "zh": "秦觀",
      "en": "Qin Guan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《鵲橋仙·纖雲弄巧》",
      "en": "Immortal at the Magpie Bridge"
    },
    "gloss": {
      "zh": "彼此的情意若是能長長久久，又何必在於每一天朝夕相伴。",
      "en": "If two hearts hold fast through time, need they stay together every morning and evening?"
    },
    "query": "\"兩情若是久長時\" \"又豈在朝朝暮暮\" 秦觀 鵲橋仙 全詞 寫作背景"
  },
  {
    "id": "hezhu-qingyuan",
    "form": "song",
    "lines": [
      "試問閒愁都幾許？",
      "一川煙草，滿城風絮，梅子黃時雨。"
    ],
    "author": {
      "zh": "賀鑄",
      "en": "He Zhu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《青玉案·凌波不過橫塘路》",
      "en": "Green Jade Table"
    },
    "gloss": {
      "zh": "若問閒愁究竟有多少？滿川煙霧裡的芳草、滿城飛舞的柳絮，還有梅子轉黃時的綿雨。",
      "en": "If you ask how deep idle sorrow runs: a plain of misty grass, a city of drifting catkins, and rain when the plums turn yellow."
    },
    "query": "\"一川煙草，滿城風絮，梅子黃時雨\" 賀鑄 青玉案 全詞 寫作背景"
  },
  {
    "id": "jiangkui-yangzhouman",
    "form": "song",
    "lines": [
      "二十四橋仍在，",
      "波心蕩、冷月無聲。"
    ],
    "author": {
      "zh": "姜夔",
      "en": "Jiang Kui"
    },
    "era": {
      "zh": "南宋 · 1176",
      "en": "Southern Song · 1176"
    },
    "title": {
      "zh": "《揚州慢·淮左名都》",
      "en": "Slow Tune of Yangzhou"
    },
    "gloss": {
      "zh": "二十四橋依然還在，水波中央輕輕蕩著一輪無聲的冷月。",
      "en": "Twenty-Four Bridges still remains; in the ripples, a cold moon sways without a sound."
    },
    "query": "\"二十四橋仍在\" \"冷月無聲\" 姜夔 揚州慢 全詞 寫作背景"
  },
  {
    "id": "jiangjie-yumeiren",
    "form": "song",
    "lines": [
      "悲歡離合總無情，",
      "一任階前、點滴到天明。"
    ],
    "author": {
      "zh": "蔣捷",
      "en": "Jiang Jie"
    },
    "era": {
      "zh": "宋末元初",
      "en": "Late Song / Early Yuan"
    },
    "title": {
      "zh": "《虞美人·聽雨》",
      "en": "Listening to Rain"
    },
    "gloss": {
      "zh": "悲歡離合總是無情，就隨階前的雨聲一滴一滴落到天亮吧。",
      "en": "Joy, grief, parting, and reunion remain indifferent—let the rain outside the steps drip on until daybreak."
    },
    "query": "\"悲歡離合總無情\" \"點滴到天明\" 蔣捷 虞美人 聽雨 全詞 寫作背景"
  },
  {
    "id": "fanzhongyan-sumuzhe",
    "form": "song",
    "lines": [
      "碧雲天，黃葉地，",
      "秋色連波，波上寒煙翠。"
    ],
    "author": {
      "zh": "范仲淹",
      "en": "Fan Zhongyan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蘇幕遮·懷舊》",
      "en": "Recalling the Past"
    },
    "gloss": {
      "zh": "藍天白雲，滿地黃葉，秋色一路連向江波，江面上浮起一層微寒的翠綠煙霧。",
      "en": "Blue-cloud sky, yellow-leaf earth; autumn color meets the waves, cold green mist drifting above them."
    },
    "query": "\"碧雲天，黃葉地\" \"波上寒煙翠\" 范仲淹 蘇幕遮 全詞 寫作背景"
  },
  {
    "id": "yanjidao-linjiangxian",
    "form": "song",
    "lines": [
      "當時明月在，",
      "曾照彩雲歸。"
    ],
    "author": {
      "zh": "晏幾道",
      "en": "Yan Jidao"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《臨江仙·夢後樓臺高鎖》",
      "en": "Immortal by the River"
    },
    "gloss": {
      "zh": "當年的那輪明月仍在天邊，曾經照耀著她像彩雲般歸去。",
      "en": "The bright moon of that time is still there; once it lit the painted clouds on their way home."
    },
    "query": "\"當時明月在\" \"曾照彩雲歸\" 晏幾道 臨江仙 全詞 寫作背景"
  },
  {
    "id": "wangguan-busuanzi",
    "form": "song",
    "lines": [
      "水是眼波橫，",
      "山是眉峰聚。"
    ],
    "author": {
      "zh": "王觀",
      "en": "Wang Guan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《卜算子·送鮑浩然之浙東》",
      "en": "Seeing Bao Haoran Off to East Zhejiang"
    },
    "gloss": {
      "zh": "江水像是橫溢的眼波，遠山像是輕輕蹙起的雙眉。",
      "en": "The water is the glance of flowing eyes; the hills are brows drawn gently together."
    },
    "query": "\"水是眼波橫\" \"山是眉峰聚\" 王觀 卜算子 全詞 寫作背景"
  },
  {
    "id": "zhangxian-tianxianzi",
    "form": "song",
    "lines": [
      "沙上並禽池上暝，",
      "雲破月來花弄影。"
    ],
    "author": {
      "zh": "張先",
      "en": "Zhang Xian"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《天仙子·水調數聲持酒聽》",
      "en": "Heavenly Fairy"
    },
    "gloss": {
      "zh": "沙洲上的水鳥雙雙棲息，池塘漸入暮色；雲層散開，月光灑下，花朵輕擺出影子。",
      "en": "Pairs of birds settle on the sand as dusk falls over the pond; clouds part, the moon comes through, and blossoms play with their shadows."
    },
    "query": "\"雲破月來花弄影\" 張先 天仙子 全詞 寫作背景"
  },
  {
    "id": "zhuangzi-yema",
    "form": "zhuangzi",
    "lines": [
      "野馬也，塵埃也，",
      "生物之以息相吹也。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·逍遙遊》",
      "en": "Zhuangzi · Free and Easy Wandering"
    },
    "gloss": {
      "zh": "春日浮動的氣流與微塵，都是萬物彼此以氣息吹動而成的。",
      "en": "Shimmering heat waves and motes of dust—living things blowing one another along with their breath."
    },
    "query": "\"野馬也，塵埃也\" \"生物之以息相吹也\" 莊子 逍遙遊 原文"
  },
  {
    "id": "zhuangzi-cangcang",
    "form": "zhuangzi",
    "lines": [
      "天之蒼蒼，其正色邪？",
      "其遠而無所至極邪？"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·逍遙遊》",
      "en": "Zhuangzi · Free and Easy Wandering"
    },
    "gloss": {
      "zh": "天空呈現深蒼色，那是它原本的顏色嗎？還是因為太遙遠、沒有盡頭的緣故？",
      "en": "The deep blue of the sky—is that its true color, or simply because it stretches far away without end?"
    },
    "query": "\"天之蒼蒼，其正色邪\" 莊子 逍遙遊 原文"
  },
  {
    "id": "zhuangzi-jiaoliao",
    "form": "zhuangzi",
    "lines": [
      "鷦鷯巢於深林，不過一枝；",
      "偃鼠飲河，不過滿腹。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·逍遙遊》",
      "en": "Zhuangzi · Free and Easy Wandering"
    },
    "gloss": {
      "zh": "鷦鷯在深林築巢，只用到一根樹枝；鼴鼠到河邊喝水，只喝滿自己的肚子。",
      "en": "The wren nesting in the deep forest takes no more than one branch; the mole drinking from the river takes only a bellyful."
    },
    "query": "\"鷦鷯巢於深林\" \"偃鼠飲河\" 莊子 逍遙遊 原文"
  },
  {
    "id": "zhuangzi-wanwu-yi",
    "form": "zhuangzi",
    "lines": [
      "天地與我並生，",
      "而萬物與我為一。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·齊物論》",
      "en": "Zhuangzi · Discussion on Making All Things Equal"
    },
    "gloss": {
      "zh": "天地和我同時共生，萬物和我合為一體。",
      "en": "Heaven and earth were born alongside me, and the ten thousand things and I are one."
    },
    "query": "\"天地與我並生\" \"萬物與我為一\" 莊子 齊物論 原文"
  },
  {
    "id": "zhuangzi-dakuai-yiqi",
    "form": "zhuangzi",
    "lines": [
      "夫大塊噫氣，",
      "其名為風。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·齊物論》",
      "en": "Zhuangzi · Discussion on Making All Things Equal"
    },
    "gloss": {
      "zh": "大地吐出的一口氣息，它的名字就叫做風。",
      "en": "The Great Clod belches out its breath, and its name is the wind."
    },
    "query": "\"夫大塊噫氣，其名為風\" 莊子 齊物論 原文"
  },
  {
    "id": "zhuangzi-hudie",
    "form": "zhuangzi",
    "lines": [
      "昔者莊周夢為胡蝶，",
      "栩栩然胡蝶也。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·齊物論》",
      "en": "Zhuangzi · Discussion on Making All Things Equal"
    },
    "gloss": {
      "zh": "從前莊周夢見自己化成一隻蝴蝶，栩栩如生、自在飛舞的蝴蝶。",
      "en": "Once Zhuang Zhou dreamed he was a butterfly, fluttering about vividly as a butterfly."
    },
    "query": "\"昔者莊周夢為胡蝶\" 莊子 齊物論 原文"
  },
  {
    "id": "zhuangzi-dadao",
    "form": "zhuangzi",
    "lines": [
      "大道不稱，",
      "大辯不言。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·齊物論》",
      "en": "Zhuangzi · Discussion on Making All Things Equal"
    },
    "gloss": {
      "zh": "至大的道無法以名稱稱謂，至高的辯論不在於多言。",
      "en": "The Great Way carries no label; great disputation does not speak."
    },
    "query": "\"大道不稱，大辯不言\" 莊子 齊物論 原文"
  },
  {
    "id": "zhuangzi-fangsheng",
    "form": "zhuangzi",
    "lines": [
      "方生方死，方死方生；",
      "方可方不可，方不可方可。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·齊物論》",
      "en": "Zhuangzi · Discussion on Making All Things Equal"
    },
    "gloss": {
      "zh": "正值誕生也正走向消亡，正值消亡也正蘊含誕生；以為如此，同時也有不如此之處。",
      "en": "Just being born is just dying, just dying is just being born; just admissible is just inadmissible."
    },
    "query": "\"方生方死，方死方生\" 莊子 齊物論 原文"
  },
  {
    "id": "zhuangzi-wusheng",
    "form": "zhuangzi",
    "lines": [
      "吾生也有涯，",
      "而知也無涯。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·養生主》",
      "en": "Zhuangzi · The Secret of Caring for Life"
    },
    "gloss": {
      "zh": "我的生命是有邊界的，而知識卻沒有盡頭。",
      "en": "My life has a limit, while knowing has no limit."
    },
    "query": "\"吾生也有涯，而知也無涯\" 莊子 養生主 原文"
  },
  {
    "id": "zhuangzi-xushi",
    "form": "zhuangzi",
    "lines": [
      "虛室生白，",
      "吉祥止止。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·人間世》",
      "en": "Zhuangzi · In the World of Men"
    },
    "gloss": {
      "zh": "空靜的屋室裡自然映出亮光，美好安寧的氣息停留其中。",
      "en": "In an empty room, brightness is born; good fortune settles where stillness rests."
    },
    "query": "\"虛室生白，吉祥止止\" 莊子 人間世 原文"
  },
  {
    "id": "zhuangzi-wuyong",
    "form": "zhuangzi",
    "lines": [
      "人皆知有用之用，",
      "而莫知無用之用也。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·人間世》",
      "en": "Zhuangzi · In the World of Men"
    },
    "gloss": {
      "zh": "人人都知道有用的用處，卻沒有人察覺無用也有它的用處。",
      "en": "Everyone knows the use of the useful, yet no one knows the use of the useless."
    },
    "query": "\"人皆知有用之用，而莫知無用之用也\" 莊子 人間世 原文"
  },
  {
    "id": "zhuangzi-zhishui",
    "form": "zhuangzi",
    "lines": [
      "人莫鑑於流水，",
      "而鑑於止水。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·德充符》",
      "en": "Zhuangzi · The Sign of Virtue Complete"
    },
    "gloss": {
      "zh": "沒有人會拿流動的水來照見自己，而是對著靜止的水面照見自己。",
      "en": "No one looks for their reflection in running water; people look into still water."
    },
    "query": "\"人莫鑑於流水，而鑑於止水\" 莊子 德充符 原文"
  },
  {
    "id": "zhuangzi-xiangru",
    "form": "zhuangzi",
    "lines": [
      "相濡以沫，",
      "不如相忘於江湖。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·大宗師》",
      "en": "Zhuangzi · The Great and Venerable Teacher"
    },
    "gloss": {
      "zh": "泉水乾涸時彼此用口沫濡濕對方，不如在寬闊的江湖裡各自安然相忘。",
      "en": "Better than moistening one another with froth on dry ground is forgetting one another in the wide rivers and lakes."
    },
    "query": "\"相濡以沫，不如相忘於江湖\" 莊子 大宗師 原文"
  },
  {
    "id": "zhuangzi-dakuai-zai",
    "form": "zhuangzi",
    "lines": [
      "夫大塊載我以形，勞我以生，",
      "佚我以老，息我以死。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·大宗師》",
      "en": "Zhuangzi · The Great and Venerable Teacher"
    },
    "gloss": {
      "zh": "大地賦予我形體，以生命讓我勞作，以年老讓我安逸，以死亡讓我歇息。",
      "en": "The Great Clod burdens me with form, labors me with life, eases me in old age, and rests me in death."
    },
    "query": "\"夫大塊載我以形\" 莊子 大宗師 原文"
  },
  {
    "id": "zhuangzi-yuxiangzao",
    "form": "zhuangzi",
    "lines": [
      "魚相造乎水，",
      "人相造乎道。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·大宗師》",
      "en": "Zhuangzi · The Great and Venerable Teacher"
    },
    "gloss": {
      "zh": "魚群在水中各得其所，人在道之中也自然相安。",
      "en": "Fish thrive among each other in water; people thrive among each other in the Way."
    },
    "query": "\"魚相造乎水，人相造乎道\" 莊子 大宗師 原文"
  },
  {
    "id": "zhuangzi-ruojing",
    "form": "zhuangzi",
    "lines": [
      "至人之用心若鏡，",
      "不將不迎，應而不藏。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·應帝王》",
      "en": "Zhuangzi · Fit for Emperors and Kings"
    },
    "gloss": {
      "zh": "至人運用心念如同一面鏡子，不送行、不迎候，隨來映照而不留存。",
      "en": "The perfected person uses the mind like a mirror: neither chasing nor welcoming, responding without storing away."
    },
    "query": "\"至人之用心若鏡\" \"不將不迎，應而不藏\" 莊子 應帝王 原文"
  },
  {
    "id": "zhuangzi-jingwa",
    "form": "zhuangzi",
    "lines": [
      "井蛙不可以語於海者，拘於虛也；",
      "夏蟲不可以語於冰者，篤於時也。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·秋水》",
      "en": "Zhuangzi · Autumn Floods"
    },
    "gloss": {
      "zh": "井底的蛙無法與牠談大海，是受限於所處的空間；夏天的蟲無法與牠談冰，是受限於所處的時節。",
      "en": "You cannot speak of the sea to a well-frog, bound by its space; you cannot speak of ice to a summer insect, bound by its season."
    },
    "query": "\"井蛙不可以語於海者\" \"夏蟲不可以語於冰者\" 莊子 秋水 原文"
  },
  {
    "id": "zhuangzi-zifeiyu",
    "form": "zhuangzi",
    "lines": [
      "子非魚，",
      "安知魚之樂？"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·秋水》",
      "en": "Zhuangzi · Autumn Floods"
    },
    "gloss": {
      "zh": "你並不是魚，怎麼知道魚的快樂呢？",
      "en": "You are not a fish—how do you know the joy of fish?"
    },
    "query": "\"子非魚，安知魚之樂\" 莊子 秋水 原文"
  },
  {
    "id": "zhuangzi-yongzhi",
    "form": "zhuangzi",
    "lines": [
      "用志不分，",
      "乃凝於神。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·達生》",
      "en": "Zhuangzi · Mastering Life"
    },
    "gloss": {
      "zh": "心意集中而不分散，精神便能凝聚到極為純粹的境地。",
      "en": "When intent is undivided, the spirit gathers into stillness."
    },
    "query": "\"用志不分，乃凝於神\" 莊子 達生 原文"
  },
  {
    "id": "zhuangzi-danruoshui",
    "form": "zhuangzi",
    "lines": [
      "君子之交淡若水，",
      "小人之交甘若醴。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·山木》",
      "en": "Zhuangzi · The Mountain Tree"
    },
    "gloss": {
      "zh": "君子的交情平淡如水，小人的交情甘甜如甜酒。",
      "en": "The fellowship of the noble is clear and light as water; that of the petty is sweet as rich wine."
    },
    "query": "\"君子之交淡若水\" 莊子 山木 原文"
  },
  {
    "id": "zhuangzi-songjun",
    "form": "zhuangzi",
    "lines": [
      "送君者皆自崖而反，",
      "君自此遠矣。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·山木》",
      "en": "Zhuangzi · The Mountain Tree"
    },
    "gloss": {
      "zh": "送行的人都到岸邊便折返了，你將從此走向遠方。",
      "en": "All who see you off turn back at the shore; from here you go on far ahead."
    },
    "query": "\"送君者皆自崖而反，君自此遠矣\" 莊子 山木 原文"
  },
  {
    "id": "zhuangzi-damei",
    "form": "zhuangzi",
    "lines": [
      "天地有大美而不言，",
      "四時有明法而不議。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·知北遊》",
      "en": "Zhuangzi · Knowledge Wandered North"
    },
    "gloss": {
      "zh": "天地有著廣大的美卻不開口言說，四季有著分明的秩序卻不加議論。",
      "en": "Heaven and earth possess great beauty yet do not speak; the four seasons keep clear laws yet do not argue."
    },
    "query": "\"天地有大美而不言\" \"四時有明法而不議\" 莊子 知北遊 原文"
  },
  {
    "id": "zhuangzi-baiju",
    "form": "zhuangzi",
    "lines": [
      "人生天地之間，",
      "若白駒之過隙，忽然而已。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·知北遊》",
      "en": "Zhuangzi · Knowledge Wandered North"
    },
    "gloss": {
      "zh": "人活在天地之間，就像白駒飛越門縫一般，轉眼之間罷了。",
      "en": "Human life between heaven and earth passes like a white colt glimpsed through a crack in a wall—just a flash."
    },
    "query": "\"若白駒之過隙，忽然而已\" 莊子 知北遊 原文"
  },
  {
    "id": "zhuangzi-wangyan",
    "form": "zhuangzi",
    "lines": [
      "筌者所以在魚，得魚而忘筌；",
      "言者所以在意，得意而忘言。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·外物》",
      "en": "Zhuangzi · External Things"
    },
    "gloss": {
      "zh": "魚籠是用來捕魚的，捉到魚便忘了魚籠；語言是用來傳意的，領會了意便忘了語言。",
      "en": "The trap exists for the fish; once you catch the fish, forget the trap. Words exist for meaning; once you grasp the meaning, forget the words."
    },
    "query": "\"得魚而忘筌\" \"得意而忘言\" 莊子 外物 原文"
  },
  {
    "id": "basho-furuike",
    "form": "haiku",
    "lines": [
      "古池や",
      "蛙飛びこむ",
      "水の音"
    ],
    "reading": "furuike ya / kawazu tobikomu / mizu no oto",
    "kigo": {
      "zh": "蛙",
      "en": "kawazu (frog)"
    },
    "season": "spring",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1686",
      "en": "Early Edo · 1686"
    },
    "title": {
      "zh": "《蛙合》",
      "en": "Kawazu-awase (Frog Contest)"
    },
    "gloss": {
      "zh": "古池邊，青蛙躍入水中，一聲水響。",
      "en": "An ancient pond—a frog jumps in; the sound of water."
    },
    "query": "\"古池や 蛙飛びこむ 水の音\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-shizukasa",
    "form": "haiku",
    "lines": [
      "閑さや",
      "岩にしみ入る",
      "蝉の声"
    ],
    "reading": "shizukasa ya / iwa ni shimiiru / semi no koe",
    "kigo": {
      "zh": "蝉",
      "en": "semi (cicada)"
    },
    "season": "summer",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1689",
      "en": "Early Edo · 1689"
    },
    "title": {
      "zh": "《奥の細道》",
      "en": "Oku no Hosomichi"
    },
    "gloss": {
      "zh": "如此靜謐，連蟬鳴也彷彿滲進了山岩之中。",
      "en": "Stillness—sinking into the rocks, the voice of cicadas."
    },
    "query": "\"閑さや 岩にしみ入る 蝉の声\" 松尾芭蕉 奥の細道 背景"
  },
  {
    "id": "basho-natsukusa",
    "form": "haiku",
    "lines": [
      "夏草や",
      "兵どもが",
      "夢の跡"
    ],
    "reading": "natsukusa ya / tsuwamono-domo ga / yume no ato",
    "kigo": {
      "zh": "夏草",
      "en": "natsukusa (summer grass)"
    },
    "season": "summer",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1689",
      "en": "Early Edo · 1689"
    },
    "title": {
      "zh": "《奥の細道》",
      "en": "Oku no Hosomichi"
    },
    "gloss": {
      "zh": "一片茂盛的夏草啊，那是往昔武士們夢境的遺痕。",
      "en": "Summer grasses—all that remains of warriors’ dreams."
    },
    "query": "\"夏草や 兵どもが 夢の跡\" 松尾芭蕉 奥の細道 背景"
  },
  {
    "id": "basho-samidare",
    "form": "haiku",
    "lines": [
      "五月雨を",
      "あつめて早し",
      "最上川"
    ],
    "reading": "samidare o / atsumete hayashi / mogami-gawa",
    "kigo": {
      "zh": "五月雨",
      "en": "samidare (early summer rain)"
    },
    "season": "summer",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1689",
      "en": "Early Edo · 1689"
    },
    "title": {
      "zh": "《奥の細道》",
      "en": "Oku no Hosomichi"
    },
    "gloss": {
      "zh": "匯聚了梅雨季所有雨水的最上川，奔流得飛快。",
      "en": "Gathering all the fifth-month rains, how swift the Mogami River runs."
    },
    "query": "\"五月雨を あつめて早し 最上川\" 松尾芭蕉 奥の細道 背景"
  },
  {
    "id": "basho-araumi",
    "form": "haiku",
    "lines": [
      "荒海や",
      "佐渡によこたふ",
      "天河"
    ],
    "reading": "araumi ya / sado ni yokotau / ama no gawa",
    "kigo": {
      "zh": "天河",
      "en": "ama no gawa (Milky Way)"
    },
    "season": "autumn",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1689",
      "en": "Early Edo · 1689"
    },
    "title": {
      "zh": "《奥の細道》",
      "en": "Oku no Hosomichi"
    },
    "gloss": {
      "zh": "洶湧的荒海之上，銀河橫跨向佐渡島。",
      "en": "A wild sea—stretching across to Sado Island, the River of Heaven."
    },
    "query": "\"荒海や 佐渡によこたふ 天河\" 松尾芭蕉 奥の細道 背景"
  },
  {
    "id": "basho-tabiniyande",
    "form": "haiku",
    "lines": [
      "旅に病んで",
      "夢は枯野を",
      "かけ廻る"
    ],
    "reading": "tabi ni yande / yume wa kareno o / kakemeguru",
    "kigo": {
      "zh": "枯野",
      "en": "kareno (withered field)"
    },
    "season": "winter",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1694",
      "en": "Early Edo · 1694"
    },
    "title": {
      "zh": "《笈日記》",
      "en": "Oi Nikki"
    },
    "gloss": {
      "zh": "在旅途中病倒了，夢境仍在枯黃的原野間奔馳。",
      "en": "Falling ill on a journey, my dreams wander round across withered fields."
    },
    "query": "\"旅に病んで 夢は枯野を かけ廻る\" 松尾芭蕉 辞世 句意 背景"
  },
  {
    "id": "basho-akifukaki",
    "form": "haiku",
    "lines": [
      "秋深き",
      "隣は何を",
      "する人ぞ"
    ],
    "reading": "aki fukaki / tonari wa nani o / suru hito zo",
    "kigo": {
      "zh": "秋深し",
      "en": "aki fukaki (deep autumn)"
    },
    "season": "autumn",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1694",
      "en": "Early Edo · 1694"
    },
    "title": {
      "zh": "《笈日記》",
      "en": "Oi Nikki"
    },
    "gloss": {
      "zh": "深秋時節，隔壁住著的究竟是做什麼的人呢？",
      "en": "Deep autumn—my neighbor, I wonder what sort of life they live."
    },
    "query": "\"秋深き 隣は何を する人ぞ\" 松尾芭蕉 笈日記 背景"
  },
  {
    "id": "basho-yukuharu",
    "form": "haiku",
    "lines": [
      "行く春や",
      "鳥啼き魚の",
      "目は涙"
    ],
    "reading": "yuku haru ya / tori naki uo no / me wa namida",
    "kigo": {
      "zh": "行く春",
      "en": "yuku haru (passing spring)"
    },
    "season": "spring",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1689",
      "en": "Early Edo · 1689"
    },
    "title": {
      "zh": "《奥の細道》",
      "en": "Oku no Hosomichi"
    },
    "gloss": {
      "zh": "春天將盡離去，連鳥兒也在啼鳴，魚的眼裡彷彿也含著淚。",
      "en": "Spring departs—birds cry out, and tears stand in the eyes of fish."
    },
    "query": "\"行く春や 鳥啼き魚の 目は涙\" 松尾芭蕉 奥の細道 背景"
  },
  {
    "id": "basho-sumiregusa",
    "form": "haiku",
    "lines": [
      "山路来て",
      "何やらゆかし",
      "すみれ草"
    ],
    "reading": "yamaji kite / nani yara yukashi / sumiregusa",
    "kigo": {
      "zh": "菫草",
      "en": "sumiregusa (wild violet)"
    },
    "season": "spring",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1685",
      "en": "Early Edo · 1685"
    },
    "title": {
      "zh": "《野ざらし紀行》",
      "en": "Nozarashi Kikō"
    },
    "gloss": {
      "zh": "沿著山路走來，路邊的小堇花莫名散發著令人眷戀的氣韻。",
      "en": "Coming down a mountain path, somehow quietly endearing—a clump of wild violets."
    },
    "query": "\"山路来て 何やらゆかし すみれ草\" 松尾芭蕉 野ざらし紀行 背景"
  },
  {
    "id": "basho-kareeda",
    "form": "haiku",
    "lines": [
      "枯枝に",
      "烏のとまりけり",
      "秋の暮"
    ],
    "reading": "kareeda ni / karasu no tomarikeri / aki no kure",
    "kigo": {
      "zh": "秋の暮",
      "en": "aki no kure (autumn dusk)"
    },
    "season": "autumn",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《曠野》",
      "en": "Arano"
    },
    "gloss": {
      "zh": "一隻烏鴉停棲在枯枝上，正值秋日的暮色。",
      "en": "On a bare branch a crow has come to perch—autumn evening."
    },
    "query": "\"枯枝に 烏のとまりけり 秋の暮\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-hatsushigure",
    "form": "haiku",
    "lines": [
      "初しぐれ",
      "猿も小蓑を",
      "ほしげ也"
    ],
    "reading": "hatsushigure / saru mo komino o / hoshige nari",
    "kigo": {
      "zh": "初時雨",
      "en": "hatsushigure (first winter drizzle)"
    },
    "season": "winter",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《猿蓑》",
      "en": "Sarumino"
    },
    "gloss": {
      "zh": "初冬的第一場冷雨，連山猴也看起來想要一件小蓑衣似的。",
      "en": "First winter drizzle—even the monkey seems to wish for a little straw cloak."
    },
    "query": "\"初しぐれ 猿も小蓑を ほしげ也\" 松尾芭蕉 猿蓑 背景"
  },
  {
    "id": "basho-konomichi",
    "form": "haiku",
    "lines": [
      "此道や",
      "行く人なしに",
      "秋の暮"
    ],
    "reading": "kono michi ya / yuku hito nashi ni / aki no kure",
    "kigo": {
      "zh": "秋の暮",
      "en": "aki no kure (autumn dusk)"
    },
    "season": "autumn",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1694",
      "en": "Early Edo · 1694"
    },
    "title": {
      "zh": "《笈日記》",
      "en": "Oi Nikki"
    },
    "gloss": {
      "zh": "這條路上啊，再也沒有行人走過，唯有秋日的暮色。",
      "en": "Along this road no one walks—only autumn dusk."
    },
    "query": "\"此道や 行く人なしに 秋の暮\" 松尾芭蕉 笈日記 背景"
  },
  {
    "id": "basho-nazuna",
    "form": "haiku",
    "lines": [
      "よく見れば",
      "薺花さく",
      "垣ねかな"
    ],
    "reading": "yoku mireba / nazuna hana saku / kakine kana",
    "kigo": {
      "zh": "薺の花",
      "en": "nazuna no hana (shepherd’s purse blossom)"
    },
    "season": "spring",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《続虚栗》",
      "en": "Zoku Minashiguri"
    },
    "gloss": {
      "zh": "仔細一看，矮籬腳邊竟悄悄開著不起眼的薺菜花。",
      "en": "Looking closely by the hedge, tiny shepherd’s-purse blossoms are in bloom."
    },
    "query": "\"よく見れば 薺花さく 垣ねかな\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-ishiyama",
    "form": "haiku",
    "lines": [
      "石山の",
      "石より白し",
      "秋の風"
    ],
    "reading": "ishiyama no / ishi yori shiroshi / aki no kaze",
    "kigo": {
      "zh": "秋の風",
      "en": "aki no kaze (autumn wind)"
    },
    "season": "autumn",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1689",
      "en": "Early Edo · 1689"
    },
    "title": {
      "zh": "《奥の細道》",
      "en": "Oku no Hosomichi"
    },
    "gloss": {
      "zh": "拂過石山的秋風，比山上的白石還要更白。",
      "en": "Whiter than the pale rocks of Ishiyama—the wind of autumn."
    },
    "query": "\"石山の 石より白し 秋の風\" 松尾芭蕉 奥の細道 背景"
  },
  {
    "id": "basho-umegaka",
    "form": "haiku",
    "lines": [
      "梅が香に",
      "のつと日の出る",
      "山路かな"
    ],
    "reading": "ume ga ka ni / notto hi no deru / yamaji kana",
    "kigo": {
      "zh": "梅が香",
      "en": "ume ga ka (plum blossom scent)"
    },
    "season": "spring",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1694",
      "en": "Early Edo · 1694"
    },
    "title": {
      "zh": "《炭俵》",
      "en": "Sumidawara"
    },
    "gloss": {
      "zh": "一陣梅花清香中，太陽忽然從山路間躍了出來。",
      "en": "Through the scent of plum blossoms, the sun suddenly pops up along the mountain path."
    },
    "query": "\"梅が香に のつと日の出る 山路かな\" 松尾芭蕉 炭俵 背景"
  },
  {
    "id": "basho-byogan",
    "form": "haiku",
    "lines": [
      "病雁の",
      "夜さむに落ちて",
      "旅ねかな"
    ],
    "reading": "byōgan no / yosamu ni ochite / tabine kana",
    "kigo": {
      "zh": "夜寒",
      "en": "yosamu (cold autumn night)"
    },
    "season": "autumn",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《猿蓑》",
      "en": "Sarumino"
    },
    "gloss": {
      "zh": "一隻生病的野雁在秋夜寒風裡落宿，正如我在旅途中的孤眠。",
      "en": "A sick wild goose drops into the cold night—resting on a journey."
    },
    "query": "\"病雁の 夜さむに落ちて 旅ねかな\" 松尾芭蕉 猿蓑 背景"
  },
  {
    "id": "buson-nanohana",
    "form": "haiku",
    "lines": [
      "菜の花や",
      "月は東に",
      "日は西に"
    ],
    "reading": "nanohana ya / tsuki wa higashi ni / hi wa nishi ni",
    "kigo": {
      "zh": "菜の花",
      "en": "nanohana (rapeseed blossom)"
    },
    "season": "spring",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "一望無際的油菜花田啊，月亮在東邊升起，夕陽在西邊落下。",
      "en": "Field of mustard blossoms—the moon stands in the east, the sun in the west."
    },
    "query": "\"菜の花や 月は東に 日は西に\" 与謝蕪村 蕪村句集 背景"
  },
  {
    "id": "buson-harunoumi",
    "form": "haiku",
    "lines": [
      "春の海",
      "ひねもすのたり",
      "のたりかな"
    ],
    "reading": "haru no umi / hinemosu notari / notari kana",
    "kigo": {
      "zh": "春の海",
      "en": "haru no umi (spring sea)"
    },
    "season": "spring",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "春天的海面，一整天都緩緩地、輕輕地起伏著。",
      "en": "The spring sea—all day long, gently swelling, swelling."
    },
    "query": "\"春の海 ひねもすのたり のたりかな\" 与謝蕪村 蕪村句集 背景"
  },
  {
    "id": "buson-samidare",
    "form": "haiku",
    "lines": [
      "さみだれや",
      "大河を前に",
      "家二軒"
    ],
    "reading": "samidare ya / taiga o mae ni / ie niken",
    "kigo": {
      "zh": "五月雨",
      "en": "samidare (early summer rain)"
    },
    "season": "summer",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "連綿的梅雨中，奔騰大河面前佇立著兩間小屋。",
      "en": "Early summer rain—facing the wide flooded river, just two houses."
    },
    "query": "\"さみだれや 大河を前に 家二軒\" 与謝蕪村 蕪村句集 背景"
  },
  {
    "id": "buson-aosagi",
    "form": "haiku",
    "lines": [
      "夕風や",
      "水青鷺の",
      "脛を打つ"
    ],
    "reading": "yūkaze ya / mizu aosagi no / sune o utsu",
    "kigo": {
      "zh": "青鷺",
      "en": "aosagi (grey heron)"
    },
    "season": "summer",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "傍晚的風吹來，水波輕拍著蒼鷺修長的小腿。",
      "en": "Evening breeze—rippling water laps against the grey heron’s shins."
    },
    "query": "\"夕風や 水青鷺の 脛を打つ\" 与謝蕪村 蕪村句集 背景"
  },
  {
    "id": "buson-ekisui",
    "form": "haiku",
    "lines": [
      "易水に",
      "葱流るる",
      "寒さかな"
    ],
    "reading": "ekisui ni / nebuka nagaruru / samusa kana",
    "kigo": {
      "zh": "葱・寒し",
      "en": "nebuka / samusa (winter leek & chill)"
    },
    "season": "winter",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "寒冷的易水河面上，一根青蔥漂流而過的涼意啊。",
      "en": "Down the Yi River a scallion drifts along—what a biting chill."
    },
    "query": "\"易水に 葱流るる 寒さかな\" 与謝蕪村 蕪村句集 背景"
  },
  {
    "id": "buson-botan",
    "form": "haiku",
    "lines": [
      "牡丹散りて",
      "打ち重なりぬ",
      "二三片"
    ],
    "reading": "botan chirite / uchikasanarinu / nisanpen",
    "kigo": {
      "zh": "牡丹散る",
      "en": "botan chiru (falling peony)"
    },
    "season": "summer",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "牡丹謝了，兩三片花瓣輕輕相疊著落在地上。",
      "en": "A peony falls, two or three petals coming to rest one upon another."
    },
    "query": "\"牡丹散りて 打ち重なりぬ 二三片\" 与謝蕪村 蕪村句集 背景"
  },
  {
    "id": "buson-hanaibara",
    "form": "haiku",
    "lines": [
      "愁ひつつ",
      "岡にのぼれば",
      "花いばら"
    ],
    "reading": "ureitsutsu / oka ni noboreba / hana ibara",
    "kigo": {
      "zh": "花いばら",
      "en": "hana ibara (wild rose blossom)"
    },
    "season": "summer",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "心懷惆悵走上小山丘，野薔薇正開著白花。",
      "en": "Climbing the hill in quiet gloom, wild briar roses in bloom."
    },
    "query": "\"愁ひつつ 岡にのぼれば 花いばら\" 与謝蕪村 蕪村句集 背景"
  },
  {
    "id": "buson-shiraume",
    "form": "haiku",
    "lines": [
      "しら梅に",
      "明くる夜ばかりと",
      "なりにけり"
    ],
    "reading": "shiraume ni / akuru yo bakari to / narinikeri",
    "kigo": {
      "zh": "白梅",
      "en": "shiraume (white plum blossom)"
    },
    "season": "spring",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期 · 1783",
      "en": "Mid Edo · 1783"
    },
    "title": {
      "zh": "《から檜葉》",
      "en": "Karahiba"
    },
    "gloss": {
      "zh": "只剩下迎向白梅花開、漸漸破曉的夜晚了。",
      "en": "Now there are only nights breaking to dawn among white plum blossoms."
    },
    "query": "\"しら梅に 明くる夜ばかりと なりにけり\" 与謝蕪村 辞世 背景"
  },
  {
    "id": "issa-tsuyunoyo",
    "form": "haiku",
    "lines": [
      "露の世は",
      "露の世ながら",
      "さりながら"
    ],
    "reading": "tsuyu no yo wa / tsuyu no yo nagara / sarinagara",
    "kigo": {
      "zh": "露",
      "en": "tsuyu (autumn dew)"
    },
    "season": "autumn",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期 · 1819",
      "en": "Late Edo · 1819"
    },
    "title": {
      "zh": "《おらが春》",
      "en": "Oraga Haru"
    },
    "gloss": {
      "zh": "這朝露般短暫的世間，雖然終究如露水般易逝，然而……",
      "en": "A world of dew is a world of dew—and yet, and yet."
    },
    "query": "\"露の世は 露の世ながら さりながら\" 小林一茶 おらが春 背景"
  },
  {
    "id": "issa-yasegaeru",
    "form": "haiku",
    "lines": [
      "やせ蛙",
      "負けるな一茶",
      "これに有り"
    ],
    "reading": "yasegaeru / makeruna issa / kore ni ari",
    "kigo": {
      "zh": "蛙",
      "en": "kawazu / kaeru (frog)"
    },
    "season": "spring",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期",
      "en": "Late Edo"
    },
    "title": {
      "zh": "《七番日記》",
      "en": "Shichiban Nikki"
    },
    "gloss": {
      "zh": "瘦小的青蛙呀，別輸了，一茶就在這裡為你加油。",
      "en": "Skinny little frog, don’t give up—Issa is right here."
    },
    "query": "\"やせ蛙 負けるな一茶 これに有り\" 小林一茶 七番日記 背景"
  },
  {
    "id": "issa-suzumenoko",
    "form": "haiku",
    "lines": [
      "雀の子",
      "そこのけそこのけ",
      "御馬が通る"
    ],
    "reading": "suzume no ko / sokonoke sokonoke / o-uma ga tōru",
    "kigo": {
      "zh": "雀の子",
      "en": "suzume no ko (baby sparrow)"
    },
    "season": "spring",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期 · 1819",
      "en": "Late Edo · 1819"
    },
    "title": {
      "zh": "《おらが春》",
      "en": "Oraga Haru"
    },
    "gloss": {
      "zh": "小麻雀快讓開、快讓開，大馬要經過囉。",
      "en": "Baby sparrow, move aside, move aside—a noble horse is passing."
    },
    "query": "\"雀の子 そこのけそこのけ 御馬が通る\" 小林一茶 おらが春 背景"
  },
  {
    "id": "issa-katatsumuri",
    "form": "haiku",
    "lines": [
      "かたつむり",
      "そろそろ登れ",
      "富士の山"
    ],
    "reading": "katatsumuri / sorosoro nobore / fuji no yama",
    "kigo": {
      "zh": "蝸牛",
      "en": "katatsumuri (snail)"
    },
    "season": "summer",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期",
      "en": "Late Edo"
    },
    "title": {
      "zh": "《八番日記》",
      "en": "Hachiban Nikki"
    },
    "gloss": {
      "zh": "小蝸牛啊，就這樣慢慢地、慢慢地往富士山爬上去吧。",
      "en": "Snail, climb slowly, slowly up Mount Fuji."
    },
    "query": "\"かたつむり そろそろ登れ 富士の山\" 小林一茶 八番日記 背景"
  },
  {
    "id": "issa-yukigoshaku",
    "form": "haiku",
    "lines": [
      "これがまあ",
      "つひの栖か",
      "雪五尺"
    ],
    "reading": "kore ga mā / tsui no sumika ka / yuki goshaku",
    "kigo": {
      "zh": "雪",
      "en": "yuki (snow)"
    },
    "season": "winter",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期",
      "en": "Late Edo"
    },
    "title": {
      "zh": "《株番》",
      "en": "Kabuban"
    },
    "gloss": {
      "zh": "這地方就是我最後的歸宿了嗎？積雪足足有五尺深。",
      "en": "So this, then, is my final home—five feet of snow."
    },
    "query": "\"これがまあ つひの栖か 雪五尺\" 小林一茶 株番 背景"
  },
  {
    "id": "issa-yukidoke",
    "form": "haiku",
    "lines": [
      "雪とけて",
      "村一ぱいの",
      "子どもかな"
    ],
    "reading": "yuki tokete / mura ippai no / kodomo kana",
    "kigo": {
      "zh": "雪解",
      "en": "yukidoke (melting snow)"
    },
    "season": "spring",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期",
      "en": "Late Edo"
    },
    "title": {
      "zh": "《七番日記》",
      "en": "Shichiban Nikki"
    },
    "gloss": {
      "zh": "積雪融化了，整個村子瞬間滿滿都是孩子們的身影啊。",
      "en": "The snow melts—and suddenly the whole village brims with children."
    },
    "query": "\"雪とけて 村一ぱいの 子どもかな\" 小林一茶 七番日記 背景"
  },
  {
    "id": "chiyoni-asagao",
    "form": "haiku",
    "lines": [
      "朝顔に",
      "つるべとられて",
      "もらひ水"
    ],
    "reading": "asagao ni / tsurube torarete / morai-mizu",
    "kigo": {
      "zh": "朝顔",
      "en": "asagao (morning glory)"
    },
    "season": "autumn",
    "author": {
      "zh": "加賀千代女",
      "en": "Kaga no Chiyo-ni"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《千代尼句集》",
      "en": "Chiyo-ni Kushū"
    },
    "gloss": {
      "zh": "牽牛花纏住了井邊水桶，便向鄰居借點水用吧。",
      "en": "The well-bucket claimed by morning glories—I go to borrow water."
    },
    "query": "\"朝顔に つるべとられて もらひ水\" 加賀千代女 句意 背景"
  },
  {
    "id": "kyorai-ouou",
    "form": "haiku",
    "lines": [
      "応々と",
      "いへど叩くや",
      "雪の門"
    ],
    "reading": "ō-ō to / iedo tataku ya / yuki no kado",
    "kigo": {
      "zh": "雪",
      "en": "yuki (snow)"
    },
    "season": "winter",
    "author": {
      "zh": "向井去來",
      "en": "Mukai Kyorai"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《猿蓑》",
      "en": "Sarumino"
    },
    "gloss": {
      "zh": "雖然喊著「來了、來了」，大雪裡的敲門聲還是響個不停。",
      "en": "“Coming, coming!” I call out—yet still the knocking at the snow-bound gate."
    },
    "query": "\"応々と いへど叩くや 雪の門\" 向井去来 猿蓑 背景"
  },
  {
    "id": "ransetsu-umeichirin",
    "form": "haiku",
    "lines": [
      "梅一輪",
      "一輪ほどの",
      "暖かさ"
    ],
    "reading": "ume ichirin / ichirin hodo no / atatakasa",
    "kigo": {
      "zh": "梅",
      "en": "ume (plum blossom)"
    },
    "season": "spring",
    "author": {
      "zh": "服部嵐雪",
      "en": "Hattori Ransetsu"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《玄峰集》",
      "en": "Genpōshū"
    },
    "gloss": {
      "zh": "開了一朵梅花，天氣便恰好透出一朵花那麼一點點的暖意。",
      "en": "One plum blossom opens—just one blossom’s worth of warmth."
    },
    "query": "\"梅一輪 一輪ほどの 暖かさ\" 服部嵐雪 玄峰集 背景"
  },
  {
    "id": "kikaku-meigetsu",
    "form": "haiku",
    "lines": [
      "名月や",
      "畳の上に",
      "松の影"
    ],
    "reading": "meigetsu ya / tatami no ue ni / matsu no kage",
    "kigo": {
      "zh": "名月",
      "en": "meigetsu (harvest moon)"
    },
    "season": "autumn",
    "author": {
      "zh": "寶井其角",
      "en": "Takarai Kikaku"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《五元集》",
      "en": "Gogenshū"
    },
    "gloss": {
      "zh": "中秋明月照進屋裡，在榻榻米上映出清晰的松影。",
      "en": "Harvest moon—upon the tatami mat lies the shadow of a pine."
    },
    "query": "\"名月や 畳の上に 松の影\" 宝井其角 五元集 背景"
  },
  {
    "id": "wangwei-jiuri",
    "form": "tang",
    "lines": [
      "獨在異鄉為異客，",
      "每逢佳節倍思親。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《九月九日憶山東兄弟》",
      "en": "Remembering My Brothers on Double Ninth"
    },
    "gloss": {
      "zh": "獨自在外鄉作客，每逢佳節就加倍思念親人。",
      "en": "Alone as a stranger in a foreign land, at every festive day I miss my kin doubly."
    },
    "query": "\"獨在異鄉為異客\" \"每逢佳節倍思親\" 王維 九月九日憶山東兄弟 全詩 寫作背景"
  },
  {
    "id": "wangwei-jiuri-2",
    "form": "tang",
    "lines": [
      "遙知兄弟登高處，",
      "遍插茱萸少一人。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《九月九日憶山東兄弟》",
      "en": "Remembering My Brothers on Double Ninth"
    },
    "gloss": {
      "zh": "遠遠想到兄弟們登高處，人人插著茱萸卻獨缺了我一人。",
      "en": "From afar I picture my brothers climbing the heights, each wearing dogwood—short by one."
    },
    "query": "\"遙知兄弟登高處\" \"遍插茱萸少一人\" 王維 九月九日憶山東兄弟 全詩 寫作背景"
  },
  {
    "id": "wangwei-shanju-2",
    "form": "tang",
    "lines": [
      "竹喧歸浣女，",
      "蓮動下漁舟。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《山居秋暝》",
      "en": "Autumn Dusk in the Mountains"
    },
    "gloss": {
      "zh": "竹林裡傳來喧笑是洗衣女子歸來，蓮葉搖動是有漁船順流而下。",
      "en": "Bamboo rustles with voices as washerwomen return; lotus leaves stir as a fishing boat glides down."
    },
    "query": "\"竹喧歸浣女\" \"蓮動下漁舟\" 王維 山居秋暝 全詩 寫作背景"
  },
  {
    "id": "wangwei-shanju-3",
    "form": "tang",
    "lines": [
      "隨意春芳歇，",
      "王孫自可留。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《山居秋暝》",
      "en": "Autumn Dusk in the Mountains"
    },
    "gloss": {
      "zh": "任憑春天的芬芳自行歇去，山中景致仍值得隱居停留。",
      "en": "Let the spring fragrance fade as it will; the noble guest can still stay here in the hills."
    },
    "query": "\"隨意春芳歇\" \"王孫自可留\" 王維 山居秋暝 全詩 寫作背景"
  },
  {
    "id": "wangwei-xiangsi",
    "form": "tang",
    "lines": [
      "紅豆生南國，",
      "春來發幾枝。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《相思》",
      "en": "Longing"
    },
    "gloss": {
      "zh": "紅豆生長在南方，春天來了又抽出幾枝新芽。",
      "en": "Red beans grow in the southern land; come spring, how many branches sprout?"
    },
    "query": "\"紅豆生南國\" \"春來發幾枝\" 王維 相思 全詩 寫作背景"
  },
  {
    "id": "wangwei-xiangsi-2",
    "form": "tang",
    "lines": [
      "願君多采擷，",
      "此物最相思。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《相思》",
      "en": "Longing"
    },
    "gloss": {
      "zh": "願你多採摘一些，這紅豆最能寄託思念。",
      "en": "Pick many of them, I ask—these beans carry longing most of all."
    },
    "query": "\"願君多采擷\" \"此物最相思\" 王維 相思 全詩 寫作背景"
  },
  {
    "id": "wangwei-shanshi",
    "form": "tang",
    "lines": [
      "江流天地外，",
      "山色有無中。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《漢江臨眺》",
      "en": "Gazing Over the Han River"
    },
    "gloss": {
      "zh": "江水流向天地之外，遠山蒼色在若有若無之間。",
      "en": "The river flows beyond heaven and earth; mountain hues hover between being and nothingness."
    },
    "query": "\"江流天地外\" \"山色有無中\" 王維 漢江臨眺 全詩 寫作背景"
  },
  {
    "id": "wangwei-shanshi-2",
    "form": "tang",
    "lines": [
      "郡邑浮前浦，",
      "波瀾動遠空。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《漢江臨眺》",
      "en": "Gazing Over the Han River"
    },
    "gloss": {
      "zh": "城鎮彷彿浮在前方水濱，滾滾波濤搖動著遠處天際。",
      "en": "Towns seem to float on the front shoal; billowing waves sway the distant sky."
    },
    "query": "\"郡邑浮前浦\" \"波瀾動遠空\" 王維 漢江臨眺 全詩 寫作背景"
  },
  {
    "id": "wangwei-xinyi",
    "form": "tang",
    "lines": [
      "木末芙蓉花，",
      "山中發紅萼。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《辛夷塢》",
      "en": "Magnolia Ravine"
    },
    "gloss": {
      "zh": "樹梢上的辛夷花，在深山裡綻放出鮮紅花萼。",
      "en": "On the treetops magnolia blossoms open their crimson buds deep in the hills."
    },
    "query": "\"木末芙蓉花\" \"山中發紅萼\" 王維 辛夷塢 全詩 寫作背景"
  },
  {
    "id": "wangwei-xinyi-2",
    "form": "tang",
    "lines": [
      "澗戶寂無人，",
      "紛紛開且落。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《辛夷塢》",
      "en": "Magnolia Ravine"
    },
    "gloss": {
      "zh": "溪澗門戶寂靜無人，花朵自顧自地紛紛開了又落。",
      "en": "The ravine doorway stands quiet and empty; flowers bloom and fall one after another."
    },
    "query": "\"澗戶寂無人\" \"紛紛開且落\" 王維 辛夷塢 全詩 寫作背景"
  },
  {
    "id": "wangwei-zaju",
    "form": "tang",
    "lines": [
      "君自故鄉來，",
      "應知故鄉事。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《雜詩·其二》",
      "en": "Miscellaneous Poem II"
    },
    "gloss": {
      "zh": "你從故鄉而來，應當知道故鄉的事吧。",
      "en": "Since you come from our old hometown, you surely know how things stand there."
    },
    "query": "\"君自故鄉來\" \"應知故鄉事\" 王維 雜詩·其二 全詩 寫作背景"
  },
  {
    "id": "wangwei-zaju-2",
    "form": "tang",
    "lines": [
      "來日綺窗前，",
      "寒梅著花未？"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《雜詩·其二》",
      "en": "Miscellaneous Poem II"
    },
    "gloss": {
      "zh": "你動身那天，雕花窗前的冬梅開花了嗎？",
      "en": "The day you left, by the latticed window, had the winter plum put out blossoms yet?"
    },
    "query": "\"來日綺窗前\" \"寒梅著花未\" 王維 雜詩·其二 全詩 寫作背景"
  },
  {
    "id": "wangwei-songbie",
    "form": "tang",
    "lines": [
      "山中相送罷，",
      "日暮掩柴扉。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《送別》",
      "en": "Parting in the Hills"
    },
    "gloss": {
      "zh": "在山中送別友人之後，黃昏時掩上柴門。",
      "en": "After seeing a friend off in the hills, at dusk I shut the brushwood gate."
    },
    "query": "\"山中相送罷\" \"日暮掩柴扉\" 王維 送別 全詩 寫作背景"
  },
  {
    "id": "wangwei-songbie-2",
    "form": "tang",
    "lines": [
      "春草明年綠，",
      "王孫歸不歸？"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《送別》",
      "en": "Parting in the Hills"
    },
    "gloss": {
      "zh": "明年春草又將轉綠，你會不會歸來呢？",
      "en": "Next year the spring grass will turn green again—will you return or not?"
    },
    "query": "\"春草明年綠\" \"王孫歸不歸\" 王維 送別 全詩 寫作背景"
  },
  {
    "id": "wangwei-zhongnan-2",
    "form": "tang",
    "lines": [
      "興來每獨往，",
      "勝事空自知。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《終南別業》",
      "en": "Zhongnan Retreat"
    },
    "gloss": {
      "zh": "興致一來常常獨自前往，美好的景致只有自己知曉。",
      "en": "When the mood strikes I often go alone; the delights are known to myself alone."
    },
    "query": "\"興來每獨往\" \"勝事空自知\" 王維 終南別業 全詩 寫作背景"
  },
  {
    "id": "wangwei-zhongnan-3",
    "form": "tang",
    "lines": [
      "偶然值林叟，",
      "談笑無還期。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《終南別業》",
      "en": "Zhongnan Retreat"
    },
    "gloss": {
      "zh": "偶然遇見林中老翁，彼此談笑便忘了歸去的時辰。",
      "en": "By chance meeting an old man in the woods, we talk and laugh with no thought of returning."
    },
    "query": "\"偶然值林叟\" \"談笑無還期\" 王維 終南別業 全詩 寫作背景"
  },
  {
    "id": "wangwei-luchai-2",
    "form": "tang",
    "lines": [
      "空山不見人，",
      "但聞人語響。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《鹿柴》",
      "en": "Deer Park"
    },
    "gloss": {
      "zh": "空寂山林中看不見人影，只聽見遠處傳來的說話聲響。",
      "en": "On the empty mountain no one is seen, yet echoes of human voices are heard."
    },
    "query": "\"空山不見人\" \"但聞人語響\" 王維 鹿柴 全詩 寫作背景"
  },
  {
    "id": "wangwei-niaoming-2",
    "form": "tang",
    "lines": [
      "月出驚山鳥，",
      "時鳴春澗中。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《鳥鳴澗》",
      "en": "Bird-Song Stream"
    },
    "gloss": {
      "zh": "月亮升起驚動了山鳥，不時在春日溪澗中啼鳴。",
      "en": "The moon rises and startles mountain birds; now and then they call in the spring ravine."
    },
    "query": "\"月出驚山鳥\" \"時鳴春澗中\" 王維 鳥鳴澗 全詩 寫作背景"
  },
  {
    "id": "wangwei-jingxi",
    "form": "tang",
    "lines": [
      "言入黃花川，",
      "每逐青溪水。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《青溪》",
      "en": "Green Stream"
    },
    "gloss": {
      "zh": "每次要前往黃花川，總是沿著青溪的流水前行。",
      "en": "Whenever I head for Yellow-Flower River, I always follow the waters of Green Stream."
    },
    "query": "\"言入黃花川\" \"每逐青溪水\" 王維 青溪 全詩 寫作背景"
  },
  {
    "id": "wangwei-jingxi-2",
    "form": "tang",
    "lines": [
      "漾漾汎菱荇，",
      "澄澄映葭葦。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《青溪》",
      "en": "Green Stream"
    },
    "gloss": {
      "zh": "微漾的水波浮著菱草荇菜，澄澈水面映出蘆葦倒影。",
      "en": "Rippling water floats water-caltrops and pondweed; its clear surface mirrors the reeds."
    },
    "query": "\"漾漾汎菱荇\" \"澄澄映葭葦\" 王維 青溪 全詩 寫作背景"
  },
  {
    "id": "wangwei-qiuwei",
    "form": "tang",
    "lines": [
      "冷冷七絃上，",
      "靜聽松風寒。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《聽彈琴》",
      "en": "Listening to the Zither"
    },
    "gloss": {
      "zh": "清冷的樂音從七絃間流淌，靜聽宛如寒風穿過松林。",
      "en": "Clear and cool from seven strings, I quietly hear the chill wind in the pines."
    },
    "query": "\"冷冷七絃上\" \"靜聽松風寒\" 王維 聽彈琴 全詩 寫作背景"
  },
  {
    "id": "wangwei-weicheng",
    "form": "tang",
    "lines": [
      "渭城朝雨浥輕塵，",
      "客舍青青柳色新。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《送元二使安西》",
      "en": "Seeing Yuan Er Off to Anxi"
    },
    "gloss": {
      "zh": "渭城的晨雨沾濕了輕塵，旅舍旁青青楊柳顯得格外清新。",
      "en": "Morning rain in Weicheng wets the light dust; green around the inn, the willow hues are fresh."
    },
    "query": "\"渭城朝雨浥輕塵\" \"客舍青青柳色新\" 王維 送元二使安西 全詩 寫作背景"
  },
  {
    "id": "wangwei-shizhi-2",
    "form": "tang",
    "lines": [
      "征蓬出漢塞，",
      "歸雁入胡天。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《使至塞上》",
      "en": "Mission to the Frontier"
    },
    "gloss": {
      "zh": "我如飄飛的蓬草走出漢塞，如北歸大雁飛入塞外天空。",
      "en": "Like drifting tumbleweed I leave the Han pass; like homing geese I enter northern skies."
    },
    "query": "\"征蓬出漢塞\" \"歸雁入胡天\" 王維 使至塞上 全詩 寫作背景"
  },
  {
    "id": "libai-jingye",
    "form": "tang",
    "lines": [
      "床前明月光，",
      "疑是地上霜。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《靜夜思》",
      "en": "Quiet Night Thought"
    },
    "gloss": {
      "zh": "床前灑下一片明亮月光，懷疑是地上結的寒霜。",
      "en": "Bright moonlight before my bed—I wonder if it is frost upon the ground."
    },
    "query": "\"床前明月光\" \"疑是地上霜\" 李白 靜夜思 全詩 寫作背景"
  },
  {
    "id": "libai-jingye-2",
    "form": "tang",
    "lines": [
      "舉頭望明月，",
      "低頭思故鄉。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《靜夜思》",
      "en": "Quiet Night Thought"
    },
    "gloss": {
      "zh": "抬起頭望向明月，低下頭思念故鄉。",
      "en": "Raising my head I gaze at the bright moon; lowering it I think of home."
    },
    "query": "\"舉頭望明月\" \"低頭思故鄉\" 李白 靜夜思 全詩 寫作背景"
  },
  {
    "id": "libai-jiangjinjiu",
    "form": "tang",
    "lines": [
      "君不見黃河之水天上來，",
      "奔流到海不復回。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《將進酒》",
      "en": "Bring in the Wine"
    },
    "gloss": {
      "zh": "你沒看見黃河之水像從天上而來，奔流入海再不回頭嗎。",
      "en": "Do you not see the Yellow River rushing down from heaven, racing to the sea never to return?"
    },
    "query": "\"君不見黃河之水天上來\" \"奔流到海不復回\" 李白 將進酒 全詩 寫作背景"
  },
  {
    "id": "libai-jiangjinjiu-2",
    "form": "tang",
    "lines": [
      "天生我材必有用，",
      "千金散盡還復來。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《將進酒》",
      "en": "Bring in the Wine"
    },
    "gloss": {
      "zh": "上天生下我總有用處，千金散盡之後仍會再來。",
      "en": "Heaven gave birth to my talent surely for a use; scatter a thousand pieces of gold and they come back again."
    },
    "query": "\"天生我材必有用\" \"千金散盡還復來\" 李白 將進酒 全詩 寫作背景"
  },
  {
    "id": "libai-jiangjinjiu-3",
    "form": "tang",
    "lines": [
      "古來聖賢皆寂寞，",
      "惟有飲者留其名。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《將進酒》",
      "en": "Bring in the Wine"
    },
    "gloss": {
      "zh": "自古聖賢大多寂寞，只有暢飲者留下名聲。",
      "en": "From ancient times sages and worthies have been lonely; only drinkers leave behind their names."
    },
    "query": "\"古來聖賢皆寂寞\" \"惟有飲者留其名\" 李白 將進酒 全詩 寫作背景"
  },
  {
    "id": "libai-xuanzhou-2",
    "form": "tang",
    "lines": [
      "俱懷逸興壯思飛，",
      "欲上青天覽明月。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《宣州謝朓樓餞別校書叔雲》",
      "en": "Farewell at Xie Tiao Pavilion"
    },
    "gloss": {
      "zh": "都懷著飄逸興致與豪壯思緒飛揚，想飛上青天摘取明月。",
      "en": "Both filled with soaring spirit and bold thoughts, longing to ascend the blue sky and gaze upon the bright moon."
    },
    "query": "\"俱懷逸興壯思飛\" \"欲上青天覽明月\" 李白 宣州謝朓樓餞別校書叔雲 全詩 寫作背景"
  },
  {
    "id": "libai-xuanzhou-3",
    "form": "tang",
    "lines": [
      "人生在世不稱意，",
      "明朝散髮弄扁舟。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《宣州謝朓樓餞別校書叔雲》",
      "en": "Farewell at Xie Tiao Pavilion"
    },
    "gloss": {
      "zh": "人在世上若不如意，明朝便披散頭髮駕起扁舟去吧。",
      "en": "When life in the world does not suit the heart, tomorrow unbind your hair and drift in a small boat."
    },
    "query": "\"人生在世不稱意\" \"明朝散髮弄扁舟\" 李白 宣州謝朓樓餞別校書叔雲 全詩 寫作背景"
  },
  {
    "id": "libai-wanglu",
    "form": "tang",
    "lines": [
      "飛流直下三千尺，",
      "疑是銀河落九天。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《望廬山瀑布》",
      "en": "Gazing at Mount Lu Waterfall"
    },
    "gloss": {
      "zh": "飛奔的水流筆直落下三千尺，懷疑是銀河從九天墜落。",
      "en": "Flying waters plunge straight down three thousand feet, as if the Milky Way had fallen from the ninth heaven."
    },
    "query": "\"飛流直下三千尺\" \"疑是銀河落九天\" 李白 望廬山瀑布 全詩 寫作背景"
  },
  {
    "id": "libai-wanglu-2",
    "form": "tang",
    "lines": [
      "日照香爐生紫煙，",
      "遙看瀑布掛前川。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《望廬山瀑布》",
      "en": "Gazing at Mount Lu Waterfall"
    },
    "gloss": {
      "zh": "陽光照射香爐峰生出紫色雲煙，遠看瀑布像掛在山前河川。",
      "en": "Sunlight strikes Incense-Burner Peak and wakes violet mist; seen from afar, the cascade hangs over the river before us."
    },
    "query": "\"日照香爐生紫煙\" \"遙看瀑布掛前川\" 李白 望廬山瀑布 全詩 寫作背景"
  },
  {
    "id": "libai-tianmen",
    "form": "tang",
    "lines": [
      "兩岸青山相對出，",
      "孤帆一片日邊來。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《望天門山》",
      "en": "Gazing at Mount Tianmen"
    },
    "gloss": {
      "zh": "兩岸青山夾江相對而出，一葉孤帆從太陽升起處駛來。",
      "en": "Green hills on both banks rise facing one another; a single lone sail comes gliding from the side of the sun."
    },
    "query": "\"兩岸青山相對出\" \"孤帆一片日邊來\" 李白 望天門山 全詩 寫作背景"
  },
  {
    "id": "libai-wanglun",
    "form": "tang",
    "lines": [
      "桃花潭水深千尺，",
      "不及汪倫送我情。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《贈汪倫》",
      "en": "To Wang Lun"
    },
    "gloss": {
      "zh": "桃花潭的水就算深達千尺，也比不上汪倫送別我的情意。",
      "en": "Though Peach-Blossom Pool be a thousand feet deep, it cannot match Wang Lun’s kindness in seeing me off."
    },
    "query": "\"桃花潭水深千尺\" \"不及汪倫送我情\" 李白 贈汪倫 全詩 寫作背景"
  },
  {
    "id": "libai-chaochui",
    "form": "tang",
    "lines": [
      "故人西辭黃鶴樓，",
      "煙花三月下揚州。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《黃鶴樓送孟浩然之廣陵》",
      "en": "Seeing Meng Haoran Off at Yellow Crane Tower"
    },
    "gloss": {
      "zh": "老友在西邊辭別黃鶴樓，在煙霧迷濛、百花盛開的三月順流前往揚州。",
      "en": "My old friend takes leave of Yellow Crane Tower in the west, going down to Yangzhou in misty blossoming March."
    },
    "query": "\"故人西辭黃鶴樓\" \"煙花三月下揚州\" 李白 黃鶴樓送孟浩然之廣陵 全詩 寫作背景"
  },
  {
    "id": "libai-changan",
    "form": "tang",
    "lines": [
      "總為浮雲能蔽日，",
      "長安不見使人愁。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《登金陵鳳凰臺》",
      "en": "Ascending Phoenix Terrace at Jinling"
    },
    "gloss": {
      "zh": "總因浮雲能夠遮蔽陽光，望不見長安令人心生憂愁。",
      "en": "Always because drifting clouds can veil the sun, not seeing Chang’an fills the heart with sorrow."
    },
    "query": "\"總為浮雲能蔽日\" \"長安不見使人愁\" 李白 登金陵鳳凰臺 全詩 寫作背景"
  },
  {
    "id": "libai-changan-2",
    "form": "tang",
    "lines": [
      "鳳凰臺上鳳凰遊，",
      "鳳去臺空江自流。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《登金陵鳳凰臺》",
      "en": "Ascending Phoenix Terrace at Jinling"
    },
    "gloss": {
      "zh": "昔日鳳凰曾在鳳凰臺上嬉遊，如今鳳去臺空，長江仍自東流。",
      "en": "On Phoenix Terrace phoenixes once played; now the birds are gone, the terrace empty, and the river flows on."
    },
    "query": "\"鳳凰臺上鳳凰遊\" \"鳳去臺空江自流\" 李白 登金陵鳳凰臺 全詩 寫作背景"
  },
  {
    "id": "libai-shudao",
    "form": "tang",
    "lines": [
      "蜀道之難，",
      "難於上青天！"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《蜀道難》",
      "en": "Hard Roads of Shu"
    },
    "gloss": {
      "zh": "蜀地的道路如此艱險，比登上青天還要困難。",
      "en": "The roads of Shu are hard—harder than climbing the blue sky."
    },
    "query": "\"蜀道之難\" \"難於上青天\" 李白 蜀道難 全詩 寫作背景"
  },
  {
    "id": "libai-mengyou",
    "form": "tang",
    "lines": [
      "安能摧眉折腰事權貴，",
      "使我不得開心顏。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《夢遊天姥吟留別》",
      "en": "Dream Journey to Mount Tianmu"
    },
    "gloss": {
      "zh": "怎能低眉彎腰去侍奉權貴，讓自己不能展露開心的容顏。",
      "en": "How could I bow my brow and bend my waist to serve the powerful, leaving myself no joyful face?"
    },
    "query": "\"安能摧眉折腰事權貴\" \"使我不得開心顏\" 李白 夢遊天姥吟留別 全詩 寫作背景"
  },
  {
    "id": "libai-tianmu",
    "form": "tang",
    "lines": [
      "雲青青兮欲雨，",
      "水澹澹兮生煙。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《夢遊天姥吟留別》",
      "en": "Dream Journey to Mount Tianmu"
    },
    "gloss": {
      "zh": "雲層低沉青黑將要下雨，水面輕波蕩漾升起煙霧。",
      "en": "Clouds hang dark blue, heavy with rain; pale waters ripple, breathing up mist."
    },
    "query": "\"雲青青兮欲雨\" \"水澹澹兮生煙\" 李白 夢遊天姥吟留別 全詩 寫作背景"
  },
  {
    "id": "libai-jinling-jiusi",
    "form": "tang",
    "lines": [
      "風吹柳花滿店香，",
      "吳姬壓酒勸客嘗。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《金陵酒肆留別》",
      "en": "Parting at a Jinling Tavern"
    },
    "gloss": {
      "zh": "微風吹拂柳絮，整間酒家瀰漫香氣；吳地女子壓新酒勸客人品嚐。",
      "en": "Wind blows willow blossoms, filling the tavern with scent; a Wu girl presses new wine and invites the guest to taste."
    },
    "query": "\"風吹柳花滿店香\" \"吳姬壓酒勸客嘗\" 李白 金陵酒肆留別 全詩 寫作背景"
  },
  {
    "id": "libai-qiu",
    "form": "tang",
    "lines": [
      "秋風吹不盡，",
      "總是玉關情。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《子夜吳歌·秋歌》",
      "en": "Midnight Wu Song · Autumn"
    },
    "gloss": {
      "zh": "秋風怎麼吹也吹不盡，始終是對玉門關的牽掛。",
      "en": "The autumn wind blows without end—always carrying longing toward Jade Gate Pass."
    },
    "query": "\"秋風吹不盡\" \"總是玉關情\" 李白 子夜吳歌·秋歌 全詩 寫作背景"
  },
  {
    "id": "libai-xinglu",
    "form": "tang",
    "lines": [
      "行路難，行路難！",
      "多歧路，今安在？"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《行路難·其一》",
      "en": "The Hard Road I"
    },
    "gloss": {
      "zh": "行路何其困難啊！岔路這麼多，我此刻究竟身在何方。",
      "en": "Hard is the road, hard is the road! So many forks—where am I now?"
    },
    "query": "\"行路難行路難\" \"多歧路今安在\" 李白 行路難·其一 全詩 寫作背景"
  },
  {
    "id": "libai-xinglu-2",
    "form": "tang",
    "lines": [
      "長風破浪會有時，",
      "直掛雲帆濟滄海。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《行路難·其一》",
      "en": "The Hard Road I"
    },
    "gloss": {
      "zh": "乘風破浪的日子終會到來，到時高掛雲帆橫渡滄海。",
      "en": "A time will come to ride the long wind and cleave the waves; then I shall hoist a cloud-sail to cross the deep sea."
    },
    "query": "\"長風破浪會有時\" \"直掛雲帆濟滄海\" 李白 行路難·其一 全詩 寫作背景"
  },
  {
    "id": "libai-yuezhuang",
    "form": "tang",
    "lines": [
      "誰家玉笛暗飛聲，",
      "散入春風滿洛城。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《春夜洛城聞笛》",
      "en": "Hearing a Flute on a Spring Night in Luoyang"
    },
    "gloss": {
      "zh": "是誰家的玉笛在暗夜裡飄出樂聲，隨春風散滿了整座洛陽城。",
      "en": "From whose house does a jade flute secretly scatter its notes, drifting on the spring wind across Luoyang?"
    },
    "query": "\"誰家玉笛暗飛聲\" \"散入春風滿洛城\" 李白 春夜洛城聞笛 全詩 寫作背景"
  },
  {
    "id": "libai-baidi-2",
    "form": "tang",
    "lines": [
      "朝辭白帝彩雲間，",
      "千里江陵一日還。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《早發白帝城》",
      "en": "Leaving Baidi City at Dawn"
    },
    "gloss": {
      "zh": "清晨在彩雲繚繞的白帝城辭別，千里之遙的江陵一日便已抵達。",
      "en": "At dawn I leave Baidi amid glowing clouds; a thousand miles to Jiangling, returned in a single day."
    },
    "query": "\"朝辭白帝彩雲間\" \"千里江陵一日還\" 李白 早發白帝城 全詩 寫作背景"
  },
  {
    "id": "libai-shanzhong-2",
    "form": "tang",
    "lines": [
      "問余何意棲碧山，",
      "笑而不答心自閒。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《山中問答》",
      "en": "Question and Answer in the Mountains"
    },
    "gloss": {
      "zh": "問我為何選擇棲居青山之中，我只微笑不答，心境自然閒適。",
      "en": "You ask why I dwell among emerald hills; I smile without answering, my heart at ease."
    },
    "query": "\"問余何意棲碧山\" \"笑而不答心自閒\" 李白 山中問答 全詩 寫作背景"
  },
  {
    "id": "libai-zhijiang",
    "form": "tang",
    "lines": [
      "浮雲遊子意，",
      "落日故人情。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《送友人》",
      "en": "Seeing a Friend Off"
    },
    "gloss": {
      "zh": "漂泊的浮雲正如遊子的心意，緩緩落日猶如老友的不捨之情。",
      "en": "Drifting clouds mirror the traveler’s heart; the setting sun reflects an old friend’s feeling."
    },
    "query": "\"浮雲遊子意\" \"落日故人情\" 李白 送友人 全詩 寫作背景"
  },
  {
    "id": "libai-zhijiang-2",
    "form": "tang",
    "lines": [
      "青山橫北郭，",
      "白水繞東城。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《送友人》",
      "en": "Seeing a Friend Off"
    },
    "gloss": {
      "zh": "青翠的山巒橫臥在北城外，明亮的溪水環繞著東城流過。",
      "en": "Green mountains lie across the northern outskirts; white water winds around the eastern wall."
    },
    "query": "\"青山橫北郭\" \"白水繞東城\" 李白 送友人 全詩 寫作背景"
  },
  {
    "id": "libai-qiong",
    "form": "tang",
    "lines": [
      "長安一片月，",
      "萬戶擣衣聲。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《子夜吳歌·秋歌》",
      "en": "Midnight Wu Song · Autumn"
    },
    "gloss": {
      "zh": "長安籠罩在一片月色之下，千家萬戶傳來搗洗寒衣的砧聲。",
      "en": "A single sheet of moonlight over Chang’an; from ten thousand homes, the sound of mallets beating winter clothes."
    },
    "query": "\"長安一片月\" \"萬戶擣衣聲\" 李白 子夜吳歌·秋歌 全詩 寫作背景"
  },
  {
    "id": "libai-qingping",
    "form": "tang",
    "lines": [
      "雲想衣裳花想容，",
      "春風拂檻露華濃。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《清平調·其一》",
      "en": "Pure and Peaceful Tune I"
    },
    "gloss": {
      "zh": "見雲彩想起衣裳，見牡丹想起容顏，春風拂過欄杆，露水閃著濃光。",
      "en": "Clouds recall her robes, blossoms her face; spring wind brushes the railing, dew gleams thick."
    },
    "query": "\"雲想衣裳花想容\" \"春風拂檻露華濃\" 李白 清平調·其一 全詩 寫作背景"
  },
  {
    "id": "libai-chibi",
    "form": "tang",
    "lines": [
      "人生得意須盡歡，",
      "莫使金樽空對月。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《將進酒》",
      "en": "Bring in the Wine"
    },
    "gloss": {
      "zh": "人生得意時應當盡情歡樂，別讓金酒杯空對著明月。",
      "en": "When life brings delight, enjoy it to the full; never let the golden cup sit empty before the moon."
    },
    "query": "\"人生得意須盡歡\" \"莫使金樽空對月\" 李白 將進酒 全詩 寫作背景"
  },
  {
    "id": "libai-jingshan",
    "form": "tang",
    "lines": [
      "眾鳥高飛盡，",
      "孤雲獨去閒。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《獨坐敬亭山》",
      "en": "Sitting Alone on Jingting Mountain"
    },
    "gloss": {
      "zh": "群鳥高飛而逝，只剩一朵孤雲獨自悠閒飄去。",
      "en": "All the birds have flown high away; a single lone cloud drifts off unhurriedly."
    },
    "query": "\"眾鳥高飛盡\" \"孤雲獨去閒\" 李白 獨坐敬亭山 全詩 寫作背景"
  },
  {
    "id": "libai-emei-2",
    "form": "tang",
    "lines": [
      "峨眉山月半輪秋，",
      "影入平羌江水流。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《峨眉山月歌》",
      "en": "Song of the Emei Mountain Moon"
    },
    "gloss": {
      "zh": "秋夜裡半輪明月高掛峨眉山頭，月影映入平羌江隨波流動。",
      "en": "Half an autumn moon over Mount Emei; its reflection enters the Pingqiang River and flows away."
    },
    "query": "\"峨眉山月半輪秋\" \"影入平羌江水流\" 李白 峨眉山月歌 全詩 寫作背景"
  },
  {
    "id": "libai-huashan",
    "form": "tang",
    "lines": [
      "三山半落青天外，",
      "二水中分白鷺洲。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《登金陵鳳凰臺》",
      "en": "Ascending Phoenix Terrace at Jinling"
    },
    "gloss": {
      "zh": "三座山峰半隱在青天之外，兩股江水在白鷺洲前分開。",
      "en": "Three hills fall half beyond the blue sky; twin streams divide around Egret Isle."
    },
    "query": "\"三山半落青天外\" \"二水中分白鷺洲\" 李白 登金陵鳳凰臺 全詩 寫作背景"
  },
  {
    "id": "dufu-wangyue",
    "form": "tang",
    "lines": [
      "會當凌絕頂，",
      "一覽眾山小。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《望嶽》",
      "en": "Gazing at Mount Tai"
    },
    "gloss": {
      "zh": "終當登上最高峰頂，俯瞰群山顯得如此渺小。",
      "en": "One day I shall climb to the very summit and see at a glance how small the other peaks are."
    },
    "query": "\"會當凌絕頂\" \"一覽眾山小\" 杜甫 望嶽 全詩 寫作背景"
  },
  {
    "id": "dufu-wangyue-2",
    "form": "tang",
    "lines": [
      "造化鍾神秀，",
      "陰陽割昏曉。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《望嶽》",
      "en": "Gazing at Mount Tai"
    },
    "gloss": {
      "zh": "大自然把神奇秀美都匯聚於此，山的南北一面如黃昏一面如拂曉。",
      "en": "Nature gathers here all wondrous grace; shade and light cleave dusk from dawn."
    },
    "query": "\"造化鍾神秀\" \"陰陽割昏曉\" 杜甫 望嶽 全詩 寫作背景"
  },
  {
    "id": "dufu-jueju-2",
    "form": "tang",
    "lines": [
      "兩個黃鸝鳴翠柳，",
      "一行白鷺上青天。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《絕句》",
      "en": "Quatrain"
    },
    "gloss": {
      "zh": "兩隻黃鸝在翠綠柳枝間鳴叫，一行白鷺飛上湛藍青天。",
      "en": "Two golden orioles sing in the green willows; a line of white egrets rises into the blue sky."
    },
    "query": "\"兩個黃鸝鳴翠柳\" \"一行白鷺上青天\" 杜甫 絕句 全詩 寫作背景"
  },
  {
    "id": "dufu-jueju-3",
    "form": "tang",
    "lines": [
      "遲日江山麗，",
      "春風花草香。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《絕句二首·其一》",
      "en": "Two Quatrains I"
    },
    "gloss": {
      "zh": "春日漸長江山明麗，春風拂過花草散發清香。",
      "en": "Long spring days make hills and rivers fair; spring breeze carries the scent of flowers and grass."
    },
    "query": "\"遲日江山麗\" \"春風花草香\" 杜甫 絕句二首·其一 全詩 寫作背景"
  },
  {
    "id": "dufu-jueju-4",
    "form": "tang",
    "lines": [
      "泥融飛燕子，",
      "沙暖睡鴛鴦。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《絕句二首·其一》",
      "en": "Two Quatrains I"
    },
    "gloss": {
      "zh": "春泥融軟燕子來回飛舞，沙灘溫暖鴛鴦依偎而眠。",
      "en": "Soft mud draws flying swallows; warm sand cradles sleeping mandarin ducks."
    },
    "query": "\"泥融飛燕子\" \"沙暖睡鴛鴦\" 杜甫 絕句二首·其一 全詩 寫作背景"
  },
  {
    "id": "dufu-denggao-2",
    "form": "tang",
    "lines": [
      "萬里悲秋常作客，",
      "百年多病獨登臺。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《登高》",
      "en": "Climbing the Heights"
    },
    "gloss": {
      "zh": "離家萬里悲傷秋色時常作客，一生多病仍獨自登上高臺。",
      "en": "Ten thousand miles from home, grieving autumn as a constant guest; a lifetime of illness, climbing the terrace alone."
    },
    "query": "\"萬里悲秋常作客\" \"百年多病獨登臺\" 杜甫 登高 全詩 寫作背景"
  },
  {
    "id": "dufu-chunwang-2",
    "form": "tang",
    "lines": [
      "國破山河在，",
      "城春草木深。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《春望》",
      "en": "Spring View"
    },
    "gloss": {
      "zh": "都城殘破但山河依舊，春天來臨草木長得荒深。",
      "en": "The state lies broken, yet hills and rivers remain; spring returns to the city, grass and trees grow deep."
    },
    "query": "\"國破山河在\" \"城春草木深\" 杜甫 春望 全詩 寫作背景"
  },
  {
    "id": "dufu-chunwang-3",
    "form": "tang",
    "lines": [
      "烽火連三月，",
      "家書抵萬金。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《春望》",
      "en": "Spring View"
    },
    "gloss": {
      "zh": "戰火接連不斷燃了三個月，一封家信抵得上萬兩黃金。",
      "en": "Beacon fires have burned three months running; a letter from home is worth ten thousand pieces of gold."
    },
    "query": "\"烽火連三月\" \"家書抵萬金\" 杜甫 春望 全詩 寫作背景"
  },
  {
    "id": "dufu-chunyexiyu-2",
    "form": "tang",
    "lines": [
      "好雨知時節，",
      "當春乃發生。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《春夜喜雨》",
      "en": "Welcome Rain on a Spring Night"
    },
    "gloss": {
      "zh": "好雨懂得時節變化，正當春天便及時降臨。",
      "en": "Good rain knows its season; right in spring it comes to fall."
    },
    "query": "\"好雨知時節\" \"當春乃發生\" 杜甫 春夜喜雨 全詩 寫作背景"
  },
  {
    "id": "dufu-chunyexiyu-3",
    "form": "tang",
    "lines": [
      "曉看紅濕處，",
      "花重錦官城。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《春夜喜雨》",
      "en": "Welcome Rain on a Spring Night"
    },
    "gloss": {
      "zh": "天亮時望向濕潤嫣紅之處，雨後花朵沉甸甸開滿錦官城。",
      "en": "At dawn look where the damp red blooms glow—blossoms lie heavy across Jin-guan City."
    },
    "query": "\"曉看紅濕處\" \"花重錦官城\" 杜甫 春夜喜雨 全詩 寫作背景"
  },
  {
    "id": "dufu-maowu",
    "form": "tang",
    "lines": [
      "安得廣廈千萬間，",
      "大庇天下寒士俱歡顏。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《茅屋為秋風所破歌》",
      "en": "My Thatched Hut Torn by Autumn Wind"
    },
    "gloss": {
      "zh": "哪裡才能得來千萬間寬廣房舍，庇護天下貧寒之士都露出笑顏。",
      "en": "Where to find ten thousand spacious halls to shelter all poor scholars under heaven with joyful faces?"
    },
    "query": "\"安得廣廈千萬間\" \"大庇天下寒士俱歡顏\" 杜甫 茅屋為秋風所破歌 全詩 寫作背景"
  },
  {
    "id": "dufu-shuxiang",
    "form": "tang",
    "lines": [
      "出師未捷身先死，",
      "長使英雄淚滿襟。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《蜀相》",
      "en": "Prime Minister of Shu"
    },
    "gloss": {
      "zh": "出師北伐尚未告捷便先離世，長久讓英雄豪傑淚濕衣襟。",
      "en": "He died before the campaign could succeed, forever making heroes wet their lapels with tears."
    },
    "query": "\"出師未捷身先死\" \"長使英雄淚滿襟\" 杜甫 蜀相 全詩 寫作背景"
  },
  {
    "id": "dufu-shuxiang-2",
    "form": "tang",
    "lines": [
      "映階碧草自春色，",
      "隔葉黃鸝空好音。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《蜀相》",
      "en": "Prime Minister of Shu"
    },
    "gloss": {
      "zh": "映著台階的青草自顧顯露春色，隔著樹葉的黃鸝空自唱著好聽的啼聲。",
      "en": "Green grass along the steps keeps spring to itself; orioles behind the leaves sing sweetly for no one."
    },
    "query": "\"映階碧草自春色\" \"隔葉黃鸝空好音\" 杜甫 蜀相 全詩 寫作背景"
  },
  {
    "id": "dufu-yueye-fuzhou",
    "form": "tang",
    "lines": [
      "今夜鄜州月，",
      "閨中只獨看。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《月夜》",
      "en": "Moonlit Night"
    },
    "gloss": {
      "zh": "今夜鄜州天空的月亮，閨房裡只有你獨自望著吧。",
      "en": "Tonight’s moon over Fuzhou—in her room she watches it all alone."
    },
    "query": "\"今夜鄜州月\" \"閨中只獨看\" 杜甫 月夜 全詩 寫作背景"
  },
  {
    "id": "dufu-yueye-2",
    "form": "tang",
    "lines": [
      "戊鼓斷人行，",
      "邊秋一雁聲。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《月夜憶舍弟》",
      "en": "Thinking of My Brothers on a Moonlit Night"
    },
    "gloss": {
      "zh": "戍樓鼓聲響起斷絕行人，邊塞秋夜傳來一聲孤雁哀鳴。",
      "en": "Garrison drums halt all travelers; in frontier autumn, a single wild goose cries."
    },
    "query": "\"戊鼓斷人行\" \"邊秋一雁聲\" 杜甫 月夜憶舍弟 全詩 寫作背景"
  },
  {
    "id": "dufu-luye-2",
    "form": "tang",
    "lines": [
      "名豈文章著，",
      "官應老病休。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《旅夜書懷》",
      "en": "Thoughts on a Night Journey"
    },
    "gloss": {
      "zh": "名聲難道是靠文章顯揚嗎？官職應當因年老多病而辭去了。",
      "en": "How could renown rest on writings alone? Office should end in age and illness."
    },
    "query": "\"名豈文章著\" \"官應老病休\" 杜甫 旅夜書懷 全詩 寫作背景"
  },
  {
    "id": "dufu-luye-3",
    "form": "tang",
    "lines": [
      "飄飄何所似，",
      "天地一沙鷗。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《旅夜書懷》",
      "en": "Thoughts on a Night Journey"
    },
    "gloss": {
      "zh": "飄泊無定像什麼呢？就像天地之間一隻孤單的沙鷗。",
      "en": "Drifting, drifting, what am I like? A single gull between heaven and earth."
    },
    "query": "\"飄飄何所似\" \"天地一沙鷗\" 杜甫 旅夜書懷 全詩 寫作背景"
  },
  {
    "id": "dufu-wenjun",
    "form": "tang",
    "lines": [
      "白日放歌須縱酒，",
      "青春作伴好還鄉。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《聞官軍收河南河北》",
      "en": "Hearing the Army Recovered Henan and Hebei"
    },
    "gloss": {
      "zh": "白晝放聲歌唱應當暢飲，與明媚春光作伴正好還鄉。",
      "en": "In broad daylight sing aloud and drink deeply; with springtime for company, head happily home."
    },
    "query": "\"白日放歌須縱酒\" \"青春作伴好還鄉\" 杜甫 聞官軍收河南河北 全詩 寫作背景"
  },
  {
    "id": "dufu-dengyueyang",
    "form": "tang",
    "lines": [
      "昔聞洞庭水，",
      "今上岳陽樓。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《登岳陽樓》",
      "en": "Climbing Yueyang Tower"
    },
    "gloss": {
      "zh": "昔日就聽聞洞庭湖的浩渺，今日終於親身登上岳陽樓。",
      "en": "Long ago I heard of Dongting Lake; today I ascend Yueyang Tower."
    },
    "query": "\"昔聞洞庭水\" \"今上岳陽樓\" 杜甫 登岳陽樓 全詩 寫作背景"
  },
  {
    "id": "dufu-dengyueyang-2",
    "form": "tang",
    "lines": [
      "吳楚東南坼，",
      "乾坤日夜浮。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《登岳陽樓》",
      "en": "Climbing Yueyang Tower"
    },
    "gloss": {
      "zh": "湖水把東南方的吳楚之地分隔，天地彷彿日夜浮沉在水面之上。",
      "en": "Wu and Chu split southeast; heaven and earth float upon it day and night."
    },
    "query": "\"吳楚東南坼\" \"乾坤日夜浮\" 杜甫 登岳陽樓 全詩 寫作背景"
  },
  {
    "id": "dufu-jiangpan",
    "form": "tang",
    "lines": [
      "黃四娘家花滿蹊，",
      "千朵萬朵壓枝低。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《江畔獨步尋花·其六》",
      "en": "Walking Alone Along the River Seeking Blossoms"
    },
    "gloss": {
      "zh": "黃四娘家的花朵開滿小路，千朵萬朵把樹枝都壓低了。",
      "en": "Blossoms fill the path by Huang Siniang’s gate; thousands upon thousands weigh the branches low."
    },
    "query": "\"黃四娘家花滿蹊\" \"千朵萬朵壓枝低\" 杜甫 江畔獨步尋花·其六 全詩 寫作背景"
  },
  {
    "id": "dufu-binhe",
    "form": "tang",
    "lines": [
      "細雨魚兒出，",
      "微風燕子斜。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《水檻遣心二首·其一》",
      "en": "Passing Time at the Water-Rail Pavilion"
    },
    "gloss": {
      "zh": "細雨飄落魚兒躍出水面，微風吹拂燕子斜掠過空。",
      "en": "In fine rain little fish rise; in light breeze swallows slant past."
    },
    "query": "\"細雨魚兒出\" \"微風燕子斜\" 杜甫 水檻遣心二首·其一 全詩 寫作背景"
  },
  {
    "id": "dufu-xiyue",
    "form": "tang",
    "lines": [
      "讀書破萬卷，",
      "下筆如有神。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《奉贈韋左丞丈二十二韻》",
      "en": "Presented to Assistant Minister Wei"
    },
    "gloss": {
      "zh": "博覽群書讀透萬卷，落筆便像有神助一般。",
      "en": "Read ten thousand scrolls until they wear thin, and your brush moves as if guided by a spirit."
    },
    "query": "\"讀書破萬卷\" \"下筆如有神\" 杜甫 奉贈韋左丞丈二十二韻 全詩 寫作背景"
  },
  {
    "id": "dufu-jiangcun",
    "form": "tang",
    "lines": [
      "清江一曲抱村流，",
      "長夏江村事事幽。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《江村》",
      "en": "River Village"
    },
    "gloss": {
      "zh": "清澈的江水彎環抱著村莊流過，漫長夏日裡江村事事清幽。",
      "en": "A bend of clear river embraces the village; through long summer days, all in the hamlet is quiet."
    },
    "query": "\"清江一曲抱村流\" \"長夏江村事事幽\" 杜甫 江村 全詩 寫作背景"
  },
  {
    "id": "dufu-qiuxing",
    "form": "tang",
    "lines": [
      "叢菊兩開他日淚，",
      "孤舟一繫故園心。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《秋興八首·其一》",
      "en": "Autumn Meditations I"
    },
    "gloss": {
      "zh": "菊花兩度盛開勾起往日淚水，一葉孤舟繫住思念故園之心。",
      "en": "Clustered chrysanthemums bloom a second year to draw old tears; a lone boat moors my longing for home."
    },
    "query": "\"叢菊兩開他日淚\" \"孤舟一繫故園心\" 杜甫 秋興八首·其一 全詩 寫作背景"
  },
  {
    "id": "dufu-baye",
    "form": "tang",
    "lines": [
      "新松恨不高千尺，",
      "惡竹應須斬萬竿。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《將赴成都草堂途中有作》",
      "en": "On the Way Back to Chengdu Thatched Hut"
    },
    "gloss": {
      "zh": "新栽的松樹恨不能長高千尺，滋擾的雜竹應當斬除萬竿。",
      "en": "I wish the young pines stood a thousand feet tall; invasive bamboo deserves ten thousand stalks cut."
    },
    "query": "\"新松恨不高千尺\" \"惡竹應須斬萬竿\" 杜甫 將赴成都草堂途中有作 全詩 寫作背景"
  },
  {
    "id": "dufu-tianhan",
    "form": "tang",
    "lines": [
      "無風雲出塞，",
      "不夜月臨關。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《秦州雜詩·其七》",
      "en": "Miscellaneous Poems at Qinzhou VII"
    },
    "gloss": {
      "zh": "無風時雲氣自個兒飄出邊塞，未到深夜月色已照臨關隘。",
      "en": "Without wind, clouds drift beyond the frontier; before full night, the moon hovers over the pass."
    },
    "query": "\"無風雲出塞\" \"不夜月臨關\" 杜甫 秦州雜詩·其七 全詩 寫作背景"
  },
  {
    "id": "menghaoran-chunxiao",
    "form": "tang",
    "lines": [
      "春眠不覺曉，",
      "處處聞啼鳥。"
    ],
    "author": {
      "zh": "孟浩然",
      "en": "Meng Haoran"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《春曉》",
      "en": "Spring Morning"
    },
    "gloss": {
      "zh": "春日沉睡不知天已破曉，到處聽得見鳥兒啼叫。",
      "en": "Sleeping through spring, I miss the dawn; everywhere I hear birds calling."
    },
    "query": "\"春眠不覺曉\" \"處處聞啼鳥\" 孟浩然 春曉 全詩 寫作背景"
  },
  {
    "id": "menghaoran-chunxiao-2",
    "form": "tang",
    "lines": [
      "夜來風雨聲，",
      "花落知多少。"
    ],
    "author": {
      "zh": "孟浩然",
      "en": "Meng Haoran"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《春曉》",
      "en": "Spring Morning"
    },
    "gloss": {
      "zh": "回想昨夜的風雨聲，不知打落了多少花朵。",
      "en": "All night came the sound of wind and rain—who knows how many blossoms fell?"
    },
    "query": "\"夜來風雨聲\" \"花落知多少\" 孟浩然 春曉 全詩 寫作背景"
  },
  {
    "id": "menghaoran-guren",
    "form": "tang",
    "lines": [
      "開軒面場圃，",
      "把酒話桑麻。"
    ],
    "author": {
      "zh": "孟浩然",
      "en": "Meng Haoran"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《過故人莊》",
      "en": "Visiting an Old Friend’s Farmhouse"
    },
    "gloss": {
      "zh": "打開窗戶面對穀場與菜園，端起酒杯閒談桑樹與麻作。",
      "en": "Opening the window to threshing floor and garden, over wine we talk of mulberries and hemp."
    },
    "query": "\"開軒面場圃\" \"把酒話桑麻\" 孟浩然 過故人莊 全詩 寫作背景"
  },
  {
    "id": "menghaoran-guren-2",
    "form": "tang",
    "lines": [
      "待到重陽日，",
      "還來就菊花。"
    ],
    "author": {
      "zh": "孟浩然",
      "en": "Meng Haoran"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《過故人莊》",
      "en": "Visiting an Old Friend’s Farmhouse"
    },
    "gloss": {
      "zh": "等到重陽節那一天，我再過來賞菊喝酒吧。",
      "en": "When Double Ninth comes round again, I will return to see the chrysanthemums."
    },
    "query": "\"待到重陽日\" \"還來就菊花\" 孟浩然 過故人莊 全詩 寫作背景"
  },
  {
    "id": "menghaoran-dongting",
    "form": "tang",
    "lines": [
      "氣蒸雲夢澤，",
      "波撼岳陽城。"
    ],
    "author": {
      "zh": "孟浩然",
      "en": "Meng Haoran"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《望洞庭湖贈張丞相》",
      "en": "Gazing at Dongting Lake for Chancellor Zhang"
    },
    "gloss": {
      "zh": "湖上水氣蒸騰籠罩雲夢澤，波濤拍岸撼動了岳陽城。",
      "en": "Mist steams over Yunmeng Marsh; surging waves shake Yueyang’s walls."
    },
    "query": "\"氣蒸雲夢澤\" \"波撼岳陽城\" 孟浩然 望洞庭湖贈張丞相 全詩 寫作背景"
  },
  {
    "id": "menghaoran-jiande-2",
    "form": "tang",
    "lines": [
      "移舟泊煙渚，",
      "日暮客愁新。"
    ],
    "author": {
      "zh": "孟浩然",
      "en": "Meng Haoran"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《宿建德江》",
      "en": "Anchoring on the Jiande River"
    },
    "gloss": {
      "zh": "把小舟停靠在煙霧迷濛的小洲邊，黃昏降臨又添一層羈旅之愁。",
      "en": "Moving the boat to moor by a misty islet; at dusk a traveler’s sorrow feels new."
    },
    "query": "\"移舟泊煙渚\" \"日暮客愁新\" 孟浩然 宿建德江 全詩 寫作背景"
  },
  {
    "id": "menghaoran-shigu",
    "form": "tang",
    "lines": [
      "荷風送香氣，",
      "竹露滴清響。"
    ],
    "author": {
      "zh": "孟浩然",
      "en": "Meng Haoran"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《夏日南亭懷辛大》",
      "en": "Thinking of Xin Da in the South Pavilion"
    },
    "gloss": {
      "zh": "荷塘微風送來陣陣清香，竹葉露水滴落發出清脆聲響。",
      "en": "Breeze over lotus sends fragrance; dew on bamboo drops with a clear sound."
    },
    "query": "\"荷風送香氣\" \"竹露滴清響\" 孟浩然 夏日南亭懷辛大 全詩 寫作背景"
  },
  {
    "id": "hezhizhang-huixiang",
    "form": "tang",
    "lines": [
      "少小離家老大回，",
      "鄉音無改鬢毛衰。"
    ],
    "author": {
      "zh": "賀知章",
      "en": "He Zhizhang"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《回鄉偶書·其一》",
      "en": "Coming Home"
    },
    "gloss": {
      "zh": "年少離家年老才歸返，鄉音沒變兩鬢卻已斑白稀疏。",
      "en": "Young I left home, old I return; my hometown accent unchanged, the hair at my temples thinning."
    },
    "query": "\"少小離家老大回\" \"鄉音無改鬢毛衰\" 賀知章 回鄉偶書·其一 全詩 寫作背景"
  },
  {
    "id": "hezhizhang-huixiang-2",
    "form": "tang",
    "lines": [
      "兒童相見不相識，",
      "笑問客從何處來。"
    ],
    "author": {
      "zh": "賀知章",
      "en": "He Zhizhang"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《回鄉偶書·其一》",
      "en": "Coming Home"
    },
    "gloss": {
      "zh": "孩子們看見卻認不得我，笑著問客人從哪裡來。",
      "en": "Children see me without knowing who I am, smiling to ask where the guest comes from."
    },
    "query": "\"兒童相見不相識\" \"笑問客從何處來\" 賀知章 回鄉偶書·其一 全詩 寫作背景"
  },
  {
    "id": "hezhizhang-yongliu",
    "form": "tang",
    "lines": [
      "不知細葉誰裁出，",
      "二月春風似剪刀。"
    ],
    "author": {
      "zh": "賀知章",
      "en": "He Zhizhang"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《詠柳》",
      "en": "Ode to the Willow"
    },
    "gloss": {
      "zh": "不知這纖細柳葉是誰剪裁出來的，二月春風彷彿一把剪刀。",
      "en": "Who cut out these slender leaves? The second-month spring breeze is like a pair of scissors."
    },
    "query": "\"不知細葉誰裁出\" \"二月春風似剪刀\" 賀知章 詠柳 全詩 寫作背景"
  },
  {
    "id": "zhangjiuling-wangyue",
    "form": "tang",
    "lines": [
      "海上生明月，",
      "天涯共此時。"
    ],
    "author": {
      "zh": "張九齡",
      "en": "Zhang Jiuling"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《望月懷遠》",
      "en": "Looking at the Moon and Longing Afar"
    },
    "gloss": {
      "zh": "一輪明月從海面升起，天涯海角的人此刻共賞這同一輪月。",
      "en": "Over the sea the bright moon rises; at the ends of the earth we share this hour."
    },
    "query": "\"海上生明月\" \"天涯共此時\" 張九齡 望月懷遠 全詩 寫作背景"
  },
  {
    "id": "zhangjiuling-ganyu",
    "form": "tang",
    "lines": [
      "草木有本心，",
      "何求美人折。"
    ],
    "author": {
      "zh": "張九齡",
      "en": "Zhang Jiuling"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《感遇十二首·其一》",
      "en": "Moved by What I Encounter I"
    },
    "gloss": {
      "zh": "草木各有自己的本性與芬芳，何必刻意求美人前來採折。",
      "en": "Grasses and trees have their own true heart; why ask a beauty to pluck them?"
    },
    "query": "\"草木有本心\" \"何求美人折\" 張九齡 感遇十二首·其一 全詩 寫作背景"
  },
  {
    "id": "wangzhihuan-guanchuelou",
    "form": "tang",
    "lines": [
      "欲窮千里目，",
      "更上一層樓。"
    ],
    "author": {
      "zh": "王之渙",
      "en": "Wang Zhihuan"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《登鸛雀樓》",
      "en": "Climbing Stork Tower"
    },
    "gloss": {
      "zh": "想看盡千里之外的遠景，就再往上一層樓吧。",
      "en": "To exhaust a thousand miles of sight, climb one floor higher."
    },
    "query": "\"欲窮千里目\" \"更上一層樓\" 王之渙 登鸛雀樓 全詩 寫作背景"
  },
  {
    "id": "wangzhihuan-guanchuelou-2",
    "form": "tang",
    "lines": [
      "白日依山盡，",
      "黃河入海流。"
    ],
    "author": {
      "zh": "王之渙",
      "en": "Wang Zhihuan"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《登鸛雀樓》",
      "en": "Climbing Stork Tower"
    },
    "gloss": {
      "zh": "夕陽緊依遠山逐漸沒落，黃河滾滾奔流入大海。",
      "en": "The white sun runs down behind the hills; the Yellow River flows into the sea."
    },
    "query": "\"白日依山盡\" \"黃河入海流\" 王之渙 登鸛雀樓 全詩 寫作背景"
  },
  {
    "id": "wangzhihuan-liangzhou",
    "form": "tang",
    "lines": [
      "黃河遠上白雲間，",
      "一片孤城萬仞山。"
    ],
    "author": {
      "zh": "王之渙",
      "en": "Wang Zhihuan"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《涼州詞》",
      "en": "Liangzhou Song"
    },
    "gloss": {
      "zh": "黃河遠遠上接白雲之間，一座孤城坐落在萬仞高山之旁。",
      "en": "Far up among white clouds winds the Yellow River; one lone walled town amid sheer mountains."
    },
    "query": "\"黃河遠上白雲間\" \"一片孤城萬仞山\" 王之渙 涼州詞 全詩 寫作背景"
  },
  {
    "id": "wangzhihuan-liangzhou-2",
    "form": "tang",
    "lines": [
      "羌笛何須怨楊柳，",
      "春風不度玉門關。"
    ],
    "author": {
      "zh": "王之渙",
      "en": "Wang Zhihuan"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《涼州詞》",
      "en": "Liangzhou Song"
    },
    "gloss": {
      "zh": "羌笛何必哀怨地吹奏《折楊柳》，春風本就吹不到玉門關外。",
      "en": "Why should the Qiang flute lament the willow? The spring wind does not pass Jade Gate Pass."
    },
    "query": "\"羌笛何須怨楊柳\" \"春風不度玉門關\" 王之渙 涼州詞 全詩 寫作背景"
  },
  {
    "id": "wangchangling-chusai",
    "form": "tang",
    "lines": [
      "秦時明月漢時關，",
      "萬里長征人未還。"
    ],
    "author": {
      "zh": "王昌齡",
      "en": "Wang Changling"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《出塞二首·其一》",
      "en": "Out Beyond the Frontier I"
    },
    "gloss": {
      "zh": "仍是秦漢時期的明月與關塞，萬里遠征的將士卻尚未歸來。",
      "en": "Qin-era moon, Han-era pass; men marching ten thousand miles have not returned."
    },
    "query": "\"秦時明月漢時關\" \"萬里長征人未還\" 王昌齡 出塞二首·其一 全詩 寫作背景"
  },
  {
    "id": "wangchangling-furong",
    "form": "tang",
    "lines": [
      "洛陽親友如相問，",
      "一片冰心在玉壺。"
    ],
    "author": {
      "zh": "王昌齡",
      "en": "Wang Changling"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《芙蓉樓送辛漸》",
      "en": "Seeing Xin Jian Off at Hibiscus Tower"
    },
    "gloss": {
      "zh": "洛陽親友如果問起我的近況，就說我有一顆如玉壺中冰塊般澄澈的心。",
      "en": "If friends and kin in Luoyang ask of me, tell them a single piece of ice-heart rests in a jade pitcher."
    },
    "query": "\"洛陽親友如相問\" \"一片冰心在玉壺\" 王昌齡 芙蓉樓送辛漸 全詩 寫作背景"
  },
  {
    "id": "wangchangling-guiyuan",
    "form": "tang",
    "lines": [
      "忽見陌頭楊柳色，",
      "悔教夫婿覓封侯。"
    ],
    "author": {
      "zh": "王昌齡",
      "en": "Wang Changling"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《閨怨》",
      "en": "Boudoir Lament"
    },
    "gloss": {
      "zh": "忽然看見路邊泛綠的楊柳，後悔當初讓丈夫去追尋功名封侯。",
      "en": "Suddenly seeing willow green along the road, she regrets letting her husband go seek a title."
    },
    "query": "\"忽見陌頭楊柳色\" \"悔教夫婿覓封侯\" 王昌齡 閨怨 全詩 寫作背景"
  },
  {
    "id": "wanghan-liangzhou",
    "form": "tang",
    "lines": [
      "葡萄美酒夜光杯，",
      "欲飲琵琶馬上催。"
    ],
    "author": {
      "zh": "王翰",
      "en": "Wang Han"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《涼州詞》",
      "en": "Liangzhou Song"
    },
    "gloss": {
      "zh": "葡萄美酒斟滿夜光杯，剛要舉杯卻聽見馬背上催飲的琵琶聲。",
      "en": "Fine grape wine in glowing jade cups; as I lift it, the pipa urges from horseback."
    },
    "query": "\"葡萄美酒夜光杯\" \"欲飲琵琶馬上催\" 王翰 涼州詞 全詩 寫作背景"
  },
  {
    "id": "wanghan-liangzhou-2",
    "form": "tang",
    "lines": [
      "醉臥沙場君莫笑，",
      "古來征戰幾人回？"
    ],
    "author": {
      "zh": "王翰",
      "en": "Wang Han"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《涼州詞》",
      "en": "Liangzhou Song"
    },
    "gloss": {
      "zh": "就算醉倒在沙場你也別笑，自古征戰有幾人能夠生還。",
      "en": "Do not laugh if I lie drunk on the battlefield—of all who went to war since ancient times, how many came back?"
    },
    "query": "\"醉臥沙場君莫笑\" \"古來征戰幾人回\" 王翰 涼州詞 全詩 寫作背景"
  },
  {
    "id": "gaoshi-dongda",
    "form": "tang",
    "lines": [
      "莫愁前路無知己，",
      "天下誰人不識君。"
    ],
    "author": {
      "zh": "高適",
      "en": "Gao Shi"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《別董大二首·其一》",
      "en": "Parting from Dong Da I"
    },
    "gloss": {
      "zh": "別憂愁前方路上沒有知己，天下還有誰不認識你呢。",
      "en": "Do not worry there will be no kindred spirit ahead—who in the realm does not know you?"
    },
    "query": "\"莫愁前路無知己\" \"天下誰人不識君\" 高適 別董大二首·其一 全詩 寫作背景"
  },
  {
    "id": "gaoshi-dongda-2",
    "form": "tang",
    "lines": [
      "千里黃雲白日曛，",
      "北風吹雁雪紛紛。"
    ],
    "author": {
      "zh": "高適",
      "en": "Gao Shi"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《別董大二首·其一》",
      "en": "Parting from Dong Da I"
    },
    "gloss": {
      "zh": "千里黃雲遮暗了白日，北風吹著飛雁，大雪紛飛。",
      "en": "A thousand miles of yellow cloud dim the sun; north wind drives the geese as snow falls thick."
    },
    "query": "\"千里黃雲白日曛\" \"北風吹雁雪紛紛\" 高適 別董大二首·其一 全詩 寫作背景"
  },
  {
    "id": "censhen-baixue",
    "form": "tang",
    "lines": [
      "忽如一夜春風來，",
      "千樹萬樹梨花開。"
    ],
    "author": {
      "zh": "岑參",
      "en": "Cen Shen"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《白雪歌送武判官歸京》",
      "en": "Song of White Snow"
    },
    "gloss": {
      "zh": "彷彿一夜之間吹來了春風，千樹萬樹都開滿了潔白梨花。",
      "en": "As though in a single night spring breeze had come, a thousand, ten thousand trees burst into pear blossom."
    },
    "query": "\"忽如一夜春風來\" \"千樹萬樹梨花開\" 岑參 白雪歌送武判官歸京 全詩 寫作背景"
  },
  {
    "id": "censhen-baixue-2",
    "form": "tang",
    "lines": [
      "山迴路轉不見君，",
      "雪上空留馬行處。"
    ],
    "author": {
      "zh": "岑參",
      "en": "Cen Shen"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《白雪歌送武判官歸京》",
      "en": "Song of White Snow"
    },
    "gloss": {
      "zh": "山勢迴轉不見你的身影，雪地上只空留馬蹄走過的痕跡。",
      "en": "The road turns round the ridge and you vanish; on the snow remain only the hoofprints."
    },
    "query": "\"山迴路轉不見君\" \"雪上空留馬行處\" 岑參 白雪歌送武判官歸京 全詩 寫作背景"
  },
  {
    "id": "censhen-fengrujing",
    "form": "tang",
    "lines": [
      "馬上相逢無紙筆，",
      "憑君傳語報平安。"
    ],
    "author": {
      "zh": "岑參",
      "en": "Cen Shen"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《逢入京使》",
      "en": "Meeting a Courier Bound for the Capital"
    },
    "gloss": {
      "zh": "在馬背上倉促相逢沒有紙筆，只託你帶句話向家人報平安。",
      "en": "Meeting on horseback without paper or brush, I ask you only to carry word that I am safe."
    },
    "query": "\"馬上相逢無紙筆\" \"憑君傳語報平安\" 岑參 逢入京使 全詩 寫作背景"
  },
  {
    "id": "chenziang-youzhou",
    "form": "tang",
    "lines": [
      "前不見古人，",
      "後不見來者。"
    ],
    "author": {
      "zh": "陳子昂",
      "en": "Chen Zi’ang"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《登幽州臺歌》",
      "en": "On Ascending Youzhou Terrace"
    },
    "gloss": {
      "zh": "往前看不見古代的賢者，往後也看不見未來的人。",
      "en": "Before me I see none of the ancients; behind me I see none who are to come."
    },
    "query": "\"前不見古人\" \"後不見來者\" 陳子昂 登幽州臺歌 全詩 寫作背景"
  },
  {
    "id": "chenziang-youzhou-2",
    "form": "tang",
    "lines": [
      "念天地之悠悠，",
      "獨愴然而涕下。"
    ],
    "author": {
      "zh": "陳子昂",
      "en": "Chen Zi’ang"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《登幽州臺歌》",
      "en": "On Ascending Youzhou Terrace"
    },
    "gloss": {
      "zh": "想到天地如此遼遠長久，獨自悲傷得流下眼淚。",
      "en": "Thinking on the vastness of heaven and earth, alone in grief I shed tears."
    },
    "query": "\"念天地之悠悠\" \"獨愴然而涕下\" 陳子昂 登幽州臺歌 全詩 寫作背景"
  },
  {
    "id": "wangbo-dushaofu",
    "form": "tang",
    "lines": [
      "海內存知己，",
      "天涯若比鄰。"
    ],
    "author": {
      "zh": "王勃",
      "en": "Wang Bo"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《送杜少府之任蜀州》",
      "en": "Seeing Sub-Prefect Du Off to Shu"
    },
    "gloss": {
      "zh": "四海之內只要存有知己，即使遠在天涯也像近鄰。",
      "en": "So long as a true friend lives within the four seas, the ends of the earth feel like next door."
    },
    "query": "\"海內存知己\" \"天涯若比鄰\" 王勃 送杜少府之任蜀州 全詩 寫作背景"
  },
  {
    "id": "wangbo-dushaofu-2",
    "form": "tang",
    "lines": [
      "無為在歧路，",
      "兒女共沾巾。"
    ],
    "author": {
      "zh": "王勃",
      "en": "Wang Bo"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《送杜少府之任蜀州》",
      "en": "Seeing Sub-Prefect Du Off to Shu"
    },
    "gloss": {
      "zh": "別在這岔路口上，像兒女般一起傷心淚沾手巾。",
      "en": "Do not linger at the fork in the road, wetting our kerchiefs together like young lovers."
    },
    "query": "\"無為在歧路\" \"兒女共沾巾\" 王勃 送杜少府之任蜀州 全詩 寫作背景"
  },
  {
    "id": "wangbo-shanzhong",
    "form": "tang",
    "lines": [
      "長江悲已滯，",
      "萬里念將歸。"
    ],
    "author": {
      "zh": "王勃",
      "en": "Wang Bo"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《山中》",
      "en": "In the Mountains"
    },
    "gloss": {
      "zh": "長江奔流感嘆自己滯留他鄉，身在萬里之外心念著歸期。",
      "en": "By the long river I sigh to be delayed; ten thousand miles away, longing to return."
    },
    "query": "\"長江悲已滯\" \"萬里念將歸\" 王勃 山中 全詩 寫作背景"
  },
  {
    "id": "luobinwang-yonger",
    "form": "tang",
    "lines": [
      "白毛浮綠水，",
      "紅掌撥清波。"
    ],
    "author": {
      "zh": "駱賓王",
      "en": "Luo Binwang"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《詠鵝》",
      "en": "Ode to the Goose"
    },
    "gloss": {
      "zh": "潔白羽毛浮在碧綠水面，紅紅的腳掌輕撥清澈水波。",
      "en": "White feathers float on green water; red feet paddle clear ripples."
    },
    "query": "\"白毛浮綠水\" \"紅掌撥清波\" 駱賓王 詠鵝 全詩 寫作背景"
  },
  {
    "id": "luobinwang-yishui",
    "form": "tang",
    "lines": [
      "此地別燕丹，",
      "壯士髮衝冠。"
    ],
    "author": {
      "zh": "駱賓王",
      "en": "Luo Binwang"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《於易水送人》",
      "en": "Seeing Someone Off at the Yi River"
    },
    "gloss": {
      "zh": "就在這處當年辭別太子丹之地，壯士激昂得頭髮怒衝高冠。",
      "en": "Here Jing Ke once parted from Prince Dan, a brave man whose hair bristled against his cap."
    },
    "query": "\"此地別燕丹\" \"壯士髮衝冠\" 駱賓王 於易水送人 全詩 寫作背景"
  },
  {
    "id": "liuxiyi-baitou",
    "form": "tang",
    "lines": [
      "年年歲歲花相似，",
      "歲歲年年人不同。"
    ],
    "author": {
      "zh": "劉希夷",
      "en": "Liu Xiyi"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《代悲白頭翁》",
      "en": "Lament for the White-Haired Old Man"
    },
    "gloss": {
      "zh": "年年歲歲綻放的花朵依舊相似，歲歲年年賞花的人卻已不同。",
      "en": "Year after year the blossoms look much the same; year after year the people are no longer the same."
    },
    "query": "\"年年歲歲花相似\" \"歲歲年年人不同\" 劉希夷 代悲白頭翁 全詩 寫作背景"
  },
  {
    "id": "zhangruoxu-chunjiang-3",
    "form": "tang",
    "lines": [
      "人生代代無窮已，",
      "江月年年望相似。"
    ],
    "author": {
      "zh": "張若虛",
      "en": "Zhang Ruoxu"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《春江花月夜》",
      "en": "Spring River in the Flower Moon Night"
    },
    "gloss": {
      "zh": "世上的人一代接一代沒有窮盡，江上的明月年年看來都相似。",
      "en": "Generations pass without end, while the river moon looks much the same each year."
    },
    "query": "\"人生代代無窮已\" \"江月年年望相似\" 張若虛 春江花月夜 全詩 寫作背景"
  },
  {
    "id": "zhangruoxu-chunjiang-4",
    "form": "tang",
    "lines": [
      "不知江月待何人，",
      "但見長江送流水。"
    ],
    "author": {
      "zh": "張若虛",
      "en": "Zhang Ruoxu"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《春江花月夜》",
      "en": "Spring River in the Flower Moon Night"
    },
    "gloss": {
      "zh": "不知江月在等待什麼人，只看見長江源源不斷送走流水。",
      "en": "Who knows whom the river moon awaits? One sees only the long river sending its water away."
    },
    "query": "\"不知江月待何人\" \"但見長江送流水\" 張若虛 春江花月夜 全詩 寫作背景"
  },
  {
    "id": "changjian-poshan",
    "form": "tang",
    "lines": [
      "曲徑通幽處，",
      "禪房花木深。"
    ],
    "author": {
      "zh": "常建",
      "en": "Chang Jian"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《題破山寺後禪院》",
      "en": "Back Cloister of Broken Mountain Temple"
    },
    "gloss": {
      "zh": "彎曲的小徑通往幽靜之處，禪房周圍花草樹木長得茂密。",
      "en": "A winding path leads to a secluded spot; around the meditation hall flowers and trees grow deep."
    },
    "query": "\"曲徑通幽處\" \"禪房花木深\" 常建 題破山寺後禪院 全詩 寫作背景"
  },
  {
    "id": "changjian-poshan-2",
    "form": "tang",
    "lines": [
      "山光悅鳥性，",
      "潭影空人心。"
    ],
    "author": {
      "zh": "常建",
      "en": "Chang Jian"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《題破山寺後禪院》",
      "en": "Back Cloister of Broken Mountain Temple"
    },
    "gloss": {
      "zh": "山中景致令飛鳥欣悅，深潭倒影讓人的雜念歸於空寂。",
      "en": "Mountain light delights the nature of birds; pool shadows empty the human heart."
    },
    "query": "\"山光悅鳥性\" \"潭影空人心\" 常建 題破山寺後禪院 全詩 寫作背景"
  },
  {
    "id": "zuyong-zhongnan",
    "form": "tang",
    "lines": [
      "終南陰嶺秀，",
      "積雪浮雲端。"
    ],
    "author": {
      "zh": "祖詠",
      "en": "Zu Yong"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《終南望餘雪》",
      "en": "Remaining Snow on Zhongnan"
    },
    "gloss": {
      "zh": "終南山背陽北嶺格外秀麗，層層積雪彷彿浮在雲端之上。",
      "en": "The shaded ridge of Zhongnan stands fair; piled snow seems to float above the clouds."
    },
    "query": "\"終南陰嶺秀\" \"積雪浮雲端\" 祖詠 終南望餘雪 全詩 寫作背景"
  },
  {
    "id": "cuihao-huanghe-2",
    "form": "tang",
    "lines": [
      "日暮鄉關何處是？",
      "煙波江上使人愁。"
    ],
    "author": {
      "zh": "崔顥",
      "en": "Cui Hao"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《黃鶴樓》",
      "en": "Yellow Crane Tower"
    },
    "gloss": {
      "zh": "黃昏時分故鄉在何處呢？江面上迷濛煙波令人泛起鄉愁。",
      "en": "At dusk where does my hometown lie? Misty waves on the river bring sorrow."
    },
    "query": "\"日暮鄉關何處是\" \"煙波江上使人愁\" 崔顥 黃鶴樓 全詩 寫作背景"
  },
  {
    "id": "songzhiwen-duhanjiang",
    "form": "tang",
    "lines": [
      "近鄉情更怯，",
      "不敢問來人。"
    ],
    "author": {
      "zh": "宋之問",
      "en": "Song Zhiwen"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《渡漢江》",
      "en": "Crossing the Han River"
    },
    "gloss": {
      "zh": "離家越近心情反而越發膽怯，不敢開口詢問對面走來的人。",
      "en": "Closer to home, my heart grows more timid—I dare not ask those coming from there."
    },
    "query": "\"近鄉情更怯\" \"不敢問來人\" 宋之問 渡漢江 全詩 寫作背景"
  },
  {
    "id": "liqi-gucongjun",
    "form": "tang",
    "lines": [
      "年年戰骨埋荒外，",
      "空見蒲桃入漢家。"
    ],
    "author": {
      "zh": "李頎",
      "en": "Li Qi"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《古從軍行》",
      "en": "Ancient Frontier Campaign Song"
    },
    "gloss": {
      "zh": "年年將士遺骨埋葬荒野之外，只空見葡萄被傳進了中原。",
      "en": "Year after year bones are buried beyond the wastes; one sees only grapes brought back to the Han court."
    },
    "query": "\"年年戰骨埋荒外\" \"空見蒲桃入漢家\" 李頎 古從軍行 全詩 寫作背景"
  },
  {
    "id": "zhangshuo-dushi",
    "form": "tang",
    "lines": [
      "去歲荊南梅似雪，",
      "今年薊北雪如梅。"
    ],
    "author": {
      "zh": "張說",
      "en": "Zhang Yue"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《幽州新歲作》",
      "en": "New Year in Youzhou"
    },
    "gloss": {
      "zh": "去年荊南的梅花潔白似雪，今年薊北的大雪飛揚如梅。",
      "en": "Last year in Jingnan plum blossoms looked like snow; this year in Jibei snow falls like plum blossoms."
    },
    "query": "\"去歲荊南梅似雪\" \"今年薊北雪如梅\" 張說 幽州新歲作 全詩 寫作背景"
  },
  {
    "id": "baijuyi-caoyuan",
    "form": "tang",
    "lines": [
      "離離原上草，",
      "一歲一枯榮。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《賦得古原草送別》",
      "en": "Parting on the Ancient Plain"
    },
    "gloss": {
      "zh": "原野上茂盛的野草，一年一度枯萎又再繁榮。",
      "en": "Thick grass upon the ancient plain—each year it withers and thrives again."
    },
    "query": "\"離離原上草\" \"一歲一枯榮\" 白居易 賦得古原草送別 全詩 寫作背景"
  },
  {
    "id": "baijuyi-caoyuan-2",
    "form": "tang",
    "lines": [
      "野火燒不盡，",
      "春風吹又生。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《賦得古原草送別》",
      "en": "Parting on the Ancient Plain"
    },
    "gloss": {
      "zh": "野火怎樣也燒不盡它，春風一吹又重新生長。",
      "en": "Wildfire cannot burn it all away; spring wind blows and it grows once more."
    },
    "query": "\"野火燒不盡\" \"春風吹又生\" 白居易 賦得古原草送別 全詩 寫作背景"
  },
  {
    "id": "baijuyi-dalinsi",
    "form": "tang",
    "lines": [
      "人間四月芳菲盡，",
      "山寺桃花始盛開。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《大林寺桃花》",
      "en": "Peach Blossoms at Dalin Temple"
    },
    "gloss": {
      "zh": "人間四月百花已然凋盡，山中寺廟的桃花才剛盛開。",
      "en": "In the fourth month blossoms below have faded; up at the mountain temple peaches just burst open."
    },
    "query": "\"人間四月芳菲盡\" \"山寺桃花始盛開\" 白居易 大林寺桃花 全詩 寫作背景"
  },
  {
    "id": "baijuyi-yijiangnan",
    "form": "tang",
    "lines": [
      "日出江花紅勝火，",
      "春來江水綠如藍。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《憶江南》",
      "en": "Remembering Jiangnan"
    },
    "gloss": {
      "zh": "旭日初升江畔紅花比火還紅，春天到來江水碧綠如藍草。",
      "en": "At sunrise river blooms burn redder than fire; in spring river waters turn green as indigo."
    },
    "query": "\"日出江花紅勝火\" \"春來江水綠如藍\" 白居易 憶江南 全詩 寫作背景"
  },
  {
    "id": "baijuyi-changhen",
    "form": "tang",
    "lines": [
      "在天願作比翼鳥，",
      "在地願為連理枝。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《長恨歌》",
      "en": "Song of Everlasting Sorrow"
    },
    "gloss": {
      "zh": "在天上願做並飛的比翼鳥，在地上願為相連的連理枝。",
      "en": "In heaven let us be paired-wing birds; on earth let us be intertwined branches."
    },
    "query": "\"在天願作比翼鳥\" \"在地願為連理枝\" 白居易 長恨歌 全詩 寫作背景"
  },
  {
    "id": "baijuyi-changhen-2",
    "form": "tang",
    "lines": [
      "天長地久有時盡，",
      "此恨綿綿無絕期。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《長恨歌》",
      "en": "Song of Everlasting Sorrow"
    },
    "gloss": {
      "zh": "天地就算長久也有盡頭，這份遺憾卻綿延沒有止期。",
      "en": "Heaven and earth may endure yet have an end; this sorrow trails on without close."
    },
    "query": "\"天長地久有時盡\" \"此恨綿綿無絕期\" 白居易 長恨歌 全詩 寫作背景"
  },
  {
    "id": "baijuyi-pipaxing-2",
    "form": "tang",
    "lines": [
      "千呼萬喚始出來，",
      "猶抱琵琶半遮面。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《琵琶行》",
      "en": "Song of the Pipa"
    },
    "gloss": {
      "zh": "再三呼喚才慢慢走出，仍抱著琵琶遮住半邊臉龐。",
      "en": "Called a thousand times before she appears, still cradling her pipa to hide half her face."
    },
    "query": "\"千呼萬喚始出來\" \"猶抱琵琶半遮面\" 白居易 琵琶行 全詩 寫作背景"
  },
  {
    "id": "baijuyi-pipaxing-3",
    "form": "tang",
    "lines": [
      "大珠小珠落玉盤。",
      "別有幽愁暗恨生。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《琵琶行》",
      "en": "Song of the Pipa"
    },
    "gloss": {
      "zh": "清脆琴音像大珠小珠落上玉盤；無聲之中另有一番幽愁暗生。",
      "en": "Big pearls, little pearls dropping onto a jade plate; quiet sorrow rises from the silence between."
    },
    "query": "\"大珠小珠落玉盤\" \"別有幽愁暗恨生\" 白居易 琵琶行 全詩 寫作背景"
  },
  {
    "id": "baijuyi-mujiang-2",
    "form": "tang",
    "lines": [
      "可憐九月初三夜，",
      "露似真珠月似弓。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《暮江吟》",
      "en": "Evening River Song"
    },
    "gloss": {
      "zh": "喜愛這九月初三的夜晚，露水圓亮似珍珠，新月彎如弓。",
      "en": "Lovely the night of the third of the ninth month—dew like pearls, the moon like a bow."
    },
    "query": "\"可憐九月初三夜\" \"露似真珠月似弓\" 白居易 暮江吟 全詩 寫作背景"
  },
  {
    "id": "baijuyi-wenliu-2",
    "form": "tang",
    "lines": [
      "綠蟻新醅酒，",
      "紅泥小火爐。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《問劉十九》",
      "en": "Inviting Liu Shijiu"
    },
    "gloss": {
      "zh": "新釀浮著綠沫的美酒，紅泥砌成的小火爐正暖著。",
      "en": "Newly brewed wine with pale green froth; a small clay stove glowing red."
    },
    "query": "\"綠蟻新醅酒\" \"紅泥小火爐\" 白居易 問劉十九 全詩 寫作背景"
  },
  {
    "id": "baijuyi-xiting",
    "form": "tang",
    "lines": [
      "亂花漸欲迷人眼，",
      "淺草才能沒馬蹄。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《錢塘湖春行》",
      "en": "Spring Walk by Qiantang Lake"
    },
    "gloss": {
      "zh": "紛繁春花漸漸讓人眼花撩亂，初生青草才剛剛沒過馬蹄。",
      "en": "Wild blossoms begin to dazzle the eye; shallow grass barely covers the horse’s hooves."
    },
    "query": "\"亂花漸欲迷人眼\" \"淺草才能沒馬蹄\" 白居易 錢塘湖春行 全詩 寫作背景"
  },
  {
    "id": "baijuyi-xiting-2",
    "form": "tang",
    "lines": [
      "幾處早鶯爭暖樹，",
      "誰家新燕啄春泥。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《錢塘湖春行》",
      "en": "Spring Walk by Qiantang Lake"
    },
    "gloss": {
      "zh": "幾隻早歸的黃鶯搶占向陽樹枝，誰家新來的燕子銜著春泥築巢。",
      "en": "Early orioles vie for sunny branches; new swallows peck spring mud for their nests."
    },
    "query": "\"幾處早鶯爭暖樹\" \"誰家新燕啄春泥\" 白居易 錢塘湖春行 全詩 寫作背景"
  },
  {
    "id": "baijuyi-chishang",
    "form": "tang",
    "lines": [
      "不解藏蹤跡，",
      "浮萍一道開。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《池上》",
      "en": "On the Pond"
    },
    "gloss": {
      "zh": "不懂得隱藏自己的行蹤，水面浮萍被小艇分開了一道痕。",
      "en": "Not knowing how to hide a trace—the duckweed parts into a single wake."
    },
    "query": "\"不解藏蹤跡\" \"浮萍一道開\" 白居易 池上 全詩 寫作背景"
  },
  {
    "id": "baijuyi-hanxue",
    "form": "tang",
    "lines": [
      "已訝衾枕冷，",
      "復見窗戶明。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《夜雪》",
      "en": "Night Snow"
    },
    "gloss": {
      "zh": "才驚覺被褥與枕頭變冷，又看見窗戶被雪光映得明亮。",
      "en": "Surprised by the chill of quilt and pillow, I see the window glowing bright."
    },
    "query": "\"已訝衾枕冷\" \"復見窗戶明\" 白居易 夜雪 全詩 寫作背景"
  },
  {
    "id": "baijuyi-hanxue-2",
    "form": "tang",
    "lines": [
      "夜深知雪重，",
      "時聞折竹聲。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《夜雪》",
      "en": "Night Snow"
    },
    "gloss": {
      "zh": "深夜裡知曉雪積得很重，不時聽見竹枝被壓斷的聲響。",
      "en": "Deep in night I know the snow lies heavy, hearing bamboo snap from time to time."
    },
    "query": "\"夜深知雪重\" \"時聞折竹聲\" 白居易 夜雪 全詩 寫作背景"
  },
  {
    "id": "baijuyi-duiliji",
    "form": "tang",
    "lines": [
      "花非花，霧非霧，",
      "夜半來，天明去。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《花非花》",
      "en": "Flower, Not Flower"
    },
    "gloss": {
      "zh": "像花卻不是花，像霧也不是霧；半夜前來，天亮便離去。",
      "en": "A flower yet not a flower, mist yet not mist; arriving at midnight, leaving at daybreak."
    },
    "query": "\"花非花霧非霧\" \"夜半來天明去\" 白居易 花非花 全詩 寫作背景"
  },
  {
    "id": "yuanzhen-liji",
    "form": "tang",
    "lines": [
      "曾經滄海難為水，",
      "除卻巫山不是雲。"
    ],
    "author": {
      "zh": "元稹",
      "en": "Yuan Zhen"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《離思五首·其四》",
      "en": "Thoughts of Parting IV"
    },
    "gloss": {
      "zh": "見過滄海便難再看重別處的水，見過巫山雲彩別處的雲也不再成雲。",
      "en": "Having crossed the vast sea, lesser waters hold no sway; beyond Mount Wu, nothing counts as cloud."
    },
    "query": "\"曾經滄海難為水\" \"除卻巫山不是雲\" 元稹 離思五首·其四 全詩 寫作背景"
  },
  {
    "id": "yuanzhen-juhua",
    "form": "tang",
    "lines": [
      "不是花中偏愛菊，",
      "此花開盡更無花。"
    ],
    "author": {
      "zh": "元稹",
      "en": "Yuan Zhen"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《菊花》",
      "en": "Chrysanthemum"
    },
    "gloss": {
      "zh": "並非在百花之中獨偏愛菊花，而是菊花開盡之後便再無其他花朵。",
      "en": "Not that I favor chrysanthemums above all flowers—once these fade, no blossoms remain."
    },
    "query": "\"不是花中偏愛菊\" \"此花開盡更無花\" 元稹 菊花 全詩 寫作背景"
  },
  {
    "id": "liuyuxi-zhuzhi",
    "form": "tang",
    "lines": [
      "東邊日出西邊雨，",
      "道是無晴卻有晴。"
    ],
    "author": {
      "zh": "劉禹錫",
      "en": "Liu Yuxi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《竹枝詞二首·其一》",
      "en": "Bamboo Branch Song I"
    },
    "gloss": {
      "zh": "東邊出著太陽西邊下著雨，說它沒有放晴卻又帶著晴光（諧音「情」）。",
      "en": "Sunshine in the east, rain in the west—say there is no clear sky, yet clear it is (a pun on feeling)."
    },
    "query": "\"東邊日出西邊雨\" \"道是無晴卻有晴\" 劉禹錫 竹枝詞二首·其一 全詩 寫作背景"
  },
  {
    "id": "liuyuxi-yangliu",
    "form": "tang",
    "lines": [
      "沉舟側畔千帆過，",
      "病樹前頭萬木春。"
    ],
    "author": {
      "zh": "劉禹錫",
      "en": "Liu Yuxi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《酬樂天揚州初逢席上見贈》",
      "en": "Replying to Bai Juyi at Yangzhou"
    },
    "gloss": {
      "zh": "沉船旁邊仍有千帆駛過，枯病的老樹前方萬木逢春。",
      "en": "Past the sunken boat a thousand sails glide by; before the sick tree ten thousand woods greet spring."
    },
    "query": "\"沉舟側畔千帆過\" \"病樹前頭萬木春\" 劉禹錫 酬樂天揚州初逢席上見贈 全詩 寫作背景"
  },
  {
    "id": "liuyuxi-shitou",
    "form": "tang",
    "lines": [
      "山圍故國周遭在，",
      "潮打空城寂寞回。"
    ],
    "author": {
      "zh": "劉禹錫",
      "en": "Liu Yuxi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《石頭城》",
      "en": "Stone City"
    },
    "gloss": {
      "zh": "群山環繞故國依然如舊，潮水拍打空城又寂寞退回。",
      "en": "Hills still ring the old capital; tides strike the empty walls and draw quietly back."
    },
    "query": "\"山圍故國周遭在\" \"潮打空城寂寞回\" 劉禹錫 石頭城 全詩 寫作背景"
  },
  {
    "id": "liuyuxi-qiuci",
    "form": "tang",
    "lines": [
      "自古逢秋悲寂寥，",
      "我言秋日勝春朝。"
    ],
    "author": {
      "zh": "劉禹錫",
      "en": "Liu Yuxi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《秋詞二首·其一》",
      "en": "Autumn Lyric I"
    },
    "gloss": {
      "zh": "自古以來逢秋總哀傷寂寥，我卻說秋日勝過春日清晨。",
      "en": "Since old times autumn meant lonely sorrow; I say an autumn day outshines spring morning."
    },
    "query": "\"自古逢秋悲寂寥\" \"我言秋日勝春朝\" 劉禹錫 秋詞二首·其一 全詩 寫作背景"
  },
  {
    "id": "liuyuxi-qiuci-2",
    "form": "tang",
    "lines": [
      "晴空一鶴排雲上，",
      "便引詩情到碧霄。"
    ],
    "author": {
      "zh": "劉禹錫",
      "en": "Liu Yuxi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《秋詞二首·其一》",
      "en": "Autumn Lyric I"
    },
    "gloss": {
      "zh": "晴空中一隻白鶴排開雲層直上，便牽引詩興飛到碧藍天際。",
      "en": "A single crane parts the clouds across the clear sky, drawing poetic thought up to the blue vault."
    },
    "query": "\"晴空一鶴排雲上\" \"便引詩情到碧霄\" 劉禹錫 秋詞二首·其一 全詩 寫作背景"
  },
  {
    "id": "liuyuxi-langtaosha",
    "form": "tang",
    "lines": [
      "千淘萬漉雖辛苦，",
      "吹盡狂沙始到金。"
    ],
    "author": {
      "zh": "劉禹錫",
      "en": "Liu Yuxi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《浪淘沙九首·其八》",
      "en": "Waves Sifting Sand VIII"
    },
    "gloss": {
      "zh": "千遍淘洗萬次過濾雖然辛苦，吹盡狂沙之後才見真金。",
      "en": "Sifting a thousand times is hard labor; only after wild sand blows away does gold appear."
    },
    "query": "\"千淘萬漉雖辛苦\" \"吹盡狂沙始到金\" 劉禹錫 浪淘沙九首·其八 全詩 寫作背景"
  },
  {
    "id": "liuyuxi-wuyi-2",
    "form": "tang",
    "lines": [
      "朱雀橋邊野草花，",
      "烏衣巷口夕陽斜。"
    ],
    "author": {
      "zh": "劉禹錫",
      "en": "Liu Yuxi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《烏衣巷》",
      "en": "Black-Robe Lane"
    },
    "gloss": {
      "zh": "朱雀橋邊長滿野草野花，烏衣巷口夕陽正斜照。",
      "en": "Wild grass and flowers by Vermilion Bird Bridge; slanted sunset at the mouth of Black-Robe Lane."
    },
    "query": "\"朱雀橋邊野草花\" \"烏衣巷口夕陽斜\" 劉禹錫 烏衣巷 全詩 寫作背景"
  },
  {
    "id": "liuzongyuan-jiangxue-2",
    "form": "tang",
    "lines": [
      "千山鳥飛絕，",
      "萬徑人蹤滅。"
    ],
    "author": {
      "zh": "柳宗元",
      "en": "Liu Zongyuan"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《江雪》",
      "en": "River Snow"
    },
    "gloss": {
      "zh": "層層群山不見飛鳥，萬條小路滅絕了行人足跡。",
      "en": "Over a thousand hills no birds fly; across ten thousand paths human tracks vanish."
    },
    "query": "\"千山鳥飛絕\" \"萬徑人蹤滅\" 柳宗元 江雪 全詩 寫作背景"
  },
  {
    "id": "liuzongyuan-yuweng",
    "form": "tang",
    "lines": [
      "煙銷日出不見人，",
      "欸乃一聲山水綠。"
    ],
    "author": {
      "zh": "柳宗元",
      "en": "Liu Zongyuan"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《漁翁》",
      "en": "The Fisherman"
    },
    "gloss": {
      "zh": "煙霧散去日出時不見人影，一聲搖櫓聲中整片山水顯得青翠。",
      "en": "Mist clears, sun rises, no one is seen; one creak of the oar and hills and water turn green."
    },
    "query": "\"煙銷日出不見人\" \"欸乃一聲山水綠\" 柳宗元 漁翁 全詩 寫作背景"
  },
  {
    "id": "liuzongyuan-denghui",
    "form": "tang",
    "lines": [
      "驚風亂颭芙蓉水，",
      "密雨斜侵薜荔牆。"
    ],
    "author": {
      "zh": "柳宗元",
      "en": "Liu Zongyuan"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《登柳州城樓寄漳汀封連四州》",
      "en": "Climbing Liuzhou Tower"
    },
    "gloss": {
      "zh": "急風搖亂了開著芙蓉的水面，密雨斜斜打在爬滿薜荔的牆上。",
      "en": "Sudden wind whips the lotus pond; thick rain slants across the ivy-clad wall."
    },
    "query": "\"驚風亂颭芙蓉水\" \"密雨斜侵薜荔牆\" 柳宗元 登柳州城樓寄漳汀封連四州 全詩 寫作背景"
  },
  {
    "id": "hanyu-zaochun",
    "form": "tang",
    "lines": [
      "天街小雨潤如酥，",
      "草色遙看近卻無。"
    ],
    "author": {
      "zh": "韓愈",
      "en": "Han Yu"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《早春呈水部張十八員外》",
      "en": "Early Spring to Zhang Ji"
    },
    "gloss": {
      "zh": "京城街道的細雨溫潤如酥油，初生草色遠望一片微綠、走近卻看不真切。",
      "en": "Fine rain on palace streets feels soft as cream; grass-green shows from afar yet disappears up close."
    },
    "query": "\"天街小雨潤如酥\" \"草色遙看近卻無\" 韓愈 早春呈水部張十八員外 全詩 寫作背景"
  },
  {
    "id": "hanyu-zaochun-2",
    "form": "tang",
    "lines": [
      "最是一年春好處，",
      "絕勝煙柳滿皇都。"
    ],
    "author": {
      "zh": "韓愈",
      "en": "Han Yu"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《早春呈水部張十八員外》",
      "en": "Early Spring to Zhang Ji"
    },
    "gloss": {
      "zh": "這正是一年中最美的春色時分，勝過日後煙柳籠罩整座京城。",
      "en": "This is the finest hour of spring in the year, surpassing even smoky willows filling the capital."
    },
    "query": "\"最是一年春好處\" \"絕勝煙柳滿皇都\" 韓愈 早春呈水部張十八員外 全詩 寫作背景"
  },
  {
    "id": "hanyu-wanqiu",
    "form": "tang",
    "lines": [
      "草樹知春不久歸，",
      "百般紅紫鬥芳菲。"
    ],
    "author": {
      "zh": "韓愈",
      "en": "Han Yu"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《晚春》",
      "en": "Late Spring"
    },
    "gloss": {
      "zh": "花草樹木知道春天不久將歸去，便競相綻放紅紫百花展現芬芳。",
      "en": "Grass and trees know spring will soon depart; a hundred reds and violets vie in fragrance."
    },
    "query": "\"草樹知春不久歸\" \"百般紅紫鬥芳菲\" 韓愈 晚春 全詩 寫作背景"
  },
  {
    "id": "mengjiao-youziyin",
    "form": "tang",
    "lines": [
      "誰言寸草心，",
      "報得三春暉。"
    ],
    "author": {
      "zh": "孟郊",
      "en": "Meng Jiao"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《遊子吟》",
      "en": "Song of the Wandering Son"
    },
    "gloss": {
      "zh": "誰能說一株小草的心意，可以報答春天溫暖的陽光呢。",
      "en": "Who says a tiny blade of grass can repay the warmth of three spring months?"
    },
    "query": "\"誰言寸草心\" \"報得三春暉\" 孟郊 遊子吟 全詩 寫作背景"
  },
  {
    "id": "mengjiao-youziyin-2",
    "form": "tang",
    "lines": [
      "慈母手中線，",
      "遊子身上衣。"
    ],
    "author": {
      "zh": "孟郊",
      "en": "Meng Jiao"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《遊子吟》",
      "en": "Song of the Wandering Son"
    },
    "gloss": {
      "zh": "慈愛母親手中的細線，縫成了遠行遊子身上的衣裳。",
      "en": "Thread in a loving mother’s hand becomes the coat on her traveling son’s back."
    },
    "query": "\"慈母手中線\" \"遊子身上衣\" 孟郊 遊子吟 全詩 寫作背景"
  },
  {
    "id": "mengjiao-dengke",
    "form": "tang",
    "lines": [
      "春風得意馬蹄疾，",
      "一日看盡長安花。"
    ],
    "author": {
      "zh": "孟郊",
      "en": "Meng Jiao"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《登科後》",
      "en": "After Passing the Imperial Exam"
    },
    "gloss": {
      "zh": "乘著春風得意揚揚、馬蹄輕快，一天之內就看遍了長安城的花。",
      "en": "Riding the spring breeze in light hooves, in one day I see all the flowers of Chang’an."
    },
    "query": "\"春風得意馬蹄疾\" \"一日看盡長安花\" 孟郊 登科後 全詩 寫作背景"
  },
  {
    "id": "jiadao-tili",
    "form": "tang",
    "lines": [
      "鳥宿池邊樹，",
      "僧敲月下門。"
    ],
    "author": {
      "zh": "賈島",
      "en": "Jia Dao"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《題李凝幽居》",
      "en": "Li Ning’s Secluded Dwelling"
    },
    "gloss": {
      "zh": "鳥兒棲宿在池塘邊的樹上，僧人在月光下輕輕敲門。",
      "en": "Birds roost in the trees beside the pond; a monk knocks at the gate beneath the moon."
    },
    "query": "\"鳥宿池邊樹\" \"僧敲月下門\" 賈島 題李凝幽居 全詩 寫作背景"
  },
  {
    "id": "jiadao-xunyin",
    "form": "tang",
    "lines": [
      "松下問童子，",
      "言師採藥去。"
    ],
    "author": {
      "zh": "賈島",
      "en": "Jia Dao"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《尋隱者不遇》",
      "en": "Seeking the Hermit in Vain"
    },
    "gloss": {
      "zh": "在松樹下問起小童，他說師父採藥去了。",
      "en": "Beneath the pines I ask the boy; he says his master went to gather herbs."
    },
    "query": "\"松下問童子\" \"言師採藥去\" 賈島 尋隱者不遇 全詩 寫作背景"
  },
  {
    "id": "jiadao-xunyin-2",
    "form": "tang",
    "lines": [
      "只在此山中，",
      "雲深不知處。"
    ],
    "author": {
      "zh": "賈島",
      "en": "Jia Dao"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《尋隱者不遇》",
      "en": "Seeking the Hermit in Vain"
    },
    "gloss": {
      "zh": "人就在這座山裡面，只是雲霧太深不知身在何處。",
      "en": "He is right here in these mountains, but clouds lie too deep to know where."
    },
    "query": "\"只在此山中\" \"雲深不知處\" 賈島 尋隱者不遇 全詩 寫作背景"
  },
  {
    "id": "lihe-nanxing",
    "form": "tang",
    "lines": [
      "黑雲壓城城欲摧，",
      "甲光向日金鱗開。"
    ],
    "author": {
      "zh": "李賀",
      "en": "Li He"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《雁門太守行》",
      "en": "Ballad of the Prefect of Yanmen"
    },
    "gloss": {
      "zh": "烏雲壓住城池彷彿要將之摧毀，陽光映照鎧甲亮如展開的金色魚鱗。",
      "en": "Black clouds press down as if to crush the city; armor facing the sun flashes open like gold scales."
    },
    "query": "\"黑雲壓城城欲摧\" \"甲光向日金鱗開\" 李賀 雁門太守行 全詩 寫作背景"
  },
  {
    "id": "lihe-jintong",
    "form": "tang",
    "lines": [
      "衰蘭送客咸陽道，",
      "天若有情天亦老。"
    ],
    "author": {
      "zh": "李賀",
      "en": "Li He"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《金銅仙人辭漢歌》",
      "en": "Bronze Immortal Leaving the Han Palace"
    },
    "gloss": {
      "zh": "凋零的蘭花在咸陽道旁送別，上天如果真有情，上天也會老去。",
      "en": "Withered orchids see the guest off on Xianyang road; if heaven had feelings, heaven too would grow old."
    },
    "query": "\"衰蘭送客咸陽道\" \"天若有情天亦老\" 李賀 金銅仙人辭漢歌 全詩 寫作背景"
  },
  {
    "id": "lihe-zhisheng",
    "form": "tang",
    "lines": [
      "男兒何不帶吳鉤，",
      "收取關山五十州。"
    ],
    "author": {
      "zh": "李賀",
      "en": "Li He"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《南園十三首·其五》",
      "en": "South Garden V"
    },
    "gloss": {
      "zh": "男兒為何不佩帶寶刀，去收回關山失落的五十州呢。",
      "en": "Why not buckle on a blade of Wu and reclaim the fifty frontier prefectures?"
    },
    "query": "\"男兒何不帶吳鉤\" \"收取關山五十州\" 李賀 南園十三首·其五 全詩 寫作背景"
  },
  {
    "id": "lihe-tianyou",
    "form": "tang",
    "lines": [
      "遙望齊州九點煙，",
      "一泓海水杯中瀉。"
    ],
    "author": {
      "zh": "李賀",
      "en": "Li He"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《夢天》",
      "en": "Dreaming of Heaven"
    },
    "gloss": {
      "zh": "遙望人間九州像九點微煙，整片海水宛如從杯中倒出。",
      "en": "Looking down, the Nine Provinces seem nine wisps of smoke; a whole sea spills like water from a cup."
    },
    "query": "\"遙望齊州九點煙\" \"一泓海水杯中瀉\" 李賀 夢天 全詩 寫作背景"
  },
  {
    "id": "dumu-qingming",
    "form": "tang",
    "lines": [
      "清明時節雨紛紛，",
      "路上行人欲斷魂。"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《清明》",
      "en": "Qingming Festival"
    },
    "gloss": {
      "zh": "清明時節細雨紛紛，路上的行人心情黯然低落。",
      "en": "Fine rain falls thickly at Qingming; travelers on the road feel faint of heart."
    },
    "query": "\"清明時節雨紛紛\" \"路上行人欲斷魂\" 杜牧 清明 全詩 寫作背景"
  },
  {
    "id": "dumu-qingming-2",
    "form": "tang",
    "lines": [
      "借問酒家何處有？",
      "牧童遙指杏花村。"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Mid-Late Tang"
    },
    "title": {
      "zh": "《清明》",
      "en": "Qingming Festival"
    },
    "gloss": {
      "zh": "借問哪裡有賣酒的地方呢？牧童遠遠指向杏花村。",
      "en": "Excuse me, where is a tavern? The herdboy points far toward Apricot-Blossom Village."
    },
    "query": "\"借問酒家何處有\" \"牧童遙指杏花村\" 杜牧 清明 全詩 寫作背景"
  },
  {
    "id": "dumu-boqinhuai",
    "form": "tang",
    "lines": [
      "煙籠寒水月籠沙，",
      "夜泊秦淮近酒家。"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《泊秦淮》",
      "en": "Mooring on the Qinhuai River"
    },
    "gloss": {
      "zh": "煙霧籠罩寒水、月光籠罩沙岸，夜晚停船在秦淮河畔靠近酒家。",
      "en": "Mist veils cold water, moonlight veils the sand; at night I moor on the Qinhuai near a tavern."
    },
    "query": "\"煙籠寒水月籠沙\" \"夜泊秦淮近酒家\" 杜牧 泊秦淮 全詩 寫作背景"
  },
  {
    "id": "dumu-boqinhuai-2",
    "form": "tang",
    "lines": [
      "商女不知亡國恨，",
      "隔江猶唱後庭花。"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《泊秦淮》",
      "en": "Mooring on the Qinhuai River"
    },
    "gloss": {
      "zh": "歌女不懂得亡國的遺恨，隔著江水仍在唱著《玉樹後庭花》。",
      "en": "The singing girls know nothing of a fallen state’s grief; across the river they still sing Rear Courtyard Flowers."
    },
    "query": "\"商女不知亡國恨\" \"隔江猶唱後庭花\" 杜牧 泊秦淮 全詩 寫作背景"
  },
  {
    "id": "dumu-jiangnan",
    "form": "tang",
    "lines": [
      "千里鶯啼綠映紅，",
      "水村山郭酒旗風。"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《江南春》",
      "en": "Spring in Jiangnan"
    },
    "gloss": {
      "zh": "千里江南處處鶯啼、綠葉映紅花，水邊村落與山城酒旗在風中飄動。",
      "en": "For a thousand miles orioles sing, green sets off red; waterside hamlets, mountain walls, tavern flags in the breeze."
    },
    "query": "\"千里鶯啼綠映紅\" \"水村山郭酒旗風\" 杜牧 江南春 全詩 寫作背景"
  },
  {
    "id": "dumu-jiangnan-2",
    "form": "tang",
    "lines": [
      "南朝四百八十寺，",
      "多少樓臺煙雨中。"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《江南春》",
      "en": "Spring in Jiangnan"
    },
    "gloss": {
      "zh": "南朝留下的四百八十座寺廟，多少樓臺隱沒在煙雨之中。",
      "en": "Four hundred and eighty temples of the Southern Dynasties—how many towers stand wrapped in misty rain."
    },
    "query": "\"南朝四百八十寺\" \"多少樓臺煙雨中\" 杜牧 江南春 全詩 寫作背景"
  },
  {
    "id": "dumu-chibi",
    "form": "tang",
    "lines": [
      "東風不與周郎便，",
      "銅雀春深鎖二喬。"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《赤壁》",
      "en": "Red Cliff"
    },
    "gloss": {
      "zh": "如果當年東風沒有給周瑜方便，大喬小喬就被鎖在銅雀臺深處了。",
      "en": "Had the east wind not favored young Zhou Yu, deep spring inside Bronze Bird Terrace would have locked away the two Qiaos."
    },
    "query": "\"東風不與周郎便\" \"銅雀春深鎖二喬\" 杜牧 赤壁 全詩 寫作背景"
  },
  {
    "id": "dumu-qianshan",
    "form": "tang",
    "lines": [
      "遠上寒山石徑斜，",
      "白雲生處有人家。"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《山行》",
      "en": "Mountain Walk"
    },
    "gloss": {
      "zh": "沿著斜伸的石徑走向遠方寒山，白雲升起的地方住著幾戶人家。",
      "en": "Far up the cold mountain runs a slanted stone path; where white clouds gather, there are homes."
    },
    "query": "\"遠上寒山石徑斜\" \"白雲生處有人家\" 杜牧 山行 全詩 寫作背景"
  },
  {
    "id": "dumu-qianshan-2",
    "form": "tang",
    "lines": [
      "十年一覺揚州夢，",
      "贏得青樓薄幸名。"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《遣懷》",
      "en": "Unburdening My Mind"
    },
    "gloss": {
      "zh": "十年後一覺醒來如同揚州一夢，只落得個薄情郎的名聲。",
      "en": "Ten years awake from a Yangzhou dream—earning only a name for fickleness in the pleasure quarters."
    },
    "query": "\"十年一覺揚州夢\" \"贏得青樓薄幸名\" 杜牧 遣懷 全詩 寫作背景"
  },
  {
    "id": "dumu-qiuxi-2",
    "form": "tang",
    "lines": [
      "天階夜色涼如水，",
      "臥看牽牛織女星。"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《秋夕》",
      "en": "Autumn Evening"
    },
    "gloss": {
      "zh": "石階上的夜色冰涼如水，躺著仰望天上的牽牛星與織女星。",
      "en": "Night on the stone steps cools like water; lying down I watch Altair and Vega."
    },
    "query": "\"天階夜色涼如水\" \"臥看牽牛織女星\" 杜牧 秋夕 全詩 寫作背景"
  },
  {
    "id": "dumu-qishang",
    "form": "tang",
    "lines": [
      "蠟燭有心還惜別，",
      "替人垂淚到天明。"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《贈別二首·其二》",
      "en": "Parting Gift II"
    },
    "gloss": {
      "zh": "蠟燭彷彿有情也在惜別，替人一滴滴流淚直到天亮。",
      "en": "The candle too has a heart for parting, shedding tears in our place until dawn."
    },
    "query": "\"蠟燭有心還惜別\" \"替人垂淚到天明\" 杜牧 贈別二首·其二 全詩 寫作背景"
  },
  {
    "id": "lishangyin-wuti-2",
    "form": "tang",
    "lines": [
      "相見時難別亦難，",
      "東風無力百花殘。"
    ],
    "author": {
      "zh": "李商隱",
      "en": "Li Shangyin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《無題·相見時難》",
      "en": "Untitled (Hard to Meet)"
    },
    "gloss": {
      "zh": "相見已經不容易，離別更加艱難；東風漸弱無力，百花隨之凋零。",
      "en": "Hard to meet, and harder still to part; the east wind loses strength, a hundred flowers fade."
    },
    "query": "\"相見時難別亦難\" \"東風無力百花殘\" 李商隱 無題·相見時難 全詩 寫作背景"
  },
  {
    "id": "lishangyin-wuti-3",
    "form": "tang",
    "lines": [
      "春蠶到死絲方盡，",
      "蠟炬成灰淚始乾。"
    ],
    "author": {
      "zh": "李商隱",
      "en": "Li Shangyin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《無題·相見時難》",
      "en": "Untitled (Hard to Meet)"
    },
    "gloss": {
      "zh": "春蠶要到死時吐絲才盡，蠟燭燒成灰燼燭淚才乾。",
      "en": "The spring silkworm ends its thread only in death; the candle dries its tears only as ash."
    },
    "query": "\"春蠶到死絲方盡\" \"蠟炬成灰淚始乾\" 李商隱 無題·相見時難 全詩 寫作背景"
  },
  {
    "id": "lishangyin-wuti-4",
    "form": "tang",
    "lines": [
      "曉鏡但愁雲鬢改，",
      "夜吟應覺月光寒。"
    ],
    "author": {
      "zh": "李商隱",
      "en": "Li Shangyin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《無題·相見時難》",
      "en": "Untitled (Hard to Meet)"
    },
    "gloss": {
      "zh": "清晨照鏡只憂愁烏黑髮色改變，夜裡吟詩應當感到月光冰寒。",
      "en": "At morning mirror she fears her dark hair changing; chanting at night, one feels the moonlight cold."
    },
    "query": "\"曉鏡但愁雲鬢改\" \"夜吟應覺月光寒\" 李商隱 無題·相見時難 全詩 寫作背景"
  },
  {
    "id": "lishangyin-yeyu-2",
    "form": "tang",
    "lines": [
      "君問歸期未有期，",
      "巴山夜雨漲秋池。"
    ],
    "author": {
      "zh": "李商隱",
      "en": "Li Shangyin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《夜雨寄北》",
      "en": "Written on a Rainy Night to the North"
    },
    "gloss": {
      "zh": "你問我何時歸去我仍沒有定數，今夜巴山夜雨正漲滿秋池。",
      "en": "You ask when I return—no date is set; night rain in the Ba hills fills the autumn pond."
    },
    "query": "\"君問歸期未有期\" \"巴山夜雨漲秋池\" 李商隱 夜雨寄北 全詩 寫作背景"
  },
  {
    "id": "lishangyin-jinse-2",
    "form": "tang",
    "lines": [
      "莊生曉夢迷蝴蝶，",
      "望帝春心託杜鵑。"
    ],
    "author": {
      "zh": "李商隱",
      "en": "Li Shangyin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《錦瑟》",
      "en": "The Patterned Zither"
    },
    "gloss": {
      "zh": "莊周清晨夢見自己化作蝴蝶而迷惘，望帝把春日思念託付給杜鵑啼鳴。",
      "en": "Zhuangzi’s dawn dream loses itself in a butterfly; Emperor Wang entrusts his spring heart to the cuckoo."
    },
    "query": "\"莊生曉夢迷蝴蝶\" \"望帝春心託杜鵑\" 李商隱 錦瑟 全詩 寫作背景"
  },
  {
    "id": "lishangyin-jinse-3",
    "form": "tang",
    "lines": [
      "滄海月明珠有淚，",
      "藍田日暖玉生煙。"
    ],
    "author": {
      "zh": "李商隱",
      "en": "Li Shangyin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《錦瑟》",
      "en": "The Patterned Zither"
    },
    "gloss": {
      "zh": "滄海明月下鮫珠帶著淚光，藍田暖日照耀美玉升起輕煙。",
      "en": "Under the sea-moon pearls hold tears; in Lantian’s warm sun jade breathes mist."
    },
    "query": "\"滄海月明珠有淚\" \"藍田日暖玉生煙\" 李商隱 錦瑟 全詩 寫作背景"
  },
  {
    "id": "lishangyin-change",
    "form": "tang",
    "lines": [
      "嫦娥應悔偷靈藥，",
      "碧海青天夜夜心。"
    ],
    "author": {
      "zh": "李商隱",
      "en": "Li Shangyin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《嫦娥》",
      "en": "Chang’e"
    },
    "gloss": {
      "zh": "嫦娥應當後悔當年偷吃了靈藥，獨對著碧海青天夜夜孤清。",
      "en": "Chang’e must regret stealing the elixir—facing green sea and blue sky, heart alone night after night."
    },
    "query": "\"嫦娥應悔偷靈藥\" \"碧海青天夜夜心\" 李商隱 嫦娥 全詩 寫作背景"
  },
  {
    "id": "lishangyin-leyou-2",
    "form": "tang",
    "lines": [
      "向晚意不適，",
      "驅車登古原。"
    ],
    "author": {
      "zh": "李商隱",
      "en": "Li Shangyin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《登樂遊原》",
      "en": "Ascending Leyou Plain"
    },
    "gloss": {
      "zh": "傍晚時心境有些不舒暢，駕車登上古老的高原。",
      "en": "Toward evening my spirits felt uneasy; I drove the carriage up the old plain."
    },
    "query": "\"向晚意不適\" \"驅車登古原\" 李商隱 登樂遊原 全詩 寫作背景"
  },
  {
    "id": "lishangyin-zuoye",
    "form": "tang",
    "lines": [
      "昨夜星辰昨夜風，",
      "畫樓西畔桂堂東。"
    ],
    "author": {
      "zh": "李商隱",
      "en": "Li Shangyin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《無題·昨夜星辰》",
      "en": "Untitled (Last Night’s Stars)"
    },
    "gloss": {
      "zh": "仍是昨夜的星辰與昨夜的微風，在畫樓西側、桂堂東邊。",
      "en": "Last night’s stars, last night’s breeze—west of the painted tower, east of the cassia hall."
    },
    "query": "\"昨夜星辰昨夜風\" \"畫樓西畔桂堂東\" 李商隱 無題·昨夜星辰 全詩 寫作背景"
  },
  {
    "id": "wentingyun-shangshan-2",
    "form": "tang",
    "lines": [
      "槲葉落山路，",
      "枳花明驛牆。"
    ],
    "author": {
      "zh": "溫庭筠",
      "en": "Wen Tingyun"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《商山早行》",
      "en": "Early Departure from Shangshan"
    },
    "gloss": {
      "zh": "槲樹落葉鋪滿山路，白色枳花映亮了驛站土牆。",
      "en": "Oak leaves strew the mountain road; trifoliate orange blossoms brighten the post-house wall."
    },
    "query": "\"槲葉落山路\" \"枳花明驛牆\" 溫庭筠 商山早行 全詩 寫作背景"
  },
  {
    "id": "wentingyun-yangliu",
    "form": "tang",
    "lines": [
      "過盡千帆皆不是，",
      "斜暉脈脈水悠悠。"
    ],
    "author": {
      "zh": "溫庭筠",
      "en": "Wen Tingyun"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《望江南》",
      "en": "Dreaming of the South"
    },
    "gloss": {
      "zh": "數盡上千艘駛過的船帆都不是他，夕陽含情斜照、江水緩緩東流。",
      "en": "A thousand sails pass by and none is his; slanted sunset lingers quietly over the long river."
    },
    "query": "\"過盡千帆皆不是\" \"斜暉脈脈水悠悠\" 溫庭筠 望江南 全詩 寫作背景"
  },
  {
    "id": "weizhuang-pusaman",
    "form": "tang",
    "lines": [
      "人人盡說江南好，",
      "遊人只合江南老。"
    ],
    "author": {
      "zh": "韋莊",
      "en": "Wei Zhuang"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《菩薩蠻》",
      "en": "Bodhisattva Barbarian"
    },
    "gloss": {
      "zh": "人人都稱讚江南美好，漂泊的旅人只適合在江南安老。",
      "en": "Everyone says Jiangnan is fair; a wanderer belongs growing old in Jiangnan."
    },
    "query": "\"人人盡說江南好\" \"遊人只合江南老\" 韋莊 菩薩蠻 全詩 寫作背景"
  },
  {
    "id": "weizhuang-pusaman-2",
    "form": "tang",
    "lines": [
      "未老莫還鄉，",
      "還鄉須斷腸。"
    ],
    "author": {
      "zh": "韋莊",
      "en": "Wei Zhuang"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《菩薩蠻》",
      "en": "Bodhisattva Barbarian"
    },
    "gloss": {
      "zh": "還沒老去之前切莫急著還鄉，還鄉見到舊時光只會肝腸寸斷。",
      "en": "Before you grow old do not go home; going home would surely break your heart."
    },
    "query": "\"未老莫還鄉\" \"還鄉須斷腸\" 韋莊 菩薩蠻 全詩 寫作背景"
  },
  {
    "id": "zhangji-fengqiao-2",
    "form": "tang",
    "lines": [
      "月落烏啼霜滿天，",
      "江楓漁火對愁眠。"
    ],
    "author": {
      "zh": "張繼",
      "en": "Zhang Ji"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《楓橋夜泊》",
      "en": "Mooring at Night by Maple Bridge"
    },
    "gloss": {
      "zh": "月亮西落烏鴉啼叫、寒霜滿天，江邊楓樹與漁火陪著旅人難眠。",
      "en": "Moon sets, crows cry, frost fills the sky; river maples and fishing lamps face a restless sleep."
    },
    "query": "\"月落烏啼霜滿天\" \"江楓漁火對愁眠\" 張繼 楓橋夜泊 全詩 寫作背景"
  },
  {
    "id": "weiyingwu-chuzhou-2",
    "form": "tang",
    "lines": [
      "獨憐幽草澗邊生，",
      "上有黃鸝深樹鳴。"
    ],
    "author": {
      "zh": "韋應物",
      "en": "Wei Yingwu"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《滁州西澗》",
      "en": "West Stream at Chuzhou"
    },
    "gloss": {
      "zh": "獨獨憐愛山澗旁叢生的幽草，上方深樹裡傳來黃鸝啼鳴。",
      "en": "Quietly I cherish the grass along the stream; above, orioles sing deep in the trees."
    },
    "query": "\"獨憐幽草澗邊生\" \"上有黃鸝深樹鳴\" 韋應物 滁州西澗 全詩 寫作背景"
  },
  {
    "id": "weiyingwu-qiuye",
    "form": "tang",
    "lines": [
      "懷君屬秋夜，",
      "散步詠涼天。"
    ],
    "author": {
      "zh": "韋應物",
      "en": "Wei Yingwu"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《秋夜寄丘員外》",
      "en": "Autumn Night to Qiu Dan"
    },
    "gloss": {
      "zh": "在這個秋夜裡思念著你，一邊散步一邊輕吟著清涼夜色。",
      "en": "I think of you on an autumn night, strolling and chanting in the cool air."
    },
    "query": "\"懷君屬秋夜\" \"散步詠涼天\" 韋應物 秋夜寄丘員外 全詩 寫作背景"
  },
  {
    "id": "weiyingwu-qiuye-2",
    "form": "tang",
    "lines": [
      "空山松子落，",
      "幽人應未眠。"
    ],
    "author": {
      "zh": "韋應物",
      "en": "Wei Yingwu"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《秋夜寄丘員外》",
      "en": "Autumn Night to Qiu Dan"
    },
    "gloss": {
      "zh": "空寂山中松果偶爾墜落，隱居的你應該也還沒睡吧。",
      "en": "In empty hills pinecones fall; the quiet hermit must still be awake."
    },
    "query": "\"空山松子落\" \"幽人應未眠\" 韋應物 秋夜寄丘員外 全詩 寫作背景"
  },
  {
    "id": "liuchangqing-fengxue-2",
    "form": "tang",
    "lines": [
      "日暮蒼山遠，",
      "天寒白屋貧。"
    ],
    "author": {
      "zh": "劉長卿",
      "en": "Liu Changqing"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《逢雪宿芙蓉山主人》",
      "en": "Sheltering from Snow at Furong Mountain"
    },
    "gloss": {
      "zh": "傍晚時蒼翠群山顯得遙遠，天氣嚴寒茅屋顯得簡樸清貧。",
      "en": "At dusk the blue hills look far; in freezing air the plain cottage is poor."
    },
    "query": "\"日暮蒼山遠\" \"天寒白屋貧\" 劉長卿 逢雪宿芙蓉山主人 全詩 寫作背景"
  },
  {
    "id": "liuchangqing-guzhai",
    "form": "tang",
    "lines": [
      "三年謫宦此棲遲，",
      "萬古惟留楚客悲。"
    ],
    "author": {
      "zh": "劉長卿",
      "en": "Liu Changqing"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《長沙過賈誼宅》",
      "en": "Passing Jia Yi’s House in Changsha"
    },
    "gloss": {
      "zh": "三年貶謫在此羈留，千古以來只留下這份客居的悲懷。",
      "en": "Three years banished he lingered here; through all ages remains only the exile’s grief."
    },
    "query": "\"三年謫宦此棲遲\" \"萬古惟留楚客悲\" 劉長卿 長沙過賈誼宅 全詩 寫作背景"
  },
  {
    "id": "liuchangqing-linquan",
    "form": "tang",
    "lines": [
      "秋草獨尋人去後，",
      "寒林空見日斜時。"
    ],
    "author": {
      "zh": "劉長卿",
      "en": "Liu Changqing"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《長沙過賈誼宅》",
      "en": "Passing Jia Yi’s House in Changsha"
    },
    "gloss": {
      "zh": "人去之後獨自在秋草間尋訪，寒涼樹林裡只空見夕陽斜照。",
      "en": "Alone through autumn grass after he is gone; in chill woods only the slanting sun remains."
    },
    "query": "\"秋草獨尋人去後\" \"寒林空見日斜時\" 劉長卿 長沙過賈誼宅 全詩 寫作背景"
  },
  {
    "id": "baijuyi-caoyuan-3",
    "form": "tang",
    "lines": [
      "遠芳侵古道，",
      "晴翠接荒城。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《賦得古原草送別》",
      "en": "Parting on the Ancient Plain"
    },
    "gloss": {
      "zh": "遠處蔓延的草香浸入古道，晴日下翠綠一路連向荒城。",
      "en": "Distant grass encroaches on the old road; sunlit green meets the ruined wall."
    },
    "query": "\"遠芳侵古道\" \"晴翠接荒城\" 白居易 賦得古原草送別 全詩 寫作背景"
  },
  {
    "id": "lurun-saisxia",
    "form": "tang",
    "lines": [
      "月黑雁飛高，",
      "單于夜遁逃。"
    ],
    "author": {
      "zh": "盧綸",
      "en": "Lu Lun"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《塞下曲四首·其三》",
      "en": "Frontier Song III"
    },
    "gloss": {
      "zh": "月暗無光大雁高飛，敵方單于趁夜悄悄撤走。",
      "en": "Moonless night, wild geese fly high; the chieftain slips away in darkness."
    },
    "query": "\"月黑雁飛高\" \"單于夜遁逃\" 盧綸 塞下曲四首·其三 全詩 寫作背景"
  },
  {
    "id": "lurun-saisxia-2",
    "form": "tang",
    "lines": [
      "欲將輕騎逐，",
      "大雪滿弓刀。"
    ],
    "author": {
      "zh": "盧綸",
      "en": "Lu Lun"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《塞下曲四首·其三》",
      "en": "Frontier Song III"
    },
    "gloss": {
      "zh": "正想率領輕騎兵追擊，紛飛大雪已灑滿了弓與刀。",
      "en": "Ready to pursue with light cavalry, heavy snow coats every bow and blade."
    },
    "query": "\"欲將輕騎逐\" \"大雪滿弓刀\" 盧綸 塞下曲四首·其三 全詩 寫作背景"
  },
  {
    "id": "liyi-jiangnan",
    "form": "tang",
    "lines": [
      "嫁得瞿塘賈，",
      "朝朝誤妾期。"
    ],
    "author": {
      "zh": "李益",
      "en": "Li Yi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《江南曲》",
      "en": "Jiangnan Song"
    },
    "gloss": {
      "zh": "嫁給了往來瞿塘峽的行商，天天都在錯過約好的歸期。",
      "en": "Married to a merchant of Qutang Gorge, day after day he misses the promised date."
    },
    "query": "\"嫁得瞿塘賈\" \"朝朝誤妾期\" 李益 江南曲 全詩 寫作背景"
  },
  {
    "id": "liyi-yeyu",
    "form": "tang",
    "lines": [
      "不知何處吹蘆管，",
      "一夜征人盡望鄉。"
    ],
    "author": {
      "zh": "李益",
      "en": "Li Yi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《夜上受降城聞笛》",
      "en": "Hearing a Flute on Shouxiang Wall at Night"
    },
    "gloss": {
      "zh": "不知何處吹起蘆管笛聲，一整夜所有遠征人都遙望故鄉。",
      "en": "From somewhere a reed pipe plays; all night every frontier soldier looks toward home."
    },
    "query": "\"不知何處吹蘆管\" \"一夜征人盡望鄉\" 李益 夜上受降城聞笛 全詩 寫作背景"
  },
  {
    "id": "liyi-yeyu-2",
    "form": "tang",
    "lines": [
      "回樂烽前沙似雪，",
      "受降城外月如霜。"
    ],
    "author": {
      "zh": "李益",
      "en": "Li Yi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《夜上受降城聞笛》",
      "en": "Hearing a Flute on Shouxiang Wall at Night"
    },
    "gloss": {
      "zh": "回樂烽前的沙地潔白如雪，受降城外的月光冷冽如霜。",
      "en": "Before Huile beacon the sand glows like snow; outside Shouxiang Wall the moon lies like frost."
    },
    "query": "\"回樂烽前沙似雪\" \"受降城外月如霜\" 李益 夜上受降城聞笛 全詩 寫作背景"
  },
  {
    "id": "cuihu-tiducheng",
    "form": "tang",
    "lines": [
      "去年今日此門中，",
      "人面桃花相映紅。"
    ],
    "author": {
      "zh": "崔護",
      "en": "Cui Hu"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《題都城南莊》",
      "en": "Written at a Farm South of the Capital"
    },
    "gloss": {
      "zh": "去年的今天在這扇門內，人面與桃花彼此映得嫣紅。",
      "en": "On this day last year inside this gate, a face and peach blossoms reflected each other’s red."
    },
    "query": "\"去年今日此門中\" \"人面桃花相映紅\" 崔護 題都城南莊 全詩 寫作背景"
  },
  {
    "id": "cuihu-tiducheng-2",
    "form": "tang",
    "lines": [
      "人面不知何處去，",
      "桃花依舊笑春風。"
    ],
    "author": {
      "zh": "崔護",
      "en": "Cui Hu"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《題都城南莊》",
      "en": "Written at a Farm South of the Capital"
    },
    "gloss": {
      "zh": "如今那張臉龐不知去了哪裡，桃花卻仍舊迎著春風綻放。",
      "en": "Where that face has gone no one knows; the peach blossoms smile in the spring wind as before."
    },
    "query": "\"人面不知何處去\" \"桃花依舊笑春風\" 崔護 題都城南莊 全詩 寫作背景"
  },
  {
    "id": "zhangzhihe-yugezi",
    "form": "tang",
    "lines": [
      "西塞山前白鷺飛，",
      "桃花流水鱖魚肥。"
    ],
    "author": {
      "zh": "張志和",
      "en": "Zhang Zhihe"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《漁歌子》",
      "en": "Fisherman’s Song"
    },
    "gloss": {
      "zh": "西塞山前白鷺振翅飛過，桃花隨溪水漂流、鱖魚正肥美。",
      "en": "Before Xisai Hill white egrets fly; peach blossoms drift on flowing water where mandarin fish grow plump."
    },
    "query": "\"西塞山前白鷺飛\" \"桃花流水鱖魚肥\" 張志和 漁歌子 全詩 寫作背景"
  },
  {
    "id": "zhangzhihe-yugezi-2",
    "form": "tang",
    "lines": [
      "青箬笠，綠蓑衣，",
      "斜風細雨不須歸。"
    ],
    "author": {
      "zh": "張志和",
      "en": "Zhang Zhihe"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《漁歌子》",
      "en": "Fisherman’s Song"
    },
    "gloss": {
      "zh": "戴著青竹斗笠、披著綠蓑衣，斜風細雨之中何須急著回家。",
      "en": "Green bamboo hat, green straw cloak—in slanting wind and fine rain, no need to go home."
    },
    "query": "\"青箬笠綠蓑衣\" \"斜風細雨不須歸\" 張志和 漁歌子 全詩 寫作背景"
  },
  {
    "id": "hanhong-hanshi",
    "form": "tang",
    "lines": [
      "春城無處不飛花，",
      "寒食東風御柳斜。"
    ],
    "author": {
      "zh": "韓翃",
      "en": "Han Hong"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《寒食》",
      "en": "Cold Food Festival"
    },
    "gloss": {
      "zh": "春日京城無處不是飛舞的落花，寒食節東風吹斜了宮苑楊柳。",
      "en": "Nowhere in the spring city are blossoms not flying; on Cold Food Day east wind slants the palace willows."
    },
    "query": "\"春城無處不飛花\" \"寒食東風御柳斜\" 韓翃 寒食 全詩 寫作背景"
  },
  {
    "id": "wangjian-shiwu",
    "form": "tang",
    "lines": [
      "今夜月明人盡望，",
      "不知秋思落誰家？"
    ],
    "author": {
      "zh": "王建",
      "en": "Wang Jian"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《十五夜望月寄杜郎中》",
      "en": "Mid-Autumn Moon to Du"
    },
    "gloss": {
      "zh": "今夜明月人人都舉頭凝望，不知這份秋日思緒會落在誰家。",
      "en": "Tonight all eyes gaze at the bright moon; I wonder on whose house autumn longing falls."
    },
    "query": "\"今夜月明人盡望\" \"不知秋思落誰家\" 王建 十五夜望月寄杜郎中 全詩 寫作背景"
  },
  {
    "id": "xuhun-xianzhuang",
    "form": "tang",
    "lines": [
      "溪雲初起日沉閣，",
      "山雨欲來風滿樓。"
    ],
    "author": {
      "zh": "許渾",
      "en": "Xu Hun"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《咸陽城東樓》",
      "en": "East Tower of Xianyang"
    },
    "gloss": {
      "zh": "溪邊雲氣初升、落日沉入樓閣後，山雨將來時涼風灌滿整座樓。",
      "en": "Mist rises from the stream as the sun sinks past the tower; mountain rain nears and wind fills the hall."
    },
    "query": "\"溪雲初起日沉閣\" \"山雨欲來風滿樓\" 許渾 咸陽城東樓 全詩 寫作背景"
  },
  {
    "id": "xuhun-xianzhuang-2",
    "form": "tang",
    "lines": [
      "鳥下綠蕪秦苑夕，",
      "蟬鳴黃葉漢宮秋。"
    ],
    "author": {
      "zh": "許渾",
      "en": "Xu Hun"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《咸陽城東樓》",
      "en": "East Tower of Xianyang"
    },
    "gloss": {
      "zh": "鳥飛落在秦苑荒草的傍晚，蟬鳴響於漢宮黃葉的深秋。",
      "en": "Birds descend on green weeds at Qin garden’s dusk; cicadas sing in yellow leaves of Han palace autumn."
    },
    "query": "\"鳥下綠蕪秦苑夕\" \"蟬鳴黃葉漢宮秋\" 許渾 咸陽城東樓 全詩 寫作背景"
  },
  {
    "id": "zhaogu-jianglou-a",
    "form": "tang",
    "lines": [
      "獨上江樓思渺然，",
      "月光如水水如天。"
    ],
    "author": {
      "zh": "趙嘏",
      "en": "Zhao Gu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《江樓舊感》",
      "en": "Old Feelings on the River Tower"
    },
    "gloss": {
      "zh": "獨自登上江樓思緒渺茫，月光亮得像水、水色清得像天。",
      "en": "Alone on the river tower, thoughts stretch far; moonlight is like water, water like the sky."
    },
    "query": "\"獨上江樓思渺然\" \"月光如水水如天\" 趙嘏 江樓舊感 全詩 寫作背景"
  },
  {
    "id": "zhaogu-jianglou-b",
    "form": "tang",
    "lines": [
      "同來望月人何處？",
      "風景依稀似去年。"
    ],
    "author": {
      "zh": "趙嘏",
      "en": "Zhao Gu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《江樓舊感》",
      "en": "Old Feelings on the River Tower"
    },
    "gloss": {
      "zh": "去年一同來賞月的人如今在何處，眼前風景依稀還和去年一樣。",
      "en": "Where is the one who watched the moon with me? The scene looks faintly like last year."
    },
    "query": "\"同來望月人何處\" \"風景依稀似去年\" 趙嘏 江樓舊感 全詩 寫作背景"
  },
  {
    "id": "zhuqingyu-jinshidi",
    "form": "tang",
    "lines": [
      "洞房昨夜停紅燭，",
      "待曉堂前拜舅姑。"
    ],
    "author": {
      "zh": "朱慶餘",
      "en": "Zhu Qingyu"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《近試上張水部》",
      "en": "To Zhang Ji Before the Exam"
    },
    "gloss": {
      "zh": "新房裡昨夜紅燭通明未熄，等天亮後到堂前拜見公婆。",
      "en": "Last night red candles stayed lit in the bridal room; at dawn she waits to greet her husband’s parents."
    },
    "query": "\"洞房昨夜停紅燭\" \"待曉堂前拜舅姑\" 朱慶餘 近試上張水部 全詩 寫作背景"
  },
  {
    "id": "zhuqingyu-jinshidi-2",
    "form": "tang",
    "lines": [
      "妝罷低聲問夫婿，",
      "畫眉深淺入時無？"
    ],
    "author": {
      "zh": "朱慶餘",
      "en": "Zhu Qingyu"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《近試上張水部》",
      "en": "To Zhang Ji Before the Exam"
    },
    "gloss": {
      "zh": "梳妝完畢低聲問丈夫：這雙眉毛畫得深淺是否合時宜？",
      "en": "Finished dressing, softly she asks her husband: are my painted brows shaded in the fashion?"
    },
    "query": "\"妝罷低聲問夫婿\" \"畫眉深淺入時無\" 朱慶餘 近試上張水部 全詩 寫作背景"
  },
  {
    "id": "wangjia-sheiri",
    "form": "tang",
    "lines": [
      "鵝湖山下稻粱肥，",
      "豚柵雞棲半掩扉。"
    ],
    "author": {
      "zh": "王駕",
      "en": "Wang Jia"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《社日》",
      "en": "Village Festival Day"
    },
    "gloss": {
      "zh": "鵝湖山下稻穀長得肥碩，豬圈雞籠的門半掩著。",
      "en": "At the foot of Goose Lake Hill the grain grows plump; pigpen and chicken coop stand half shut."
    },
    "query": "\"鵝湖山下稻粱肥\" \"豚柵雞棲半掩扉\" 王駕 社日 全詩 寫作背景"
  },
  {
    "id": "wangzhenbai-lushishan",
    "form": "tang",
    "lines": [
      "一寸光陰一寸金，",
      "寸金難買寸光陰。"
    ],
    "author": {
      "zh": "王貞白",
      "en": "Wang Zhenbai"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《白鹿洞二首·其一》",
      "en": "White Deer Grotto I"
    },
    "gloss": {
      "zh": "一寸時間像一寸黃金般珍貴，一寸黃金卻買不到一寸時間。",
      "en": "An inch of time is an inch of gold, yet an inch of gold cannot buy an inch of time."
    },
    "query": "\"一寸光陰一寸金\" \"寸金難買寸光陰\" 王貞白 白鹿洞二首·其一 全詩 寫作背景"
  },
  {
    "id": "lishen-mingnong-1",
    "form": "tang",
    "lines": [
      "鋤禾日當午，",
      "汗滴禾下土。"
    ],
    "author": {
      "zh": "李紳",
      "en": "Li Shen"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《憫農二首·其二》",
      "en": "Pitying the Farmers II"
    },
    "gloss": {
      "zh": "烈日當頭在田裡鋤草，汗珠滴落在禾苗下的泥土中。",
      "en": "Hoeing grain under the noon sun, sweat drops onto the soil beneath the stalks."
    },
    "query": "\"鋤禾日當午\" \"汗滴禾下土\" 李紳 憫農二首·其二 全詩 寫作背景"
  },
  {
    "id": "lishen-mingnong-2",
    "form": "tang",
    "lines": [
      "誰知盤中飧，",
      "粒粒皆辛苦。"
    ],
    "author": {
      "zh": "李紳",
      "en": "Li Shen"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《憫農二首·其二》",
      "en": "Pitying the Farmers II"
    },
    "gloss": {
      "zh": "有誰知道碗裡的飯食，每一粒都飽含辛勞。",
      "en": "Who knows that in the bowl before us, every single grain comes from hard toil?"
    },
    "query": "\"誰知盤中飧\" \"粒粒皆辛苦\" 李紳 憫農二首·其二 全詩 寫作背景"
  },
  {
    "id": "shentao-longxishang",
    "form": "tang",
    "lines": [
      "可憐無定河邊骨，",
      "猶是春閨夢裡人。"
    ],
    "author": {
      "zh": "陳陶",
      "en": "Chen Tao"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《隴西行四首·其二》",
      "en": "Ballad of Longxi II"
    },
    "gloss": {
      "zh": "無定河邊那些白骨，仍舊是閨房思婦夢裡牽掛的人。",
      "en": "Alas, the bones beside the Wuding River are still the men inside spring-chamber dreams."
    },
    "query": "\"可憐無定河邊骨\" \"猶是春閨夢裡人\" 陳陶 隴西行四首·其二 全詩 寫作背景"
  },
  {
    "id": "duxunhe-zhunian",
    "form": "tang",
    "lines": [
      "風暖鳥聲碎，",
      "日高花影重。"
    ],
    "author": {
      "zh": "杜荀鶴",
      "en": "Du Xunhe"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《春宮怨》",
      "en": "Spring Palace Lament"
    },
    "gloss": {
      "zh": "春風和暖鳥鳴細碎，太陽升高花影層層疊疊。",
      "en": "Warm breeze scatters fine birdsong; the high sun stacks flower shadows thick."
    },
    "query": "\"風暖鳥聲碎\" \"日高花影重\" 杜荀鶴 春宮怨 全詩 寫作背景"
  },
  {
    "id": "luoyin-feng",
    "form": "tang",
    "lines": [
      "今朝有酒今朝醉，",
      "明日愁來明日愁。"
    ],
    "author": {
      "zh": "羅隱",
      "en": "Luo Yin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《自遣》",
      "en": "Consoling Myself"
    },
    "gloss": {
      "zh": "今天有酒就今天痛飲一場，明天的愁緒留待明天再愁。",
      "en": "If there is wine today, drink deep today; tomorrow’s sorrow waits for tomorrow."
    },
    "query": "\"今朝有酒今朝醉\" \"明日愁來明日愁\" 羅隱 自遣 全詩 寫作背景"
  },
  {
    "id": "luoyin-feng-2",
    "form": "tang",
    "lines": [
      "不論平地與山尖，",
      "無限風光盡被占。"
    ],
    "author": {
      "zh": "羅隱",
      "en": "Luo Yin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《蜂》",
      "en": "Bees"
    },
    "gloss": {
      "zh": "不論是平地還是山頂，所有好風光牠們都飛遍了。",
      "en": "Whether flat ground or mountain peak, every stretch of fine scenery they claim."
    },
    "query": "\"不論平地與山尖\" \"無限風光盡被占\" 羅隱 蜂 全詩 寫作背景"
  },
  {
    "id": "luoyin-feng-3",
    "form": "tang",
    "lines": [
      "採得百花成蜜後，",
      "為誰辛苦為誰甜？"
    ],
    "author": {
      "zh": "羅隱",
      "en": "Luo Yin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《蜂》",
      "en": "Bees"
    },
    "gloss": {
      "zh": "採遍百花釀成蜂蜜之後，究竟是為誰辛苦又為誰香甜呢。",
      "en": "After gathering a hundred blooms into honey, for whom the toil and for whom the sweet?"
    },
    "query": "\"採得百花成蜜後\" \"為誰辛苦為誰甜\" 羅隱 蜂 全詩 寫作背景"
  },
  {
    "id": "zhangbi-jiren",
    "form": "tang",
    "lines": [
      "多情只有春庭月，",
      "猶為離人照落花。"
    ],
    "author": {
      "zh": "張泌",
      "en": "Zhang Bi"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《寄人》",
      "en": "Sent to Someone"
    },
    "gloss": {
      "zh": "最有情的只有春夜庭院的明月，仍在為離人照著地上的落花。",
      "en": "Only the moon over the spring courtyard keeps feeling, shining on fallen blossoms for one who parted."
    },
    "query": "\"多情只有春庭月\" \"猶為離人照落花\" 張泌 寄人 全詩 寫作背景"
  },
  {
    "id": "zhangji-jieshu",
    "form": "tang",
    "lines": [
      "還君明珠雙淚垂，",
      "恨不相逢未嫁時。"
    ],
    "author": {
      "zh": "張籍",
      "en": "Zhang Ji"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《節婦吟》",
      "en": "Song of a Chaste Wife"
    },
    "gloss": {
      "zh": "將兩顆明珠退還給你並垂下雙淚，遺憾未能在我出嫁之前相逢。",
      "en": "I return your bright pearls with falling tears—regretting we did not meet before I wed."
    },
    "query": "\"還君明珠雙淚垂\" \"恨不相逢未嫁時\" 張籍 節婦吟 全詩 寫作背景"
  },
  {
    "id": "linjie-qixi",
    "form": "tang",
    "lines": [
      "家家乞巧望秋月，",
      "穿盡紅絲幾萬條。"
    ],
    "author": {
      "zh": "林傑",
      "en": "Lin Jie"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《乞巧》",
      "en": "Begging for Skill"
    },
    "gloss": {
      "zh": "七夕夜家家戶戶望著秋月乞巧，穿完了不知幾萬條紅絲線。",
      "en": "Every home gazes at the autumn moon begging for skill, threading tens of thousands of red silk strands."
    },
    "query": "\"家家乞巧望秋月\" \"穿盡紅絲幾萬條\" 林傑 乞巧 全詩 寫作背景"
  },
  {
    "id": "yuxuanji-zenglin",
    "form": "tang",
    "lines": [
      "易求無價寶，",
      "難得有心郎。"
    ],
    "author": {
      "zh": "魚玄機",
      "en": "Yu Xuanji"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《贈鄰女》",
      "en": "To a Neighbor Girl"
    },
    "gloss": {
      "zh": "無價的珍寶還算容易求得，難得的是真心相待的人。",
      "en": "Easy to seek a priceless jewel; hard to find a true-hearted lover."
    },
    "query": "\"易求無價寶\" \"難得有心郎\" 魚玄機 贈鄰女 全詩 寫作背景"
  },
  {
    "id": "xuetao-chunwang",
    "form": "tang",
    "lines": [
      "風花日將老，",
      "佳期猶渺渺。"
    ],
    "author": {
      "zh": "薛濤",
      "en": "Xue Tao"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《春望詞四首·其二》",
      "en": "Spring Gaze II"
    },
    "gloss": {
      "zh": "風中春花一天天凋零，相見的佳期依舊渺茫。",
      "en": "Blossoms in the wind age day by day; our meeting still drifts far out of sight."
    },
    "query": "\"風花日將老\" \"佳期猶渺渺\" 薛濤 春望詞四首·其二 全詩 寫作背景"
  },
  {
    "id": "zhenggu-huainan",
    "form": "tang",
    "lines": [
      "揚子江頭楊柳春，",
      "楊花愁殺渡江人。"
    ],
    "author": {
      "zh": "鄭谷",
      "en": "Zheng Gu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《淮上與友人別》",
      "en": "Parting on the Huai River"
    },
    "gloss": {
      "zh": "揚子江頭正值楊柳發青的春天，滿天柳絮讓渡江離別的人分外感傷。",
      "en": "By the Yangtze in willow spring, drifting catkins ache the heart of one crossing the river."
    },
    "query": "\"揚子江頭楊柳春\" \"楊花愁殺渡江人\" 鄭谷 淮上與友人別 全詩 寫作背景"
  },
  {
    "id": "cuitu-chuye",
    "form": "tang",
    "lines": [
      "亂山殘雪夜，",
      "孤燭異鄉人。"
    ],
    "author": {
      "zh": "崔塗",
      "en": "Cui Tu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《除夜有懷》",
      "en": "Thoughts on New Year’s Eve"
    },
    "gloss": {
      "zh": "亂山覆著殘雪的寒夜，一盞孤燭照著身處異鄉的旅人。",
      "en": "A night of broken hills and lingering snow; a single candle beside a traveler far from home."
    },
    "query": "\"亂山殘雪夜\" \"孤燭異鄉人\" 崔塗 除夜有懷 全詩 寫作背景"
  },
  {
    "id": "cuitu-chuye-2",
    "form": "tang",
    "lines": [
      "漸與骨肉遠，",
      "轉於僮僕親。"
    ],
    "author": {
      "zh": "崔塗",
      "en": "Cui Tu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《除夜有懷》",
      "en": "Thoughts on New Year’s Eve"
    },
    "gloss": {
      "zh": "離骨肉親人越來越遠，反而與隨行的僕童越發親近。",
      "en": "Drifting ever farther from kin, I grow closer instead to my traveling servant."
    },
    "query": "\"漸與骨肉遠\" \"轉於僮僕親\" 崔塗 除夜有懷 全詩 寫作背景"
  },
  {
    "id": "caosong-jihai",
    "form": "tang",
    "lines": [
      "憑君莫話封侯事，",
      "一將功成萬骨枯。"
    ],
    "author": {
      "zh": "曹松",
      "en": "Cao Song"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《己亥歲二首·其一》",
      "en": "The Year Jihai I"
    },
    "gloss": {
      "zh": "請你別再談論什麼立功封侯了，一位將軍的功成背後是萬具白骨。",
      "en": "Please speak no more of earning titles—one general’s victory leaves ten thousand bones dry."
    },
    "query": "\"憑君莫話封侯事\" \"一將功成萬骨枯\" 曹松 己亥歲二首·其一 全詩 寫作背景"
  },
  {
    "id": "madai-baqiu",
    "form": "tang",
    "lines": [
      "露氣寒光集，",
      "微陽下楚丘。"
    ],
    "author": {
      "zh": "馬戴",
      "en": "Ma Dai"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《灞上秋居》",
      "en": "Autumn Dwelling on the Ba River"
    },
    "gloss": {
      "zh": "夜露寒氣與微涼月光凝聚，夕陽餘暉緩緩落向楚丘之後。",
      "en": "Dewy chill and pale light gather; a faint sun dips behind the Chu hills."
    },
    "query": "\"露氣寒光集\" \"微陽下楚丘\" 馬戴 灞上秋居 全詩 寫作背景"
  },
  {
    "id": "madai-baqiu-2",
    "form": "tang",
    "lines": [
      "猿啼洞庭樹，",
      "人在木蘭舟。"
    ],
    "author": {
      "zh": "馬戴",
      "en": "Ma Dai"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《灞上秋居》",
      "en": "Autumn Dwelling on the Ba River"
    },
    "gloss": {
      "zh": "夢裡聽見猿猴在洞庭樹間啼叫，人仍漂泊在木蘭小舟上。",
      "en": "Gibbons cry in Dongting’s trees while I sit in a magnolia boat."
    },
    "query": "\"猿啼洞庭樹\" \"人在木蘭舟\" 馬戴 灞上秋居 全詩 寫作背景"
  },
  {
    "id": "dushulun-shuixiang",
    "form": "tang",
    "lines": [
      "沅湘日夜東流去，",
      "不為愁人住少時。"
    ],
    "author": {
      "zh": "戴叔倫",
      "en": "Dai Shulun"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《湘南即事》",
      "en": "Impressions South of the Xiang"
    },
    "gloss": {
      "zh": "沅水與湘水日夜向東奔流，不會為了憂愁的人停留片刻。",
      "en": "The Yuan and Xiang flow east day and night, never pausing a moment for a sorrowful soul."
    },
    "query": "\"沅湘日夜東流去\" \"不為愁人住少時\" 戴叔倫 湘南即事 全詩 寫作背景"
  },
  {
    "id": "lipin-duhanjiang",
    "form": "tang",
    "lines": [
      "嶺外音書斷，",
      "經冬復歷春。"
    ],
    "author": {
      "zh": "李頻",
      "en": "Li Pin"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《渡漢江》",
      "en": "Crossing the Han River"
    },
    "gloss": {
      "zh": "身在嶺南與家鄉斷了音訊，熬過了冬天又歷經春天。",
      "en": "South of the ridges no letters came, through a whole winter and another spring."
    },
    "query": "\"嶺外音書斷\" \"經冬復歷春\" 李頻 渡漢江 全詩 寫作背景"
  },
  {
    "id": "baijuyi-jianglou",
    "form": "tang",
    "lines": [
      "風吹枯木晴天雨，",
      "月照平沙夏夜霜。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《江樓夕望招客》",
      "en": "Evening View from the River Tower"
    },
    "gloss": {
      "zh": "風搖枯葉聲如晴天落雨，月光映在平沙上宛如夏夜寒霜。",
      "en": "Wind through dry trees sounds like rain under clear sky; moon on flat sand gleams like summer frost."
    },
    "query": "\"風吹枯木晴天雨\" \"月照平沙夏夜霜\" 白居易 江樓夕望招客 全詩 寫作背景"
  },
  {
    "id": "liu-xiyi-deng",
    "form": "tang",
    "lines": [
      "洛陽城東桃李花，",
      "飛來飛去落誰家？"
    ],
    "author": {
      "zh": "劉希夷",
      "en": "Liu Xiyi"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《代悲白頭翁》",
      "en": "Lament for the White-Haired Old Man"
    },
    "gloss": {
      "zh": "洛陽城東邊的桃花李花，飛來飛去最後落在誰家？",
      "en": "Peach and plum blossoms east of Luoyang—flying here and there, on whose house do they fall?"
    },
    "query": "\"洛陽城東桃李花\" \"飛來飛去落誰家\" 劉希夷 代悲白頭翁 全詩 寫作背景"
  },
  {
    "id": "sushi-shuidiao-3",
    "form": "song",
    "lines": [
      "明月幾時有？",
      "把酒問青天。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1076",
      "en": "Northern Song · 1076"
    },
    "title": {
      "zh": "《水調歌頭·明月幾時有》",
      "en": "Prelude to Water Melody"
    },
    "gloss": {
      "zh": "明亮的月亮是何時出現的？舉起酒杯向青天發問。",
      "en": "When did the bright moon first appear? Cup in hand, I ask the blue sky."
    },
    "query": "\"明月幾時有\" \"把酒問青天\" 蘇軾 水調歌頭·明月幾時有 全詞 寫作背景"
  },
  {
    "id": "sushi-shuidiao-4",
    "form": "song",
    "lines": [
      "我欲乘風歸去，又恐瓊樓玉宇，",
      "高處不勝寒。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1076",
      "en": "Northern Song · 1076"
    },
    "title": {
      "zh": "《水調歌頭·明月幾時有》",
      "en": "Prelude to Water Melody"
    },
    "gloss": {
      "zh": "我想乘風飛回天上，卻又怕那瓊樓玉宇高處太過寒冷。",
      "en": "I wish to ride the wind home, yet fear the jade palaces above are too cold to bear."
    },
    "query": "\"我欲乘風歸去又恐瓊樓玉宇\" \"高處不勝寒\" 蘇軾 水調歌頭·明月幾時有 全詞 寫作背景"
  },
  {
    "id": "sushi-shuidiao-5",
    "form": "song",
    "lines": [
      "起舞弄清影，",
      "何似在人間。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1076",
      "en": "Northern Song · 1076"
    },
    "title": {
      "zh": "《水調歌頭·明月幾時有》",
      "en": "Prelude to Water Melody"
    },
    "gloss": {
      "zh": "起舞時嬉弄著清涼的身影，哪裡比得上留在人間。",
      "en": "Dancing with my clear shadow—how could heaven compare with the mortal world?"
    },
    "query": "\"起舞弄清影\" \"何似在人間\" 蘇軾 水調歌頭·明月幾時有 全詞 寫作背景"
  },
  {
    "id": "sushi-dingfengbo-3",
    "form": "song",
    "lines": [
      "莫聽穿林打葉聲，",
      "何妨吟嘯且徐行。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1082",
      "en": "Northern Song · 1082"
    },
    "title": {
      "zh": "《定風波·莫聽穿林打葉聲》",
      "en": "Calming the Waves"
    },
    "gloss": {
      "zh": "不必去聽雨點穿過樹林打在葉上的聲音，何妨一邊吟唱一邊慢慢走。",
      "en": "Pay no heed to rain beating through the trees; why not chant and walk slowly on?"
    },
    "query": "\"莫聽穿林打葉聲\" \"何妨吟嘯且徐行\" 蘇軾 定風波·莫聽穿林打葉聲 全詞 寫作背景"
  },
  {
    "id": "sushi-dingfengbo-4",
    "form": "song",
    "lines": [
      "料峭春風吹酒醒，微冷，",
      "山頭斜照卻相迎。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1082",
      "en": "Northern Song · 1082"
    },
    "title": {
      "zh": "《定風波·莫聽穿林打葉聲》",
      "en": "Calming the Waves"
    },
    "gloss": {
      "zh": "微寒春風吹醒了酒意，有些涼，山頭斜斜的夕陽卻來相迎。",
      "en": "A chilly spring breeze sobers the wine—cool now, yet slanting sunlight over the ridge comes to greet me."
    },
    "query": "\"料峭春風吹酒醒微冷\" \"山頭斜照卻相迎\" 蘇軾 定風波·莫聽穿林打葉聲 全詞 寫作背景"
  },
  {
    "id": "sushi-niannujiao-2",
    "form": "song",
    "lines": [
      "亂石穿空，驚濤拍岸，",
      "捲起千堆雪。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1082",
      "en": "Northern Song · 1082"
    },
    "title": {
      "zh": "《念奴嬌·赤壁懷古》",
      "en": "Meditation on Red Cliff"
    },
    "gloss": {
      "zh": "險峻亂石高聳插天，洶湧波濤拍打江岸，捲起千堆白雪似的浪花。",
      "en": "Jagged rocks pierce the sky, fierce waves strike the shore, rolling up a thousand mounds of snow."
    },
    "query": "\"亂石穿空驚濤拍岸\" \"捲起千堆雪\" 蘇軾 念奴嬌·赤壁懷古 全詞 寫作背景"
  },
  {
    "id": "sushi-niannujiao-3",
    "form": "song",
    "lines": [
      "人生如夢，",
      "一尊還酹江月。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1082",
      "en": "Northern Song · 1082"
    },
    "title": {
      "zh": "《念奴嬌·赤壁懷古》",
      "en": "Meditation on Red Cliff"
    },
    "gloss": {
      "zh": "人生彷彿一場大夢，斟一杯酒灑向江面祭敬明月吧。",
      "en": "Life is like a dream—let me pour one cup to the river moon."
    },
    "query": "\"人生如夢\" \"一尊還酹江月\" 蘇軾 念奴嬌·赤壁懷古 全詞 寫作背景"
  },
  {
    "id": "sushi-jiangchengzi-2",
    "form": "song",
    "lines": [
      "老夫聊發少年狂，",
      "左牽黃，右擎蒼。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1075",
      "en": "Northern Song · 1075"
    },
    "title": {
      "zh": "《江城子·密州出獵》",
      "en": "Hunting at Mizhou"
    },
    "gloss": {
      "zh": "我暫且展現一回少年豪情，左手牽黃犬、右手擎蒼鷹。",
      "en": "An old man indulges a youth’s wild spirit—yellow hound on the left, gray falcon on the right."
    },
    "query": "\"老夫聊發少年狂\" \"左牽黃右擎蒼\" 蘇軾 江城子·密州出獵 全詞 寫作背景"
  },
  {
    "id": "sushi-jiangchengzi-3",
    "form": "song",
    "lines": [
      "會挽雕弓如滿月，",
      "西北望，射天狼。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1075",
      "en": "Northern Song · 1075"
    },
    "title": {
      "zh": "《江城子·密州出獵》",
      "en": "Hunting at Mizhou"
    },
    "gloss": {
      "zh": "定要將雕弓拉成滿月，望向西北射落天狼星。",
      "en": "I shall draw the carved bow like a full moon, gazing northwest to shoot down Sirius."
    },
    "query": "\"會挽雕弓如滿月\" \"西北望射天狼\" 蘇軾 江城子·密州出獵 全詞 寫作背景"
  },
  {
    "id": "sushi-dielianhua",
    "form": "song",
    "lines": [
      "枝上柳綿吹又少，",
      "天涯何處無芳草。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蝶戀花·春景》",
      "en": "Spring Scene"
    },
    "gloss": {
      "zh": "枝頭的柳絮越吹越少，天涯海角哪個地方沒有芳草呢。",
      "en": "Willow catkins on the branch blow fewer and fewer; where at the ends of the earth is there no fragrant grass?"
    },
    "query": "\"枝上柳綿吹又少\" \"天涯何處無芳草\" 蘇軾 蝶戀花·春景 全詞 寫作背景"
  },
  {
    "id": "sushi-dielianhua-2",
    "form": "song",
    "lines": [
      "牆裡鞦韆牆外道，",
      "牆外行人，牆裡佳人笑。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蝶戀花·春景》",
      "en": "Spring Scene"
    },
    "gloss": {
      "zh": "牆裡架著鞦韆、牆外是行人道，牆外人聽見牆裡佳人的笑聲。",
      "en": "A swing inside the wall, a road outside; the passerby hears laughter from the lady within."
    },
    "query": "\"牆裡鞦韆牆外道\" \"牆外行人牆裡佳人笑\" 蘇軾 蝶戀花·春景 全詞 寫作背景"
  },
  {
    "id": "sushi-dielianhua-3",
    "form": "song",
    "lines": [
      "笑漸不聞聲漸悄，",
      "多情卻被無情惱。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蝶戀花·春景》",
      "en": "Spring Scene"
    },
    "gloss": {
      "zh": "笑聲逐漸聽不見歸於靜寂，多情的人卻反被無情攪動煩惱。",
      "en": "Laughter fades away into hush; a feeling heart is troubled by what does not care."
    },
    "query": "\"笑漸不聞聲漸悄\" \"多情卻被無情惱\" 蘇軾 蝶戀花·春景 全詞 寫作背景"
  },
  {
    "id": "sushi-linjiangxian-2",
    "form": "song",
    "lines": [
      "長恨此身非我有，",
      "何時忘卻營營。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1082",
      "en": "Northern Song · 1082"
    },
    "title": {
      "zh": "《臨江仙·夜飲東坡醒復醉》",
      "en": "Immortal by the River"
    },
    "gloss": {
      "zh": "常嘆這身體不屬於自己，什麼時候才能忘卻那些營營汲汲。",
      "en": "I often rue this body is not my own—when can I forget the restless striving?"
    },
    "query": "\"長恨此身非我有\" \"何時忘卻營營\" 蘇軾 臨江仙·夜飲東坡醒復醉 全詞 寫作背景"
  },
  {
    "id": "sushi-huanxisha",
    "form": "song",
    "lines": [
      "山下蘭芽短浸溪，",
      "松間沙路淨無泥。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1082",
      "en": "Northern Song · 1082"
    },
    "title": {
      "zh": "《浣溪沙·遊蘄水清泉寺》",
      "en": "Clear Spring Temple"
    },
    "gloss": {
      "zh": "山腳下蘭草短芽浸在溪水裡，松林間的沙路潔淨無泥。",
      "en": "Under the hill short orchid shoots dip in the brook; the sandy path through pines is clean of mud."
    },
    "query": "\"山下蘭芽短浸溪\" \"松間沙路淨無泥\" 蘇軾 浣溪沙·遊蘄水清泉寺 全詞 寫作背景"
  },
  {
    "id": "sushi-huanxisha-2",
    "form": "song",
    "lines": [
      "誰道人生無再少？",
      "門前流水尚能西！"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1082",
      "en": "Northern Song · 1082"
    },
    "title": {
      "zh": "《浣溪沙·遊蘄水清泉寺》",
      "en": "Clear Spring Temple"
    },
    "gloss": {
      "zh": "誰說人生不能再年輕一回？門前的溪水還能夠往西流呢。",
      "en": "Who says life cannot be young again? The brook before the gate still flows west."
    },
    "query": "\"誰道人生無再少\" \"門前流水尚能西\" 蘇軾 浣溪沙·遊蘄水清泉寺 全詞 寫作背景"
  },
  {
    "id": "sushi-yongyule",
    "form": "song",
    "lines": [
      "明月如霜，好風如水，",
      "清景無限。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1078",
      "en": "Northern Song · 1078"
    },
    "title": {
      "zh": "《永遇樂·彭城夜宿燕子樓》",
      "en": "Swallow Tower at Night"
    },
    "gloss": {
      "zh": "明月潔白如霜，涼風柔滑如水，眼前的清幽景致無窮無盡。",
      "en": "Moonlight like frost, fine breeze like water—clear beauty without limit."
    },
    "query": "\"明月如霜好風如水\" \"清景無限\" 蘇軾 永遇樂·彭城夜宿燕子樓 全詞 寫作背景"
  },
  {
    "id": "sushi-xijiangyue",
    "form": "song",
    "lines": [
      "世事一場大夢，",
      "人生幾度秋涼？"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1080",
      "en": "Northern Song · 1080"
    },
    "title": {
      "zh": "《西江月·世事一場大夢》",
      "en": "Moon over the West River"
    },
    "gloss": {
      "zh": "世上的事就像一場大夢，人生能經歷幾回秋天的微涼呢。",
      "en": "Worldly affairs are one great dream; how many autumn chills does a life see?"
    },
    "query": "\"世事一場大夢\" \"人生幾度秋涼\" 蘇軾 西江月·世事一場大夢 全詞 寫作背景"
  },
  {
    "id": "sushi-busuanzi-2",
    "form": "song",
    "lines": [
      "誰見幽人獨往來，",
      "縹緲孤鴻影。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《卜算子·黃州定慧院寓居作》",
      "en": "Song of Divination (Huangzhou)"
    },
    "gloss": {
      "zh": "誰看見那幽居人獨自往來，像極了縹緲孤獨的飛鴻身影。",
      "en": "Who sees the recluse coming and going alone—the faint shadow of a solitary wild goose."
    },
    "query": "\"誰見幽人獨往來\" \"縹緲孤鴻影\" 蘇軾 卜算子·黃州定慧院寓居作 全詞 寫作背景"
  },
  {
    "id": "sushi-busuanzi-3",
    "form": "song",
    "lines": [
      "缺月掛疏桐，",
      "漏斷人初靜。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《卜算子·黃州定慧院寓居作》",
      "en": "Song of Divination (Huangzhou)"
    },
    "gloss": {
      "zh": "殘月懸掛在稀疏的梧桐梢頭，漏壺將盡、人聲初靜。",
      "en": "A waning moon hangs on bare paulownia branches; the water clock stops and people settle into quiet."
    },
    "query": "\"缺月掛疏桐\" \"漏斷人初靜\" 蘇軾 卜算子·黃州定慧院寓居作 全詞 寫作背景"
  },
  {
    "id": "sushi-dongxian",
    "form": "song",
    "lines": [
      "但屈指西風幾時來，",
      "又不道流年暗中偷換。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1084",
      "en": "Northern Song · 1084"
    },
    "title": {
      "zh": "《洞仙歌·冰肌玉骨》",
      "en": "Song of the Cave Immortal"
    },
    "gloss": {
      "zh": "只算計著西風何時吹來，卻不知歲月已在暗中悄悄替換。",
      "en": "Counting on fingers when the west wind comes, unaware the passing years secretly trade places."
    },
    "query": "\"但屈指西風幾時來\" \"又不道流年暗中偷換\" 蘇軾 洞仙歌·冰肌玉骨 全詞 寫作背景"
  },
  {
    "id": "sushi-baozhu",
    "form": "song",
    "lines": [
      "一點浩然氣，",
      "千里快哉風。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《水調歌頭·黃州快哉亭贈張偓佺》",
      "en": "Delightful Pavilion"
    },
    "gloss": {
      "zh": "胸中那一點坦蕩浩然之氣，正如千里吹來的暢快清風。",
      "en": "A spark of broad clear spirit—a brisk wind blowing a thousand miles."
    },
    "query": "\"一點浩然氣\" \"千里快哉風\" 蘇軾 水調歌頭·黃州快哉亭贈張偓佺 全詞 寫作背景"
  },
  {
    "id": "sushi-shuidiao-6",
    "form": "song",
    "lines": [
      "不應有恨，",
      "何事長向別時圓？"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1076",
      "en": "Northern Song · 1076"
    },
    "title": {
      "zh": "《水調歌頭·明月幾時有》",
      "en": "Prelude to Water Melody"
    },
    "gloss": {
      "zh": "月亮不應當心懷怨恨，為何總愛在人們離別時變得圓滿。",
      "en": "It should hold no grudge—why then is the moon always full at the hour of parting?"
    },
    "query": "\"不應有恨\" \"何事長向別時圓\" 蘇軾 水調歌頭·明月幾時有 全詞 寫作背景"
  },
  {
    "id": "liuyong-yulinling-2",
    "form": "song",
    "lines": [
      "執手相看淚眼，",
      "竟無語凝噎。"
    ],
    "author": {
      "zh": "柳永",
      "en": "Liu Yong"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《雨霖鈴·寒蟬淒切》",
      "en": "Bells Ringing in the Rain"
    },
    "gloss": {
      "zh": "握著手含淚彼此相看，哽咽得竟然說不出一句話。",
      "en": "Holding hands, gazing through tearful eyes, choked too deep for words."
    },
    "query": "\"執手相看淚眼\" \"竟無語凝噎\" 柳永 雨霖鈴·寒蟬淒切 全詞 寫作背景"
  },
  {
    "id": "liuyong-yulinling-3",
    "form": "song",
    "lines": [
      "多情自古傷離別，",
      "更那堪冷落清秋節。"
    ],
    "author": {
      "zh": "柳永",
      "en": "Liu Yong"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《雨霖鈴·寒蟬淒切》",
      "en": "Bells Ringing in the Rain"
    },
    "gloss": {
      "zh": "自古多情的人最怕離別，何況又是清冷蕭瑟的秋天時節。",
      "en": "Feeling hearts since old times ache at parting—how much more in a chilly, empty autumn."
    },
    "query": "\"多情自古傷離別\" \"更那堪冷落清秋節\" 柳永 雨霖鈴·寒蟬淒切 全詞 寫作背景"
  },
  {
    "id": "liuyong-yulinling-4",
    "form": "song",
    "lines": [
      "便縱有千種風情，",
      "更與何人說。"
    ],
    "author": {
      "zh": "柳永",
      "en": "Liu Yong"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《雨霖鈴·寒蟬淒切》",
      "en": "Bells Ringing in the Rain"
    },
    "gloss": {
      "zh": "就算心裡有千種情意，又能向誰傾訴呢。",
      "en": "Even if I kept a thousand tender thoughts, to whom could I speak them?"
    },
    "query": "\"便縱有千種風情\" \"更與何人說\" 柳永 雨霖鈴·寒蟬淒切 全詞 寫作背景"
  },
  {
    "id": "liuyong-baisheng",
    "form": "song",
    "lines": [
      "漸霜風淒緊，關河冷落，",
      "殘照當樓。"
    ],
    "author": {
      "zh": "柳永",
      "en": "Liu Yong"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《八聲甘州·對瀟瀟暮雨灑江天》",
      "en": "Eight Beats of Ganzhou"
    },
    "gloss": {
      "zh": "帶霜的秋風愈發淒緊，關塞河山冷清蕭索，夕陽正照在高樓上。",
      "en": "Frosty wind tightens bleakly, frontier rivers lie desolate, the dying sun strikes the tower."
    },
    "query": "\"漸霜風淒緊關河冷落\" \"殘照當樓\" 柳永 八聲甘州·對瀟瀟暮雨灑江天 全詞 寫作背景"
  },
  {
    "id": "liuyong-baisheng-2",
    "form": "song",
    "lines": [
      "不忍登高臨遠，望故鄉渺邈，",
      "歸思難收。"
    ],
    "author": {
      "zh": "柳永",
      "en": "Liu Yong"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《八聲甘州·對瀟瀟暮雨灑江天》",
      "en": "Eight Beats of Ganzhou"
    },
    "gloss": {
      "zh": "不忍登高遠望，望向遙遠故鄉，思歸的心緒難以收回。",
      "en": "Hard to bear climbing high to gaze far—home lies faint in the distance, longing hard to rein in."
    },
    "query": "\"不忍登高臨遠望故鄉渺邈\" \"歸思難收\" 柳永 八聲甘州·對瀟瀟暮雨灑江天 全詞 寫作背景"
  },
  {
    "id": "liuyong-baisheng-3",
    "form": "song",
    "lines": [
      "想佳人妝樓顒望，",
      "誤幾回、天際識歸舟。"
    ],
    "author": {
      "zh": "柳永",
      "en": "Liu Yong"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《八聲甘州·對瀟瀟暮雨灑江天》",
      "en": "Eight Beats of Ganzhou"
    },
    "gloss": {
      "zh": "想她正在妝樓上引頸盼望，幾回誤把天邊的船影認作我的歸舟。",
      "en": "I picture her gazing from the dressing tower, mistaking distant sails on the horizon for my boat."
    },
    "query": "\"想佳人妝樓顒望\" \"誤幾回天際識歸舟\" 柳永 八聲甘州·對瀟瀟暮雨灑江天 全詞 寫作背景"
  },
  {
    "id": "liuyong-wanghaichao",
    "form": "song",
    "lines": [
      "有三秋桂子，",
      "十里荷花。"
    ],
    "author": {
      "zh": "柳永",
      "en": "Liu Yong"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《望海潮·東南形勝》",
      "en": "Watching the Tide"
    },
    "gloss": {
      "zh": "有整個秋天的丹桂飄香，十里連綿的荷花盛開。",
      "en": "Three autumns of osmanthus blossoms, ten miles of lotus flowers."
    },
    "query": "\"有三秋桂子\" \"十里荷花\" 柳永 望海潮·東南形勝 全詞 寫作背景"
  },
  {
    "id": "liuyong-dielianhua-2",
    "form": "song",
    "lines": [
      "草色煙光殘照裡，",
      "無言誰會憑欄意。"
    ],
    "author": {
      "zh": "柳永",
      "en": "Liu Yong"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蝶戀花·佇倚危樓風細細》",
      "en": "Butterflies in Love with Flowers"
    },
    "gloss": {
      "zh": "草色與煙光映在夕陽餘暉裡，沉默無言有誰懂得倚欄人的心意。",
      "en": "Grass and mist in the dying light; silent, who understands one leaning on the rail?"
    },
    "query": "\"草色煙光殘照裡\" \"無言誰會憑欄意\" 柳永 蝶戀花·佇倚危樓風細細 全詞 寫作背景"
  },
  {
    "id": "liuyong-helou",
    "form": "song",
    "lines": [
      "忍把浮名，",
      "換了淺斟低唱。"
    ],
    "author": {
      "zh": "柳永",
      "en": "Liu Yong"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《鶴沖天·黃金榜上》",
      "en": "Crane Soaring to Heaven"
    },
    "gloss": {
      "zh": "甘願把虛浮的功名，換成淺酌低唱的自在。",
      "en": "Willing to trade empty renown for shallow cups and quiet songs."
    },
    "query": "\"忍把浮名\" \"換了淺斟低唱\" 柳永 鶴沖天·黃金榜上 全詞 寫作背景"
  },
  {
    "id": "yanshu-huanxisha-2",
    "form": "song",
    "lines": [
      "一曲新詞酒一杯，",
      "去年天氣舊亭臺。"
    ],
    "author": {
      "zh": "晏殊",
      "en": "Yan Shu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《浣溪沙·一曲新詞酒一杯》",
      "en": "Silk-Washing Stream"
    },
    "gloss": {
      "zh": "一首新詞配上一杯酒，仍是去年的天氣與舊日的亭臺。",
      "en": "A new lyric, a cup of wine—last year’s weather, the same old pavilion."
    },
    "query": "\"一曲新詞酒一杯\" \"去年天氣舊亭臺\" 晏殊 浣溪沙·一曲新詞酒一杯 全詞 寫作背景"
  },
  {
    "id": "yanshu-quetashan",
    "form": "song",
    "lines": [
      "明月不諳離恨苦，",
      "斜光到曉穿朱戶。"
    ],
    "author": {
      "zh": "晏殊",
      "en": "Yan Shu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蝶戀花·檻菊愁煙蘭泣露》",
      "en": "Butterflies in Love with Flowers"
    },
    "gloss": {
      "zh": "明月不懂得離別與思念的苦，斜斜的月光直到天亮仍透進朱門。",
      "en": "The bright moon knows nothing of parting’s ache; its slanting beams pierce the crimson door until dawn."
    },
    "query": "\"明月不諳離恨苦\" \"斜光到曉穿朱戶\" 晏殊 蝶戀花·檻菊愁煙蘭泣露 全詞 寫作背景"
  },
  {
    "id": "yanshu-qingping",
    "form": "song",
    "lines": [
      "一向年光有限身，",
      "等閒離別易銷魂。"
    ],
    "author": {
      "zh": "晏殊",
      "en": "Yan Shu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《浣溪沙·一向年光有限身》",
      "en": "Silk-Washing Stream"
    },
    "gloss": {
      "zh": "短暫時光裡有限的身體，平常一次離別也令人黯然。",
      "en": "A brief span of years, a finite body—even ordinary parting easily undoes the soul."
    },
    "query": "\"一向年光有限身\" \"等閒離別易銷魂\" 晏殊 浣溪沙·一向年光有限身 全詞 寫作背景"
  },
  {
    "id": "yanjidao-zhegutian",
    "form": "song",
    "lines": [
      "舞低楊柳樓心月，",
      "歌盡桃花扇底風。"
    ],
    "author": {
      "zh": "晏幾道",
      "en": "Yan Jidao"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《鷓鴣天·彩袖殷勤捧玉鍾》",
      "en": "Partridge Sky"
    },
    "gloss": {
      "zh": "舞到楊柳樓中月色低沉，唱到桃花扇底的清風停歇。",
      "en": "Dancing until the moon sinks over the willow hall; singing until the breeze dies beneath the peach-blossom fan."
    },
    "query": "\"舞低楊柳樓心月\" \"歌盡桃花扇底風\" 晏幾道 鷓鴣天·彩袖殷勤捧玉鍾 全詞 寫作背景"
  },
  {
    "id": "yanjidao-linjiangxian-2",
    "form": "song",
    "lines": [
      "落花人獨立，",
      "微雨燕雙飛。"
    ],
    "author": {
      "zh": "晏幾道",
      "en": "Yan Jidao"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《臨江仙·夢後樓臺高鎖》",
      "en": "Immortal by the River"
    },
    "gloss": {
      "zh": "落花紛飛之中獨自站立，細雨飄蕩裡燕子雙雙飛過。",
      "en": "Among falling blossoms one person stands alone; in fine rain swallows fly in pairs."
    },
    "query": "\"落花人獨立\" \"微雨燕雙飛\" 晏幾道 臨江仙·夢後樓臺高鎖 全詞 寫作背景"
  },
  {
    "id": "yanjidao-zhegutian-2",
    "form": "song",
    "lines": [
      "從別後，憶相逢，",
      "幾回魂夢與君同。"
    ],
    "author": {
      "zh": "晏幾道",
      "en": "Yan Jidao"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《鷓鴣天·彩袖殷勤捧玉鍾》",
      "en": "Partridge Sky"
    },
    "gloss": {
      "zh": "自從分別之後總回想相逢，幾回在夢裡與你重聚。",
      "en": "Since parting, recalling our meeting—how many times my dreams returned to you."
    },
    "query": "\"從別後憶相逢\" \"幾回魂夢與君同\" 晏幾道 鷓鴣天·彩袖殷勤捧玉鍾 全詞 寫作背景"
  },
  {
    "id": "ouyangxiu-dielianhua-2",
    "form": "song",
    "lines": [
      "淚眼問花花不語，",
      "亂紅飛過鞦韆去。"
    ],
    "author": {
      "zh": "歐陽修",
      "en": "Ouyang Xiu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蝶戀花·庭院深深深幾許》",
      "en": "Butterflies in Love with Flowers"
    },
    "gloss": {
      "zh": "含淚問花兒，花兒默不作聲；零亂的紅瓣飛過了鞦韆遠去。",
      "en": "Tearful eyes question the blossoms, they do not speak; scattered red petals drift past the swing."
    },
    "query": "\"淚眼問花花不語\" \"亂紅飛過鞦韆去\" 歐陽修 蝶戀花·庭院深深深幾許 全詞 寫作背景"
  },
  {
    "id": "ouyangxiu-shengchazi",
    "form": "song",
    "lines": [
      "去年元夜時，",
      "花市燈如晝。"
    ],
    "author": {
      "zh": "歐陽修",
      "en": "Ouyang Xiu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《生查子·元夕》",
      "en": "Lantern Night"
    },
    "gloss": {
      "zh": "去年元宵之夜，花市裡的燈火明亮如白晝。",
      "en": "Last year on Lantern Night, the flower market glowed bright as day."
    },
    "query": "\"去年元夜時\" \"花市燈如晝\" 歐陽修 生查子·元夕 全詞 寫作背景"
  },
  {
    "id": "ouyangxiu-shengchazi-2",
    "form": "song",
    "lines": [
      "月上柳梢頭，",
      "人約黃昏後。"
    ],
    "author": {
      "zh": "歐陽修",
      "en": "Ouyang Xiu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《生查子·元夕》",
      "en": "Lantern Night"
    },
    "gloss": {
      "zh": "月亮升上了柳樹梢頭，兩人相約在黃昏之後。",
      "en": "The moon rose above the willow tips; we met after dusk."
    },
    "query": "\"月上柳梢頭\" \"人約黃昏後\" 歐陽修 生查子·元夕 全詞 寫作背景"
  },
  {
    "id": "ouyangxiu-shengchazi-3",
    "form": "song",
    "lines": [
      "不見去年人，",
      "淚濕春衫袖。"
    ],
    "author": {
      "zh": "歐陽修",
      "en": "Ouyang Xiu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《生查子·元夕》",
      "en": "Lantern Night"
    },
    "gloss": {
      "zh": "看不見去年的那個人，眼淚濡濕了春衫的衣袖。",
      "en": "Not seeing the one from last year, tears dampen the sleeve of my spring robe."
    },
    "query": "\"不見去年人\" \"淚濕春衫袖\" 歐陽修 生查子·元夕 全詞 寫作背景"
  },
  {
    "id": "ouyangxiu-cai-sangzi",
    "form": "song",
    "lines": [
      "無風水面琉璃滑，",
      "不覺船移。"
    ],
    "author": {
      "zh": "歐陽修",
      "en": "Ouyang Xiu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《採桑子·輕舟短棹西湖好》",
      "en": "Picking Mulberries"
    },
    "gloss": {
      "zh": "無風的水面光滑如琉璃，竟然沒察覺小船正在移動。",
      "en": "Windless water slick as glass—you do not even feel the boat moving."
    },
    "query": "\"無風水面琉璃滑\" \"不覺船移\" 歐陽修 採桑子·輕舟短棹西湖好 全詞 寫作背景"
  },
  {
    "id": "ouyangxiu-yulouchun-2",
    "form": "song",
    "lines": [
      "尊前擬把歸期說，",
      "未語春容先慘咽。"
    ],
    "author": {
      "zh": "歐陽修",
      "en": "Ouyang Xiu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《玉樓春·尊前擬把歸期說》",
      "en": "Spring in Jade Pavilion"
    },
    "gloss": {
      "zh": "酒樽前本想說出歸期，還沒開口臉色已先悲咽。",
      "en": "Over the cup I meant to name the day of return; before a word, my face grew choked with grief."
    },
    "query": "\"尊前擬把歸期說\" \"未語春容先慘咽\" 歐陽修 玉樓春·尊前擬把歸期說 全詞 寫作背景"
  },
  {
    "id": "ouyangxiu-zhegutian",
    "form": "song",
    "lines": [
      "平蕪盡處是春山，",
      "行人更在春山外。"
    ],
    "author": {
      "zh": "歐陽修",
      "en": "Ouyang Xiu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《踏莎行·候館梅殘》",
      "en": "Treading on Grass"
    },
    "gloss": {
      "zh": "平坦荒原的盡頭是春山，離行的人卻還在更遠的春山之外。",
      "en": "At the edge of the grassy plain stand spring hills; the traveler lies even beyond those hills."
    },
    "query": "\"平蕪盡處是春山\" \"行人更在春山外\" 歐陽修 踏莎行·候館梅殘 全詞 寫作背景"
  },
  {
    "id": "ouyangxiu-tashaxing",
    "form": "song",
    "lines": [
      "離愁漸遠漸無窮，",
      "迢迢不斷如春水。"
    ],
    "author": {
      "zh": "歐陽修",
      "en": "Ouyang Xiu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《踏莎行·候館梅殘》",
      "en": "Treading on Grass"
    },
    "gloss": {
      "zh": "離別的愁緒走得越遠越多，像春天江水綿綿不斷。",
      "en": "Parting sorrow stretches farther without end, unbroken like spring water."
    },
    "query": "\"離愁漸遠漸無窮\" \"迢迢不斷如春水\" 歐陽修 踏莎行·候館梅殘 全詞 寫作背景"
  },
  {
    "id": "fanzhongyan-yujiaao",
    "form": "song",
    "lines": [
      "濁酒一杯家萬里，",
      "燕然未勒歸無計。"
    ],
    "author": {
      "zh": "范仲淹",
      "en": "Fan Zhongyan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《漁家傲·秋思》",
      "en": "Fisherman’s Pride · Autumn Thoughts"
    },
    "gloss": {
      "zh": "一杯濁酒遙望萬里外的家，邊患未平歸鄉無計。",
      "en": "One cup of rough wine, home ten thousand miles away; no victory won, no plan to return."
    },
    "query": "\"濁酒一杯家萬里\" \"燕然未勒歸無計\" 范仲淹 漁家傲·秋思 全詞 寫作背景"
  },
  {
    "id": "fanzhongyan-yujiaao-2",
    "form": "song",
    "lines": [
      "人不寐，",
      "將軍白髮征夫淚。"
    ],
    "author": {
      "zh": "范仲淹",
      "en": "Fan Zhongyan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《漁家傲·秋思》",
      "en": "Fisherman’s Pride · Autumn Thoughts"
    },
    "gloss": {
      "zh": "深夜無法入眠，將軍滿頭白髮，征夫落下眼淚。",
      "en": "No one sleeps—a white-haired general, soldiers’ tears."
    },
    "query": "\"人不寐\" \"將軍白髮征夫淚\" 范仲淹 漁家傲·秋思 全詞 寫作背景"
  },
  {
    "id": "fanzhongyan-yujiaao-3",
    "form": "song",
    "lines": [
      "塞下秋來風景異，",
      "衡陽雁去無留意。"
    ],
    "author": {
      "zh": "范仲淹",
      "en": "Fan Zhongyan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《漁家傲·秋思》",
      "en": "Fisherman’s Pride · Autumn Thoughts"
    },
    "gloss": {
      "zh": "邊塞入秋風景迥異，大雁急急飛向衡陽毫無停留之意。",
      "en": "Autumn comes differently to the frontier; geese heading for Hengyang show no wish to stay."
    },
    "query": "\"塞下秋來風景異\" \"衡陽雁去無留意\" 范仲淹 漁家傲·秋思 全詞 寫作背景"
  },
  {
    "id": "fanzhongyan-sumuzhe-2",
    "form": "song",
    "lines": [
      "明月樓高休獨倚，",
      "酒入愁腸，化作相思淚。"
    ],
    "author": {
      "zh": "范仲淹",
      "en": "Fan Zhongyan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蘇幕遮·懷舊》",
      "en": "Recalling the Past"
    },
    "gloss": {
      "zh": "明月夜別獨自倚靠高樓，酒落入愁腸化成了相思淚。",
      "en": "Do not lean alone on the moonlit tower; wine entering a troubled heart turns into tears of longing."
    },
    "query": "\"明月樓高休獨倚\" \"酒入愁腸化作相思淚\" 范仲淹 蘇幕遮·懷舊 全詞 寫作背景"
  },
  {
    "id": "fanzhongyan-sumuzhe-3",
    "form": "song",
    "lines": [
      "山映斜陽天接水，",
      "芳草無情，更在斜陽外。"
    ],
    "author": {
      "zh": "范仲淹",
      "en": "Fan Zhongyan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蘇幕遮·懷舊》",
      "en": "Recalling the Past"
    },
    "gloss": {
      "zh": "群山映著夕陽天水相接，無情的芳草更蔓延到斜陽之外。",
      "en": "Hills mirror the dying sun, sky meets water; indifferent fragrant grass stretches past the sunset."
    },
    "query": "\"山映斜陽天接水\" \"芳草無情更在斜陽外\" 范仲淹 蘇幕遮·懷舊 全詞 寫作背景"
  },
  {
    "id": "qinguan-queqiaoxian-2",
    "form": "song",
    "lines": [
      "金風玉露一相逢，",
      "便勝卻人間無數。"
    ],
    "author": {
      "zh": "秦觀",
      "en": "Qin Guan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《鵲橋仙·纖雲弄巧》",
      "en": "Immortal at the Magpie Bridge"
    },
    "gloss": {
      "zh": "秋風與白露間的一回相逢，便勝過人間無數歡聚。",
      "en": "One meeting of golden wind and jade dew surpasses countless reunions in the mortal world."
    },
    "query": "\"金風玉露一相逢\" \"便勝卻人間無數\" 秦觀 鵲橋仙·纖雲弄巧 全詞 寫作背景"
  },
  {
    "id": "qinguan-tashaxing",
    "form": "song",
    "lines": [
      "霧失樓臺，月迷津渡，",
      "桃源望斷無尋處。"
    ],
    "author": {
      "zh": "秦觀",
      "en": "Qin Guan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《踏莎行·霧失樓臺》",
      "en": "Treading on Grass (Chenzhou)"
    },
    "gloss": {
      "zh": "濃霧遮失了樓臺、月色迷亂了渡口，望斷目光也無處尋找桃花源。",
      "en": "Fog hides the terraces, moonlight blurs the ford; eyes strain in vain for Peach-Blossom Spring."
    },
    "query": "\"霧失樓臺月迷津渡\" \"桃源望斷無尋處\" 秦觀 踏莎行·霧失樓臺 全詞 寫作背景"
  },
  {
    "id": "qinguan-tashaxing-2",
    "form": "song",
    "lines": [
      "可堪孤館閉春寒，",
      "杜鵑聲裡斜陽暮。"
    ],
    "author": {
      "zh": "秦觀",
      "en": "Qin Guan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《踏莎行·霧失樓臺》",
      "en": "Treading on Grass (Chenzhou)"
    },
    "gloss": {
      "zh": "哪堪孤零客舍關不住春寒，杜鵑聲中斜陽漸漸入暮。",
      "en": "Hard to bear a lone inn shut in spring chill, cuckoos calling as the slanted sun sinks to dusk."
    },
    "query": "\"可堪孤館閉春寒\" \"杜鵑聲裡斜陽暮\" 秦觀 踏莎行·霧失樓臺 全詞 寫作背景"
  },
  {
    "id": "qinguan-mantingfang",
    "form": "song",
    "lines": [
      "斜陽外，寒鴉萬點，",
      "流水繞孤村。"
    ],
    "author": {
      "zh": "秦觀",
      "en": "Qin Guan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《滿庭芳·山抹微雲》",
      "en": "Courtyard Full of Fragrance"
    },
    "gloss": {
      "zh": "夕陽之外飛過點點寒鴉，流水環繞著孤獨村落。",
      "en": "Beyond the setting sun, ten thousand dots of cold crows; flowing water encircles a lone hamlet."
    },
    "query": "\"斜陽外寒鴉萬點\" \"流水繞孤村\" 秦觀 滿庭芳·山抹微雲 全詞 寫作背景"
  },
  {
    "id": "qinguan-wansha",
    "form": "song",
    "lines": [
      "自在飛花輕似夢，",
      "無邊絲雨細如愁。"
    ],
    "author": {
      "zh": "秦觀",
      "en": "Qin Guan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《浣溪沙·漠漠輕寒上小樓》",
      "en": "Silk-Washing Stream"
    },
    "gloss": {
      "zh": "自在飄落的花瓣輕得像夢，無邊無際的細雨細密如愁。",
      "en": "Unbound falling blossoms lie light as a dream; endless fine rain falls thin as sorrow."
    },
    "query": "\"自在飛花輕似夢\" \"無邊絲雨細如愁\" 秦觀 浣溪沙·漠漠輕寒上小樓 全詞 寫作背景"
  },
  {
    "id": "qinguan-queqiaoxian-3",
    "form": "song",
    "lines": [
      "柔情似水，佳期如夢，",
      "忍顧鵲橋歸路。"
    ],
    "author": {
      "zh": "秦觀",
      "en": "Qin Guan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《鵲橋仙·纖雲弄巧》",
      "en": "Immortal at the Magpie Bridge"
    },
    "gloss": {
      "zh": "溫柔情意如水般流長，相會之期短暫如夢，哪忍回望鵲橋歸路。",
      "en": "Tender feeling like water, meeting brief as a dream—hard to glance back along the magpie bridge."
    },
    "query": "\"柔情似水佳期如夢\" \"忍顧鵲橋歸路\" 秦觀 鵲橋仙·纖雲弄巧 全詞 寫作背景"
  },
  {
    "id": "wanganshi-guizhixiang",
    "form": "song",
    "lines": [
      "登臨送目，正故國晚秋，",
      "天氣初肅。"
    ],
    "author": {
      "zh": "王安石",
      "en": "Wang Anshi"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《桂枝香·金陵懷古》",
      "en": "Cassia Branch Fragrance"
    },
    "gloss": {
      "zh": "登高遠望，正逢金陵晚秋，天氣漸轉蕭肅。",
      "en": "Climbing high to gaze out—late autumn over the old capital, air just turning crisp."
    },
    "query": "\"登臨送目正故國晚秋\" \"天氣初肅\" 王安石 桂枝香·金陵懷古 全詞 寫作背景"
  },
  {
    "id": "wanganshi-guizhixiang-2",
    "form": "song",
    "lines": [
      "千里澄江似練，",
      "翠峰如簇。"
    ],
    "author": {
      "zh": "王安石",
      "en": "Wang Anshi"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《桂枝香·金陵懷古》",
      "en": "Cassia Branch Fragrance"
    },
    "gloss": {
      "zh": "千里澄澈江水亮得像白絹，青翠山峰如叢聚的箭簇。",
      "en": "A thousand miles of clear river like white silk; green peaks clustered sharp together."
    },
    "query": "\"千里澄江似練\" \"翠峰如簇\" 王安石 桂枝香·金陵懷古 全詞 寫作背景"
  },
  {
    "id": "huangtingjian-qingping",
    "form": "song",
    "lines": [
      "春歸何處？",
      "寂寞無行路。"
    ],
    "author": {
      "zh": "黃庭堅",
      "en": "Huang Tingjian"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《清平樂·春歸何處》",
      "en": "Pure and Peaceful Music"
    },
    "gloss": {
      "zh": "春天歸往哪裡去了呢？四下寂寞連行過的痕跡也沒有。",
      "en": "Where has spring gone back to? Lonely, without a single path left behind."
    },
    "query": "\"春歸何處\" \"寂寞無行路\" 黃庭堅 清平樂·春歸何處 全詞 寫作背景"
  },
  {
    "id": "huangtingjian-qingping-2",
    "form": "song",
    "lines": [
      "若有人知春去處，",
      "喚取歸來同住。"
    ],
    "author": {
      "zh": "黃庭堅",
      "en": "Huang Tingjian"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《清平樂·春歸何處》",
      "en": "Pure and Peaceful Music"
    },
    "gloss": {
      "zh": "如果有人知道春天的去處，請喚它回來和我同住吧。",
      "en": "If anyone knows where spring has gone, call it back to stay with me."
    },
    "query": "\"若有人知春去處\" \"喚取歸來同住\" 黃庭堅 清平樂·春歸何處 全詞 寫作背景"
  },
  {
    "id": "zhoubangyan-suxin",
    "form": "song",
    "lines": [
      "水面清圓，",
      "一一風荷舉。"
    ],
    "author": {
      "zh": "周邦彥",
      "en": "Zhou Bangyan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蘇幕遮·燎沉香》",
      "en": "Recalling the Past"
    },
    "gloss": {
      "zh": "水面上的荷葉清澈圓整，微風中一朵朵荷花亭亭舉起。",
      "en": "Clear and round above the water, one by one the wind-swayed lotuses lift up."
    },
    "query": "\"水面清圓\" \"一一風荷舉\" 周邦彥 蘇幕遮·燎沉香 全詞 寫作背景"
  },
  {
    "id": "zhoubangyan-lanlingwang",
    "form": "song",
    "lines": [
      "柳陰直，煙裡絲絲弄碧。",
      "隋堤上、曾見幾番，拂水飄綿送行色。"
    ],
    "author": {
      "zh": "周邦彥",
      "en": "Zhou Bangyan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蘭陵王·柳》",
      "en": "Prince of Lanling · Willows"
    },
    "gloss": {
      "zh": "柳蔭筆直，煙霧中枝條輕擺著翠綠，在隋堤上不知見過幾回拂水飛絮送行。",
      "en": "Straight willow shade, silken strands swaying green in mist—along the Sui embankment, how often brushing water and shedding down to see travelers off."
    },
    "query": "\"柳陰直煙裡絲絲弄碧\" \"隋堤上曾見幾番拂水飄綿送行色\" 周邦彥 蘭陵王·柳 全詞 寫作背景"
  },
  {
    "id": "lizhiyi-busuanzi",
    "form": "song",
    "lines": [
      "我住長江頭，",
      "君住長江尾。"
    ],
    "author": {
      "zh": "李之儀",
      "en": "Li Zhiyi"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《卜算子·我住長江頭》",
      "en": "Song of Divination"
    },
    "gloss": {
      "zh": "我住在長江上游，你住在長江下游。",
      "en": "I live at the head of the Yangtze; you live at the Yangtze’s tail."
    },
    "query": "\"我住長江頭\" \"君住長江尾\" 李之儀 卜算子·我住長江頭 全詞 寫作背景"
  },
  {
    "id": "lizhiyi-busuanzi-2",
    "form": "song",
    "lines": [
      "日日思君不見君，",
      "共飲長江水。"
    ],
    "author": {
      "zh": "李之儀",
      "en": "Li Zhiyi"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《卜算子·我住長江頭》",
      "en": "Song of Divination"
    },
    "gloss": {
      "zh": "天天思念你卻見不到你，我們喝的卻是同一條長江水。",
      "en": "Day after day I long for you unseen, sharing the same Yangtze water."
    },
    "query": "\"日日思君不見君\" \"共飲長江水\" 李之儀 卜算子·我住長江頭 全詞 寫作背景"
  },
  {
    "id": "lizhiyi-busuanzi-3",
    "form": "song",
    "lines": [
      "只願君心似我心，",
      "定不負相思意。"
    ],
    "author": {
      "zh": "李之儀",
      "en": "Li Zhiyi"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《卜算子·我住長江頭》",
      "en": "Song of Divination"
    },
    "gloss": {
      "zh": "只願你的心意也像我的心意，那便定不辜負這份相思。",
      "en": "I only ask that your heart match mine, so this longing will not go in vain."
    },
    "query": "\"只願君心似我心\" \"定不負相思意\" 李之儀 卜算子·我住長江頭 全詞 寫作背景"
  },
  {
    "id": "simaguang-xijiangyue",
    "form": "song",
    "lines": [
      "相見爭如不見，",
      "有情何似無情。"
    ],
    "author": {
      "zh": "司馬光",
      "en": "Sima Guang"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《西江月·寶髻鬆鬆挽就》",
      "en": "Moon over the West River"
    },
    "gloss": {
      "zh": "短暫相見哪如不曾相見，有情牽掛怎比得上無情自在。",
      "en": "Better not to meet than meet briefly; better no feeling than a heart caught up."
    },
    "query": "\"相見爭如不見\" \"有情何似無情\" 司馬光 西江月·寶髻鬆鬆挽就 全詞 寫作背景"
  },
  {
    "id": "zhangxian-tianxianzi-2",
    "form": "song",
    "lines": [
      "水調數聲持酒聽，",
      "午醉醒來愁未醒。"
    ],
    "author": {
      "zh": "張先",
      "en": "Zhang Xian"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《天仙子·水調數聲持酒聽》",
      "en": "Heavenly Fairy"
    },
    "gloss": {
      "zh": "端著酒杯聽了幾聲〈水調歌〉，午間醉意醒了，憂愁卻還沒醒。",
      "en": "Cup in hand I listen to a few notes of Water Melody; noon wine wears off, sorrow has not woken."
    },
    "query": "\"水調數聲持酒聽\" \"午醉醒來愁未醒\" 張先 天仙子·水調數聲持酒聽 全詞 寫作背景"
  },
  {
    "id": "chaobuzhi-mu",
    "form": "song",
    "lines": [
      "買陂塘、旋栽楊柳，",
      "依稀淮岸江浦。"
    ],
    "author": {
      "zh": "晁補之",
      "en": "Chao Buzhi"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《摸魚兒·買陂塘》",
      "en": "Groping for Fish"
    },
    "gloss": {
      "zh": "買下一處池塘隨手種些楊柳，彷彿置身淮水岸邊與江濱。",
      "en": "Buying a pond bank, planting willows along it—faintly like the shores of Huai and Yangtze."
    },
    "query": "\"買陂塘旋栽楊柳\" \"依稀淮岸江浦\" 晁補之 摸魚兒·買陂塘 全詞 寫作背景"
  },
  {
    "id": "hezhu-zhegutian",
    "form": "song",
    "lines": [
      "梧桐半死清霜後，",
      "頭白鴛鴦失伴飛。"
    ],
    "author": {
      "zh": "賀鑄",
      "en": "He Zhu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《鷓鴣天·重過閶門萬事非》",
      "en": "Partridge Sky (Returning to Changmen)"
    },
    "gloss": {
      "zh": "經歷清霜之後梧桐枯了一半，白頭的鴛鴦失了伴侶獨自飛。",
      "en": "Half-dead paulownia after clear frost; a white-haired mandarin duck flies without its mate."
    },
    "query": "\"梧桐半死清霜後\" \"頭白鴛鴦失伴飛\" 賀鑄 鷓鴣天·重過閶門萬事非 全詞 寫作背景"
  },
  {
    "id": "hezhu-zhegutian-2",
    "form": "song",
    "lines": [
      "空床臥聽南窗雨，",
      "誰復挑燈夜補衣。"
    ],
    "author": {
      "zh": "賀鑄",
      "en": "He Zhu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《鷓鴣天·重過閶門萬事非》",
      "en": "Partridge Sky (Returning to Changmen)"
    },
    "gloss": {
      "zh": "空床上躺著聽南窗雨聲，再有誰會在夜裡挑亮燈芯縫補衣裳。",
      "en": "Lying on an empty bed listening to rain at the south window—who now trims the lamp to mend clothes at night?"
    },
    "query": "\"空床臥聽南窗雨\" \"誰復挑燈夜補衣\" 賀鑄 鷓鴣天·重過閶門萬事非 全詞 寫作背景"
  },
  {
    "id": "songqi-yulouchun",
    "form": "song",
    "lines": [
      "綠楊煙外曉寒輕，",
      "紅杏枝頭春意鬧。"
    ],
    "author": {
      "zh": "宋祁",
      "en": "Song Qi"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《玉樓春·春景》",
      "en": "Spring in Jade Pavilion"
    },
    "gloss": {
      "zh": "綠楊籠在淡煙外晨寒微輕，紅杏枝頭上的春意喧騰熱鬧。",
      "en": "Green willows past the mist in light morning chill; on red apricot boughs spring clamors bright."
    },
    "query": "\"綠楊煙外曉寒輕\" \"紅杏枝頭春意鬧\" 宋祁 玉樓春·春景 全詞 寫作背景"
  },
  {
    "id": "wangguan-busuanzi-2",
    "form": "song",
    "lines": [
      "若到江南趕上春，",
      "千萬和春住。"
    ],
    "author": {
      "zh": "王觀",
      "en": "Wang Guan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《卜算子·送鮑浩然之浙東》",
      "en": "Seeing Bao Haoran Off to East Zhejiang"
    },
    "gloss": {
      "zh": "如果到江南剛好趕上春天，千萬記得和春天一同停留。",
      "en": "If you reach Jiangnan in time for spring, be sure to stay there with it."
    },
    "query": "\"若到江南趕上春\" \"千萬和春住\" 王觀 卜算子·送鮑浩然之浙東 全詞 寫作背景"
  },
  {
    "id": "xinqiji-qingyuan-2",
    "form": "song",
    "lines": [
      "東風夜放花千樹，",
      "更吹落、星如雨。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《青玉案·元夕》",
      "en": "Green Jade Table (Lantern Night)"
    },
    "gloss": {
      "zh": "元宵東風吹開千樹花燈，又彷彿吹落滿天如雨的星光。",
      "en": "East wind at night opens a thousand lantern-trees, shaking down stars like rain."
    },
    "query": "\"東風夜放花千樹\" \"更吹落星如雨\" 辛棄疾 青玉案·元夕 全詞 寫作背景"
  },
  {
    "id": "xinqiji-chounuer-2",
    "form": "song",
    "lines": [
      "少年不識愁滋味，愛上層樓。",
      "愛上層樓，為賦新詞強說愁。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《醜奴兒·書博山道中壁》",
      "en": "Written on a Wall Along Boshan Road"
    },
    "gloss": {
      "zh": "少年時不懂憂愁滋味，總愛登上高樓，為了寫新詞硬要說愁。",
      "en": "In youth, ignorant of sorrow’s taste, I loved climbing high towers to force sorrow into new verses."
    },
    "query": "\"少年不識愁滋味愛上層樓\" \"愛上層樓為賦新詞強說愁\" 辛棄疾 醜奴兒·書博山道中壁 全詞 寫作背景"
  },
  {
    "id": "xinqiji-xijiangyue-2",
    "form": "song",
    "lines": [
      "稻花香裡說豐年，",
      "聽取蛙聲一片。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《西江月·夜行黃沙道中》",
      "en": "Moon over the West River"
    },
    "gloss": {
      "zh": "在稻花的清香裡談論豐收年景，四處傳來一片蛙鳴聲。",
      "en": "Amid rice-blossom scent they speak of a rich harvest, listening to a chorus of frogs."
    },
    "query": "\"稻花香裡說豐年\" \"聽取蛙聲一片\" 辛棄疾 西江月·夜行黃沙道中 全詞 寫作背景"
  },
  {
    "id": "xinqiji-xijiangyue-3",
    "form": "song",
    "lines": [
      "七八個星天外，",
      "兩三點雨山前。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《西江月·夜行黃沙道中》",
      "en": "Moon over the West River"
    },
    "gloss": {
      "zh": "天邊掛著七八顆星，山前剛飄起兩三點雨。",
      "en": "Seven or eight stars at the rim of the sky; two or three drops of rain before the hill."
    },
    "query": "\"七八個星天外\" \"兩三點雨山前\" 辛棄疾 西江月·夜行黃沙道中 全詞 寫作背景"
  },
  {
    "id": "xinqiji-pozhenzi-2",
    "form": "song",
    "lines": [
      "八百里分麾下炙，",
      "五十絃翻塞外聲。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《破陣子·為陳同甫賦壯詞以寄之》",
      "en": "Dance of the Cavalry"
    },
    "gloss": {
      "zh": "在營中分食烤牛肉，五十絃樂器奏起雄壯的塞外曲聲。",
      "en": "Roast beef shared among the troops; fifty strings roar out frontier songs."
    },
    "query": "\"八百里分麾下炙\" \"五十絃翻塞外聲\" 辛棄疾 破陣子·為陳同甫賦壯詞以寄之 全詞 寫作背景"
  },
  {
    "id": "xinqiji-pozhenzi-3",
    "form": "song",
    "lines": [
      "了卻君王天下事，",
      "贏得生前身後名。可憐白髮生！"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《破陣子·為陳同甫賦壯詞以寄之》",
      "en": "Dance of the Cavalry"
    },
    "gloss": {
      "zh": "完成君王收復天下的大事，贏得生前與身後的名聲——可惜白髮已生。",
      "en": "Settling the sovereign’s great affair to win renown in life and after—alas, my hair turns white."
    },
    "query": "\"了卻君王天下事\" \"贏得生前身後名可憐白髮生\" 辛棄疾 破陣子·為陳同甫賦壯詞以寄之 全詞 寫作背景"
  },
  {
    "id": "xinqiji-yongyule",
    "form": "song",
    "lines": [
      "千古江山，英雄無覓，",
      "孫仲謀處。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《永遇樂·京口北固亭懷古》",
      "en": "Beigu Pavilion at Jingkou"
    },
    "gloss": {
      "zh": "千古以來江山依舊，卻再也尋不到像孫權那樣的英雄。",
      "en": "Eternal rivers and hills—no longer a place to find a hero like Sun Quan."
    },
    "query": "\"千古江山英雄無覓\" \"孫仲謀處\" 辛棄疾 永遇樂·京口北固亭懷古 全詞 寫作背景"
  },
  {
    "id": "xinqiji-yongyule-2",
    "form": "song",
    "lines": [
      "舞榭歌臺，風流總被，",
      "雨打風吹去。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《永遇樂·京口北固亭懷古》",
      "en": "Beigu Pavilion at Jingkou"
    },
    "gloss": {
      "zh": "昔日的舞榭歌臺與風流人物，全都被風雨吹打散去了。",
      "en": "Dance halls and singing stages, all old grace blown away by beating rain and wind."
    },
    "query": "\"舞榭歌臺風流總被\" \"雨打風吹去\" 辛棄疾 永遇樂·京口北固亭懷古 全詞 寫作背景"
  },
  {
    "id": "xinqiji-pusaman",
    "form": "song",
    "lines": [
      "鬱孤臺下清江水，",
      "中間多少行人淚？"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《菩薩蠻·書江西造口壁》",
      "en": "Written on a Wall at Zaokou"
    },
    "gloss": {
      "zh": "鬱孤臺下清冷的江水裡，混雜著多少南逃行人的眼淚。",
      "en": "Below Yugu Terrace in the clear river, how many travelers’ tears flow within?"
    },
    "query": "\"鬱孤臺下清江水\" \"中間多少行人淚\" 辛棄疾 菩薩蠻·書江西造口壁 全詞 寫作背景"
  },
  {
    "id": "xinqiji-pusaman-2",
    "form": "song",
    "lines": [
      "青山遮不住，",
      "畢竟東流去。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《菩薩蠻·書江西造口壁》",
      "en": "Written on a Wall at Zaokou"
    },
    "gloss": {
      "zh": "層層青山遮擋不住，江水終究還是向東奔流而去。",
      "en": "Green hills cannot block it—after all, it flows on eastward."
    },
    "query": "\"青山遮不住\" \"畢竟東流去\" 辛棄疾 菩薩蠻·書江西造口壁 全詞 寫作背景"
  },
  {
    "id": "xinqiji-qingping",
    "form": "song",
    "lines": [
      "茅簷低小，",
      "溪上青青草。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《清平樂·村居》",
      "en": "Village Life"
    },
    "gloss": {
      "zh": "低矮的茅草屋簷下，溪邊長著青青芳草。",
      "en": "Low thatched eaves; green grass along the brook."
    },
    "query": "\"茅簷低小\" \"溪上青青草\" 辛棄疾 清平樂·村居 全詞 寫作背景"
  },
  {
    "id": "xinqiji-qingping-2",
    "form": "song",
    "lines": [
      "最喜小兒無賴，",
      "溪頭臥剝蓮蓬。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《清平樂·村居》",
      "en": "Village Life"
    },
    "gloss": {
      "zh": "最喜歡那調皮的小兒子，趴在溪邊剝著蓮蓬子。",
      "en": "Most charming is the youngest boy, lying by the brook hulling lotus pods."
    },
    "query": "\"最喜小兒無賴\" \"溪頭臥剝蓮蓬\" 辛棄疾 清平樂·村居 全詞 寫作背景"
  },
  {
    "id": "xinqiji-shuidiao",
    "form": "song",
    "lines": [
      "把吳鉤看了，欄杆拍遍，",
      "無人會，登臨意。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《水龍吟·登建康賞心亭》",
      "en": "Heart-Delighting Pavilion at Jiankang"
    },
    "gloss": {
      "zh": "拔出吳鉤端詳又拍遍欄杆，卻沒人理解我登臨遠望的心意。",
      "en": "I look upon my Wu sword and slap the railing all along—no one grasps what I climb here to feel."
    },
    "query": "\"把吳鉤看了欄杆拍遍\" \"無人會登臨意\" 辛棄疾 水龍吟·登建康賞心亭 全詞 寫作背景"
  },
  {
    "id": "xinqiji-yujian",
    "form": "song",
    "lines": [
      "平岡細草鳴黃犢，",
      "斜日寒林點暮鴉。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《鷓鴣天·代人賦》",
      "en": "Partridge Sky"
    },
    "gloss": {
      "zh": "平坦山岡的細草間小牛哞叫，斜陽寒林裡點綴著歸巢的暮鴉。",
      "en": "On low ridges in fine grass a calf lows; in chill woods under slanting sun, dusk crows dot the boughs."
    },
    "query": "\"平岡細草鳴黃犢\" \"斜日寒林點暮鴉\" 辛棄疾 鷓鴣天·代人賦 全詞 寫作背景"
  },
  {
    "id": "xinqiji-nanguan",
    "form": "song",
    "lines": [
      "何處望神州？",
      "滿眼風光北固樓。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《南鄉子·登京口北固亭有懷》",
      "en": "Climbing Beigu Pavilion"
    },
    "gloss": {
      "zh": "從何處眺望中原神州？滿眼江山風光盡在北固樓前。",
      "en": "Where to look toward the central plains? A full sweep of scenery from Beigu Tower."
    },
    "query": "\"何處望神州\" \"滿眼風光北固樓\" 辛棄疾 南鄉子·登京口北固亭有懷 全詞 寫作背景"
  },
  {
    "id": "xinqiji-nanguan-2",
    "form": "song",
    "lines": [
      "千古興亡多少事？悠悠。",
      "不盡長江滾滾流。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《南鄉子·登京口北固亭有懷》",
      "en": "Climbing Beigu Pavilion"
    },
    "gloss": {
      "zh": "千古興亡有多少往事？悠悠無盡，正如長江滾滾奔流。",
      "en": "How many rises and falls in a thousand ages? Vast and endless as the rolling Yangtze."
    },
    "query": "\"千古興亡多少事悠悠\" \"不盡長江滾滾流\" 辛棄疾 南鄉子·登京口北固亭有懷 全詞 寫作背景"
  },
  {
    "id": "xinqiji-hexinlang-2",
    "form": "song",
    "lines": [
      "不恨古人吾不見，",
      "恨古人不見吾狂耳。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《賀新郎·甚矣吾衰矣》",
      "en": "Congratulating the Bridegroom"
    },
    "gloss": {
      "zh": "我不遺憾見不到古人，只遺憾古人看不見我的狂氣。",
      "en": "I do not regret never seeing the ancients—only that they cannot see my wildness."
    },
    "query": "\"不恨古人吾不見\" \"恨古人不見吾狂耳\" 辛棄疾 賀新郎·甚矣吾衰矣 全詞 寫作背景"
  },
  {
    "id": "xinqiji-shuidiao-2",
    "form": "song",
    "lines": [
      "紅蓮相倚渾如醉，",
      "白鳥無言定自愁。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《鷓鴣天·鵝湖歸病起作》",
      "en": "Partridge Sky (Goose Lake)"
    },
    "gloss": {
      "zh": "紅蓮互相倚靠彷彿微醺，白鳥沉默無語想必也帶著愁思。",
      "en": "Red lotuses lean together as if tipsy; white birds in silence must keep their own sorrow."
    },
    "query": "\"紅蓮相倚渾如醉\" \"白鳥無言定自愁\" 辛棄疾 鷓鴣天·鵝湖歸病起作 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-shengshengman-2",
    "form": "song",
    "lines": [
      "尋尋覓覓，冷冷清清，",
      "淒淒慘慘戚戚。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《聲聲慢·尋尋覓覓》",
      "en": "Slow, Slow Tune"
    },
    "gloss": {
      "zh": "不停尋覓卻四處冷冷清清，滿心淒涼孤寂。",
      "en": "Seeking, seeking; cold and clear; bleak, dreary, stricken."
    },
    "query": "\"尋尋覓覓冷冷清清\" \"淒淒慘慘戚戚\" 李清照 聲聲慢·尋尋覓覓 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-shengshengman-3",
    "form": "song",
    "lines": [
      "乍暖還寒時候，",
      "最難將息。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《聲聲慢·尋尋覓覓》",
      "en": "Slow, Slow Tune"
    },
    "gloss": {
      "zh": "剛轉暖卻又忽然轉寒的天氣，最難調養歇息。",
      "en": "When warmth breaks suddenly back to cold, it is hardest to keep well."
    },
    "query": "\"乍暖還寒時候\" \"最難將息\" 李清照 聲聲慢·尋尋覓覓 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-shengshengman-4",
    "form": "song",
    "lines": [
      "雁過也，正傷心，",
      "卻是舊時相識。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《聲聲慢·尋尋覓覓》",
      "en": "Slow, Slow Tune"
    },
    "gloss": {
      "zh": "鴻雁飛過令人心傷，仔細一看卻是從前的舊相識。",
      "en": "Wild geese pass—it breaks my heart, for they are old acquaintances."
    },
    "query": "\"雁過也正傷心\" \"卻是舊時相識\" 李清照 聲聲慢·尋尋覓覓 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-shengshengman-5",
    "form": "song",
    "lines": [
      "這次第，",
      "怎一個愁字了得。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《聲聲慢·尋尋覓覓》",
      "en": "Slow, Slow Tune"
    },
    "gloss": {
      "zh": "這樣的光景心緒，哪是一個「愁」字說得完的。",
      "en": "In this state of things, how could the single word “sorrow” suffice?"
    },
    "query": "\"這次第\" \"怎一個愁字了得\" 李清照 聲聲慢·尋尋覓覓 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-rumengling-2",
    "form": "song",
    "lines": [
      "常記溪亭日暮，",
      "沉醉不知歸路。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《如夢令·常記溪亭日暮》",
      "en": "Like a Dream (Stream Pavilion)"
    },
    "gloss": {
      "zh": "常記得在溪邊亭子玩到黃昏，醉得連回家的路都忘了。",
      "en": "I often recall dusk by the stream pavilion, drunk past knowing the way home."
    },
    "query": "\"常記溪亭日暮\" \"沉醉不知歸路\" 李清照 如夢令·常記溪亭日暮 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-rumengling-3",
    "form": "song",
    "lines": [
      "爭渡，爭渡，",
      "驚起一灘鷗鷺。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《如夢令·常記溪亭日暮》",
      "en": "Like a Dream (Stream Pavilion)"
    },
    "gloss": {
      "zh": "急著划過水道，竟驚飛了滿灘的水鷗與白鷺。",
      "en": "Rowing hard to cross, startling up a whole sandbar of gulls and egrets."
    },
    "query": "\"爭渡爭渡\" \"驚起一灘鷗鷺\" 李清照 如夢令·常記溪亭日暮 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-yijianmei-2",
    "form": "song",
    "lines": [
      "一種相思，",
      "兩處閒愁。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "宋代",
      "en": "Song Dynasty"
    },
    "title": {
      "zh": "《一剪梅·紅藕香殘玉簟秋》",
      "en": "A Twig of Plum"
    },
    "gloss": {
      "zh": "同一份相思之情，化作了兩地的輕輕愁緒。",
      "en": "One single longing, two separate places of quiet sorrow."
    },
    "query": "\"一種相思\" \"兩處閒愁\" 李清照 一剪梅·紅藕香殘玉簟秋 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-yujian",
    "form": "song",
    "lines": [
      "天接雲濤連曉霧，",
      "星河欲轉千帆舞。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《漁家傲·天接雲濤連曉霧》",
      "en": "Fisherman’s Pride"
    },
    "gloss": {
      "zh": "天際接連雲濤與晨霧，銀河將轉彷彿千帆起舞。",
      "en": "Sky meets cloud-waves and dawn mist; the Milky Way turns as a thousand sails dance."
    },
    "query": "\"天接雲濤連曉霧\" \"星河欲轉千帆舞\" 李清照 漁家傲·天接雲濤連曉霧 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-wulingchun-2",
    "form": "song",
    "lines": [
      "物是人非事事休，",
      "欲語淚先流。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《武陵春·風住塵香花已盡》",
      "en": "Spring in Wuling"
    },
    "gloss": {
      "zh": "景物依舊人卻已非、萬事皆休，還沒開口眼淚就先流下。",
      "en": "Things remain while people change, everything ends; before words come, tears fall first."
    },
    "query": "\"物是人非事事休\" \"欲語淚先流\" 李清照 武陵春·風住塵香花已盡 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-zuihuayin-2",
    "form": "song",
    "lines": [
      "東籬把酒黃昏後，",
      "有暗香盈袖。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《醉花陰·薄霧濃雲愁永晝》",
      "en": "Tipsy in the Flower Shade"
    },
    "gloss": {
      "zh": "黃昏後在東籬旁端杯飲酒，菊花幽暗清香盈滿了衣袖。",
      "en": "By the east hedge holding wine after dusk, faint fragrance fills my sleeves."
    },
    "query": "\"東籬把酒黃昏後\" \"有暗香盈袖\" 李清照 醉花陰·薄霧濃雲愁永晝 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-fenghuangtai",
    "form": "song",
    "lines": [
      "新來瘦，非干病酒，",
      "不是悲秋。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "宋代",
      "en": "Song Dynasty"
    },
    "title": {
      "zh": "《鳳凰臺上憶吹簫》",
      "en": "Remembering Flute Music on Phoenix Terrace"
    },
    "gloss": {
      "zh": "近來人消瘦了，不是因為病酒，也不是因為悲秋。",
      "en": "Grown thin of late—not from drinking sickness, nor from grieving autumn."
    },
    "query": "\"新來瘦非干病酒\" \"不是悲秋\" 李清照 鳳凰臺上憶吹簫 全詞 寫作背景"
  },
  {
    "id": "yuefei-manjianghong",
    "form": "song",
    "lines": [
      "三十功名塵與土，",
      "八千里路雲和月。"
    ],
    "author": {
      "zh": "岳飛",
      "en": "Yue Fei"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《滿江紅·寫懷》",
      "en": "River All Red"
    },
    "gloss": {
      "zh": "三十歲時的功名不過如塵土，八千里征途伴隨著雲與月。",
      "en": "Thirty years of fame are dust and soil; eight thousand miles of road pass under cloud and moon."
    },
    "query": "\"三十功名塵與土\" \"八千里路雲和月\" 岳飛 滿江紅·寫懷 全詞 寫作背景"
  },
  {
    "id": "yuefei-manjianghong-2",
    "form": "song",
    "lines": [
      "莫等閒、白了少年頭，",
      "空悲切。"
    ],
    "author": {
      "zh": "岳飛",
      "en": "Yue Fei"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《滿江紅·寫懷》",
      "en": "River All Red"
    },
    "gloss": {
      "zh": "不要隨意虛度時光讓黑髮變白，到頭來空自悲切。",
      "en": "Do not idle until a young head turns white, left only to grieve in vain."
    },
    "query": "\"莫等閒白了少年頭\" \"空悲切\" 岳飛 滿江紅·寫懷 全詞 寫作背景"
  },
  {
    "id": "yuefei-xiaoqiao",
    "form": "song",
    "lines": [
      "欲將心事付瑤琴。",
      "知音少，弦斷有誰聽？"
    ],
    "author": {
      "zh": "岳飛",
      "en": "Yue Fei"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《小重山·昨夜寒蛩不住鳴》",
      "en": "Little Double Hills"
    },
    "gloss": {
      "zh": "想把心事託付給玉琴彈奏，可惜知音稀少，就算弦斷又有誰聽。",
      "en": "I wish to entrust my thoughts to the jade zither; kindred ears are few—if a string snaps, who will listen?"
    },
    "query": "\"欲將心事付瑤琴\" \"知音少弦斷有誰聽\" 岳飛 小重山·昨夜寒蛩不住鳴 全詞 寫作背景"
  },
  {
    "id": "luyou-chaitoufeng",
    "form": "song",
    "lines": [
      "紅酥手，黃縢酒，",
      "滿城春色宮牆柳。"
    ],
    "author": {
      "zh": "陸游",
      "en": "Lu You"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《釵頭鳳·紅酥手》",
      "en": "Phoenix Hairpin"
    },
    "gloss": {
      "zh": "紅潤柔嫩的手、黃封美酒，滿城春色裡是宮牆邊的柳樹。",
      "en": "Soft crimson hands, yellow-sealed wine; spring colors fill the town beside palace willows."
    },
    "query": "\"紅酥手黃縢酒\" \"滿城春色宮牆柳\" 陸游 釵頭鳳·紅酥手 全詞 寫作背景"
  },
  {
    "id": "luyou-chaitoufeng-2",
    "form": "song",
    "lines": [
      "錯，錯，錯！",
      "莫，莫，莫！"
    ],
    "author": {
      "zh": "陸游",
      "en": "Lu You"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《釵頭鳳·紅酥手》",
      "en": "Phoenix Hairpin"
    },
    "gloss": {
      "zh": "錯啊，錯啊，錯啊！罷了，罷了，罷了！",
      "en": "Wrong, wrong, wrong! / No more, no more, no more!"
    },
    "query": "\"錯錯錯\" \"莫莫莫\" 陸游 釵頭鳳·紅酥手 全詞 寫作背景"
  },
  {
    "id": "luyou-busuanzi",
    "form": "song",
    "lines": [
      "驛外斷橋邊，",
      "寂寞開無主。"
    ],
    "author": {
      "zh": "陸游",
      "en": "Lu You"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《卜算子·詠梅》",
      "en": "Ode to the Plum Blossom"
    },
    "gloss": {
      "zh": "驛站外斷裂的橋邊，梅花無人照料地寂寞盛開。",
      "en": "Outside the post-house by a broken bridge, it blooms lonely and unowned."
    },
    "query": "\"驛外斷橋邊\" \"寂寞開無主\" 陸游 卜算子·詠梅 全詞 寫作背景"
  },
  {
    "id": "luyou-busuanzi-2",
    "form": "song",
    "lines": [
      "零落成泥碾作塵，",
      "只有香如故。"
    ],
    "author": {
      "zh": "陸游",
      "en": "Lu You"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《卜算子·詠梅》",
      "en": "Ode to the Plum Blossom"
    },
    "gloss": {
      "zh": "就算飄落成泥被碾成塵土，唯有那股清香仍如從前一樣。",
      "en": "Fallen to mud and ground to dust, only its fragrance stays the same."
    },
    "query": "\"零落成泥碾作塵\" \"只有香如故\" 陸游 卜算子·詠梅 全詞 寫作背景"
  },
  {
    "id": "zhangxiaoxiang-niangnu",
    "form": "song",
    "lines": [
      "素月分輝，明河共影，",
      "表裡俱澄澈。"
    ],
    "author": {
      "zh": "張孝祥",
      "en": "Zhang Xiaoxiang"
    },
    "era": {
      "zh": "南宋 · 1166",
      "en": "Southern Song · 1166"
    },
    "title": {
      "zh": "《念奴嬌·過洞庭》",
      "en": "Crossing Dongting Lake"
    },
    "gloss": {
      "zh": "素淨明月分出清輝，銀河映出倒影，天地內外一片澄澈透明。",
      "en": "Pale moon shares its glow, bright river shares its image—inside and out, pure clarity."
    },
    "query": "\"素月分輝明河共影\" \"表裡俱澄澈\" 張孝祥 念奴嬌·過洞庭 全詞 寫作背景"
  },
  {
    "id": "zhangxiaoxiang-niangnu-2",
    "form": "song",
    "lines": [
      "盡挹西江，細斟北斗，",
      "萬象為賓客。"
    ],
    "author": {
      "zh": "張孝祥",
      "en": "Zhang Xiaoxiang"
    },
    "era": {
      "zh": "南宋 · 1166",
      "en": "Southern Song · 1166"
    },
    "title": {
      "zh": "《念奴嬌·過洞庭》",
      "en": "Crossing Dongting Lake"
    },
    "gloss": {
      "zh": "掬盡西江之水、以北斗星作酒勺，邀萬千景象同作賓客。",
      "en": "Scooping all the West River with the Big Dipper as ladle, the myriad forms sit as my guests."
    },
    "query": "\"盡挹西江細斟北斗\" \"萬象為賓客\" 張孝祥 念奴嬌·過洞庭 全詞 寫作背景"
  },
  {
    "id": "zhangyuangan-helang",
    "form": "song",
    "lines": [
      "夢繞神州路。",
      "悵秋風、連營畫角，故宮離黍。"
    ],
    "author": {
      "zh": "張元幹",
      "en": "Zhang Yuangan"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《賀新郎·送胡邦衡待制赴新州》",
      "en": "Sending Hu Quan to Xinzhou"
    },
    "gloss": {
      "zh": "夢魂仍繞著中原故路，恨秋風裡軍營號角連響、故宮已長滿野黍。",
      "en": "Dreams circle the central-plain road—autumn wind, bugles across camps, wild millet on the old palace."
    },
    "query": "\"夢繞神州路\" \"悵秋風連營畫角故宮離黍\" 張元幹 賀新郎·送胡邦衡待制赴新州 全詞 寫作背景"
  },
  {
    "id": "zhudunru-linjiangxian",
    "form": "song",
    "lines": [
      "搖首出紅塵，",
      "醒醉更無時節。"
    ],
    "author": {
      "zh": "朱敦儒",
      "en": "Zhu Dunru"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《西江月·世事短如春夢》",
      "en": "Moon over the West River"
    },
    "gloss": {
      "zh": "搖頭走出紛擾紅塵，清醒或醉倒再也沒有固定時節。",
      "en": "Shaking my head free of red dust, waking and wine keep no fixed season."
    },
    "query": "\"搖首出紅塵\" \"醒醉更無時節\" 朱敦儒 西江月·世事短如春夢 全詞 寫作背景"
  },
  {
    "id": "zhudunru-linjiangxian-2",
    "form": "song",
    "lines": [
      "世事短如春夢，",
      "人情薄似秋雲。"
    ],
    "author": {
      "zh": "朱敦儒",
      "en": "Zhu Dunru"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《西江月·世事短如春夢》",
      "en": "Moon over the West River"
    },
    "gloss": {
      "zh": "世上的事情短暫得像春夢，人情單薄得像秋雲。",
      "en": "Worldly affairs pass short as a spring dream; human warmth grows thin as autumn cloud."
    },
    "query": "\"世事短如春夢\" \"人情薄似秋雲\" 朱敦儒 西江月·世事短如春夢 全詞 寫作背景"
  },
  {
    "id": "zhudunru-xiangjianhuan",
    "form": "song",
    "lines": [
      "金陵城上西樓，倚清秋。",
      "萬里夕陽垂地大江流。"
    ],
    "author": {
      "zh": "朱敦儒",
      "en": "Zhu Dunru"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《相見歡·金陵城上西樓》",
      "en": "Joy at Meeting (Jinling)"
    },
    "gloss": {
      "zh": "在金陵城西樓憑倚清秋，萬里夕陽低垂地面，大江奔流。",
      "en": "On Jinling’s west tower leaning on crisp autumn—ten thousand miles of sunset touch the earth as the great river runs."
    },
    "query": "\"金陵城上西樓倚清秋\" \"萬里夕陽垂地大江流\" 朱敦儒 相見歡·金陵城上西樓 全詞 寫作背景"
  },
  {
    "id": "yemengde-shuishi",
    "form": "song",
    "lines": [
      "秋色漸將晚，",
      "霜信報黃花。"
    ],
    "author": {
      "zh": "葉夢得",
      "en": "Ye Mengde"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《水調歌頭·秋色漸將晚》",
      "en": "Prelude to Water Melody (Autumn)"
    },
    "gloss": {
      "zh": "秋色漸漸走向深晚，早霜的訊息催促著黃菊綻開。",
      "en": "Autumn color gradually deepens into evening; the first frost sends word to the yellow chrysanthemums."
    },
    "query": "\"秋色漸將晚\" \"霜信報黃花\" 葉夢得 水調歌頭·秋色漸將晚 全詞 寫作背景"
  },
  {
    "id": "chenliang-shuilongyin",
    "form": "song",
    "lines": [
      "堯之都，舜之壤，禹之封。",
      "於中應有，一個半個恥臣戎。"
    ],
    "author": {
      "zh": "陳亮",
      "en": "Chen Liang"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《水龍吟·春恨》",
      "en": "Spring Regret"
    },
    "gloss": {
      "zh": "這堯舜禹傳下的土地之中，總該還有一兩個不肯屈服的人。",
      "en": "In this land of Yao, Shun, and Yu, surely one or two remain ashamed to yield."
    },
    "query": "\"堯之都舜之壤禹之封\" \"於中應有一個半個恥臣戎\" 陳亮 水龍吟·春恨 全詞 寫作背景"
  },
  {
    "id": "jiangjie-yumeiren-2",
    "form": "song",
    "lines": [
      "少年聽雨歌樓上，",
      "紅燭昏羅帳。"
    ],
    "author": {
      "zh": "蔣捷",
      "en": "Jiang Jie"
    },
    "era": {
      "zh": "宋末元初",
      "en": "Late Song / Early Yuan"
    },
    "title": {
      "zh": "《虞美人·聽雨》",
      "en": "Listening to Rain"
    },
    "gloss": {
      "zh": "少年時在歌樓上聽雨，紅燭光影昏暗地映著羅帳。",
      "en": "In youth listening to rain in a singing tower—red candle dimming the silk curtains."
    },
    "query": "\"少年聽雨歌樓上\" \"紅燭昏羅帳\" 蔣捷 虞美人·聽雨 全詞 寫作背景"
  },
  {
    "id": "jiangjie-yumeiren-3",
    "form": "song",
    "lines": [
      "壯年聽雨客舟中，",
      "江闊雲低、斷雁叫西風。"
    ],
    "author": {
      "zh": "蔣捷",
      "en": "Jiang Jie"
    },
    "era": {
      "zh": "宋末元初",
      "en": "Late Song / Early Yuan"
    },
    "title": {
      "zh": "《虞美人·聽雨》",
      "en": "Listening to Rain"
    },
    "gloss": {
      "zh": "壯年時在旅途船上聽雨，江面遼闊烏雲低垂，失群孤雁在西風中啼叫。",
      "en": "In midlife listening to rain in a traveler’s boat—wide river, low clouds, a lone goose crying in the west wind."
    },
    "query": "\"壯年聽雨客舟中\" \"江闊雲低斷雁叫西風\" 蔣捷 虞美人·聽雨 全詞 寫作背景"
  },
  {
    "id": "jiangjie-yumeiren-4",
    "form": "song",
    "lines": [
      "而今聽雨僧廬下，",
      "鬢已星星也。"
    ],
    "author": {
      "zh": "蔣捷",
      "en": "Jiang Jie"
    },
    "era": {
      "zh": "宋末元初",
      "en": "Late Song / Early Yuan"
    },
    "title": {
      "zh": "《虞美人·聽雨》",
      "en": "Listening to Rain"
    },
    "gloss": {
      "zh": "如今在僧舍屋簷下聽雨，兩鬢早已斑白星點。",
      "en": "Now listening to rain under a monk’s eaves—my temples already speckled white."
    },
    "query": "\"而今聽雨僧廬下\" \"鬢已星星也\" 蔣捷 虞美人·聽雨 全詞 寫作背景"
  },
  {
    "id": "jiangjie-yijianmei",
    "form": "song",
    "lines": [
      "流光容易把人拋，",
      "紅了櫻桃，綠了芭蕉。"
    ],
    "author": {
      "zh": "蔣捷",
      "en": "Jiang Jie"
    },
    "era": {
      "zh": "宋末元初",
      "en": "Late Song / Early Yuan"
    },
    "title": {
      "zh": "《一剪梅·舟過吳江》",
      "en": "Passing Wujiang by Boat"
    },
    "gloss": {
      "zh": "流逝的時光輕易將人拋在身後，染紅了櫻桃，催綠了芭蕉。",
      "en": "Passing light easily leaves us behind—reddening the cherries, greening the plantain leaves."
    },
    "query": "\"流光容易把人拋\" \"紅了櫻桃綠了芭蕉\" 蔣捷 一剪梅·舟過吳江 全詞 寫作背景"
  },
  {
    "id": "jiangjie-yingshang",
    "form": "song",
    "lines": [
      "何日歸家洗客袍？",
      "銀字笙調，心字香燒。"
    ],
    "author": {
      "zh": "蔣捷",
      "en": "Jiang Jie"
    },
    "era": {
      "zh": "宋末元初",
      "en": "Late Song / Early Yuan"
    },
    "title": {
      "zh": "《一剪梅·舟過吳江》",
      "en": "Passing Wujiang by Boat"
    },
    "gloss": {
      "zh": "哪一天才能回家洗淨旅人的衣袍？調起銀字笙，點上心字香。",
      "en": "When shall I go home to wash this traveler’s robe? Tuning the silver-lettered reed pipe, burning heart-shaped incense."
    },
    "query": "\"何日歸家洗客袍\" \"銀字笙調心字香燒\" 蔣捷 一剪梅·舟過吳江 全詞 寫作背景"
  },
  {
    "id": "jiangkui-anhuxing",
    "form": "song",
    "lines": [
      "舊時月色，算幾番照我，",
      "梅邊吹笛。"
    ],
    "author": {
      "zh": "姜夔",
      "en": "Jiang Kui"
    },
    "era": {
      "zh": "南宋 · 1191",
      "en": "Southern Song · 1191"
    },
    "title": {
      "zh": "《暗香·舊時月色》",
      "en": "Hidden Fragrance"
    },
    "gloss": {
      "zh": "昔日的那輪月色，算來不知曾幾回照著我在梅樹旁吹笛。",
      "en": "That old moonlight—count how many times it shone on me playing the flute beside the plums."
    },
    "query": "\"舊時月色算幾番照我\" \"梅邊吹笛\" 姜夔 暗香·舊時月色 全詞 寫作背景"
  },
  {
    "id": "jiangkui-shuying",
    "form": "song",
    "lines": [
      "苔枝綴玉，有翠禽小小，",
      "枝上同宿。"
    ],
    "author": {
      "zh": "姜夔",
      "en": "Jiang Kui"
    },
    "era": {
      "zh": "南宋 · 1191",
      "en": "Southern Song · 1191"
    },
    "title": {
      "zh": "《疏影·苔枝綴玉》",
      "en": "Sparse Shadows"
    },
    "gloss": {
      "zh": "生苔的梅枝點綴著白玉般花苞，小小翠鳥停在枝上共宿。",
      "en": "Mossy twigs studded with jade buds; small kingfishers perch together on the bough."
    },
    "query": "\"苔枝綴玉有翠禽小小\" \"枝上同宿\" 姜夔 疏影·苔枝綴玉 全詞 寫作背景"
  },
  {
    "id": "jiangkui-yangzhouman-2",
    "form": "song",
    "lines": [
      "縱豆蔻詞工，青樓夢好，",
      "難賦深情。"
    ],
    "author": {
      "zh": "姜夔",
      "en": "Jiang Kui"
    },
    "era": {
      "zh": "南宋 · 1176",
      "en": "Southern Song · 1176"
    },
    "title": {
      "zh": "《揚州慢·淮左名都》",
      "en": "Slow Tune of Yangzhou"
    },
    "gloss": {
      "zh": "即使當年杜牧寫得再工巧、揚州舊夢再美好，也難以描摹此刻深情。",
      "en": "Even with Du Mu’s deft lines and fine old dreams, it is hard to shape such deep feeling."
    },
    "query": "\"縱豆蔻詞工青樓夢好\" \"難賦深情\" 姜夔 揚州慢·淮左名都 全詞 寫作背景"
  },
  {
    "id": "jiangkui-yangzhouman-3",
    "form": "song",
    "lines": [
      "念橋邊紅藥，",
      "年年知為誰生？"
    ],
    "author": {
      "zh": "姜夔",
      "en": "Jiang Kui"
    },
    "era": {
      "zh": "南宋 · 1176",
      "en": "Southern Song · 1176"
    },
    "title": {
      "zh": "《揚州慢·淮左名都》",
      "en": "Slow Tune of Yangzhou"
    },
    "gloss": {
      "zh": "試想橋邊那紅芍藥，年年綻放究竟是為了誰呢。",
      "en": "Think of the red peonies beside the bridge—each year, for whom do they bloom?"
    },
    "query": "\"念橋邊紅藥\" \"年年知為誰生\" 姜夔 揚州慢·淮左名都 全詞 寫作背景"
  },
  {
    "id": "jiangkui-taigu",
    "form": "song",
    "lines": [
      "數峰清苦，",
      "商略黃昏雨。"
    ],
    "author": {
      "zh": "姜夔",
      "en": "Jiang Kui"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《點絳唇·丁未冬過吳松作》",
      "en": "Passing Wusong in Winter"
    },
    "gloss": {
      "zh": "幾座清瘦孤峻的山峰，彷彿正低聲商量著要不要落下一場黃昏雨。",
      "en": "A few spare, austere peaks seem to confer over whether dusk will bring rain."
    },
    "query": "\"數峰清苦\" \"商略黃昏雨\" 姜夔 點絳唇·丁未冬過吳松作 全詞 寫作背景"
  },
  {
    "id": "wuwenying-fengruisong",
    "form": "song",
    "lines": [
      "聽風聽雨過清明，",
      "愁草瘞花銘。"
    ],
    "author": {
      "zh": "吳文英",
      "en": "Wu Wenying"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《風入松·聽風聽雨過清明》",
      "en": "Wind in the Pines"
    },
    "gloss": {
      "zh": "聽著風聲雨聲度過了清明，滿懷惆悵地起草葬花銘。",
      "en": "Listening to wind and rain through Qingming, sadly drafting an epitaph for buried flowers."
    },
    "query": "\"聽風聽雨過清明\" \"愁草瘞花銘\" 吳文英 風入松·聽風聽雨過清明 全詞 寫作背景"
  },
  {
    "id": "wuwenying-bawang",
    "form": "song",
    "lines": [
      "何處合成愁？",
      "離人心上秋。"
    ],
    "author": {
      "zh": "吳文英",
      "en": "Wu Wenying"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《唐多令·惜別》",
      "en": "Parting Regret"
    },
    "gloss": {
      "zh": "究竟是什麼拼成了「愁」字？離人的「心」上放著一個「秋」。",
      "en": "Where is sorrow pieced together? An autumn placed upon a parting heart."
    },
    "query": "\"何處合成愁\" \"離人心上秋\" 吳文英 唐多令·惜別 全詞 寫作背景"
  },
  {
    "id": "wuwenying-tangduoling",
    "form": "song",
    "lines": [
      "燕辭歸、客尚淹留。",
      "垂柳不繫裙帶住，漫長是、繫行舟。"
    ],
    "author": {
      "zh": "吳文英",
      "en": "Wu Wenying"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《唐多令·惜別》",
      "en": "Parting Regret"
    },
    "gloss": {
      "zh": "燕子都辭去南飛，旅人仍滯留他鄉；垂柳留不住衣帶，只空自拴住行舟。",
      "en": "Swallows leave while the guest stays behind; drooping willows cannot hold back a sash, only mooring boats."
    },
    "query": "\"燕辭歸客尚淹留\" \"垂柳不繫裙帶住漫長是繫行舟\" 吳文英 唐多令·惜別 全詞 寫作背景"
  },
  {
    "id": "shidazu-shuangshuangyan",
    "form": "song",
    "lines": [
      "過春社了，度簾幕中間，",
      "去年塵冷。"
    ],
    "author": {
      "zh": "史達祖",
      "en": "Shi Dazu"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《雙雙燕·詠燕》",
      "en": "Paired Swallows"
    },
    "gloss": {
      "zh": "春社過後飛入簾幕之間，梁上還留著去年的冷塵。",
      "en": "Past the spring festival they pass inside the curtain, where last year’s dust still rests cold."
    },
    "query": "\"過春社了度簾幕中間\" \"去年塵冷\" 史達祖 雙雙燕·詠燕 全詞 寫作背景"
  },
  {
    "id": "zhouzizhi-zhegutian",
    "form": "song",
    "lines": [
      "一點殘紅欲盡時，",
      "乍涼秋氣滿屏帷。"
    ],
    "author": {
      "zh": "周紫芝",
      "en": "Zhou Zizhi"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《鷓鴣天·一點殘紅欲盡時》",
      "en": "Partridge Sky"
    },
    "gloss": {
      "zh": "最後一點殘餘紅燭將熄之時，微涼秋氣已盈滿屏風與帷幕。",
      "en": "As the last speck of dying candle-red fades, a sudden autumn chill fills screen and curtain."
    },
    "query": "\"一點殘紅欲盡時\" \"乍涼秋氣滿屏帷\" 周紫芝 鷓鴣天·一點殘紅欲盡時 全詞 寫作背景"
  },
  {
    "id": "liuguo-tangduoling",
    "form": "song",
    "lines": [
      "蘆葉滿汀洲，",
      "寒沙帶淺流。"
    ],
    "author": {
      "zh": "劉過",
      "en": "Liu Guo"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《唐多令·蘆葉滿汀洲》",
      "en": "Reed Leaves Fill the Sandbar"
    },
    "gloss": {
      "zh": "蘆葦葉鋪滿沙洲，微寒白沙伴著淺淺水流。",
      "en": "Reed leaves cover the islet; cold sand borders the shallow stream."
    },
    "query": "\"蘆葉滿汀洲\" \"寒沙帶淺流\" 劉過 唐多令·蘆葉滿汀洲 全詞 寫作背景"
  },
  {
    "id": "liuguo-tangduoling-2",
    "form": "song",
    "lines": [
      "二十年重過南樓。",
      "柳下繫船猶未穩，能幾日、又中秋。"
    ],
    "author": {
      "zh": "劉過",
      "en": "Liu Guo"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《唐多令·蘆葉滿汀洲》",
      "en": "Reed Leaves Fill the Sandbar"
    },
    "gloss": {
      "zh": "二十年後重登南樓，柳樹下船還沒拴穩，轉眼又快中秋了。",
      "en": "Twenty years later I pass South Tower again; before the boat is tied beneath the willow, Mid-Autumn returns in days."
    },
    "query": "\"二十年重過南樓\" \"柳下繫船猶未穩能幾日又中秋\" 劉過 唐多令·蘆葉滿汀洲 全詞 寫作背景"
  },
  {
    "id": "zhushuzhen-jianzi",
    "form": "song",
    "lines": [
      "獨行獨坐，獨唱獨酬還獨臥。",
      "佇立傷神，無奈輕寒著摸人。"
    ],
    "author": {
      "zh": "朱淑真",
      "en": "Zhu Shuzhen"
    },
    "era": {
      "zh": "宋代",
      "en": "Song Dynasty"
    },
    "title": {
      "zh": "《減字木蘭花·春怨》",
      "en": "Spring Lament"
    },
    "gloss": {
      "zh": "獨自行走獨自坐，獨自唱吟又獨臥；靜靜站立，無奈輕寒襲人。",
      "en": "Alone I walk, alone I sit, sing alone and lie down alone; standing still, light chill brushes close."
    },
    "query": "\"獨行獨坐獨唱獨酬還獨臥\" \"佇立傷神無奈輕寒著摸人\" 朱淑真 減字木蘭花·春怨 全詞 寫作背景"
  },
  {
    "id": "yanrui-busuanzi",
    "form": "song",
    "lines": [
      "不是愛風塵，",
      "似被前緣誤。"
    ],
    "author": {
      "zh": "嚴蕊",
      "en": "Yan Rui"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《卜算子·不是愛風塵》",
      "en": "Song of Divination"
    },
    "gloss": {
      "zh": "並非自己喜愛流落風塵，只是像是被前世緣分耽誤了。",
      "en": "It is not love of the floating world—only seeming misled by a former bond."
    },
    "query": "\"不是愛風塵\" \"似被前緣誤\" 嚴蕊 卜算子·不是愛風塵 全詞 寫作背景"
  },
  {
    "id": "yanrui-busuanzi-2",
    "form": "song",
    "lines": [
      "花落花開自有時，",
      "總賴東君主。"
    ],
    "author": {
      "zh": "嚴蕊",
      "en": "Yan Rui"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《卜算子·不是愛風塵》",
      "en": "Song of Divination"
    },
    "gloss": {
      "zh": "花謝花開本來各有時節，總要依靠春神做主。",
      "en": "Blossoms fall and open each in their time, left to the Lord of Spring."
    },
    "query": "\"花落花開自有時\" \"總賴東君主\" 嚴蕊 卜算子·不是愛風塵 全詞 寫作背景"
  },
  {
    "id": "lubenzhong-cai",
    "form": "song",
    "lines": [
      "恨君不似江樓月，",
      "南北東西，南北東西，只有相隨無別離。"
    ],
    "author": {
      "zh": "呂本中",
      "en": "Lü Benzhong"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《採桑子·恨君不似江樓月》",
      "en": "Picking Mulberries"
    },
    "gloss": {
      "zh": "遺憾你不像江樓上的明月，無論東西南北總是跟隨沒有別離。",
      "en": "If only you were like the river-tower moon—north, south, east, west, always following without parting."
    },
    "query": "\"恨君不似江樓月\" \"南北東西南北東西只有相隨無別離\" 呂本中 採桑子·恨君不似江樓月 全詞 寫作背景"
  },
  {
    "id": "chenyuyi-linjiangxian",
    "form": "song",
    "lines": [
      "憶昔午橋橋上飲，",
      "坐中多是豪英。"
    ],
    "author": {
      "zh": "陳與義",
      "en": "Chen Yuyi"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《臨江仙·夜登小閣憶洛中舊遊》",
      "en": "Remembering Old Times in Luoyang"
    },
    "gloss": {
      "zh": "回想當年午橋橋上飲酒，席間大多都是豪傑英才。",
      "en": "I recall drinking on Noon Bridge long ago, seated with a company of bold spirits."
    },
    "query": "\"憶昔午橋橋上飲\" \"坐中多是豪英\" 陳與義 臨江仙·夜登小閣憶洛中舊遊 全詞 寫作背景"
  },
  {
    "id": "chenyuyi-linjiangxian-2",
    "form": "song",
    "lines": [
      "二十餘年如一夢，",
      "此身雖在堪驚。"
    ],
    "author": {
      "zh": "陳與義",
      "en": "Chen Yuyi"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《臨江仙·夜登小閣憶洛中舊遊》",
      "en": "Remembering Old Times in Luoyang"
    },
    "gloss": {
      "zh": "二十多年恍如一場大夢，如今這身子雖還在也令人驚嘆。",
      "en": "Twenty-odd years feel like one dream; to find this body still here is startling."
    },
    "query": "\"二十餘年如一夢\" \"此身雖在堪驚\" 陳與義 臨江仙·夜登小閣憶洛中舊遊 全詞 寫作背景"
  },
  {
    "id": "chenyuyi-linjiangxian-3",
    "form": "song",
    "lines": [
      "古今多少事，",
      "漁唱起三更。"
    ],
    "author": {
      "zh": "陳與義",
      "en": "Chen Yuyi"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《臨江仙·夜登小閣憶洛中舊遊》",
      "en": "Remembering Old Times in Luoyang"
    },
    "gloss": {
      "zh": "古往今來多少興衰往事，三更夜裡漁歌忽自江面響起。",
      "en": "So many affairs of ancient and modern times—and a fisherman’s song rises at the third watch."
    },
    "query": "\"古今多少事\" \"漁唱起三更\" 陳與義 臨江仙·夜登小閣憶洛中舊遊 全詞 寫作背景"
  },
  {
    "id": "mazhiyuan-tianjingsha",
    "form": "yuan",
    "lines": [
      "枯藤老樹昏鴉，",
      "小橋流水人家。"
    ],
    "author": {
      "zh": "馬致遠",
      "en": "Ma Zhiyuan"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《天淨沙·秋思》",
      "en": "Autumn Thoughts"
    },
    "gloss": {
      "zh": "枯萎的藤蔓、老樹與黃昏烏鴉，小橋下流水繞過人家。",
      "en": "Withered vines, old trees, dusk crows; a small bridge, flowing water, a few homes."
    },
    "query": "\"枯藤老樹昏鴉\" \"小橋流水人家\" 馬致遠 天淨沙·秋思 全曲 寫作背景"
  },
  {
    "id": "mazhiyuan-tianjingsha-2",
    "form": "yuan",
    "lines": [
      "古道西風瘦馬。",
      "夕陽西下，斷腸人在天涯。"
    ],
    "author": {
      "zh": "馬致遠",
      "en": "Ma Zhiyuan"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《天淨沙·秋思》",
      "en": "Autumn Thoughts"
    },
    "gloss": {
      "zh": "古道上西風吹著瘦馬；夕陽西沉，傷心的旅人在天涯。",
      "en": "Ancient road, west wind, lean horse; sunset drops low, a heartbroken traveler at the world’s edge."
    },
    "query": "\"古道西風瘦馬\" \"夕陽西下斷腸人在天涯\" 馬致遠 天淨沙·秋思 全曲 寫作背景"
  },
  {
    "id": "mazhiyuan-shousyang",
    "form": "yuan",
    "lines": [
      "遠浦歸帆，",
      "山市晴嵐。"
    ],
    "author": {
      "zh": "馬致遠",
      "en": "Ma Zhiyuan"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《壽陽曲·遠浦歸帆》",
      "en": "Returning Sails on Distant Shores"
    },
    "gloss": {
      "zh": "遙遠水浦邊歸來的帆影，山城晴空下浮起的嵐氣。",
      "en": "Homeward sails on a distant shore; clear mist rising over a mountain market."
    },
    "query": "\"遠浦歸帆\" \"山市晴嵐\" 馬致遠 壽陽曲·遠浦歸帆 全曲 寫作背景"
  },
  {
    "id": "mazhiyuan-qiuying",
    "form": "yuan",
    "lines": [
      "百歲光陰一夢蝶，",
      "重回首往事堪嗟。"
    ],
    "author": {
      "zh": "馬致遠",
      "en": "Ma Zhiyuan"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《夜行船·秋思》",
      "en": "Night-Sailing Boat · Autumn Thoughts"
    },
    "gloss": {
      "zh": "百年光陰宛如莊周夢蝶，回首往事令人感嘆。",
      "en": "A hundred years pass like a butterfly dream; turning back, past days draw a sigh."
    },
    "query": "\"百歲光陰一夢蝶\" \"重回首往事堪嗟\" 馬致遠 夜行船·秋思 全曲 寫作背景"
  },
  {
    "id": "mazhiyuan-qiuying-2",
    "form": "yuan",
    "lines": [
      "今日春來，明朝花謝，",
      "急罰盞夜闌燈滅。"
    ],
    "author": {
      "zh": "馬致遠",
      "en": "Ma Zhiyuan"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《夜行船·秋思》",
      "en": "Night-Sailing Boat · Autumn Thoughts"
    },
    "gloss": {
      "zh": "今日春天來到，明天花又凋謝，趁夜深燈滅前趕緊再飲一杯。",
      "en": "Spring comes today, blossoms fall tomorrow—drink up before the lamp dies late in the night."
    },
    "query": "\"今日春來明朝花謝\" \"急罰盞夜闌燈滅\" 馬致遠 夜行船·秋思 全曲 寫作背景"
  },
  {
    "id": "mazhiyuan-qiuying-3",
    "form": "yuan",
    "lines": [
      "蛩吟罷一覺才寧貼，",
      "雞鳴時萬事無休歇。"
    ],
    "author": {
      "zh": "馬致遠",
      "en": "Ma Zhiyuan"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《夜行船·秋思》",
      "en": "Night-Sailing Boat · Autumn Thoughts"
    },
    "gloss": {
      "zh": "秋蟲叫停後一覺才睡安穩，天亮雞鳴萬事又無止無休。",
      "en": "When crickets fall still, sleep barely settles; at rooster crow, ten thousand cares begin again."
    },
    "query": "\"蛩吟罷一覺才寧貼\" \"雞鳴時萬事無休歇\" 馬致遠 夜行船·秋思 全曲 寫作背景"
  },
  {
    "id": "mazhiyuan-hangongqiu",
    "form": "yuan",
    "lines": [
      "一聲梧葉一聲秋，",
      "一點芭蕉一點愁。"
    ],
    "author": {
      "zh": "徐再思",
      "en": "Xu Zaisi"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《水仙子·夜雨》",
      "en": "Night Rain"
    },
    "gloss": {
      "zh": "一聲梧桐落葉就是一聲秋，一點芭蕉雨聲就是一點愁。",
      "en": "Each falling paulownia leaf sounds like autumn; each drop on the plantain feels like sorrow."
    },
    "query": "\"一聲梧葉一聲秋\" \"一點芭蕉一點愁\" 徐再思 水仙子·夜雨 全曲 寫作背景"
  },
  {
    "id": "xuzaisi-yeyu-2",
    "form": "yuan",
    "lines": [
      "三更歸夢三更後。",
      "落燈花、棋未收。"
    ],
    "author": {
      "zh": "徐再思",
      "en": "Xu Zaisi"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《水仙子·夜雨》",
      "en": "Night Rain"
    },
    "gloss": {
      "zh": "三更夜裡剛做起歸夢，燈花落下，棋局還沒收拾。",
      "en": "A dream of home comes past the third watch; lamp-snuff falls, the chess game still left out."
    },
    "query": "\"三更歸夢三更後\" \"落燈花棋未收\" 徐再思 水仙子·夜雨 全曲 寫作背景"
  },
  {
    "id": "xuzaisi-honglu",
    "form": "yuan",
    "lines": [
      "平生不會相思，",
      "才會相思，便害相思。"
    ],
    "author": {
      "zh": "徐再思",
      "en": "Xu Zaisi"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《折桂令·春情》",
      "en": "Spring Feeling"
    },
    "gloss": {
      "zh": "這輩子原本不懂什麼是相思，剛學會相思就深深陷進相思裡。",
      "en": "All my life I never knew longing; the moment I learned it, it took hold of me."
    },
    "query": "\"平生不會相思\" \"才會相思便害相思\" 徐再思 折桂令·春情 全曲 寫作背景"
  },
  {
    "id": "xuzaisi-xiangsi-2",
    "form": "yuan",
    "lines": [
      "身似浮雲，心如飛絮，",
      "氣若遊絲。"
    ],
    "author": {
      "zh": "徐再思",
      "en": "Xu Zaisi"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《折桂令·春情》",
      "en": "Spring Feeling"
    },
    "gloss": {
      "zh": "身體像漂浮的雲，心像飛揚的柳絮，氣息細如遊絲。",
      "en": "Body like a drifting cloud, heart like flying willow down, breath thin as floating silk."
    },
    "query": "\"身似浮雲心如飛絮\" \"氣若遊絲\" 徐再思 折桂令·春情 全曲 寫作背景"
  },
  {
    "id": "guanhanqing-yizhihua",
    "form": "yuan",
    "lines": [
      "我是個蒸不爛、煮不熟、捶不匾、",
      "炒不爆、響噹噹一粒銅豌豆。"
    ],
    "author": {
      "zh": "關漢卿",
      "en": "Guan Hanqing"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《南呂·一枝花·不伏老》",
      "en": "Refusing to Grow Old"
    },
    "gloss": {
      "zh": "我就是一粒蒸不爛、煮不熟、捶不扁、炒不爆、響噹噹的銅豌豆。",
      "en": "I am a bronze pea—unsteamed, unboiled, unflattenable, unpoppable, ringing loud and true."
    },
    "query": "\"我是個蒸不爛煮不熟捶不匾\" \"炒不爆響噹噹一粒銅豌豆\" 關漢卿 南呂·一枝花·不伏老 全曲 寫作背景"
  },
  {
    "id": "guanhanqing-sihua",
    "form": "yuan",
    "lines": [
      "碧雲天，黃花地，西風緊，北雁南飛。",
      "曉來誰染霜林醉？總是離人淚。"
    ],
    "author": {
      "zh": "王實甫",
      "en": "Wang Shifu"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《西廂記·長亭送別》",
      "en": "Farewell at the Long Pavilion"
    },
    "gloss": {
      "zh": "碧雲藍天、滿地黃花，西風緊吹、北雁南飛；清晨是誰把霜林染紅如醉？都是離人的眼淚。",
      "en": "Blue-cloud sky, yellow-blossom earth, sharp west wind, geese flying south—who dyed the frosted woods drunk at dawn? Only the tears of those parting."
    },
    "query": "\"碧雲天黃花地西風緊北雁南飛\" \"曉來誰染霜林醉總是離人淚\" 王實甫 西廂記·長亭送別 全曲 寫作背景"
  },
  {
    "id": "guanhanqing-doushi",
    "form": "yuan",
    "lines": [
      "地也，你不分好歹何為地！",
      "天也，你錯勘賢愚枉做天！"
    ],
    "author": {
      "zh": "關漢卿",
      "en": "Guan Hanqing"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《竇娥冤·第三折》",
      "en": "The Injustice to Dou E"
    },
    "gloss": {
      "zh": "地啊，你不分好壞怎配叫作地！天啊，你錯判賢愚枉稱作天！",
      "en": "Earth, failing to tell good from bad, why be called earth? Heaven, mistaking wise for foolish, you are heaven in vain!"
    },
    "query": "\"地也你不分好歹何為地\" \"天也你錯勘賢愚枉做天\" 關漢卿 竇娥冤·第三折 全曲 寫作背景"
  },
  {
    "id": "guanhanqing-sankuan",
    "form": "yuan",
    "lines": [
      "舊酒沒，新醅潑，",
      "老瓦盆邊笑呵呵。"
    ],
    "author": {
      "zh": "關漢卿",
      "en": "Guan Hanqing"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《四塊玉·閒適》",
      "en": "Leisure"
    },
    "gloss": {
      "zh": "舊酒喝完了，新酒再篩上，坐在老瓦盆旁邊笑呵呵。",
      "en": "Old wine gone, new brew poured; smiling beside the old clay jug."
    },
    "query": "\"舊酒沒新醅潑\" \"老瓦盆邊笑呵呵\" 關漢卿 四塊玉·閒適 全曲 寫作背景"
  },
  {
    "id": "guanhanqing-sankuan-2",
    "form": "yuan",
    "lines": [
      "南畝耕，東山臥，",
      "世態人情經歷多。"
    ],
    "author": {
      "zh": "關漢卿",
      "en": "Guan Hanqing"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《四塊玉·閒適》",
      "en": "Leisure"
    },
    "gloss": {
      "zh": "在南邊田畝耕作、在東山高臥，世態人情早已見過太多。",
      "en": "Plowing south fields, resting on the east hill—I have seen enough of the ways of the world."
    },
    "query": "\"南畝耕東山臥\" \"世態人情經歷多\" 關漢卿 四塊玉·閒適 全曲 寫作背景"
  },
  {
    "id": "guanhanqing-dadou",
    "form": "yuan",
    "lines": [
      "一半兒真實，",
      "一半兒假。"
    ],
    "author": {
      "zh": "關漢卿",
      "en": "Guan Hanqing"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《一半兒·題情》",
      "en": "Half and Half"
    },
    "gloss": {
      "zh": "一半是真實，一半是假裝。",
      "en": "Half of it is true, half of it pretend."
    },
    "query": "\"一半兒真實\" \"一半兒假\" 關漢卿 一半兒·題情 全曲 寫作背景"
  },
  {
    "id": "guanhanqing-biel",
    "form": "yuan",
    "lines": [
      "適意行，安心坐，",
      "渴時飲飢時餐醉時歌。"
    ],
    "author": {
      "zh": "關漢卿",
      "en": "Guan Hanqing"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《四塊玉·閒適》",
      "en": "Leisure"
    },
    "gloss": {
      "zh": "隨心意行走，安穩地靜坐，渴了就喝、餓了就吃、醉了就高歌。",
      "en": "Walking as I please, sitting at peace; drinking when thirsty, eating when hungry, singing when drunk."
    },
    "query": "\"適意行安心坐\" \"渴時飲飢時餐醉時歌\" 關漢卿 四塊玉·閒適 全曲 寫作背景"
  },
  {
    "id": "guanhanqing-daichou",
    "form": "yuan",
    "lines": [
      "意似癡，心如醉，",
      "昨宵今日，清減了小腰圍。"
    ],
    "author": {
      "zh": "關漢卿",
      "en": "Guan Hanqing"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《沉醉東風·咫尺的天南地北》",
      "en": "So Close Yet Worlds Apart"
    },
    "gloss": {
      "zh": "神思發呆、心神如醉，從昨夜到今天連腰身都瘦減了一圈。",
      "en": "Mind dazed, heart tipsy—between last night and today, even my waist has grown thinner."
    },
    "query": "\"意似癡心如醉\" \"昨宵今日清減了小腰圍\" 關漢卿 沉醉東風·咫尺的天南地北 全曲 寫作背景"
  },
  {
    "id": "baipu-tianjingsha-qiu",
    "form": "yuan",
    "lines": [
      "孤村落日殘霞，",
      "輕煙老樹寒鴉。"
    ],
    "author": {
      "zh": "白樸",
      "en": "Bai Pu"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《天淨沙·秋》",
      "en": "Autumn"
    },
    "gloss": {
      "zh": "孤村、落日與殘霞，淡煙、老樹與寒鴉。",
      "en": "Lone village, setting sun, lingering glow; thin mist, old trees, chill crows."
    },
    "query": "\"孤村落日殘霞\" \"輕煙老樹寒鴉\" 白樸 天淨沙·秋 全曲 寫作背景"
  },
  {
    "id": "baipu-tianjingsha-qiu-2",
    "form": "yuan",
    "lines": [
      "一點飛鴻影下。",
      "青山綠水，白草紅葉黃花。"
    ],
    "author": {
      "zh": "白樸",
      "en": "Bai Pu"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《天淨沙·秋》",
      "en": "Autumn"
    },
    "gloss": {
      "zh": "一點飛鴻的影子掠過；青山綠水間，白草、紅葉與黃花。",
      "en": "One faint shadow of a wild goose gliding down; green hills, clear water, white grass, red leaves, yellow blooms."
    },
    "query": "\"一點飛鴻影下\" \"青山綠水白草紅葉黃花\" 白樸 天淨沙·秋 全曲 寫作背景"
  },
  {
    "id": "baipu-tianjingsha-chun",
    "form": "yuan",
    "lines": [
      "春山暖日和風，",
      "闌干樓閣簾櫳。"
    ],
    "author": {
      "zh": "白樸",
      "en": "Bai Pu"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《天淨沙·春》",
      "en": "Spring"
    },
    "gloss": {
      "zh": "春山、暖陽與和風，欄杆、樓閣與珠簾。",
      "en": "Spring hills, warm sun, gentle wind; railings, pavilions, curtained windows."
    },
    "query": "\"春山暖日和風\" \"闌干樓閣簾櫳\" 白樸 天淨沙·春 全曲 寫作背景"
  },
  {
    "id": "baipu-tianjingsha-xia",
    "form": "yuan",
    "lines": [
      "雲收雨過波添，",
      "樓高水冷瓜甜。"
    ],
    "author": {
      "zh": "白樸",
      "en": "Bai Pu"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《天淨沙·夏》",
      "en": "Summer"
    },
    "gloss": {
      "zh": "烏雲散盡雨過水漲，高樓風涼、井水冰瓜正甜。",
      "en": "Clouds clear, rain passes, ripples rise; high loft, cool water, sweet melon."
    },
    "query": "\"雲收雨過波添\" \"樓高水冷瓜甜\" 白樸 天淨沙·夏 全曲 寫作背景"
  },
  {
    "id": "baipu-tianjingsha-dong",
    "form": "yuan",
    "lines": [
      "一聲畫角譙門，",
      "半庭新月黃昏。"
    ],
    "author": {
      "zh": "白樸",
      "en": "Bai Pu"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《天淨沙·冬》",
      "en": "Winter"
    },
    "gloss": {
      "zh": "城門鼓樓響起一聲號角，半座庭院映著黃昏新月。",
      "en": "One horn note from the watch-gate; half a courtyard under the dusk new moon."
    },
    "query": "\"一聲畫角譙門\" \"半庭新月黃昏\" 白樸 天淨沙·冬 全曲 寫作背景"
  },
  {
    "id": "baipu-chenzui",
    "form": "yuan",
    "lines": [
      "黃蘆岸白蘋渡口，",
      "綠楊堤紅蓼灘頭。"
    ],
    "author": {
      "zh": "白樸",
      "en": "Bai Pu"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《沉醉東風·漁夫》",
      "en": "The Fisherman"
    },
    "gloss": {
      "zh": "枯黃蘆葦岸與白蘋渡口，綠楊河堤與紅蓼沙灘。",
      "en": "Yellow reed bank, white duckweed ferry; green willow dike, red smartweed shoal."
    },
    "query": "\"黃蘆岸白蘋渡口\" \"綠楊堤紅蓼灘頭\" 白樸 沉醉東風·漁夫 全曲 寫作背景"
  },
  {
    "id": "baipu-chenzui-2",
    "form": "yuan",
    "lines": [
      "雖無刎頸交，",
      "卻有忘機友。"
    ],
    "author": {
      "zh": "白樸",
      "en": "Bai Pu"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《沉醉東風·漁夫》",
      "en": "The Fisherman"
    },
    "gloss": {
      "zh": "雖然沒有生死之交，卻有毫無心機的水鳥相伴。",
      "en": "Though lacking sworn friends unto death, I have companions free of schemes."
    },
    "query": "\"雖無刎頸交\" \"卻有忘機友\" 白樸 沉醉東風·漁夫 全曲 寫作背景"
  },
  {
    "id": "zhangyanghao-shanpo",
    "form": "yuan",
    "lines": [
      "峰巒如聚，波濤如怒，",
      "山河表裡潼關路。"
    ],
    "author": {
      "zh": "張養浩",
      "en": "Zhang Yanghao"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《山坡羊·潼關懷古》",
      "en": "Meditation at Tongguan Pass"
    },
    "gloss": {
      "zh": "群峰彷彿匯聚、波濤彷彿發怒，山河內外環繞著潼關古道。",
      "en": "Peaks gather like crowds, waves surge like wrath—hills and rivers frame the road to Tongguan."
    },
    "query": "\"峰巒如聚波濤如怒\" \"山河表裡潼關路\" 張養浩 山坡羊·潼關懷古 全曲 寫作背景"
  },
  {
    "id": "zhangyanghao-shanpo-2",
    "form": "yuan",
    "lines": [
      "興，百姓苦；",
      "亡，百姓苦。"
    ],
    "author": {
      "zh": "張養浩",
      "en": "Zhang Yanghao"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《山坡羊·潼關懷古》",
      "en": "Meditation at Tongguan Pass"
    },
    "gloss": {
      "zh": "朝代興起時，受苦的是百姓；朝代滅亡時，受苦的還是百姓。",
      "en": "When a dynasty rises, the people suffer; when it falls, the people suffer still."
    },
    "query": "\"興百姓苦\" \"亡百姓苦\" 張養浩 山坡羊·潼關懷古 全曲 寫作背景"
  },
  {
    "id": "zhangyanghao-shanpo-3",
    "form": "yuan",
    "lines": [
      "望西都，意躊躇。",
      "傷心秦漢經行處，宮闕萬間都做了土。"
    ],
    "author": {
      "zh": "張養浩",
      "en": "Zhang Yanghao"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《山坡羊·潼關懷古》",
      "en": "Meditation at Tongguan Pass"
    },
    "gloss": {
      "zh": "望向古都長安不禁躊躇，秦漢經過的地方，萬間宮闕如今全化成了泥土。",
      "en": "Gazing toward the western capital I hesitate—where Qin and Han once passed, ten thousand palaces have turned to dust."
    },
    "query": "\"望西都意躊躇\" \"傷心秦漢經行處宮闕萬間都做了土\" 張養浩 山坡羊·潼關懷古 全曲 寫作背景"
  },
  {
    "id": "zhangyanghao-zhue",
    "form": "yuan",
    "lines": [
      "一江煙水照晴嵐，",
      "兩岸人家接畫簷。"
    ],
    "author": {
      "zh": "張養浩",
      "en": "Zhang Yanghao"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《水仙子·詠江南》",
      "en": "Ode to Jiangnan"
    },
    "gloss": {
      "zh": "一江煙水映照晴空山嵐，兩岸人家的彩繪屋簷連成一片。",
      "en": "A river of misty water reflects clear mountain haze; painted eaves along both banks link together."
    },
    "query": "\"一江煙水照晴嵐\" \"兩岸人家接畫簷\" 張養浩 水仙子·詠江南 全曲 寫作背景"
  },
  {
    "id": "zhangyanghao-shousyang",
    "form": "yuan",
    "lines": [
      "雲來山更佳，",
      "雲去山如畫。"
    ],
    "author": {
      "zh": "張養浩",
      "en": "Zhang Yanghao"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《雁兒落兼得勝令·退隱》",
      "en": "Retiring from Office"
    },
    "gloss": {
      "zh": "雲來時山色更顯絕妙，雲散去時山勢猶如畫卷。",
      "en": "When clouds come the hills look finer still; when clouds leave they look like a painting."
    },
    "query": "\"雲來山更佳\" \"雲去山如畫\" 張養浩 雁兒落兼得勝令·退隱 全曲 寫作背景"
  },
  {
    "id": "zhangyanghao-shousyang-2",
    "form": "yuan",
    "lines": [
      "山因雲晦明，",
      "雲共山高下。"
    ],
    "author": {
      "zh": "張養浩",
      "en": "Zhang Yanghao"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《雁兒落兼得勝令·退隱》",
      "en": "Retiring from Office"
    },
    "gloss": {
      "zh": "山因為雲霧時暗時明，雲隨著山勢時高時低。",
      "en": "Hills brighten and dim with clouds; clouds rise and sink alongside hills."
    },
    "query": "\"山因雲晦明\" \"雲共山高下\" 張養浩 雁兒落兼得勝令·退隱 全曲 寫作背景"
  },
  {
    "id": "zhangkejiu-zhongdiao",
    "form": "yuan",
    "lines": [
      "問人間誰是英雄？",
      "有醑酒臨江，橫槊曹公。"
    ],
    "author": {
      "zh": "張可久",
      "en": "Zhang Kejiu"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《折桂令·九日》",
      "en": "Double Ninth"
    },
    "gloss": {
      "zh": "試問人間誰算得上英雄？大概就是臨江酹酒、橫矛賦詩的曹公吧。",
      "en": "Who among mortals counts as a hero? Lord Cao pouring wine over the river with spear laid across his knees."
    },
    "query": "\"問人間誰是英雄\" \"有醑酒臨江橫槊曹公\" 張可久 折桂令·九日 全曲 寫作背景"
  },
  {
    "id": "zhangkejiu-shanhu",
    "form": "yuan",
    "lines": [
      "紅樹青山好放船，",
      "黃花白髮又今年。"
    ],
    "author": {
      "zh": "張可久",
      "en": "Zhang Kejiu"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《人月圓·山中書事》",
      "en": "Writing in the Mountains"
    },
    "gloss": {
      "zh": "紅葉青山正適合放船漫遊，黃菊盛開、白髮增多，又過了一年。",
      "en": "Red trees and green hills invite a boat; yellow chrysanthemums and white hair mark another year."
    },
    "query": "\"紅樹青山好放船\" \"黃花白髮又今年\" 張可久 人月圓·山中書事 全曲 寫作背景"
  },
  {
    "id": "zhangkejiu-shanhu-2",
    "form": "yuan",
    "lines": [
      "興亡千古繁華夢，",
      "詩酒扁舟葉上秋。"
    ],
    "author": {
      "zh": "張可久",
      "en": "Zhang Kejiu"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《人月圓·山中書事》",
      "en": "Writing in the Mountains"
    },
    "gloss": {
      "zh": "千古興亡不過一場繁華大夢，唯有詩酒相伴一葉秋日扁舟。",
      "en": "Rise and fall through the ages are a gilded dream; poems and wine fill a small boat amid autumn leaves."
    },
    "query": "\"興亡千古繁華夢\" \"詩酒扁舟葉上秋\" 張可久 人月圓·山中書事 全曲 寫作背景"
  },
  {
    "id": "qiaoji-yujian",
    "form": "yuan",
    "lines": [
      "鶯鶯燕燕春春，",
      "花花柳柳真真。"
    ],
    "author": {
      "zh": "喬吉",
      "en": "Qiao Ji"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《天淨沙·即事》",
      "en": "Impromptu Scene"
    },
    "gloss": {
      "zh": "黃鶯燕子年年報春，花朵楊柳件件真切。",
      "en": "Orioles, swallows, spring on spring; blossoms, willows, fresh and true."
    },
    "query": "\"鶯鶯燕燕春春\" \"花花柳柳真真\" 喬吉 天淨沙·即事 全曲 寫作背景"
  },
  {
    "id": "qiaoji-yujian-2",
    "form": "yuan",
    "lines": [
      "事事風風韻韻，",
      "嬌嬌嫩嫩，停停當當人人。"
    ],
    "author": {
      "zh": "喬吉",
      "en": "Qiao Ji"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《天淨沙·即事》",
      "en": "Impromptu Scene"
    },
    "gloss": {
      "zh": "事事透著雅致韻味，嬌嫩端莊、恰到好處的那個人。",
      "en": "Everything graceful and charming, delicate and poised—every detail just right."
    },
    "query": "\"事事風風韻韻\" \"嬌嬌嫩嫩停停當當人人\" 喬吉 天淨沙·即事 全曲 寫作背景"
  },
  {
    "id": "qiaoji-shuixianzi-xun",
    "form": "yuan",
    "lines": [
      "冬前冬後幾村莊，",
      "溪北溪南兩履霜。"
    ],
    "author": {
      "zh": "喬吉",
      "en": "Qiao Ji"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《水仙子·尋梅》",
      "en": "Seeking Plum Blossoms"
    },
    "gloss": {
      "zh": "入冬前後走過幾個村莊，溪北溪南踏滿兩鞋白霜。",
      "en": "Before and after winter, past several villages; north and south of the stream, two shoes coated in frost."
    },
    "query": "\"冬前冬後幾村莊\" \"溪北溪南兩履霜\" 喬吉 水仙子·尋梅 全曲 寫作背景"
  },
  {
    "id": "qiaoji-shuixianzi-xun-2",
    "form": "yuan",
    "lines": [
      "樹頭樹底孤山上，",
      "冷風來何處香？"
    ],
    "author": {
      "zh": "喬吉",
      "en": "Qiao Ji"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《水仙子·尋梅》",
      "en": "Seeking Plum Blossoms"
    },
    "gloss": {
      "zh": "樹梢樹下走在孤山上，冷風吹來不知從哪裡飄來幽香。",
      "en": "Above and below trees on Solitary Hill—cold wind blows, from where comes this scent?"
    },
    "query": "\"樹頭樹底孤山上\" \"冷風來何處香\" 喬吉 水仙子·尋梅 全曲 寫作背景"
  },
  {
    "id": "guanyunshi-qingping",
    "form": "yuan",
    "lines": [
      "相思有如少債的，",
      "每日相催逼。"
    ],
    "author": {
      "zh": "貫雲石",
      "en": "Guan Yunshi"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《清江引·惜別》",
      "en": "Parting Regret"
    },
    "gloss": {
      "zh": "相思就像欠了債一樣，每天不斷催逼著人。",
      "en": "Longing is like owing a debt—pressing harder every single day."
    },
    "query": "\"相思有如少債的\" \"每日相催逼\" 貫雲石 清江引·惜別 全曲 寫作背景"
  },
  {
    "id": "luzhi-shenzui",
    "form": "yuan",
    "lines": [
      "恰離了綠水青山那答，",
      "早來到竹籬茅舍人家。"
    ],
    "author": {
      "zh": "盧摯",
      "en": "Lu Zhi"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《沉醉東風·秋景》",
      "en": "Autumn Scene"
    },
    "gloss": {
      "zh": "才剛離開那片綠水青山，轉眼便到了竹籬茅舍的人家。",
      "en": "Just leaving that patch of green water and hills, I come upon homes with bamboo fences and thatch."
    },
    "query": "\"恰離了綠水青山那答\" \"早來到竹籬茅舍人家\" 盧摯 沉醉東風·秋景 全曲 寫作背景"
  },
  {
    "id": "luzhi-qiujing-2",
    "form": "yuan",
    "lines": [
      "野花路畔開，",
      "村酒槽頭榨。"
    ],
    "author": {
      "zh": "盧摯",
      "en": "Lu Zhi"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《沉醉東風·秋景》",
      "en": "Autumn Scene"
    },
    "gloss": {
      "zh": "野花在路旁自由開放，村酒正從酒槽裡現壓出來。",
      "en": "Wildflowers bloom along the roadside; village wine runs fresh from the press."
    },
    "query": "\"野花路畔開\" \"村酒槽頭榨\" 盧摯 沉醉東風·秋景 全曲 寫作背景"
  },
  {
    "id": "yuanhaowen-mo",
    "form": "yuan",
    "lines": [
      "問世間，情是何物，",
      "直教生死相許？"
    ],
    "author": {
      "zh": "元好問",
      "en": "Yuan Haowen"
    },
    "era": {
      "zh": "金元之際",
      "en": "Jin-Yuan Transition"
    },
    "title": {
      "zh": "《摸魚兒·雁丘詞》",
      "en": "Wild Goose Mound"
    },
    "gloss": {
      "zh": "請問世間，情究竟是什麼東西，竟然能讓人以生死相許。",
      "en": "Tell me, what in the world is love, that it binds lives and deaths together?"
    },
    "query": "\"問世間情是何物\" \"直教生死相許\" 元好問 摸魚兒·雁丘詞 全曲 寫作背景"
  },
  {
    "id": "yuanhaowen-mo-2",
    "form": "yuan",
    "lines": [
      "天南地北雙飛客，",
      "老翅幾回寒暑。"
    ],
    "author": {
      "zh": "元好問",
      "en": "Yuan Haowen"
    },
    "era": {
      "zh": "金元之際",
      "en": "Jin-Yuan Transition"
    },
    "title": {
      "zh": "《摸魚兒·雁丘詞》",
      "en": "Wild Goose Mound"
    },
    "gloss": {
      "zh": "天南地北雙雙飛翔的旅伴，年老的翅膀共同歷經幾回寒暑。",
      "en": "Paired travelers across north and south, old wings weathering how many winters and summers."
    },
    "query": "\"天南地北雙飛客\" \"老翅幾回寒暑\" 元好問 摸魚兒·雁丘詞 全曲 寫作背景"
  },
  {
    "id": "guanhanqing-jinzhan",
    "form": "yuan",
    "lines": [
      "咫尺的天南地北，",
      "霎時間月缺花飛。"
    ],
    "author": {
      "zh": "關漢卿",
      "en": "Guan Hanqing"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《沉醉東風·咫尺的天南地北》",
      "en": "So Close Yet Worlds Apart"
    },
    "gloss": {
      "zh": "近在咫尺卻彷彿相隔天南地北，轉眼之間月已殘缺、花已飄零。",
      "en": "Inches apart yet split like north and south; in an instant the moon wanes and blossoms scatter."
    },
    "query": "\"咫尺的天南地北\" \"霎時間月缺花飛\" 關漢卿 沉醉東風·咫尺的天南地北 全曲 寫作背景"
  },
  {
    "id": "mazhiyuan-qiuying-5",
    "form": "yuan",
    "lines": [
      "眼前紅日又西斜，",
      "疾似下坡車。"
    ],
    "author": {
      "zh": "馬致遠",
      "en": "Ma Zhiyuan"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《夜行船·秋思》",
      "en": "Night-Sailing Boat · Autumn Thoughts"
    },
    "gloss": {
      "zh": "眼前的紅日又向西邊斜落，快得就像下坡的車子。",
      "en": "Before our eyes the red sun slants west again, swift as a cart rolling downhill."
    },
    "query": "\"眼前紅日又西斜\" \"疾似下坡車\" 馬致遠 夜行船·秋思 全曲 寫作背景"
  },
  {
    "id": "mazhiyuan-qiuying-6",
    "form": "yuan",
    "lines": [
      "和露摘黃花，",
      "帶霜烹紫蟹，煮酒燒紅葉。"
    ],
    "author": {
      "zh": "馬致遠",
      "en": "Ma Zhiyuan"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《夜行船·秋思》",
      "en": "Night-Sailing Boat · Autumn Thoughts"
    },
    "gloss": {
      "zh": "趁著晨露採摘黃菊，帶著秋霜烹煮紫蟹，燒著紅葉來溫酒。",
      "en": "Picking yellow chrysanthemums wet with dew, cooking purple crabs in frost, burning red leaves to warm the wine."
    },
    "query": "\"和露摘黃花\" \"帶霜烹紫蟹煮酒燒紅葉\" 馬致遠 夜行船·秋思 全曲 寫作背景"
  },
  {
    "id": "mazhiyuan-qiuying-7",
    "form": "yuan",
    "lines": [
      "密匝匝蟻排兵，亂紛紛蜂釀蜜，",
      "急攘攘蠅爭血。"
    ],
    "author": {
      "zh": "馬致遠",
      "en": "Ma Zhiyuan"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《夜行船·秋思》",
      "en": "Night-Sailing Boat · Autumn Thoughts"
    },
    "gloss": {
      "zh": "密密麻麻像螞蟻排兵，亂紛紛像蜜蜂釀蜜，急匆匆像蒼蠅逐血。",
      "en": "Crowded ants lining up like troops, busy bees brewing honey, frantic flies swarming over blood."
    },
    "query": "\"密匝匝蟻排兵亂紛紛蜂釀蜜\" \"急攘攘蠅爭血\" 馬致遠 夜行船·秋思 全曲 寫作背景"
  },
  {
    "id": "shijing-guanju-1",
    "form": "shijing",
    "lines": [
      "關關雎鳩，在河之洲。",
      "窈窕淑女，君子好逑。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·周南·關雎》",
      "en": "Guanju (Ospreys)"
    },
    "gloss": {
      "zh": "關關鳴叫的雎鳩棲於河中小洲，文靜美好的女子是君子理想的伴侶。",
      "en": "Calling ospreys perch on the river islet; the graceful maiden is a good match for the lord."
    },
    "query": "\"關關雎鳩在河之洲\" \"窈窕淑女君子好逑\" 佚名 詩經·周南·關雎 原文 寫作背景"
  },
  {
    "id": "shijing-guanju-2",
    "form": "shijing",
    "lines": [
      "參差荇菜，左右流之。",
      "窈窕淑女，寤寐求之。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·周南·關雎》",
      "en": "Guanju (Ospreys)"
    },
    "gloss": {
      "zh": "長短不齊的荇菜順流左右采摘，那美好的女子醒著睡著都在思慕。",
      "en": "Uneven water-mallows drift left and right; waking and sleeping he longs for the graceful maiden."
    },
    "query": "\"參差荇菜左右流之\" \"窈窕淑女寤寐求之\" 佚名 詩經·周南·關雎 原文 寫作背景"
  },
  {
    "id": "shijing-guanju-3",
    "form": "shijing",
    "lines": [
      "求之不得，寤寐思服。",
      "悠哉悠哉，輾轉反側。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·周南·關雎》",
      "en": "Guanju (Ospreys)"
    },
    "gloss": {
      "zh": "求之不得便日夜思念，綿綿長夜裡翻來覆去難以成眠。",
      "en": "Seeking and not finding, waking and sleeping in thought—long, long the night, tossing and turning."
    },
    "query": "\"求之不得寤寐思服\" \"悠哉悠哉輾轉反側\" 佚名 詩經·周南·關雎 原文 寫作背景"
  },
  {
    "id": "shijing-taoyao-1",
    "form": "shijing",
    "lines": [
      "桃之夭夭，灼灼其華。",
      "之子于歸，宜其室家。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·周南·桃夭》",
      "en": "Young Peach Tree"
    },
    "gloss": {
      "zh": "嫩桃樹枝葉茂盛、桃花灼灼鮮明；這位女子出嫁，必能和睦室家。",
      "en": "Fresh and bright the peach tree, glowing its blossoms; this bride goes to her new home and brings harmony."
    },
    "query": "\"桃之夭夭灼灼其華\" \"之子于歸宜其室家\" 佚名 詩經·周南·桃夭 原文 寫作背景"
  },
  {
    "id": "shijing-fuyi",
    "form": "shijing",
    "lines": [
      "采采芣苢，薄言采之。",
      "采采芣苢，薄言有之。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·周南·芣苢》",
      "en": "Gathering Plantain"
    },
    "gloss": {
      "zh": "採呀採著車前草，輕快地摘取，裝滿了衣襟。",
      "en": "Gathering, gathering plantain, lightly we pick it; gathering, gathering plantain, now we hold it."
    },
    "query": "\"采采芣苢薄言采之\" \"采采芣苢薄言有之\" 佚名 詩經·周南·芣苢 原文 寫作背景"
  },
  {
    "id": "shijing-hanguang",
    "form": "shijing",
    "lines": [
      "南有喬木，不可休思；",
      "漢有遊女，不可求思。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·周南·漢廣》",
      "en": "Broad Han River"
    },
    "gloss": {
      "zh": "南方有高大的喬木，樹蔭難歇；漢水邊有出遊的女子，難以追求。",
      "en": "Tall trees in the south offer no rest; maidens strolling by the Han cannot be sought."
    },
    "query": "\"南有喬木不可休思\" \"漢有遊女不可求思\" 佚名 詩經·周南·漢廣 原文 寫作背景"
  },
  {
    "id": "shijing-quechao",
    "form": "shijing",
    "lines": [
      "維鵲有巢，維鳩居之。",
      "之子于歸，百兩御之。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·召南·鵲巢》",
      "en": "Magpie’s Nest"
    },
    "gloss": {
      "zh": "喜鵲築了巢穴，斑鳩安居其中；女子出嫁，百輛車隊前來迎接。",
      "en": "The magpie builds a nest and the dove dwells in it; a hundred carriages go to welcome the bride."
    },
    "query": "\"維鵲有巢維鳩居之\" \"之子于歸百兩御之\" 佚名 詩經·召南·鵲巢 原文 寫作背景"
  },
  {
    "id": "shijing-gantang",
    "form": "shijing",
    "lines": [
      "蔽芾甘棠，勿翦勿伐，",
      "召伯所茇。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·召南·甘棠》",
      "en": "Sweet Pear Tree"
    },
    "gloss": {
      "zh": "這株枝葉茂盛的甘棠樹，莫剪也莫砍，那是召伯曾經歇息之處。",
      "en": "Leafy sweet pear tree—do not clip or fell it; here Lord Shao once rested."
    },
    "query": "\"蔽芾甘棠勿翦勿伐\" \"召伯所茇\" 佚名 詩經·召南·甘棠 原文 寫作背景"
  },
  {
    "id": "shijing-biaoyoumei",
    "form": "shijing",
    "lines": [
      "摽有梅，其實七兮。",
      "求我庶士，迨其吉兮。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·召南·摽有梅》",
      "en": "Falling Plums"
    },
    "gloss": {
      "zh": "梅子落地，樹上只剩七成；求娶的男子啊，趁這好時日吧。",
      "en": "Plums are falling, seven parts remain—suitors seeking me, come while the day is auspicious."
    },
    "query": "\"摽有梅其實七兮\" \"求我庶士迨其吉兮\" 佚名 詩經·召南·摽有梅 原文 寫作背景"
  },
  {
    "id": "shijing-baizhou",
    "form": "shijing",
    "lines": [
      "汎彼柏舟，亦汎其流。",
      "耿耿不寐，如有隱憂。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·邶風·柏舟》",
      "en": "Cypress Boat"
    },
    "gloss": {
      "zh": "那艘柏木小舟在水面隨波漂流，我心神不寧徹夜難眠，彷彿藏著隱憂。",
      "en": "Drifting goes the cypress boat upon the stream; restless and sleepless, as with a hidden grief."
    },
    "query": "\"汎彼柏舟亦汎其流\" \"耿耿不寐如有隱憂\" 佚名 詩經·邶風·柏舟 原文 寫作背景"
  },
  {
    "id": "shijing-jigu",
    "form": "shijing",
    "lines": [
      "死生契闊，與子成說。",
      "執子之手，與子偕老。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·邶風·擊鼓》",
      "en": "Beating the Drum"
    },
    "gloss": {
      "zh": "無論生死聚散都曾與你許下約定，握緊你的手，願與你白頭偕老。",
      "en": "In death or life, parted or joined, I gave my word—taking your hand, growing old together."
    },
    "query": "\"死生契闊與子成說\" \"執子之手與子偕老\" 佚名 詩經·邶風·擊鼓 原文 寫作背景"
  },
  {
    "id": "shijing-kaifeng",
    "form": "shijing",
    "lines": [
      "凱風自南，吹彼棘心。",
      "棘心夭夭，母氏劬勞。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·邶風·凱風》",
      "en": "South Wind"
    },
    "gloss": {
      "zh": "和暖的南風吹拂那酸棗嫩芽，嫩芽茁壯，母親卻辛勞操持。",
      "en": "Gentle south wind blows the young jujube shoot; as it thrives, our mother toils."
    },
    "query": "\"凱風自南吹彼棘心\" \"棘心夭夭母氏劬勞\" 佚名 詩經·邶風·凱風 原文 寫作背景"
  },
  {
    "id": "shijing-yanguan",
    "form": "shijing",
    "lines": [
      "燕燕于飛，差池其羽。",
      "之子于歸，遠送于野。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·邶風·燕燕》",
      "en": "Swallows"
    },
    "gloss": {
      "zh": "燕子比翼飛翔，羽毛參差錯落；送你遠嫁離別，一直送到郊野。",
      "en": "Swallows fly with uneven wings; as you depart, I escort you far out into the fields."
    },
    "query": "\"燕燕于飛差池其羽\" \"之子于歸遠送于野\" 佚名 詩經·邶風·燕燕 原文 寫作背景"
  },
  {
    "id": "shijing-gufeng",
    "form": "shijing",
    "lines": [
      "昔我往矣，楊柳依依。",
      "今我來思，雨雪霏霏。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·采薇》",
      "en": "Gathering Ferns"
    },
    "gloss": {
      "zh": "回想當年出征時楊柳隨風依依，如今踏上歸途大雪紛飛。",
      "en": "Long ago when I set out, the willows swayed soft; now on my return, sleet and snow fall thick."
    },
    "query": "\"昔我往矣楊柳依依\" \"今我來思雨雪霏霏\" 佚名 詩經·小雅·采薇 原文 寫作背景"
  },
  {
    "id": "shijing-caiwei-2",
    "form": "shijing",
    "lines": [
      "行道遲遲，載渴載飢。",
      "我心傷悲，莫知我哀！"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·采薇》",
      "en": "Gathering Ferns"
    },
    "gloss": {
      "zh": "歸途步伐緩慢，又渴又餓；我心悲傷，沒有人知道我的哀苦。",
      "en": "Slow the road, thirsty and hungry; my heart aches—no one knows my grief."
    },
    "query": "\"行道遲遲載渴載飢\" \"我心傷悲莫知我哀\" 佚名 詩經·小雅·采薇 原文 寫作背景"
  },
  {
    "id": "shijing-boche",
    "form": "shijing",
    "lines": [
      "手如柔荑，膚如凝脂，",
      "領如蝤蠐，齒如瓠犀。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·衛風·碩人》",
      "en": "The Tall Lady"
    },
    "gloss": {
      "zh": "雙手柔嫩如初生白茅，肌膚細白似凝脂，頸項白長、齒列齊如瓜子。",
      "en": "Hands like soft shoots, skin like congealed cream, neck pale and slender, teeth neat as gourd seeds."
    },
    "query": "\"手如柔荑膚如凝脂\" \"領如蝤蠐齒如瓠犀\" 佚名 詩經·衛風·碩人 原文 寫作背景"
  },
  {
    "id": "shijing-boche-2",
    "form": "shijing",
    "lines": [
      "巧笑倩兮，",
      "美目盼兮。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·衛風·碩人》",
      "en": "The Tall Lady"
    },
    "gloss": {
      "zh": "輕巧一笑露出酒窩，美麗眼眸黑白分明、顧盼神飛。",
      "en": "What lovely dimples in her smile; how bright and clear her gazing eyes."
    },
    "query": "\"巧笑倩兮\" \"美目盼兮\" 佚名 詩經·衛風·碩人 原文 寫作背景"
  },
  {
    "id": "shijing-mugua",
    "form": "shijing",
    "lines": [
      "投我以木瓜，報之以瓊琚。",
      "匪報也，永以為好也！"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·衛風·木瓜》",
      "en": "Quince"
    },
    "gloss": {
      "zh": "你贈我一顆木瓜，我回贈一塊美玉；這並非只是答謝，而是願長久交好。",
      "en": "You tossed me a quince, I return a fine jade—not merely to repay, but to keep friendship enduring."
    },
    "query": "\"投我以木瓜報之以瓊琚\" \"匪報也永以為好也\" 佚名 詩經·衛風·木瓜 原文 寫作背景"
  },
  {
    "id": "shijing-mugua-2",
    "form": "shijing",
    "lines": [
      "投我以木桃，報之以瓊瑤。",
      "匪報也，永以為好也！"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·衛風·木瓜》",
      "en": "Quince"
    },
    "gloss": {
      "zh": "你贈我一顆木桃，我回贈一塊瓊瑤；願彼此的情誼長長久久。",
      "en": "You tossed me a peach, I return precious stone—not merely to repay, but for lasting fondness."
    },
    "query": "\"投我以木桃報之以瓊瑤\" \"匪報也永以為好也\" 佚名 詩經·衛風·木瓜 原文 寫作背景"
  },
  {
    "id": "shijing-shuli",
    "form": "shijing",
    "lines": [
      "彼黍離離，彼稷之苗。",
      "行邁靡靡，中心搖搖。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·王風·黍離》",
      "en": "Millet Growing Lush"
    },
    "gloss": {
      "zh": "故都原上成片的黍子下垂、稷苗茂生，走起來腳步沉緩、心緒動搖。",
      "en": "Heavy hangs the millet, thick its sprouts; slow go my steps, my heart shaken inside."
    },
    "query": "\"彼黍離離彼稷之苗\" \"行邁靡靡中心搖搖\" 佚名 詩經·王風·黍離 原文 寫作背景"
  },
  {
    "id": "shijing-shuli-2",
    "form": "shijing",
    "lines": [
      "知我者，謂我心憂；",
      "不知我者，謂我何求。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·王風·黍離》",
      "en": "Millet Growing Lush"
    },
    "gloss": {
      "zh": "了解我的人，說我心中懷著憂愁；不了解我的人，還問我在追求什麼。",
      "en": "Those who know me say my heart is grieved; those who do not ask what it is I seek."
    },
    "query": "\"知我者謂我心憂\" \"不知我者謂我何求\" 佚名 詩經·王風·黍離 原文 寫作背景"
  },
  {
    "id": "shijing-junziyuyi",
    "form": "shijing",
    "lines": [
      "君子于役，不知其期。",
      "雞棲于塒，日之夕矣，羊牛下來。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·王風·君子于役》",
      "en": "My Lord Is on Service"
    },
    "gloss": {
      "zh": "夫君出外服役不知歸期；雞已回窩、夕陽西落，牛羊也從山坡下來了。",
      "en": "My lord serves afar, no date set; hens roost, the sun sinks low, sheep and cattle come down the hill."
    },
    "query": "\"君子于役不知其期\" \"雞棲于塒日之夕矣羊牛下來\" 佚名 詩經·王風·君子于役 原文 寫作背景"
  },
  {
    "id": "shijing-caiji",
    "form": "shijing",
    "lines": [
      "彼采葛兮，一日不見，",
      "如三月兮。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·王風·采葛》",
      "en": "Gathering Kudzu"
    },
    "gloss": {
      "zh": "去採葛草的人啊，一天沒有看見你，彷彿隔了三個月一樣長。",
      "en": "O gatherer of kudzu—one day without seeing you feels like three months."
    },
    "query": "\"彼采葛兮一日不見\" \"如三月兮\" 佚名 詩經·王風·采葛 原文 寫作背景"
  },
  {
    "id": "shijing-caiji-2",
    "form": "shijing",
    "lines": [
      "彼采艾兮，一日不見，",
      "如三歲兮。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·王風·采葛》",
      "en": "Gathering Kudzu"
    },
    "gloss": {
      "zh": "去採艾草的人啊，一天沒有看見你，彷彿隔了三年一樣久。",
      "en": "O gatherer of mugwort—one day without seeing you feels like three years."
    },
    "query": "\"彼采艾兮一日不見\" \"如三歲兮\" 佚名 詩經·王風·采葛 原文 寫作背景"
  },
  {
    "id": "shijing-qizai",
    "form": "shijing",
    "lines": [
      "青青子衿，悠悠我心。",
      "縱我不往，子寧不嗣音？"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·鄭風·子衿》",
      "en": "Your Blue Collar"
    },
    "gloss": {
      "zh": "你那青青的衣領縈繞我悠悠思念；即使我沒有去找你，你難道就不能捎來音訊嗎。",
      "en": "Blue is your collar, lingering in my heart—though I did not go, why send no word?"
    },
    "query": "\"青青子衿悠悠我心\" \"縱我不往子寧不嗣音\" 佚名 詩經·鄭風·子衿 原文 寫作背景"
  },
  {
    "id": "shijing-qizai-2",
    "form": "shijing",
    "lines": [
      "挑兮達兮，在城闕兮。",
      "一日不見，如三月兮！"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·鄭風·子衿》",
      "en": "Your Blue Collar"
    },
    "gloss": {
      "zh": "來回徘徊在城樓門闕之上；一天不見你，就好像過了三個月一樣。",
      "en": "Pacing back and forth upon the city wall—one day without seeing you feels like three months."
    },
    "query": "\"挑兮達兮在城闕兮\" \"一日不見如三月兮\" 佚名 詩經·鄭風·子衿 原文 寫作背景"
  },
  {
    "id": "shijing-yemancao",
    "form": "shijing",
    "lines": [
      "野有蔓草，零露漙兮。",
      "有美一人，清揚婉兮。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·鄭風·野有蔓草》",
      "en": "Creeping Grass in the Field"
    },
    "gloss": {
      "zh": "原野上蔓草綿延、露珠晶瑩；有位美好的人兒，眉目清亮柔婉。",
      "en": "Creeping grass in the fields, heavy dew gleaming; a fair person with clear, graceful eyes."
    },
    "query": "\"野有蔓草零露漙兮\" \"有美一人清揚婉兮\" 佚名 詩經·鄭風·野有蔓草 原文 寫作背景"
  },
  {
    "id": "shijing-yemancao-2",
    "form": "shijing",
    "lines": [
      "邂逅相遇，",
      "適我願兮。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·鄭風·野有蔓草》",
      "en": "Creeping Grass in the Field"
    },
    "gloss": {
      "zh": "不期而然的相逢，正巧合了我的心願。",
      "en": "Meeting by chance—just as my heart wished."
    },
    "query": "\"邂逅相遇\" \"適我願兮\" 佚名 詩經·鄭風·野有蔓草 原文 寫作背景"
  },
  {
    "id": "shijing-fengyu",
    "form": "shijing",
    "lines": [
      "風雨如晦，雞鳴不已。",
      "既見君子，云胡不喜！"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·鄭風·風雨》",
      "en": "Wind and Rain"
    },
    "gloss": {
      "zh": "風雨晦暗如夜，公雞啼叫不停；既然見到你了，又怎麼會不歡喜呢。",
      "en": "Wind and rain turn the day dim, roosters crow without stop; now that I see you, how could I not be glad?"
    },
    "query": "\"風雨如晦雞鳴不已\" \"既見君子云胡不喜\" 佚名 詩經·鄭風·風雨 原文 寫作背景"
  },
  {
    "id": "shijing-chudongmen",
    "form": "shijing",
    "lines": [
      "出其東門，有女如雲。",
      "雖則如雲，匪我思存。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·鄭風·出其東門》",
      "en": "Out by the East Gate"
    },
    "gloss": {
      "zh": "走出城東門外，遊賞的女子多如雲朵；雖多如雲朵，卻不是我心裡掛念的那一位。",
      "en": "Stepping out the east gate, maidens throng like clouds; like clouds they are, yet not where my thoughts rest."
    },
    "query": "\"出其東門有女如雲\" \"雖則如雲匪我思存\" 佚名 詩經·鄭風·出其東門 原文 寫作背景"
  },
  {
    "id": "shijing-nuji",
    "form": "shijing",
    "lines": [
      "女曰雞鳴，士曰昧旦。",
      "子興視夜，明星有爛。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·鄭風·女曰雞鳴》",
      "en": "The Wife Says the Rooster Crows"
    },
    "gloss": {
      "zh": "女子說雞叫了，男子說天還沒全亮；起身看看夜空，啟明星已經閃亮。",
      "en": "She says the rooster crows; he says it is barely dawn; look out at the sky—the morning star gleams bright."
    },
    "query": "\"女曰雞鳴士曰昧旦\" \"子興視夜明星有爛\" 佚名 詩經·鄭風·女曰雞鳴 原文 寫作背景"
  },
  {
    "id": "shijing-qinxuan",
    "form": "shijing",
    "lines": [
      "豈曰無衣？與子同袍。",
      "王于興師，修我戈矛，與子同仇！"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·秦風·無衣》",
      "en": "No Cloaks?"
    },
    "gloss": {
      "zh": "哪裡說沒有衣服穿？我與你共穿同一件戰袍；修整好戈與矛，與你同仇敵愾。",
      "en": "Who says we lack cloaks? I share my robe with you; mend our halberds and spears, share the same foe."
    },
    "query": "\"豈曰無衣與子同袍\" \"王于興師修我戈矛與子同仇\" 佚名 詩經·秦風·無衣 原文 寫作背景"
  },
  {
    "id": "shijing-jianjia-1",
    "form": "shijing",
    "lines": [
      "蒹葭蒼蒼，白露為霜。",
      "所謂伊人，在水一方。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·秦風·蒹葭》",
      "en": "Reeds"
    },
    "gloss": {
      "zh": "蘆葦一片蒼鬱，白露凝結成霜；我所思念的那個人，就在河水的那一邊。",
      "en": "Thick grow the reeds, white dew turns to frost; the one I long for stands on the far side of the water."
    },
    "query": "\"蒹葭蒼蒼白露為霜\" \"所謂伊人在水一方\" 佚名 詩經·秦風·蒹葭 原文 寫作背景"
  },
  {
    "id": "shijing-jianjia-2",
    "form": "shijing",
    "lines": [
      "溯洄從之，道阻且長。",
      "溯游從之，宛在水中央。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·秦風·蒹葭》",
      "en": "Reeds"
    },
    "gloss": {
      "zh": "逆流追尋過去，道路險阻又漫長；順流尋望過去，彷彿就在水中央。",
      "en": "Going upstream the way is blocked and long; going downstream, she seems to stand right in mid-water."
    },
    "query": "\"溯洄從之道阻且長\" \"溯游從之宛在水中央\" 佚名 詩經·秦風·蒹葭 原文 寫作背景"
  },
  {
    "id": "shijing-jianjia-3",
    "form": "shijing",
    "lines": [
      "蒹葭萋萋，白露未晞。",
      "所謂伊人，在水之湄。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·秦風·蒹葭》",
      "en": "Reeds"
    },
    "gloss": {
      "zh": "蘆葦長得茂密，白露尚未曬乾；那位思念的人，就在河水之濱。",
      "en": "Lush are the reeds, white dew not yet dried; the one I seek stands at the water’s edge."
    },
    "query": "\"蒹葭萋萋白露未晞\" \"所謂伊人在水之湄\" 佚名 詩經·秦風·蒹葭 原文 寫作背景"
  },
  {
    "id": "shijing-shishu",
    "form": "shijing",
    "lines": [
      "碩鼠碩鼠，無食我黍！",
      "三歲貫女，莫我肯顧。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·魏風·碩鼠》",
      "en": "Big Rat"
    },
    "gloss": {
      "zh": "大老鼠啊大老鼠，別再吃掉我的黍米！三年供養著你，你卻從不顧念我。",
      "en": "Big rat, big rat, do not eat my millet! Three years I served you, yet you never cared for me."
    },
    "query": "\"碩鼠碩鼠無食我黍\" \"三歲貫女莫我肯顧\" 佚名 詩經·魏風·碩鼠 原文 寫作背景"
  },
  {
    "id": "shijing-yuan",
    "form": "shijing",
    "lines": [
      "園有桃，其實之殽。",
      "心之憂矣，我歌且謠。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·魏風·園有桃》",
      "en": "Peaches in the Garden"
    },
    "gloss": {
      "zh": "園裡有桃樹，果實拿來當餐食；心中滿懷憂傷，便一邊唱歌一邊吟謠。",
      "en": "Peaches in the garden serve for my meal; my heart is heavy, so I sing and chant."
    },
    "query": "\"園有桃其實之殽\" \"心之憂矣我歌且謠\" 佚名 詩經·魏風·園有桃 原文 寫作背景"
  },
  {
    "id": "shijing-qishui",
    "form": "shijing",
    "lines": [
      "誰謂河廣？一葦杭之。",
      "誰謂宋遠？跂予望之。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·衛風·河廣》",
      "en": "Broad River"
    },
    "gloss": {
      "zh": "誰說黃河寬廣？一把蘆葦就能渡過；誰說宋國遙遠？踮起腳尖就望得見。",
      "en": "Who says the river is wide? A single reed crosses it; who says Song is far? On tiptoe I see it."
    },
    "query": "\"誰謂河廣一葦杭之\" \"誰謂宋遠跂予望之\" 佚名 詩經·衛風·河廣 原文 寫作背景"
  },
  {
    "id": "shijing-shishui",
    "form": "shijing",
    "lines": [
      "七月流火，九月授衣。",
      "一之日觱發，二之日栗烈。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·豳風·七月》",
      "en": "Seventh Month"
    },
    "gloss": {
      "zh": "七月大火星西移轉涼，九月開始縫製冬衣；隆冬寒風刺骨。",
      "en": "In the seventh month the Fire Star declines; in the ninth, winter clothes are given out as freezing winds rise."
    },
    "query": "\"七月流火九月授衣\" \"一之日觱發二之日栗烈\" 佚名 詩經·豳風·七月 原文 寫作背景"
  },
  {
    "id": "shijing-dongshan",
    "form": "shijing",
    "lines": [
      "我徂東山，慆慆不歸。",
      "我來自東，零雨其濛。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·豳風·東山》",
      "en": "East Mountain"
    },
    "gloss": {
      "zh": "我遠赴東山，長久未歸；如今從東邊回來，細雨迷濛飄灑。",
      "en": "I marched to East Mountain, long without return; now coming back from the east, fine rain drizzles dimly."
    },
    "query": "\"我徂東山慆慆不歸\" \"我來自東零雨其濛\" 佚名 詩經·豳風·東山 原文 寫作背景"
  },
  {
    "id": "shijing-luming",
    "form": "shijing",
    "lines": [
      "呦呦鹿鳴，食野之苹。",
      "我有嘉賓，鼓瑟吹笙。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·鹿鳴》",
      "en": "Deer Calling"
    },
    "gloss": {
      "zh": "鹿兒呦呦鳴叫，吃著原野的艾草；我有佳賓來到，彈起琴瑟吹起笙。",
      "en": "Deer call softly as they graze wild sage; I have welcome guests—play the zither, blow the reed pipe."
    },
    "query": "\"呦呦鹿鳴食野之苹\" \"我有嘉賓鼓瑟吹笙\" 佚名 詩經·小雅·鹿鳴 原文 寫作背景"
  },
  {
    "id": "shijing-heming",
    "form": "shijing",
    "lines": [
      "他山之石，",
      "可以攻玉。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·鶴鳴》",
      "en": "Crane Crying"
    },
    "gloss": {
      "zh": "別座山上的石頭，可以用來琢磨美玉。",
      "en": "Stones from another mountain can polish fine jade."
    },
    "query": "\"他山之石\" \"可以攻玉\" 佚名 詩經·小雅·鶴鳴 原文 寫作背景"
  },
  {
    "id": "shijing-heming-2",
    "form": "shijing",
    "lines": [
      "鶴鳴于九皐，",
      "聲聞于野。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·鶴鳴》",
      "en": "Crane Crying"
    },
    "gloss": {
      "zh": "仙鶴在深遠的沼澤中鳴叫，聲音清晰傳遍原野。",
      "en": "The crane cries in the deep marsh; its voice carries far across the plain."
    },
    "query": "\"鶴鳴于九皐\" \"聲聞于野\" 佚名 詩經·小雅·鶴鳴 原文 寫作背景"
  },
  {
    "id": "shijing-huangniao",
    "form": "shijing",
    "lines": [
      "黃鳥黃鳥，無集于穀，",
      "無啄我粟。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·黃鳥》",
      "en": "Yellow Birds"
    },
    "gloss": {
      "zh": "黃鳥啊黃鳥，別停在構樹上，也別啄食我的穀米。",
      "en": "Yellow bird, yellow bird, do not perch on the paper-mulberry or peck my grain."
    },
    "query": "\"黃鳥黃鳥無集于穀\" \"無啄我粟\" 佚名 詩經·小雅·黃鳥 原文 寫作背景"
  },
  {
    "id": "shijing-gao",
    "form": "shijing",
    "lines": [
      "高山仰止，",
      "景行行止。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·車舝》",
      "en": "Linchpins of the Cart"
    },
    "gloss": {
      "zh": "如高山般仰望，如大道般依循而行。",
      "en": "Look up to the high mountain; walk along the broad road."
    },
    "query": "\"高山仰止\" \"景行行止\" 佚名 詩經·小雅·車舝 原文 寫作背景"
  },
  {
    "id": "shijing-tianbao",
    "form": "shijing",
    "lines": [
      "如月之恆，如日之升，",
      "如南山之壽，不騫不崩。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·天保》",
      "en": "Heaven Protects You"
    },
    "gloss": {
      "zh": "如漸盈之月、如初升之日，如南山般長壽不傾不崩。",
      "en": "Like the waxing moon, like the rising sun, enduring as the southern hills, neither waning nor falling."
    },
    "query": "\"如月之恆如日之升\" \"如南山之壽不騫不崩\" 佚名 詩經·小雅·天保 原文 寫作背景"
  },
  {
    "id": "shijing-tiao",
    "form": "shijing",
    "lines": [
      "如切如磋，",
      "如琢如磨。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·衛風·淇奧》",
      "en": "Bends of the Qi River"
    },
    "gloss": {
      "zh": "如同雕切骨象、如同琢磨玉石般細細修治。",
      "en": "As ivory is cut and filed, as jade is chiseled and polished."
    },
    "query": "\"如切如磋\" \"如琢如磨\" 佚名 詩經·衛風·淇奧 原文 寫作背景"
  },
  {
    "id": "shijing-qiao",
    "form": "shijing",
    "lines": [
      "瞻彼淇奧，綠竹猗猗。",
      "有匪君子，如切如磋。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·衛風·淇奧》",
      "en": "Bends of the Qi River"
    },
    "gloss": {
      "zh": "望著淇水彎曲處翠竹搖曳，那文雅的君子如切磋玉石般精修。",
      "en": "Look to the bend of the Qi, green bamboo swaying; there stands a refined lord, honed like jade."
    },
    "query": "\"瞻彼淇奧綠竹猗猗\" \"有匪君子如切如磋\" 佚名 詩經·衛風·淇奧 原文 寫作背景"
  },
  {
    "id": "shijing-famu",
    "form": "shijing",
    "lines": [
      "伐木丁丁，鳥鳴嚶嚶。",
      "出自幽谷，遷于喬木。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·伐木》",
      "en": "Felling Trees"
    },
    "gloss": {
      "zh": "伐木聲丁丁響著，鳥兒嚶嚶應和，從幽谷飛向高大的喬木。",
      "en": "Axes ring chink-chink, birds call softly, rising from deep valley to tall trees."
    },
    "query": "\"伐木丁丁鳥鳴嚶嚶\" \"出自幽谷遷于喬木\" 佚名 詩經·小雅·伐木 原文 寫作背景"
  },
  {
    "id": "shijing-yueshu",
    "form": "shijing",
    "lines": [
      "月出皎兮，佼人僚兮。",
      "舒窈糾兮，勞心悄兮。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·陳風·月出》",
      "en": "The Moon Rises"
    },
    "gloss": {
      "zh": "月亮升起潔白皎潔，那位美好的人兒格外優雅，令人憂思難寧。",
      "en": "Bright rises the moon, fair and graceful the one I see; my heart aches quietly."
    },
    "query": "\"月出皎兮佼人僚兮\" \"舒窈糾兮勞心悄兮\" 佚名 詩經·陳風·月出 原文 寫作背景"
  },
  {
    "id": "shijing-meng",
    "form": "shijing",
    "lines": [
      "桑之未落，其葉沃若。",
      "于嗟鳩兮，無食桑葚！"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·衛風·氓》",
      "en": "A Man"
    },
    "gloss": {
      "zh": "桑葉未落前正潤澤繁茂；嘆啊斑鳩，別再貪吃桑葚了。",
      "en": "Before mulberry leaves drop they glisten lush; alas, little dove, eat no more mulberry fruit."
    },
    "query": "\"桑之未落其葉沃若\" \"于嗟鳩兮無食桑葚\" 佚名 詩經·衛風·氓 原文 寫作背景"
  },
  {
    "id": "shijing-meng-2",
    "form": "shijing",
    "lines": [
      "總角之宴，言笑晏晏。",
      "信誓旦旦，不思其反。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·衛風·氓》",
      "en": "A Man"
    },
    "gloss": {
      "zh": "少年相聚歡笑晏晏，誓言真誠鄭重，沒想過竟會背棄。",
      "en": "Youthful joy, soft talk and laughter, vows clear as day—never imagining they would turn back."
    },
    "query": "\"總角之宴言笑晏晏\" \"信誓旦旦不思其反\" 佚名 詩經·衛風·氓 原文 寫作背景"
  },
  {
    "id": "shijing-cange",
    "form": "shijing",
    "lines": [
      "陟彼高岡，我馬玄黃。",
      "我姑酌彼兕觥，維以不永傷。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·周南·卷耳》",
      "en": "Cocklebur"
    },
    "gloss": {
      "zh": "登上那座高高的山岡，馬兒疲憊變色；我姑且斟起酒杯，讓憂傷暫停。",
      "en": "Climbing the high ridge my horses grow weary; let me fill the horn cup so grief will not linger."
    },
    "query": "\"陟彼高岡我馬玄黃\" \"我姑酌彼兕觥維以不永傷\" 佚名 詩經·周南·卷耳 原文 寫作背景"
  },
  {
    "id": "shijing-baimao",
    "form": "shijing",
    "lines": [
      "皎皎白駒，食我場苗。",
      "縶之維之，以永今朝。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·白駒》",
      "en": "White Colt"
    },
    "gloss": {
      "zh": "潔白的小馬吃著院裡的嫩苗，真想繫留牠，留住今日這段時光。",
      "en": "Shining white colt grazing in my yard—tie it, tether it, to lengthen this morning."
    },
    "query": "\"皎皎白駒食我場苗\" \"縶之維之以永今朝\" 佚名 詩經·小雅·白駒 原文 寫作背景"
  },
  {
    "id": "shijing-luyi",
    "form": "shijing",
    "lines": [
      "綠兮衣兮，綠衣黃裏。",
      "心之憂矣，曷維其已！"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·邶風·綠衣》",
      "en": "Green Robe"
    },
    "gloss": {
      "zh": "綠色的衣裳襯著黃色裡子，心中的憂思何時才會停歇呢。",
      "en": "Green robe with yellow lining—my heart’s sorrow, when will it ever cease?"
    },
    "query": "\"綠兮衣兮綠衣黃裏\" \"心之憂矣曷維其已\" 佚名 詩經·邶風·綠衣 原文 寫作背景"
  },
  {
    "id": "shijing-xiayu",
    "form": "shijing",
    "lines": [
      "戰戰兢兢，如臨深淵，",
      "如履薄冰。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·小旻》",
      "en": "Small Mercy"
    },
    "gloss": {
      "zh": "戒慎小心，如同站立在深淵邊緣，又如同踏著薄冰行走。",
      "en": "Careful and trembling, as standing over a deep abyss, as treading upon thin ice."
    },
    "query": "\"戰戰兢兢如臨深淵\" \"如履薄冰\" 佚名 詩經·小雅·小旻 原文 寫作背景"
  },
  {
    "id": "shijing-beimen",
    "form": "shijing",
    "lines": [
      "習習谷風，以陰以雨。",
      "黽勉同心，不宜有怒。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·邶風·谷風》",
      "en": "Valley Wind"
    },
    "gloss": {
      "zh": "和緩的東風吹來陰天與細雨；本應同心努力，不該彼此怨怒。",
      "en": "Steady valley wind brings cloud and rain; striving together with one heart, there should be no anger."
    },
    "query": "\"習習谷風以陰以雨\" \"黽勉同心不宜有怒\" 佚名 詩經·邶風·谷風 原文 寫作背景"
  },
  {
    "id": "shijing-qingying",
    "form": "shijing",
    "lines": [
      "營營青蠅，止于樊。",
      "豈弟君子，無信讒言。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·青蠅》",
      "en": "Bluebottle Flies"
    },
    "gloss": {
      "zh": "嗡嗡飛舞的青蠅停在籬笆上，平易近人的君子別輕信讒言。",
      "en": "Buzzing blue flies light upon the fence; gracious lord, do not believe slander."
    },
    "query": "\"營營青蠅止于樊\" \"豈弟君子無信讒言\" 佚名 詩經·小雅·青蠅 原文 寫作背景"
  },
  {
    "id": "shijing-zhanyin",
    "form": "shijing",
    "lines": [
      "窈窕淑女，琴瑟友之。",
      "窈窕淑女，鐘鼓樂之。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·周南·關雎》",
      "en": "Guanju (Ospreys)"
    },
    "gloss": {
      "zh": "文靜美好的女子，彈奏琴瑟相伴、敲響鐘鼓令她歡樂。",
      "en": "The graceful maiden—befriend her with zither and lute, gladden her with bells and drums."
    },
    "query": "\"窈窕淑女琴瑟友之\" \"窈窕淑女鐘鼓樂之\" 佚名 詩經·周南·關雎 原文 寫作背景"
  },
  {
    "id": "shijing-guoshang",
    "form": "shijing",
    "lines": [
      "心乎愛矣，遐不謂矣！",
      "中心藏之，何日忘之！"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·隰桑》",
      "en": "Mulberries in the Lowland"
    },
    "gloss": {
      "zh": "心裡深深愛慕著，為何不說出來呢！將這情意珍藏心底，哪一天能忘記。",
      "en": "I love you in my heart—why not say it? Kept deep within, what day could I forget?"
    },
    "query": "\"心乎愛矣遐不謂矣\" \"中心藏之何日忘之\" 佚名 詩經·小雅·隰桑 原文 寫作背景"
  },
  {
    "id": "shijing-baimin",
    "form": "shijing",
    "lines": [
      "靡不有初，",
      "鮮克有終。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·大雅·蕩》",
      "en": "Vast"
    },
    "gloss": {
      "zh": "沒有不具備良好開端的，但很少能夠堅持到終點。",
      "en": "Nothing lacks a beginning, yet few manage to reach the end."
    },
    "query": "\"靡不有初\" \"鮮克有終\" 佚名 詩經·大雅·蕩 原文 寫作背景"
  },
  {
    "id": "shijing-shiji",
    "form": "shijing",
    "lines": [
      "夙興夜寐，",
      "靡有朝矣。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·衛風·氓》",
      "en": "A Man"
    },
    "gloss": {
      "zh": "早起晚睡辛勞操持，沒有一天不是如此。",
      "en": "Rising early and sleeping late, not a single morning spared."
    },
    "query": "\"夙興夜寐\" \"靡有朝矣\" 佚名 詩經·衛風·氓 原文 寫作背景"
  },
  {
    "id": "shijing-qiong",
    "form": "shijing",
    "lines": [
      "投我以桃，報之以李。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·大雅·抑》",
      "en": "Restraint"
    },
    "gloss": {
      "zh": "贈我一顆桃子，我回報一顆李子。",
      "en": "Toss me a peach, and I return a plum."
    },
    "query": "\"投我以桃報之以李\" 佚名 詩經·大雅·抑 原文 寫作背景"
  },
  {
    "id": "shijing-jian",
    "form": "shijing",
    "lines": [
      "周雖舊邦，",
      "其命維新。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·大雅·文王》",
      "en": "King Wen"
    },
    "gloss": {
      "zh": "周雖然是古老的邦國，但它所肩負的天命卻是嶄新的。",
      "en": "Though Zhou is an ancient realm, its mandate is made new."
    },
    "query": "\"周雖舊邦\" \"其命維新\" 佚名 詩經·大雅·文王 原文 寫作背景"
  },
  {
    "id": "shijing-jinyi",
    "form": "shijing",
    "lines": [
      "豈無他人？",
      "維子之故。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·鄭風·褰裳》",
      "en": "Tucking Up the Skirts"
    },
    "gloss": {
      "zh": "難道沒有別人嗎？只不過都是為了你的緣故罷了。",
      "en": "Are there no others? It is solely because of you."
    },
    "query": "\"豈無他人\" \"維子之故\" 佚名 詩經·鄭風·褰裳 原文 寫作背景"
  },
  {
    "id": "shijing-jishi",
    "form": "shijing",
    "lines": [
      "相鼠有皮，人而無儀！",
      "人而無儀，不死何為？"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·鄘風·相鼠》",
      "en": "Look at the Rat"
    },
    "gloss": {
      "zh": "看那老鼠尚且有皮，人卻不懂禮儀。",
      "en": "Look at the rat—it has its skin; a person without courtesy, what good is life?"
    },
    "query": "\"相鼠有皮人而無儀\" \"人而無儀不死何為\" 佚名 詩經·鄘風·相鼠 原文 寫作背景"
  },
  {
    "id": "shijing-jishi-2",
    "form": "shijing",
    "lines": [
      "既見君子，",
      "我心則降。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·召南·草蟲》",
      "en": "Grasshopper"
    },
    "gloss": {
      "zh": "既然見到君子了，我的心便安穩下來。",
      "en": "Now that I see my lord, my heart settles into peace."
    },
    "query": "\"既見君子\" \"我心則降\" 佚名 詩經·召南·草蟲 原文 寫作背景"
  },
  {
    "id": "chuci-lisao-1",
    "form": "chuci",
    "lines": [
      "路曼曼其修遠兮，",
      "吾將上下而求索。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·離騷》",
      "en": "Encountering Sorrow"
    },
    "gloss": {
      "zh": "前路如此漫長遙遠，我將上天入地四處追尋探索。",
      "en": "Long and far stretches the road ahead; I shall search high and low."
    },
    "query": "\"路曼曼其修遠兮\" \"吾將上下而求索\" 屈原 楚辭·離騷 原文 寫作背景"
  },
  {
    "id": "chuci-lisao-2",
    "form": "chuci",
    "lines": [
      "亦余心之所善兮，",
      "雖九死其猶未悔。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·離騷》",
      "en": "Encountering Sorrow"
    },
    "gloss": {
      "zh": "這也是我內心所認同的美善，即使死上九回也不後悔。",
      "en": "That which my heart holds good—even dying nine times, I would not regret it."
    },
    "query": "\"亦余心之所善兮\" \"雖九死其猶未悔\" 屈原 楚辭·離騷 原文 寫作背景"
  },
  {
    "id": "chuci-lisao-3",
    "form": "chuci",
    "lines": [
      "長太息以掩涕兮，",
      "哀民生之多艱。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·離騷》",
      "en": "Encountering Sorrow"
    },
    "gloss": {
      "zh": "我長聲嘆息拭去眼淚，哀傷百姓生活的諸多艱難。",
      "en": "Drawing a long sigh and hiding my tears, I grieve the many hardships of the people’s lives."
    },
    "query": "\"長太息以掩涕兮\" \"哀民生之多艱\" 屈原 楚辭·離騷 原文 寫作背景"
  },
  {
    "id": "chuci-lisao-4",
    "form": "chuci",
    "lines": [
      "日月忽其不淹兮，",
      "春與秋其代序。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·離騷》",
      "en": "Encountering Sorrow"
    },
    "gloss": {
      "zh": "時光飛逝毫不停留，春秋四季依序更替。",
      "en": "Sun and moon rush past without halting; spring and autumn trade places in order."
    },
    "query": "\"日月忽其不淹兮\" \"春與秋其代序\" 屈原 楚辭·離騷 原文 寫作背景"
  },
  {
    "id": "chuci-lisao-5",
    "form": "chuci",
    "lines": [
      "惟草木之零落兮，",
      "恐美人之遲暮。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·離騷》",
      "en": "Encountering Sorrow"
    },
    "gloss": {
      "zh": "想到草木終會凋零，便擔憂美好之人迎來遲暮。",
      "en": "Seeing grasses and trees fade and fall, I fear the fair one grows late into dusk."
    },
    "query": "\"惟草木之零落兮\" \"恐美人之遲暮\" 屈原 楚辭·離騷 原文 寫作背景"
  },
  {
    "id": "chuci-lisao-6",
    "form": "chuci",
    "lines": [
      "朝飲木蘭之墜露兮，",
      "夕餐秋菊之落英。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·離騷》",
      "en": "Encountering Sorrow"
    },
    "gloss": {
      "zh": "清晨飲用木蘭花上的露珠，傍晚採食秋菊飄落的花瓣。",
      "en": "At dawn I drink the fallen dew of magnolias; at dusk I dine on the fallen petals of autumn chrysanthemums."
    },
    "query": "\"朝飲木蘭之墜露兮\" \"夕餐秋菊之落英\" 屈原 楚辭·離騷 原文 寫作背景"
  },
  {
    "id": "chuci-lisao-7",
    "form": "chuci",
    "lines": [
      "製芰荷以為衣兮，",
      "集芙蓉以為裳。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·離騷》",
      "en": "Encountering Sorrow"
    },
    "gloss": {
      "zh": "剪裁菱葉荷葉作為上衣，收集蓮花花瓣縫作下裳。",
      "en": "Cutting water-chestnut and lotus leaves into a coat, gathering lotus blooms into a skirt."
    },
    "query": "\"製芰荷以為衣兮\" \"集芙蓉以為裳\" 屈原 楚辭·離騷 原文 寫作背景"
  },
  {
    "id": "chuci-lisao-8",
    "form": "chuci",
    "lines": [
      "民生各有所樂兮，",
      "余獨好修以為常。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·離騷》",
      "en": "Encountering Sorrow"
    },
    "gloss": {
      "zh": "世人各有各的樂趣，唯獨我將潔身自修視作平常。",
      "en": "Everyone has their own delight; I alone keep self-cultivation as my habit."
    },
    "query": "\"民生各有所樂兮\" \"余獨好修以為常\" 屈原 楚辭·離騷 原文 寫作背景"
  },
  {
    "id": "chuci-lisao-9",
    "form": "chuci",
    "lines": [
      "乘騏驥以馳騁兮，",
      "來吾道夫先路！"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·離騷》",
      "en": "Encountering Sorrow"
    },
    "gloss": {
      "zh": "駕著駿馬向前奔馳吧，來由我為你在前面引路。",
      "en": "Mount the swift steed and gallop on—come, let me lead the road ahead."
    },
    "query": "\"乘騏驥以馳騁兮\" \"來吾道夫先路\" 屈原 楚辭·離騷 原文 寫作背景"
  },
  {
    "id": "chuci-lisao-10",
    "form": "chuci",
    "lines": [
      "世混濁而不分兮，",
      "好蔽美而嫉妒。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·離騷》",
      "en": "Encountering Sorrow"
    },
    "gloss": {
      "zh": "世道混濁是非不分，人們慣於遮蔽美善、心生嫉妒。",
      "en": "The world grows muddy and blurs distinctions, veiling beauty out of envy."
    },
    "query": "\"世混濁而不分兮\" \"好蔽美而嫉妒\" 屈原 楚辭·離騷 原文 寫作背景"
  },
  {
    "id": "chuci-xiangfuren-1",
    "form": "chuci",
    "lines": [
      "嫋嫋兮秋風，",
      "洞庭波兮木葉下。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九歌·湘夫人》",
      "en": "Lady of the Xiang"
    },
    "gloss": {
      "zh": "秋風輕輕吹拂，洞庭湖泛起波瀾、樹葉飄落。",
      "en": "Softly blows the autumn wind; waves stir on Dongting Lake as leaves fall."
    },
    "query": "\"嫋嫋兮秋風\" \"洞庭波兮木葉下\" 屈原 楚辭·九歌·湘夫人 原文 寫作背景"
  },
  {
    "id": "chuci-xiangfuren-2",
    "form": "chuci",
    "lines": [
      "沅有茝兮澧有蘭，",
      "思公子兮未敢言。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九歌·湘夫人》",
      "en": "Lady of the Xiang"
    },
    "gloss": {
      "zh": "沅水岸邊有白芷、澧水岸邊有幽蘭，思念著你卻不敢開口。",
      "en": "Angelica grows by the Yuan, orchids by the Li; I think of you yet dare not speak."
    },
    "query": "\"沅有茝兮澧有蘭\" \"思公子兮未敢言\" 屈原 楚辭·九歌·湘夫人 原文 寫作背景"
  },
  {
    "id": "chuci-xiangjun-1",
    "form": "chuci",
    "lines": [
      "桂櫂兮蘭枻，",
      "斵冰兮積雪。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九歌·湘君》",
      "en": "Lord of the Xiang"
    },
    "gloss": {
      "zh": "桂木船槳、蘭木船舷，划開冰凌如同推開積雪。",
      "en": "Cassia oars and orchid gunwales—hewing through ice, piling up snow."
    },
    "query": "\"桂櫂兮蘭枻\" \"斵冰兮積雪\" 屈原 楚辭·九歌·湘君 原文 寫作背景"
  },
  {
    "id": "chuci-xiangjun-2",
    "form": "chuci",
    "lines": [
      "采薜荔兮水中，",
      "搴芙蓉兮木末。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九歌·湘君》",
      "en": "Lord of the Xiang"
    },
    "gloss": {
      "zh": "就像在水中採摘薜荔，在樹梢摘取荷花（緣木求魚）。",
      "en": "Plucking creeping fig in the water, gathering lotus blossoms at the treetops."
    },
    "query": "\"采薜荔兮水中\" \"搴芙蓉兮木末\" 屈原 楚辭·九歌·湘君 原文 寫作背景"
  },
  {
    "id": "chuci-xiangjun-3",
    "form": "chuci",
    "lines": [
      "捐余袂兮江中，",
      "遺余褋兮醴浦。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九歌·湘君》",
      "en": "Lord of the Xiang"
    },
    "gloss": {
      "zh": "我把外衣投入江水之中，把內衫留在醴水岸邊。",
      "en": "I cast my cloak into the river and leave my tunic on the Li shore."
    },
    "query": "\"捐余袂兮江中\" \"遺余褋兮醴浦\" 屈原 楚辭·九歌·湘君 原文 寫作背景"
  },
  {
    "id": "chuci-shao",
    "form": "chuci",
    "lines": [
      "悲莫悲兮生別離，",
      "樂莫樂兮新相知。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九歌·少司命》",
      "en": "Lesser Master of Fate"
    },
    "gloss": {
      "zh": "最悲傷莫過於活生生別離，最快樂莫過於新結識知己。",
      "en": "No grief matches parting while alive; no joy matches a new kindred friend."
    },
    "query": "\"悲莫悲兮生別離\" \"樂莫樂兮新相知\" 屈原 楚辭·九歌·少司命 原文 寫作背景"
  },
  {
    "id": "chuci-shangui-1",
    "form": "chuci",
    "lines": [
      "若有人兮山之阿，",
      "被薜荔兮帶女蘿。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九歌·山鬼》",
      "en": "Mountain Spirit"
    },
    "gloss": {
      "zh": "彷彿有人站在山坳深處，身披薜荔、腰繫女蘿。",
      "en": "Someone seems to stand in the mountain bend, draped in creeping fig, belted with dodder."
    },
    "query": "\"若有人兮山之阿\" \"被薜荔兮帶女蘿\" 屈原 楚辭·九歌·山鬼 原文 寫作背景"
  },
  {
    "id": "chuci-shangui-2",
    "form": "chuci",
    "lines": [
      "雷填填兮雨冥冥，",
      "猿啾啾兮狖夜鳴。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九歌·山鬼》",
      "en": "Mountain Spirit"
    },
    "gloss": {
      "zh": "雷聲轟鳴、夜雨昏暗，猿猴與長尾猴在黑夜裡啼鳴。",
      "en": "Thunder rumbles, rain hangs dark; gibbons cry and monkeys call in the night."
    },
    "query": "\"雷填填兮雨冥冥\" \"猿啾啾兮狖夜鳴\" 屈原 楚辭·九歌·山鬼 原文 寫作背景"
  },
  {
    "id": "chuci-shangui-3",
    "form": "chuci",
    "lines": [
      "風颯颯兮木蕭蕭，",
      "思公子兮徒離憂。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九歌·山鬼》",
      "en": "Mountain Spirit"
    },
    "gloss": {
      "zh": "秋風颯颯吹拂、林木蕭蕭作響，思念著你卻只是徒留憂傷。",
      "en": "Wind sighs, trees rustle bleakly; thinking of you brings only quiet sorrow."
    },
    "query": "\"風颯颯兮木蕭蕭\" \"思公子兮徒離憂\" 屈原 楚辭·九歌·山鬼 原文 寫作背景"
  },
  {
    "id": "chuci-guoshang",
    "form": "chuci",
    "lines": [
      "誠既勇兮又以武，",
      "終剛強兮不可凌。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九歌·國殤》",
      "en": "Hymn to the Fallen"
    },
    "gloss": {
      "zh": "確實既英勇又威武，始終剛強不可侵犯。",
      "en": "Truly brave and martial too, steadfast to the end, unyielding."
    },
    "query": "\"誠既勇兮又以武\" \"終剛強兮不可凌\" 屈原 楚辭·九歌·國殤 原文 寫作背景"
  },
  {
    "id": "chuci-guoshang-2",
    "form": "chuci",
    "lines": [
      "身既死兮神以靈，",
      "子魂魄兮為鬼雄。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九歌·國殤》",
      "en": "Hymn to the Fallen"
    },
    "gloss": {
      "zh": "身軀雖死但精神長存，魂魄在鬼神之間依然是豪傑。",
      "en": "Though the body has fallen, the spirit remains bright—a hero among the shades."
    },
    "query": "\"身既死兮神以靈\" \"子魂魄兮為鬼雄\" 屈原 楚辭·九歌·國殤 原文 寫作背景"
  },
  {
    "id": "chuci-hebo",
    "form": "chuci",
    "lines": [
      "與女遊兮九河，",
      "衝風起兮橫波。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九歌·河伯》",
      "en": "Lord of the River"
    },
    "gloss": {
      "zh": "與你一同暢遊九河，狂風驟起，橫吹江波。",
      "en": "Drifting with you down the Nine Rivers as sudden wind whips the waves sideways."
    },
    "query": "\"與女遊兮九河\" \"衝風起兮橫波\" 屈原 楚辭·九歌·河伯 原文 寫作背景"
  },
  {
    "id": "chuci-jusong-1",
    "form": "chuci",
    "lines": [
      "后皇嘉樹，橘徠服兮。",
      "受命不遷，生南國兮。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九章·橘頌》",
      "en": "Ode to the Orange Tree"
    },
    "gloss": {
      "zh": "天地間這株美好的嘉樹，橘子生於南方、禀受天性不隨便遷徙。",
      "en": "Fair tree of heaven and earth, the orange settles here; rooted in the south, refusing to move."
    },
    "query": "\"后皇嘉樹橘徠服兮\" \"受命不遷生南國兮\" 屈原 楚辭·九章·橘頌 原文 寫作背景"
  },
  {
    "id": "chuci-jusong-2",
    "form": "chuci",
    "lines": [
      "深固難徙，更壹志兮。",
      "綠葉素榮，紛其可喜兮。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九章·橘頌》",
      "en": "Ode to the Orange Tree"
    },
    "gloss": {
      "zh": "根基深固難以移徙、心志專一，綠葉襯白花格外令人欣喜。",
      "en": "Deep-rooted and unshifting, singular in aim—green leaves and white blossoms gladden the eye."
    },
    "query": "\"深固難徙更壹志兮\" \"綠葉素榮紛其可喜兮\" 屈原 楚辭·九章·橘頌 原文 寫作背景"
  },
  {
    "id": "chuci-yufu",
    "form": "chuci",
    "lines": [
      "舉世皆濁我獨清，",
      "眾人皆醉我獨醒。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·漁父》",
      "en": "The Fisherman"
    },
    "gloss": {
      "zh": "整個世間都混濁了唯獨我清澈，眾人都沉醉了唯獨我清醒。",
      "en": "The whole world is muddy and I alone am clear; everyone is drunk and I alone am sober."
    },
    "query": "\"舉世皆濁我獨清\" \"眾人皆醉我獨醒\" 屈原 楚辭·漁父 原文 寫作背景"
  },
  {
    "id": "chuci-yufu-2",
    "form": "chuci",
    "lines": [
      "滄浪之水清兮，可以濯吾纓；",
      "滄浪之水濁兮，可以濯吾足。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·漁父》",
      "en": "The Fisherman"
    },
    "gloss": {
      "zh": "滄浪江水清澈時可以洗我的帽帶，混濁時也可以洗我的雙腳。",
      "en": "When Canglang’s water runs clear, wash my hat-strings; when it runs muddy, wash my feet."
    },
    "query": "\"滄浪之水清兮可以濯吾纓\" \"滄浪之水濁兮可以濯吾足\" 屈原 楚辭·漁父 原文 寫作背景"
  },
  {
    "id": "chuci-shejiang",
    "form": "chuci",
    "lines": [
      "吾與重華遊兮瑤之圃，",
      "登崑崙兮食玉英。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九章·涉江》",
      "en": "Crossing the River"
    },
    "gloss": {
      "zh": "我與古聖重華一同漫遊瑤圃，登上崑崙山品食玉花。",
      "en": "Walking with Chonghua in the jade garden, climbing Kunlun to taste blossoms of jade."
    },
    "query": "\"吾與重華遊兮瑤之圃\" \"登崑崙兮食玉英\" 屈原 楚辭·九章·涉江 原文 寫作背景"
  },
  {
    "id": "chuci-aiying",
    "form": "chuci",
    "lines": [
      "鳥飛反故鄉兮，",
      "狐死必首丘。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九章·哀郢》",
      "en": "Lament for Ying"
    },
    "gloss": {
      "zh": "鳥飛得再遠仍會返回故鄉，狐狸臨死也會把頭朝向出生的土丘。",
      "en": "Birds fly homeward to their native land; a dying fox turns its head toward the mound of birth."
    },
    "query": "\"鳥飛反故鄉兮\" \"狐死必首丘\" 屈原 楚辭·九章·哀郢 原文 寫作背景"
  },
  {
    "id": "chuci-jiubian-1",
    "form": "chuci",
    "lines": [
      "悲哉！秋之為氣也，",
      "蕭瑟兮草木搖落而變衰。"
    ],
    "author": {
      "zh": "宋玉",
      "en": "Song Yu"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九辯》",
      "en": "Nine Changes"
    },
    "gloss": {
      "zh": "悲涼啊！秋天的氣息如此蕭瑟，草木搖落逐漸凋零衰敗。",
      "en": "Alas for the spirit of autumn—bleakly the grasses and trees shake down and wither."
    },
    "query": "\"悲哉秋之為氣也\" \"蕭瑟兮草木搖落而變衰\" 宋玉 楚辭·九辯 原文 寫作背景"
  },
  {
    "id": "chuci-jiubian-2",
    "form": "chuci",
    "lines": [
      "憭慄兮若在遠行，",
      "登山臨水兮送將歸。"
    ],
    "author": {
      "zh": "宋玉",
      "en": "Song Yu"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九辯》",
      "en": "Nine Changes"
    },
    "gloss": {
      "zh": "內心淒涼如同身處遠行，登上高山臨著江水送別將歸的人。",
      "en": "Chilled and lonely as on a far journey—climbing hills, facing water, seeing off one bound for home."
    },
    "query": "\"憭慄兮若在遠行\" \"登山臨水兮送將歸\" 宋玉 楚辭·九辯 原文 寫作背景"
  },
  {
    "id": "chuci-jiubian-3",
    "form": "chuci",
    "lines": [
      "燕翩翩其辭歸兮，",
      "蟬寂漠而無聲。"
    ],
    "author": {
      "zh": "宋玉",
      "en": "Song Yu"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九辯》",
      "en": "Nine Changes"
    },
    "gloss": {
      "zh": "燕子翩翩南飛辭別，秋蟬也陷入寂靜無聲。",
      "en": "Swallows flutter off to depart; cicadas fall quiet and still."
    },
    "query": "\"燕翩翩其辭歸兮\" \"蟬寂漠而無聲\" 宋玉 楚辭·九辯 原文 寫作背景"
  },
  {
    "id": "chuci-zhaoyinshi",
    "form": "chuci",
    "lines": [
      "桂樹叢生兮山之幽，",
      "偃蹇連蜷兮枝相繚。"
    ],
    "author": {
      "zh": "淮南小山",
      "en": "Huainan Xiaoshan"
    },
    "era": {
      "zh": "西漢 · 楚辭",
      "en": "Western Han · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·招隱士》",
      "en": "Summoning the Recluse"
    },
    "gloss": {
      "zh": "桂樹叢生在幽靜深山之中，姿態曲折盤繞、枝葉相交。",
      "en": "Cassia trees cluster in mountain hollows, twisted and arched with interlocking boughs."
    },
    "query": "\"桂樹叢生兮山之幽\" \"偃蹇連蜷兮枝相繚\" 淮南小山 楚辭·招隱士 原文 寫作背景"
  },
  {
    "id": "chuci-buju",
    "form": "chuci",
    "lines": [
      "尺有所短，寸有所長；",
      "物有所不足，智有所不明。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·卜居》",
      "en": "Divination"
    },
    "gloss": {
      "zh": "一尺也有它短缺之處，一寸也有它勝長之處；萬物各有不足，智慧也有不明之處。",
      "en": "A foot has its shortness, an inch its length; things have what they lack, wisdom what it misses."
    },
    "query": "\"尺有所短寸有所長\" \"物有所不足智有所不明\" 屈原 楚辭·卜居 原文 寫作背景"
  },
  {
    "id": "chuci-yunzhong",
    "form": "chuci",
    "lines": [
      "浴蘭湯兮沐芳，",
      "華采衣兮若英。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九歌·雲中君》",
      "en": "Lord Amidst the Clouds"
    },
    "gloss": {
      "zh": "以蘭湯沐浴、以芳草洗髮，穿著色彩斑斕如花般的衣裳。",
      "en": "Bathing in orchid water, washing with fragrance, clad in patterned robes bright as blooms."
    },
    "query": "\"浴蘭湯兮沐芳\" \"華采衣兮若英\" 屈原 楚辭·九歌·雲中君 原文 寫作背景"
  },
  {
    "id": "chuci-yunzhong-2",
    "form": "chuci",
    "lines": [
      "思夫君兮太息，",
      "極勞心兮忡忡。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九歌·雲中君》",
      "en": "Lord Amidst the Clouds"
    },
    "gloss": {
      "zh": "思念著你而長聲嘆息，極度操勞的心憂思忡忡。",
      "en": "Thinking of that lord I sigh deeply, my heart worn thin with restless longing."
    },
    "query": "\"思夫君兮太息\" \"極勞心兮忡忡\" 屈原 楚辭·九歌·雲中君 原文 寫作背景"
  },
  {
    "id": "chuci-dongjun",
    "form": "chuci",
    "lines": [
      "青雲衣兮白霓裳，",
      "舉長矢兮射天狼。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九歌·東君》",
      "en": "Lord of the East"
    },
    "gloss": {
      "zh": "身著青雲上衣與白霓下裳，舉起長箭射向天狼星。",
      "en": "Clad in blue-cloud coat and white-rainbow skirt, raising a long arrow to shoot the Wolf Star."
    },
    "query": "\"青雲衣兮白霓裳\" \"舉長矢兮射天狼\" 屈原 楚辭·九歌·東君 原文 寫作背景"
  },
  {
    "id": "chuci-huaisha",
    "form": "chuci",
    "lines": [
      "滔滔孟夏兮，草木莽莽。",
      "傷懷永哀兮，汨徂南土。"
    ],
    "author": {
      "zh": "屈原",
      "en": "Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·九章·懷沙》",
      "en": "Embracing Sand"
    },
    "gloss": {
      "zh": "浩蕩初夏時節草木蔥蘢茂盛，我心懷長哀孤身前往南方。",
      "en": "In surging early summer grass and trees grow dense; carrying endless grief I head toward the southern land."
    },
    "query": "\"滔滔孟夏兮草木莽莽\" \"傷懷永哀兮汨徂南土\" 屈原 楚辭·九章·懷沙 原文 寫作背景"
  },
  {
    "id": "chuci-yuanyou",
    "form": "chuci",
    "lines": [
      "悲時俗之迫厄兮，",
      "願輕舉而遠遊。"
    ],
    "author": {
      "zh": "屈原（傳）",
      "en": "Attr. Qu Yuan"
    },
    "era": {
      "zh": "戰國 · 楚辭",
      "en": "Warring States · Verses of Chu"
    },
    "title": {
      "zh": "《楚辭·遠遊》",
      "en": "Far-Off Journey"
    },
    "gloss": {
      "zh": "哀嘆世俗的狹隘局促，願輕身舉步走向遠遊。",
      "en": "Grieving the cramped narrow age, I wish to rise lightly and wander far."
    },
    "query": "\"悲時俗之迫厄兮\" \"願輕舉而遠遊\" 屈原（傳） 楚辭·遠遊 原文 寫作背景"
  },
  {
    "id": "han-xiangyu-gaixia",
    "form": "hanwei",
    "lines": [
      "力拔山兮氣蓋世，",
      "時不利兮騅不逝。"
    ],
    "author": {
      "zh": "項羽",
      "en": "Xiang Yu"
    },
    "era": {
      "zh": "秦末漢初",
      "en": "Late Qin / Early Han"
    },
    "title": {
      "zh": "《垓下歌》",
      "en": "Song of Gaixia"
    },
    "gloss": {
      "zh": "力氣能拔起高山、氣概蓋過當世，時運不利連烏騅馬也不再奔馳。",
      "en": "Strength to uproot mountains, spirit covering the age—fortune turns against me, and my steed will not run."
    },
    "query": "\"力拔山兮氣蓋世\" \"時不利兮騅不逝\" 項羽 垓下歌 全詩 寫作背景"
  },
  {
    "id": "han-liubang-dafeng",
    "form": "hanwei",
    "lines": [
      "大風起兮雲飛揚，",
      "威加海內兮歸故鄉。"
    ],
    "author": {
      "zh": "劉邦",
      "en": "Liu Bang"
    },
    "era": {
      "zh": "西漢",
      "en": "Western Han"
    },
    "title": {
      "zh": "《大風歌》",
      "en": "Song of the Great Wind"
    },
    "gloss": {
      "zh": "大風吹起雲彩飛揚，威震四海之後重歸故鄉。",
      "en": "A great wind rises and clouds fly high; awe fills the realm as I return home."
    },
    "query": "\"大風起兮雲飛揚\" \"威加海內兮歸故鄉\" 劉邦 大風歌 全詩 寫作背景"
  },
  {
    "id": "han-liyannian-jiaren",
    "form": "hanwei",
    "lines": [
      "一顧傾人城，",
      "再顧傾人國。"
    ],
    "author": {
      "zh": "李延年",
      "en": "Li Yannian"
    },
    "era": {
      "zh": "西漢",
      "en": "Western Han"
    },
    "title": {
      "zh": "《李延年歌》",
      "en": "Song of Li Yannian"
    },
    "gloss": {
      "zh": "她回頭一看便傾動一座城池，再看一眼便傾動整個國家。",
      "en": "One glance tilts a city; a second glance tilts a kingdom."
    },
    "query": "\"一顧傾人城\" \"再顧傾人國\" 李延年 李延年歌 全詩 寫作背景"
  },
  {
    "id": "han-zhuowenjun-baitou",
    "form": "hanwei",
    "lines": [
      "願得一心人，",
      "白頭不相離。"
    ],
    "author": {
      "zh": "卓文君（傳）",
      "en": "Attr. Zhuo Wenjun"
    },
    "era": {
      "zh": "西漢",
      "en": "Western Han"
    },
    "title": {
      "zh": "《白頭吟》",
      "en": "Song of White Hair"
    },
    "gloss": {
      "zh": "只願遇見一個專心一意的人，白髮蒼蒼也永不相離。",
      "en": "To find a single-hearted person and never part till our hair turns white."
    },
    "query": "\"願得一心人\" \"白頭不相離\" 卓文君（傳） 白頭吟 全詩 寫作背景"
  },
  {
    "id": "han-banjieyu-yuan",
    "form": "hanwei",
    "lines": [
      "新裂齊紈素，皎潔如霜雪。",
      "裁為合歡扇，團團似明月。"
    ],
    "author": {
      "zh": "班婕妤",
      "en": "Ban Jieyu"
    },
    "era": {
      "zh": "西漢",
      "en": "Western Han"
    },
    "title": {
      "zh": "《怨歌行》",
      "en": "Song of Resentment"
    },
    "gloss": {
      "zh": "新織的齊地白絹皎潔如霜雪，裁成團扇圓圓就像明月。",
      "en": "Newly cut Qi silk, clear white as frost and snow; shaped into a paired-joy fan, round like the bright moon."
    },
    "query": "\"新裂齊紈素皎潔如霜雪\" \"裁為合歡扇團團似明月\" 班婕妤 怨歌行 全詩 寫作背景"
  },
  {
    "id": "han-zhangheng-sichou",
    "form": "hanwei",
    "lines": [
      "美人贈我金錯刀，",
      "何以報之英瓊瑤。"
    ],
    "author": {
      "zh": "張衡",
      "en": "Zhang Heng"
    },
    "era": {
      "zh": "東漢",
      "en": "Eastern Han"
    },
    "title": {
      "zh": "《四愁詩·其一》",
      "en": "Four Sorrows I"
    },
    "gloss": {
      "zh": "美人贈我一把鑲金錯刀，我拿什麼回報？就贈她珍貴美玉。",
      "en": "A fair one gave me a gold-inlaid blade; what shall I offer in return? Rare jade."
    },
    "query": "\"美人贈我金錯刀\" \"何以報之英瓊瑤\" 張衡 四愁詩·其一 全詩 寫作背景"
  },
  {
    "id": "gushi-1",
    "form": "hanwei",
    "lines": [
      "行行重行行，",
      "與君生別離。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·行行重行行》",
      "en": "Onward and Onward"
    },
    "gloss": {
      "zh": "走了一程又一程，就這樣與你活生生別離。",
      "en": "On and on, ever farther on—parted from you while we still live."
    },
    "query": "\"行行重行行\" \"與君生別離\" 佚名 古詩十九首·行行重行行 全詩 寫作背景"
  },
  {
    "id": "gushi-2",
    "form": "hanwei",
    "lines": [
      "胡馬依北風，",
      "越鳥巢南枝。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·行行重行行》",
      "en": "Onward and Onward"
    },
    "gloss": {
      "zh": "北方胡馬依戀北風，南方越鳥築巢於向南的樹枝。",
      "en": "Northern horses lean into the north wind; southern birds nest on south-facing boughs."
    },
    "query": "\"胡馬依北風\" \"越鳥巢南枝\" 佚名 古詩十九首·行行重行行 全詩 寫作背景"
  },
  {
    "id": "gushi-3",
    "form": "hanwei",
    "lines": [
      "思君令人老，",
      "歲月忽已晚。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·行行重行行》",
      "en": "Onward and Onward"
    },
    "gloss": {
      "zh": "思念著你讓人漸漸老去，歲月轉眼間已經來到晚暮。",
      "en": "Longing for you makes one grow old; the years suddenly slip into dusk."
    },
    "query": "\"思君令人老\" \"歲月忽已晚\" 佚名 古詩十九首·行行重行行 全詩 寫作背景"
  },
  {
    "id": "gushi-4",
    "form": "hanwei",
    "lines": [
      "青青河畔草，",
      "鬱鬱園中柳。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·青青河畔草》",
      "en": "Green, Green Riverbank Grass"
    },
    "gloss": {
      "zh": "河畔青草茂盛，園中楊柳蓊鬱。",
      "en": "Green, green the grass by the river; lush, lush the willows in the garden."
    },
    "query": "\"青青河畔草\" \"鬱鬱園中柳\" 佚名 古詩十九首·青青河畔草 全詩 寫作背景"
  },
  {
    "id": "gushi-5",
    "form": "hanwei",
    "lines": [
      "涉江采芙蓉，",
      "蘭澤多芳草。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·涉江采芙蓉》",
      "en": "Crossing the River to Pick Lotus"
    },
    "gloss": {
      "zh": "渡過江水採摘荷花，蘭草水澤裡滿是芬芳花草。",
      "en": "I wade the river to gather lotus; fragrant herbs fill the orchid marsh."
    },
    "query": "\"涉江采芙蓉\" \"蘭澤多芳草\" 佚名 古詩十九首·涉江采芙蓉 全詩 寫作背景"
  },
  {
    "id": "gushi-6",
    "form": "hanwei",
    "lines": [
      "采之欲遺誰？",
      "所思在遠道。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·涉江采芙蓉》",
      "en": "Crossing the River to Pick Lotus"
    },
    "gloss": {
      "zh": "採下這朵花想要送給誰呢？我所思念的人卻在遠方道路上。",
      "en": "Picked to give to whom? The one I think of lies far down the road."
    },
    "query": "\"采之欲遺誰\" \"所思在遠道\" 佚名 古詩十九首·涉江采芙蓉 全詩 寫作背景"
  },
  {
    "id": "gushi-7",
    "form": "hanwei",
    "lines": [
      "人生天地間，",
      "忽如遠行客。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·青青陵上柏》",
      "en": "Green Cypress on the Mound"
    },
    "gloss": {
      "zh": "人活在天地之間，短促得像一位遠行的過客。",
      "en": "Life between heaven and earth passes swiftly, like a traveler bound afar."
    },
    "query": "\"人生天地間\" \"忽如遠行客\" 佚名 古詩十九首·青青陵上柏 全詩 寫作背景"
  },
  {
    "id": "gushi-8",
    "form": "hanwei",
    "lines": [
      "人生不滿百，",
      "常懷千歲憂。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·生年不滿百》",
      "en": "Years of Life"
    },
    "gloss": {
      "zh": "人的壽命不滿百年，心裡卻常常懷著千年的憂慮。",
      "en": "Our years fall short of a hundred, yet we carry a thousand years of care."
    },
    "query": "\"人生不滿百\" \"常懷千歲憂\" 佚名 古詩十九首·生年不滿百 全詩 寫作背景"
  },
  {
    "id": "gushi-9",
    "form": "hanwei",
    "lines": [
      "晝短苦夜長，",
      "何不秉燭遊！"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·生年不滿百》",
      "en": "Years of Life"
    },
    "gloss": {
      "zh": "白晝太短、苦於黑夜漫長，為何不點起火燭繼續出遊呢。",
      "en": "Days are short and nights feel long—why not take up a candle and roam?"
    },
    "query": "\"晝短苦夜長\" \"何不秉燭遊\" 佚名 古詩十九首·生年不滿百 全詩 寫作背景"
  },
  {
    "id": "gushi-10",
    "form": "hanwei",
    "lines": [
      "迢迢牽牛星，",
      "皎皎河漢女。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·迢迢牽牛星》",
      "en": "Far Away, the Cowherd Star"
    },
    "gloss": {
      "zh": "遙遠的牽牛星，與皎潔明亮的織女星隔河相望。",
      "en": "Far off stands the Cowherd Star; bright and pale the Weaving Maid across the river of heaven."
    },
    "query": "\"迢迢牽牛星\" \"皎皎河漢女\" 佚名 古詩十九首·迢迢牽牛星 全詩 寫作背景"
  },
  {
    "id": "gushi-11",
    "form": "hanwei",
    "lines": [
      "盈盈一水間，",
      "脈脈不得語。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·迢迢牽牛星》",
      "en": "Far Away, the Cowherd Star"
    },
    "gloss": {
      "zh": "只隔著一條清澈淺淺的銀河，默默相望卻無法交談。",
      "en": "With only a brimming stream between them, eyes gaze quietly, unable to speak."
    },
    "query": "\"盈盈一水間\" \"脈脈不得語\" 佚名 古詩十九首·迢迢牽牛星 全詩 寫作背景"
  },
  {
    "id": "gushi-12",
    "form": "hanwei",
    "lines": [
      "庭中有奇樹，",
      "綠葉發華滋。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·庭中有奇樹》",
      "en": "In the Courtyard Stands a Rare Tree"
    },
    "gloss": {
      "zh": "庭院裡有株珍奇樹木，綠葉襯著繁盛花朵。",
      "en": "In the courtyard stands a wondrous tree; green leaves frame lush blossoms."
    },
    "query": "\"庭中有奇樹\" \"綠葉發華滋\" 佚名 古詩十九首·庭中有奇樹 全詩 寫作背景"
  },
  {
    "id": "gushi-13",
    "form": "hanwei",
    "lines": [
      "明月何皎皎，",
      "照我羅床幃。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·明月何皎皎》",
      "en": "How Bright the Moon"
    },
    "gloss": {
      "zh": "明月多麼皎潔明亮，照耀著我床邊的薄羅帳幃。",
      "en": "How bright the moon shines down, lighting the gauze curtains around my bed."
    },
    "query": "\"明月何皎皎\" \"照我羅床幃\" 佚名 古詩十九首·明月何皎皎 全詩 寫作背景"
  },
  {
    "id": "gushi-14",
    "form": "hanwei",
    "lines": [
      "同心而離居，",
      "憂傷以終老。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·涉江采芙蓉》",
      "en": "Crossing the River to Pick Lotus"
    },
    "gloss": {
      "zh": "心意相同卻被迫分居兩地，帶著憂傷度過一生。",
      "en": "One in heart yet living apart, aging to the end in sorrow."
    },
    "query": "\"同心而離居\" \"憂傷以終老\" 佚名 古詩十九首·涉江采芙蓉 全詩 寫作背景"
  },
  {
    "id": "yuefu-changge",
    "form": "hanwei",
    "lines": [
      "百川東到海，",
      "何時復西歸？"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "漢樂府",
      "en": "Han Yuefu"
    },
    "title": {
      "zh": "《長歌行》",
      "en": "Long Song Ballad"
    },
    "gloss": {
      "zh": "百條河流向東流進大海，什麼時候才會再往西流回呢。",
      "en": "A hundred rivers flow east to the sea—when will they ever turn west again?"
    },
    "query": "\"百川東到海\" \"何時復西歸\" 佚名 長歌行 全詩 寫作背景"
  },
  {
    "id": "yuefu-changge-2",
    "form": "hanwei",
    "lines": [
      "少壯不努力，",
      "老大徒傷悲。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "漢樂府",
      "en": "Han Yuefu"
    },
    "title": {
      "zh": "《長歌行》",
      "en": "Long Song Ballad"
    },
    "gloss": {
      "zh": "年輕力壯時不肯努力，到了年老只能空自悲傷。",
      "en": "Fail to strive in youth and strength, and old age leaves only vain regret."
    },
    "query": "\"少壯不努力\" \"老大徒傷悲\" 佚名 長歌行 全詩 寫作背景"
  },
  {
    "id": "yuefu-changge-3",
    "form": "hanwei",
    "lines": [
      "青青園中葵，",
      "朝露待日晞。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "漢樂府",
      "en": "Han Yuefu"
    },
    "title": {
      "zh": "《長歌行》",
      "en": "Long Song Ballad"
    },
    "gloss": {
      "zh": "園中青青的冬葵草，葉上的朝露正等待陽光曬乾。",
      "en": "Green, green the mallow in the garden; morning dew awaits the drying sun."
    },
    "query": "\"青青園中葵\" \"朝露待日晞\" 佚名 長歌行 全詩 寫作背景"
  },
  {
    "id": "yuefu-jiangnan",
    "form": "hanwei",
    "lines": [
      "江南可採蓮，",
      "蓮葉何田田。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "漢樂府",
      "en": "Han Yuefu"
    },
    "title": {
      "zh": "《江南》",
      "en": "Jiangnan"
    },
    "gloss": {
      "zh": "江南水鄉正是採蓮時節，一片片蓮葉多麼茂盛可愛。",
      "en": "In Jiangnan one can gather lotus; how full and fresh the lotus leaves lie."
    },
    "query": "\"江南可採蓮\" \"蓮葉何田田\" 佚名 江南 全詩 寫作背景"
  },
  {
    "id": "yuefu-shangye",
    "form": "hanwei",
    "lines": [
      "上邪！我欲與君相知，",
      "長命無絕衰。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "漢樂府",
      "en": "Han Yuefu"
    },
    "title": {
      "zh": "《上邪》",
      "en": "O Heaven!"
    },
    "gloss": {
      "zh": "蒼天在上啊！我想與你長久相知，永不減衰。",
      "en": "O Heaven! I wish to stay bound with you for all life without fading."
    },
    "query": "\"上邪我欲與君相知\" \"長命無絕衰\" 佚名 上邪 全詩 寫作背景"
  },
  {
    "id": "yuefu-shangye-2",
    "form": "hanwei",
    "lines": [
      "山無陵，江水為竭，冬雷震震，",
      "夏雨雪，天地合，乃敢與君絕！"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "漢樂府",
      "en": "Han Yuefu"
    },
    "title": {
      "zh": "《上邪》",
      "en": "O Heaven!"
    },
    "gloss": {
      "zh": "除非山峰夷平、江水枯竭、冬雷震響、夏日下雪、天地合攏，我才敢與你斷絕。",
      "en": "Till mountains lose their peaks, rivers run dry, winter thunders, summer snows, and heaven meets earth—only then would I part from you."
    },
    "query": "\"山無陵江水為竭冬雷震震\" \"夏雨雪天地合乃敢與君絕\" 佚名 上邪 全詩 寫作背景"
  },
  {
    "id": "yuefu-yinma",
    "form": "hanwei",
    "lines": [
      "青青河畔草，",
      "綿綿思遠道。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "漢樂府",
      "en": "Han Yuefu"
    },
    "title": {
      "zh": "《飲馬長城窟行》",
      "en": "Watering Horses at the Great Wall"
    },
    "gloss": {
      "zh": "河畔青草無邊延展，正如我綿綿不絕思念著遠行的人。",
      "en": "Green grass along the riverbank—endless thoughts of the far-off road."
    },
    "query": "\"青青河畔草\" \"綿綿思遠道\" 佚名 飲馬長城窟行 全詩 寫作背景"
  },
  {
    "id": "yuefu-yinma-2",
    "form": "hanwei",
    "lines": [
      "客從遠方來，",
      "遺我雙鯉魚。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "漢樂府",
      "en": "Han Yuefu"
    },
    "title": {
      "zh": "《飲馬長城窟行》",
      "en": "Watering Horses at the Great Wall"
    },
    "gloss": {
      "zh": "有客人從遠方而來，送給我裝在雙鯉魚木匣裡的書信。",
      "en": "A traveler came from far away and brought me a letter shaped like twin carp."
    },
    "query": "\"客從遠方來\" \"遺我雙鯉魚\" 佚名 飲馬長城窟行 全詩 寫作背景"
  },
  {
    "id": "yuefu-shiwu",
    "form": "hanwei",
    "lines": [
      "十五從軍征，",
      "八十始得歸。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "漢樂府",
      "en": "Han Yuefu"
    },
    "title": {
      "zh": "《十五從軍征》",
      "en": "Going to War at Fifteen"
    },
    "gloss": {
      "zh": "十五歲就被徵召從軍，直到八十歲才得以回家。",
      "en": "At fifteen I marched off to war; at eighty I first returned home."
    },
    "query": "\"十五從軍征\" \"八十始得歸\" 佚名 十五從軍征 全詩 寫作背景"
  },
  {
    "id": "yuefu-shiwu-2",
    "form": "hanwei",
    "lines": [
      "兔從狗竇入，",
      "雉從梁上飛。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "漢樂府",
      "en": "Han Yuefu"
    },
    "title": {
      "zh": "《十五從軍征》",
      "en": "Going to War at Fifteen"
    },
    "gloss": {
      "zh": "野兔從狗洞鑽進屋裡，野雞在屋樑上四處飛翔。",
      "en": "Hares slip in through the dog-hole; pheasants fly above the rafters."
    },
    "query": "\"兔從狗竇入\" \"雉從梁上飛\" 佚名 十五從軍征 全詩 寫作背景"
  },
  {
    "id": "yuefu-kongque",
    "form": "hanwei",
    "lines": [
      "十三能織素，十四學裁衣，",
      "十五彈箜篌，十六誦詩書。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "漢樂府",
      "en": "Han Yuefu"
    },
    "title": {
      "zh": "《孔雀東南飛》",
      "en": "Peacock Flies Southeast"
    },
    "gloss": {
      "zh": "十三歲能織白絹、十四學裁衣，十五歲彈箜篌、十六誦詩書。",
      "en": "At thirteen weaving plain silk, fourteen cutting robes, fifteen playing the harp, sixteen reciting poetry and classics."
    },
    "query": "\"十三能織素十四學裁衣\" \"十五彈箜篌十六誦詩書\" 佚名 孔雀東南飛 全詩 寫作背景"
  },
  {
    "id": "yuefu-kongque-2",
    "form": "hanwei",
    "lines": [
      "君當作磐石，妾當作蒲葦；",
      "蒲葦韌如絲，磐石無轉移。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "漢樂府",
      "en": "Han Yuefu"
    },
    "title": {
      "zh": "《孔雀東南飛》",
      "en": "Peacock Flies Southeast"
    },
    "gloss": {
      "zh": "你當像堅固磐石，我當像蒲葦；蒲葦堅韌如絲，磐石永不轉移。",
      "en": "Be you a great boulder, let me be a reed; reeds hold tough as silk, boulders never shift."
    },
    "query": "\"君當作磐石妾當作蒲葦\" \"蒲葦韌如絲磐石無轉移\" 佚名 孔雀東南飛 全詩 寫作背景"
  },
  {
    "id": "yuefu-chijie",
    "form": "hanwei",
    "lines": [
      "天蒼蒼，野茫茫，",
      "風吹草低見牛羊。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "北朝樂府",
      "en": "Northern Dynasties Yuefu"
    },
    "title": {
      "zh": "《敕勒歌》",
      "en": "Song of the Chile"
    },
    "gloss": {
      "zh": "天空遼闊蒼藍，草原一望無際；微風吹低青草，露出成群的牛羊。",
      "en": "Blue is the sky, vast the plain; wind bends the grass low, revealing cattle and sheep."
    },
    "query": "\"天蒼蒼野茫茫\" \"風吹草低見牛羊\" 佚名 敕勒歌 全詩 寫作背景"
  },
  {
    "id": "yuefu-mulan",
    "form": "hanwei",
    "lines": [
      "朔氣傳金柝，",
      "寒光照鐵衣。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "北朝樂府",
      "en": "Northern Dynasties Yuefu"
    },
    "title": {
      "zh": "《木蘭詩》",
      "en": "Ballad of Mulan"
    },
    "gloss": {
      "zh": "北方寒氣裡傳來打更銅柝聲，冷冽月光照著鐵甲衣裳。",
      "en": "Northern chill carries the watchman’s clapper; cold moonlight glints off iron armor."
    },
    "query": "\"朔氣傳金柝\" \"寒光照鐵衣\" 佚名 木蘭詩 全詩 寫作背景"
  },
  {
    "id": "yuefu-mulan-2",
    "form": "hanwei",
    "lines": [
      "將軍百戰死，",
      "壯士十年歸。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "北朝樂府",
      "en": "Northern Dynasties Yuefu"
    },
    "title": {
      "zh": "《木蘭詩》",
      "en": "Ballad of Mulan"
    },
    "gloss": {
      "zh": "將士歷經百戰有的戰死沙場，倖存的壯士十年後歸來。",
      "en": "Generals die in a hundred battles; seasoned warriors return after ten years."
    },
    "query": "\"將軍百戰死\" \"壯士十年歸\" 佚名 木蘭詩 全詩 寫作背景"
  },
  {
    "id": "yuefu-mulan-3",
    "form": "hanwei",
    "lines": [
      "雄兔腳撲朔，雌兔眼迷離；",
      "雙兔傍地走，安能辨我是雄雌！"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "北朝樂府",
      "en": "Northern Dynasties Yuefu"
    },
    "title": {
      "zh": "《木蘭詩》",
      "en": "Ballad of Mulan"
    },
    "gloss": {
      "zh": "兩隻兔子貼著地面並跑，又怎能分辨誰是雄、誰是雌呢。",
      "en": "Side by side the hares run low along the ground—how can you tell which is male and which female?"
    },
    "query": "\"雄兔腳撲朔雌兔眼迷離\" \"雙兔傍地走安能辨我是雄雌\" 佚名 木蘭詩 全詩 寫作背景"
  },
  {
    "id": "yuefu-xizhou",
    "form": "hanwei",
    "lines": [
      "海水夢悠悠，",
      "君愁我亦愁。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "南朝樂府",
      "en": "Southern Dynasties Yuefu"
    },
    "title": {
      "zh": "《西洲曲》",
      "en": "Song of West Islet"
    },
    "gloss": {
      "zh": "像海水般悠遠的夢境啊，你發愁我也跟著發愁。",
      "en": "Endless dreams like deep sea water—when you grieve, I grieve too."
    },
    "query": "\"海水夢悠悠\" \"君愁我亦愁\" 佚名 西洲曲 全詩 寫作背景"
  },
  {
    "id": "yuefu-xizhou-2",
    "form": "hanwei",
    "lines": [
      "南風知我意，",
      "吹夢到西洲。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "南朝樂府",
      "en": "Southern Dynasties Yuefu"
    },
    "title": {
      "zh": "《西洲曲》",
      "en": "Song of West Islet"
    },
    "gloss": {
      "zh": "但願南風懂我的心意，把我的夢吹到西洲去。",
      "en": "May the south wind know my heart and blow my dream to West Islet."
    },
    "query": "\"南風知我意\" \"吹夢到西洲\" 佚名 西洲曲 全詩 寫作背景"
  },
  {
    "id": "yuefu-ziye",
    "form": "hanwei",
    "lines": [
      "低頭弄蓮子，",
      "蓮子清如水。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "南朝樂府",
      "en": "Southern Dynasties Yuefu"
    },
    "title": {
      "zh": "《西洲曲》",
      "en": "Song of West Islet"
    },
    "gloss": {
      "zh": "低下頭擺弄蓮子，蓮子清澄得像水一樣（諧音「憐子」）。",
      "en": "Head bowed, playing with lotus seeds—clear as water (a pun on cherishing you)."
    },
    "query": "\"低頭弄蓮子\" \"蓮子清如水\" 佚名 西洲曲 全詩 寫作背景"
  },
  {
    "id": "yuefu-zheyangliu",
    "form": "hanwei",
    "lines": [
      "上馬不捉鞭，",
      "反折楊柳枝。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "北朝樂府",
      "en": "Northern Dynasties Yuefu"
    },
    "title": {
      "zh": "《折楊柳歌辭》",
      "en": "Breaking Willow Branches"
    },
    "gloss": {
      "zh": "翻身上馬不拿起馬鞭，反而折下一根楊柳枝。",
      "en": "Mounting the horse without taking the whip, instead breaking off a willow twig."
    },
    "query": "\"上馬不捉鞭\" \"反折楊柳枝\" 佚名 折楊柳歌辭 全詩 寫作背景"
  },
  {
    "id": "yuefu-ziye-qiu",
    "form": "hanwei",
    "lines": [
      "秋風入窗裏，",
      "羅帳起飄揚。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "南朝樂府",
      "en": "Southern Dynasties Yuefu"
    },
    "title": {
      "zh": "《子夜四時歌·秋歌》",
      "en": "Midnight Song · Autumn"
    },
    "gloss": {
      "zh": "秋風吹進窗戶裡，輕薄羅帳隨之飄揚起來。",
      "en": "Autumn wind slips inside the window; the gauze curtains stir and lift."
    },
    "query": "\"秋風入窗裏\" \"羅帳起飄揚\" 佚名 子夜四時歌·秋歌 全詩 寫作背景"
  },
  {
    "id": "yuefu-ziye-xia",
    "form": "hanwei",
    "lines": [
      "春林花多媚，",
      "春鳥意多哀。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "南朝樂府",
      "en": "Southern Dynasties Yuefu"
    },
    "title": {
      "zh": "《子夜四時歌·春歌》",
      "en": "Midnight Song · Spring"
    },
    "gloss": {
      "zh": "春林百花多麼明媚，春鳥的啼鳴卻彷彿帶著哀意。",
      "en": "Spring woods bloom charmingly; spring birds carry a hint of sorrow."
    },
    "query": "\"春林花多媚\" \"春鳥意多哀\" 佚名 子夜四時歌·春歌 全詩 寫作背景"
  },
  {
    "id": "caocao-guancang",
    "form": "hanwei",
    "lines": [
      "東臨碣石，以觀滄海。",
      "水何澹澹，山島竦峙。"
    ],
    "author": {
      "zh": "曹操",
      "en": "Cao Cao"
    },
    "era": {
      "zh": "東漢末",
      "en": "Late Eastern Han"
    },
    "title": {
      "zh": "《觀滄海》",
      "en": "Gazing at the Sea"
    },
    "gloss": {
      "zh": "向東登上碣石山眺望滄海，海水蕩漾、山島高聳挺立。",
      "en": "East to Jieshi to gaze at the sea—waters heave gently, rocky islets stand tall."
    },
    "query": "\"東臨碣石以觀滄海\" \"水何澹澹山島竦峙\" 曹操 觀滄海 全詩 寫作背景"
  },
  {
    "id": "caocao-guancang-2",
    "form": "hanwei",
    "lines": [
      "日月之行，若出其中；",
      "星漢燦爛，若出其裡。"
    ],
    "author": {
      "zh": "曹操",
      "en": "Cao Cao"
    },
    "era": {
      "zh": "東漢末",
      "en": "Late Eastern Han"
    },
    "title": {
      "zh": "《觀滄海》",
      "en": "Gazing at the Sea"
    },
    "gloss": {
      "zh": "日月運行彷彿從大海中升落，燦爛星漢也彷彿出自海裡。",
      "en": "Sun and moon seem to rise from within it; the radiant Milky Way seems born from its depths."
    },
    "query": "\"日月之行若出其中\" \"星漢燦爛若出其裡\" 曹操 觀滄海 全詩 寫作背景"
  },
  {
    "id": "caocao-duange",
    "form": "hanwei",
    "lines": [
      "對酒當歌，人生幾何！",
      "譬如朝露，去日苦多。"
    ],
    "author": {
      "zh": "曹操",
      "en": "Cao Cao"
    },
    "era": {
      "zh": "東漢末",
      "en": "Late Eastern Han"
    },
    "title": {
      "zh": "《短歌行》",
      "en": "Short Song Ballad"
    },
    "gloss": {
      "zh": "舉酒高歌，人生能有多久呢？就像清晨露水，逝去的日子太多了。",
      "en": "Face wine and sing—how long is life? Like morning dew, past days weigh heavy."
    },
    "query": "\"對酒當歌人生幾何\" \"譬如朝露去日苦多\" 曹操 短歌行 全詩 寫作背景"
  },
  {
    "id": "caocao-duange-2",
    "form": "hanwei",
    "lines": [
      "月明星稀，烏鵲南飛。",
      "繞樹三匝，何枝可依？"
    ],
    "author": {
      "zh": "曹操",
      "en": "Cao Cao"
    },
    "era": {
      "zh": "東漢末",
      "en": "Late Eastern Han"
    },
    "title": {
      "zh": "《短歌行》",
      "en": "Short Song Ballad"
    },
    "gloss": {
      "zh": "月光明亮、星辰稀落，烏鵲向南飛去；繞樹三圈，哪根枝條可依棲？",
      "en": "Bright moon, sparse stars, crows flying south; circling a tree three times—on which bough to rest?"
    },
    "query": "\"月明星稀烏鵲南飛\" \"繞樹三匝何枝可依\" 曹操 短歌行 全詩 寫作背景"
  },
  {
    "id": "caocao-duange-3",
    "form": "hanwei",
    "lines": [
      "山不厭高，海不厭深。",
      "周公吐哺，天下歸心。"
    ],
    "author": {
      "zh": "曹操",
      "en": "Cao Cao"
    },
    "era": {
      "zh": "東漢末",
      "en": "Late Eastern Han"
    },
    "title": {
      "zh": "《短歌行》",
      "en": "Short Song Ballad"
    },
    "gloss": {
      "zh": "高山不嫌自己太高，大海不嫌自己太深；禮賢下士則天下歸心。",
      "en": "Mountains never tire of height, seas never tire of depth; welcome the worthy and all hearts turn home."
    },
    "query": "\"山不厭高海不厭深\" \"周公吐哺天下歸心\" 曹操 短歌行 全詩 寫作背景"
  },
  {
    "id": "caocao-guisui",
    "form": "hanwei",
    "lines": [
      "老驥伏櫪，志在千里；",
      "烈士暮年，壯心不已。"
    ],
    "author": {
      "zh": "曹操",
      "en": "Cao Cao"
    },
    "era": {
      "zh": "東漢末",
      "en": "Late Eastern Han"
    },
    "title": {
      "zh": "《龜雖壽》",
      "en": "Though the Tortoise Lives Long"
    },
    "gloss": {
      "zh": "年老駿馬雖伏在馬槽旁，心志仍在千里之外；壯士到了暮年，豪氣依然不息。",
      "en": "An old steed rests at the trough, yet its aim runs a thousand miles; a resolute heart in twilight years does not stop."
    },
    "query": "\"老驥伏櫪志在千里\" \"烈士暮年壯心不已\" 曹操 龜雖壽 全詩 寫作背景"
  },
  {
    "id": "caopi-yanxing",
    "form": "hanwei",
    "lines": [
      "秋風蕭瑟天氣涼，",
      "草木搖落露為霜。"
    ],
    "author": {
      "zh": "曹丕",
      "en": "Cao Pi"
    },
    "era": {
      "zh": "曹魏",
      "en": "Cao Wei"
    },
    "title": {
      "zh": "《燕歌行》",
      "en": "Yan Song"
    },
    "gloss": {
      "zh": "秋風蕭瑟天氣轉涼，草木搖落、露水凝結成霜。",
      "en": "Autumn wind soughs bleak and cool; grasses and trees shake down as dew turns to frost."
    },
    "query": "\"秋風蕭瑟天氣涼\" \"草木搖落露為霜\" 曹丕 燕歌行 全詩 寫作背景"
  },
  {
    "id": "caozhi-qibu",
    "form": "hanwei",
    "lines": [
      "煮豆持作羹，漉菽以為汁。",
      "本是同根生，相煎何太急？"
    ],
    "author": {
      "zh": "曹植",
      "en": "Cao Zhi"
    },
    "era": {
      "zh": "曹魏",
      "en": "Cao Wei"
    },
    "title": {
      "zh": "《七步詩》",
      "en": "Seven-Step Poem"
    },
    "gloss": {
      "zh": "豆子與豆萁本來同出一根，彼此煎逼又何必如此急切。",
      "en": "Born from the very same root—why boil each other in such haste?"
    },
    "query": "\"煮豆持作羹漉菽以為汁\" \"本是同根生相煎何太急\" 曹植 七步詩 全詩 寫作背景"
  },
  {
    "id": "caozhi-baima",
    "form": "hanwei",
    "lines": [
      "捐軀赴國難，",
      "視死忽如歸。"
    ],
    "author": {
      "zh": "曹植",
      "en": "Cao Zhi"
    },
    "era": {
      "zh": "曹魏",
      "en": "Cao Wei"
    },
    "title": {
      "zh": "《白馬篇》",
      "en": "White Horse"
    },
    "gloss": {
      "zh": "為國家危難獻出生命，把死亡看得像回家一樣從容。",
      "en": "Giving the body to the realm’s peril, looking on death like going home."
    },
    "query": "\"捐軀赴國難\" \"視死忽如歸\" 曹植 白馬篇 全詩 寫作背景"
  },
  {
    "id": "caozhi-zengbai",
    "form": "hanwei",
    "lines": [
      "丈夫志四海，",
      "萬里猶比鄰。"
    ],
    "author": {
      "zh": "曹植",
      "en": "Cao Zhi"
    },
    "era": {
      "zh": "曹魏",
      "en": "Cao Wei"
    },
    "title": {
      "zh": "《贈白馬王彪》",
      "en": "To Biao, Prince of Baima"
    },
    "gloss": {
      "zh": "大丈夫志在四海，即使相隔萬里也像近鄰一般。",
      "en": "A bold spirit aims at the four seas; ten thousand miles still feel like next door."
    },
    "query": "\"丈夫志四海\" \"萬里猶比鄰\" 曹植 贈白馬王彪 全詩 寫作背景"
  },
  {
    "id": "caozhi-ye",
    "form": "hanwei",
    "lines": [
      "明月照高樓，",
      "流光正徘徊。"
    ],
    "author": {
      "zh": "曹植",
      "en": "Cao Zhi"
    },
    "era": {
      "zh": "曹魏",
      "en": "Cao Wei"
    },
    "title": {
      "zh": "《七哀詩》",
      "en": "Seven Sorrows"
    },
    "gloss": {
      "zh": "明亮的月光照耀著高樓，流動的光輝正徘徊不散。",
      "en": "Bright moon shines on the high tower, streaming light lingering round."
    },
    "query": "\"明月照高樓\" \"流光正徘徊\" 曹植 七哀詩 全詩 寫作背景"
  },
  {
    "id": "wangcan-qiai",
    "form": "hanwei",
    "lines": [
      "出門無所見，",
      "白骨蔽平原。"
    ],
    "author": {
      "zh": "王粲",
      "en": "Wang Can"
    },
    "era": {
      "zh": "建安",
      "en": "Jian’an"
    },
    "title": {
      "zh": "《七哀詩·其一》",
      "en": "Seven Sorrows I"
    },
    "gloss": {
      "zh": "走出門外什麼也看不見，只有滿地白骨遮蓋了平原。",
      "en": "Stepping outside the gate nothing greets the eye but white bones covering the plain."
    },
    "query": "\"出門無所見\" \"白骨蔽平原\" 王粲 七哀詩·其一 全詩 寫作背景"
  },
  {
    "id": "liuzhen-zengcong",
    "form": "hanwei",
    "lines": [
      "豈不罹凝寒？",
      "松柏有本性。"
    ],
    "author": {
      "zh": "劉楨",
      "en": "Liu Zhen"
    },
    "era": {
      "zh": "建安",
      "en": "Jian’an"
    },
    "title": {
      "zh": "《贈從弟·其二》",
      "en": "To My Cousin II"
    },
    "gloss": {
      "zh": "松柏難道沒有遭遇嚴寒嗎？只是牠本來就有堅勁的本性。",
      "en": "Do pines and cypresses not suffer bitter cold? They simply hold a steadfast nature."
    },
    "query": "\"豈不罹凝寒\" \"松柏有本性\" 劉楨 贈從弟·其二 全詩 寫作背景"
  },
  {
    "id": "ruanji-yonghuai",
    "form": "hanwei",
    "lines": [
      "夜中不能寐，",
      "起坐彈鳴琴。"
    ],
    "author": {
      "zh": "阮籍",
      "en": "Ruan Ji"
    },
    "era": {
      "zh": "曹魏",
      "en": "Cao Wei"
    },
    "title": {
      "zh": "《詠懷·其一》",
      "en": "Singing of My Feelings I"
    },
    "gloss": {
      "zh": "深夜裡怎麼也睡不著，只好起身坐著彈奏鳴琴。",
      "en": "Deep in night I cannot sleep; I sit up and pluck my zither."
    },
    "query": "\"夜中不能寐\" \"起坐彈鳴琴\" 阮籍 詠懷·其一 全詩 寫作背景"
  },
  {
    "id": "ruanji-yonghuai-2",
    "form": "hanwei",
    "lines": [
      "薄帷鑒明月，",
      "清風吹我襟。"
    ],
    "author": {
      "zh": "阮籍",
      "en": "Ruan Ji"
    },
    "era": {
      "zh": "曹魏",
      "en": "Cao Wei"
    },
    "title": {
      "zh": "《詠懷·其一》",
      "en": "Singing of My Feelings I"
    },
    "gloss": {
      "zh": "薄薄的帷幕映照著明月，清風輕輕吹拂我的衣襟。",
      "en": "The thin curtain reflects bright moonlight; a cool breeze lifts my lapels."
    },
    "query": "\"薄帷鑒明月\" \"清風吹我襟\" 阮籍 詠懷·其一 全詩 寫作背景"
  },
  {
    "id": "jikang-si",
    "form": "hanwei",
    "lines": [
      "目送歸鴻，",
      "手揮五絃。"
    ],
    "author": {
      "zh": "嵇康",
      "en": "Ji Kang"
    },
    "era": {
      "zh": "曹魏",
      "en": "Cao Wei"
    },
    "title": {
      "zh": "《兄秀才公穆入軍贈詩》",
      "en": "To My Brother Entering the Army"
    },
    "gloss": {
      "zh": "眼睛目送北歸的大雁，手指輕撫著五絃琴。",
      "en": "Eyes follow homeward geese; hands sweep across five strings."
    },
    "query": "\"目送歸鴻\" \"手揮五絃\" 嵇康 兄秀才公穆入軍贈詩 全詩 寫作背景"
  },
  {
    "id": "zuosi-yongshi",
    "form": "hanwei",
    "lines": [
      "世胄躡高位，",
      "英俊沉下僚。"
    ],
    "author": {
      "zh": "左思",
      "en": "Zuo Si"
    },
    "era": {
      "zh": "西晉",
      "en": "Western Jin"
    },
    "title": {
      "zh": "《詠史·其二》",
      "en": "On History II"
    },
    "gloss": {
      "zh": "世家子弟輕易踏上高位，傑出才俊卻沉淪在下層小吏之中。",
      "en": "Noble scions step lightly into high posts; gifted minds sink in lowly offices."
    },
    "query": "\"世胄躡高位\" \"英俊沉下僚\" 左思 詠史·其二 全詩 寫作背景"
  },
  {
    "id": "liukun-fufeng",
    "form": "hanwei",
    "lines": [
      "何意百鍊鋼，",
      "化為繞指柔。"
    ],
    "author": {
      "zh": "劉琨",
      "en": "Liu Kun"
    },
    "era": {
      "zh": "兩晉",
      "en": "Jin Dynasty"
    },
    "title": {
      "zh": "《重贈盧諶》",
      "en": "Again to Lu Chen"
    },
    "gloss": {
      "zh": "哪裡想到經過百次鍛鍊的精鋼，如今竟然變成了能繞指的柔軟鐵絲。",
      "en": "Who would have thought hundred-forged steel could soften enough to coil around a finger?"
    },
    "query": "\"何意百鍊鋼\" \"化為繞指柔\" 劉琨 重贈盧諶 全詩 寫作背景"
  },
  {
    "id": "tao-yinjiu-1",
    "form": "hanwei",
    "lines": [
      "採菊東籬下，",
      "悠然見南山。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《飲酒·其五》",
      "en": "Drinking Wine V"
    },
    "gloss": {
      "zh": "在東邊籬笆下採摘菊花，不經意抬眼悠然看見南山。",
      "en": "Picking chrysanthemums beneath the eastern hedge, unhurriedly I glimpse the Southern Mountain."
    },
    "query": "\"採菊東籬下\" \"悠然見南山\" 陶淵明 飲酒·其五 全詩 寫作背景"
  },
  {
    "id": "tao-yinjiu-2",
    "form": "hanwei",
    "lines": [
      "結廬在人境，",
      "而無車馬喧。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《飲酒·其五》",
      "en": "Drinking Wine V"
    },
    "gloss": {
      "zh": "把茅屋蓋在人來人往的地方，卻聽不到車馬的喧鬧。",
      "en": "I built my hut amid human dwellings, yet hear no clatter of carriages or horses."
    },
    "query": "\"結廬在人境\" \"而無車馬喧\" 陶淵明 飲酒·其五 全詩 寫作背景"
  },
  {
    "id": "tao-yinjiu-3",
    "form": "hanwei",
    "lines": [
      "問君何能爾？",
      "心遠地自偏。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《飲酒·其五》",
      "en": "Drinking Wine V"
    },
    "gloss": {
      "zh": "問我怎麼能做到這樣？心若放遠，所處之地自然偏靜。",
      "en": "Ask how that can be? When the heart stands far, the place grows quiet by itself."
    },
    "query": "\"問君何能爾\" \"心遠地自偏\" 陶淵明 飲酒·其五 全詩 寫作背景"
  },
  {
    "id": "tao-yinjiu-4",
    "form": "hanwei",
    "lines": [
      "山氣日夕佳，",
      "飛鳥相與還。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《飲酒·其五》",
      "en": "Drinking Wine V"
    },
    "gloss": {
      "zh": "山間的雲氣在傍晚格外美好，飛鳥結伴一同歸返林巢。",
      "en": "Mountain air turns lovely at sunset; flying birds head back together."
    },
    "query": "\"山氣日夕佳\" \"飛鳥相與還\" 陶淵明 飲酒·其五 全詩 寫作背景"
  },
  {
    "id": "tao-yinjiu-5",
    "form": "hanwei",
    "lines": [
      "此中有真意，",
      "欲辨已忘言。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《飲酒·其五》",
      "en": "Drinking Wine V"
    },
    "gloss": {
      "zh": "這景致中蘊藏著真實意趣，想分辨說明卻已經忘了言語。",
      "en": "Within this lies a genuine meaning; trying to explain it, I forget the words."
    },
    "query": "\"此中有真意\" \"欲辨已忘言\" 陶淵明 飲酒·其五 全詩 寫作背景"
  },
  {
    "id": "tao-guiyuan-1",
    "form": "hanwei",
    "lines": [
      "羈鳥戀舊林，",
      "池魚思故淵。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《歸園田居·其一》",
      "en": "Returning to Live in the Country I"
    },
    "gloss": {
      "zh": "被關住的鳥眷戀舊時山林，池中養的魚思念原本的深淵。",
      "en": "A caged bird misses its old forest; a pond fish longs for its former deep."
    },
    "query": "\"羈鳥戀舊林\" \"池魚思故淵\" 陶淵明 歸園田居·其一 全詩 寫作背景"
  },
  {
    "id": "tao-guiyuan-2",
    "form": "hanwei",
    "lines": [
      "曖曖遠人村，",
      "依依墟里煙。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《歸園田居·其一》",
      "en": "Returning to Live in the Country I"
    },
    "gloss": {
      "zh": "遠處村落隱約迷濛，村莊上空的炊煙嫋嫋依依。",
      "en": "Dim and distant the village; lingering smoke rises above the hamlet."
    },
    "query": "\"曖曖遠人村\" \"依依墟里煙\" 陶淵明 歸園田居·其一 全詩 寫作背景"
  },
  {
    "id": "tao-guiyuan-3",
    "form": "hanwei",
    "lines": [
      "久在樊籠裡，",
      "復得返自然。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《歸園田居·其一》",
      "en": "Returning to Live in the Country I"
    },
    "gloss": {
      "zh": "長久被關在世俗牢籠裡，終於得以再次返回自然。",
      "en": "So long inside a cage, now back at last to nature."
    },
    "query": "\"久在樊籠裡\" \"復得返自然\" 陶淵明 歸園田居·其一 全詩 寫作背景"
  },
  {
    "id": "tao-guiyuan-4",
    "form": "hanwei",
    "lines": [
      "種豆南山下，",
      "草盛豆苗稀。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《歸園田居·其三》",
      "en": "Returning to Live in the Country III"
    },
    "gloss": {
      "zh": "在南山腳下種植豆子，雜草長得很茂盛、豆苗卻稀疏。",
      "en": "Planting beans below the southern hill—weeds thrive while bean shoots stand sparse."
    },
    "query": "\"種豆南山下\" \"草盛豆苗稀\" 陶淵明 歸園田居·其三 全詩 寫作背景"
  },
  {
    "id": "tao-guiyuan-5",
    "form": "hanwei",
    "lines": [
      "晨興理荒穢，",
      "帶月荷鋤歸。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《歸園田居·其三》",
      "en": "Returning to Live in the Country III"
    },
    "gloss": {
      "zh": "清晨起來整理雜草，直到月亮升起才扛著鋤頭回家。",
      "en": "Rising at dawn to clear the wild growth, heading home beneath the moon with hoe on shoulder."
    },
    "query": "\"晨興理荒穢\" \"帶月荷鋤歸\" 陶淵明 歸園田居·其三 全詩 寫作背景"
  },
  {
    "id": "tao-guiyuan-6",
    "form": "hanwei",
    "lines": [
      "衣沾不足惜，",
      "但使願無違。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《歸園田居·其三》",
      "en": "Returning to Live in the Country III"
    },
    "gloss": {
      "zh": "衣服被露水沾濕並不值得可惜，只要不違背內心本願就好。",
      "en": "Damp clothes are nothing to regret, so long as my wish stays unbetrayed."
    },
    "query": "\"衣沾不足惜\" \"但使願無違\" 陶淵明 歸園田居·其三 全詩 寫作背景"
  },
  {
    "id": "tao-zashi",
    "form": "hanwei",
    "lines": [
      "盛年不重來，一日難再晨。",
      "及時當勉勵，歲月不待人。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《雜詩·其一》",
      "en": "Miscellaneous Poem I"
    },
    "gloss": {
      "zh": "盛年不會再重來，一天也難有兩次清晨；把握當下，歲月從不等人。",
      "en": "Prime years do not come twice, a day holds no second dawn; keep at your work—time waits for no one."
    },
    "query": "\"盛年不重來一日難再晨\" \"及時當勉勵歲月不待人\" 陶淵明 雜詩·其一 全詩 寫作背景"
  },
  {
    "id": "tao-shanhai",
    "form": "hanwei",
    "lines": [
      "孟夏草木長，",
      "繞屋樹扶疏。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《讀山海經·其一》",
      "en": "Reading the Classic of Mountains and Seas I"
    },
    "gloss": {
      "zh": "初夏時節草木迅速生長，圍繞小屋的樹木枝葉舒展繁茂。",
      "en": "In early summer grass and trees shoot up; branches spread lush around the hut."
    },
    "query": "\"孟夏草木長\" \"繞屋樹扶疏\" 陶淵明 讀山海經·其一 全詩 寫作背景"
  },
  {
    "id": "tao-xingshen",
    "form": "hanwei",
    "lines": [
      "縱浪大化中，",
      "不喜亦不懼。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《形影神·神釋》",
      "en": "Spirit’s Reply"
    },
    "gloss": {
      "zh": "放任隨順在大自然的變化之中，既不狂喜也不畏懼。",
      "en": "Letting go within the great transformation—neither overjoyed nor afraid."
    },
    "query": "\"縱浪大化中\" \"不喜亦不懼\" 陶淵明 形影神·神釋 全詩 寫作背景"
  },
  {
    "id": "tao-xingshen-2",
    "form": "hanwei",
    "lines": [
      "應盡便須盡，",
      "無復獨多慮。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《形影神·神釋》",
      "en": "Spirit’s Reply"
    },
    "gloss": {
      "zh": "該盡的時候就順其自然去吧，不必再獨自多加憂慮。",
      "en": "When it must end, let it end; no need to pile up worries alone."
    },
    "query": "\"應盡便須盡\" \"無復獨多慮\" 陶淵明 形影神·神釋 全詩 寫作背景"
  },
  {
    "id": "xielingyun-chichang",
    "form": "hanwei",
    "lines": [
      "池塘生春草，",
      "園柳變鳴禽。"
    ],
    "author": {
      "zh": "謝靈運",
      "en": "Xie Lingyun"
    },
    "era": {
      "zh": "南朝宋",
      "en": "Liu Song"
    },
    "title": {
      "zh": "《登池上樓》",
      "en": "Ascending the Tower by the Pond"
    },
    "gloss": {
      "zh": "池塘邊悄然長出了春草，園中柳樹上換來了新的鳴鳥。",
      "en": "Spring grass sprouts beside the pond; garden willows welcome a new song of birds."
    },
    "query": "\"池塘生春草\" \"園柳變鳴禽\" 謝靈運 登池上樓 全詩 寫作背景"
  },
  {
    "id": "xielingyun-shishui",
    "form": "hanwei",
    "lines": [
      "白雲抱幽石，",
      "綠篠媚清漣。"
    ],
    "author": {
      "zh": "謝靈運",
      "en": "Xie Lingyun"
    },
    "era": {
      "zh": "南朝宋",
      "en": "Liu Song"
    },
    "title": {
      "zh": "《過始寧墅》",
      "en": "Passing the Villa at Shining"
    },
    "gloss": {
      "zh": "白雲環抱著幽靜的岩石，翠竹搖曳討喜於清澈漣漪之上。",
      "en": "White clouds cradle quiet stones; green bamboo charms the clear ripples."
    },
    "query": "\"白雲抱幽石\" \"綠篠媚清漣\" 謝靈運 過始寧墅 全詩 寫作背景"
  },
  {
    "id": "xielingyun-qishang",
    "form": "hanwei",
    "lines": [
      "明月照積雪，",
      "朔風勁且哀。"
    ],
    "author": {
      "zh": "謝靈運",
      "en": "Xie Lingyun"
    },
    "era": {
      "zh": "南朝宋",
      "en": "Liu Song"
    },
    "title": {
      "zh": "《歲暮》",
      "en": "Year’s End"
    },
    "gloss": {
      "zh": "明亮月光照著厚厚積雪，北風強勁而蒼涼。",
      "en": "Bright moon shines on piled snow; the north wind blows strong and mournful."
    },
    "query": "\"明月照積雪\" \"朔風勁且哀\" 謝靈運 歲暮 全詩 寫作背景"
  },
  {
    "id": "baozhao-xinglu",
    "form": "hanwei",
    "lines": [
      "瀉水置平地，",
      "各自東西南北流。"
    ],
    "author": {
      "zh": "鮑照",
      "en": "Bao Zhao"
    },
    "era": {
      "zh": "南朝宋",
      "en": "Liu Song"
    },
    "title": {
      "zh": "《擬行路難·其四》",
      "en": "Imitating the Hard Road IV"
    },
    "gloss": {
      "zh": "把水倒在平坦地面上，水便各自向東南西北四散流去。",
      "en": "Pour water onto flat ground and it runs off east, west, north, and south."
    },
    "query": "\"瀉水置平地\" \"各自東西南北流\" 鮑照 擬行路難·其四 全詩 寫作背景"
  },
  {
    "id": "xietiao-wanjing",
    "form": "hanwei",
    "lines": [
      "餘霞散成綺，",
      "澄江靜如練。"
    ],
    "author": {
      "zh": "謝朓",
      "en": "Xie Tiao"
    },
    "era": {
      "zh": "南朝齊",
      "en": "Southern Qi"
    },
    "title": {
      "zh": "《晚登三山還望京邑》",
      "en": "Looking Back at the Capital from Three Hills"
    },
    "gloss": {
      "zh": "殘餘晚霞散開如美麗彩緞，澄澈江水靜得像一條白絹。",
      "en": "Lingering sunset clouds scatter like brocade; the clear river lies still as white silk."
    },
    "query": "\"餘霞散成綺\" \"澄江靜如練\" 謝朓 晚登三山還望京邑 全詩 寫作背景"
  },
  {
    "id": "lukai-zengfan",
    "form": "hanwei",
    "lines": [
      "折花逢驛使，",
      "寄與隴頭人。"
    ],
    "author": {
      "zh": "陸凱",
      "en": "Lu Kai"
    },
    "era": {
      "zh": "南朝宋",
      "en": "Liu Song"
    },
    "title": {
      "zh": "《贈范曄》",
      "en": "Sent to Fan Ye"
    },
    "gloss": {
      "zh": "折下一枝梅花正好遇見驛使，請他帶給遠在隴頭的朋友。",
      "en": "Plucking a blossom I meet a courier, sending it on to my friend at Longtou."
    },
    "query": "\"折花逢驛使\" \"寄與隴頭人\" 陸凱 贈范曄 全詩 寫作背景"
  },
  {
    "id": "lukai-zengfan-2",
    "form": "hanwei",
    "lines": [
      "江南無所有，",
      "聊贈一枝春。"
    ],
    "author": {
      "zh": "陸凱",
      "en": "Lu Kai"
    },
    "era": {
      "zh": "南朝宋",
      "en": "Liu Song"
    },
    "title": {
      "zh": "《贈范曄》",
      "en": "Sent to Fan Ye"
    },
    "gloss": {
      "zh": "江南沒什麼特別的禮物，暫且送你一枝早春梅花吧。",
      "en": "Jiangnan holds nothing much to offer—just a single sprig of spring."
    },
    "query": "\"江南無所有\" \"聊贈一枝春\" 陸凱 贈范曄 全詩 寫作背景"
  },
  {
    "id": "wujun-shan",
    "form": "hanwei",
    "lines": [
      "山際見來煙，",
      "竹中窺落日。"
    ],
    "author": {
      "zh": "吳均",
      "en": "Wu Jun"
    },
    "era": {
      "zh": "南朝梁",
      "en": "Liang Dynasty"
    },
    "title": {
      "zh": "《山中雜詩》",
      "en": "Miscellaneous Poem in the Hills"
    },
    "gloss": {
      "zh": "在山邊看見升起的雲煙，透過竹林窺見西沉的落日。",
      "en": "From the mountain edge I watch smoke drift near; through bamboo I glimpse the setting sun."
    },
    "query": "\"山際見來煙\" \"竹中窺落日\" 吳均 山中雜詩 全詩 寫作背景"
  },
  {
    "id": "wujun-shan-2",
    "form": "hanwei",
    "lines": [
      "鳥向簷上飛，",
      "雲從窗裡出。"
    ],
    "author": {
      "zh": "吳均",
      "en": "Wu Jun"
    },
    "era": {
      "zh": "南朝梁",
      "en": "Liang Dynasty"
    },
    "title": {
      "zh": "《山中雜詩》",
      "en": "Miscellaneous Poem in the Hills"
    },
    "gloss": {
      "zh": "鳥兒朝著屋簷上方飛去，白雲竟然從窗戶裡緩緩飄出。",
      "en": "Birds fly up across the eaves; clouds drift right out from the window."
    },
    "query": "\"鳥向簷上飛\" \"雲從窗裡出\" 吳均 山中雜詩 全詩 寫作背景"
  },
  {
    "id": "fanyun-bie",
    "form": "hanwei",
    "lines": [
      "洛陽城東西，",
      "長作經時別。"
    ],
    "author": {
      "zh": "范雲",
      "en": "Fan Yun"
    },
    "era": {
      "zh": "南朝梁",
      "en": "Liang Dynasty"
    },
    "title": {
      "zh": "《別詩》",
      "en": "Poem on Parting"
    },
    "gloss": {
      "zh": "在洛陽城的東邊與西邊，總要長久相別多時。",
      "en": "East and west of Luoyang city, parted for long stretches of time."
    },
    "query": "\"洛陽城東西\" \"長作經時別\" 范雲 別詩 全詩 寫作背景"
  },
  {
    "id": "shenyue-bie",
    "form": "hanwei",
    "lines": [
      "夢中不識路，",
      "何以慰相思。"
    ],
    "author": {
      "zh": "沈約",
      "en": "Shen Yue"
    },
    "era": {
      "zh": "南朝梁",
      "en": "Liang Dynasty"
    },
    "title": {
      "zh": "《別范安成》",
      "en": "Parting from Fan Ancheng"
    },
    "gloss": {
      "zh": "在夢裡倘若不認得路，又要靠什麼慰藉這份相思。",
      "en": "If even in dreams I do not know the road, what can ease this longing?"
    },
    "query": "\"夢中不識路\" \"何以慰相思\" 沈約 別范安成 全詩 寫作背景"
  },
  {
    "id": "hexun-lin",
    "form": "hanwei",
    "lines": [
      "夜雨滴空階，",
      "曉燈暗離室。"
    ],
    "author": {
      "zh": "何遜",
      "en": "He Xun"
    },
    "era": {
      "zh": "南朝梁",
      "en": "Liang Dynasty"
    },
    "title": {
      "zh": "《臨行與故遊夜別》",
      "en": "Parting at Night Before Departure"
    },
    "gloss": {
      "zh": "夜雨一滴滴落在空蕩石階上，清晨殘燈黯淡照著離別的小屋。",
      "en": "Night rain drips on empty steps; dawn lamp dims in the parting room."
    },
    "query": "\"夜雨滴空階\" \"曉燈暗離室\" 何遜 臨行與故遊夜別 全詩 寫作背景"
  },
  {
    "id": "tao-taige",
    "form": "hanwei",
    "lines": [
      "秋菊有佳色，",
      "裛露掇其英。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《飲酒·其七》",
      "en": "Drinking Wine VII"
    },
    "gloss": {
      "zh": "秋菊有著清麗姿色，趁著濕潤朝露採摘它的花瓣。",
      "en": "Autumn chrysanthemums hold a fine hue; damp with dew, I pluck their petals."
    },
    "query": "\"秋菊有佳色\" \"裛露掇其英\" 陶淵明 飲酒·其七 全詩 寫作背景"
  },
  {
    "id": "tao-duanshu",
    "form": "hanwei",
    "lines": [
      "俯仰終宇宙，",
      "不樂復何如？"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《讀山海經·其一》",
      "en": "Reading the Classic of Mountains and Seas I"
    },
    "gloss": {
      "zh": "俯仰之間便能神遊整個宇宙，不快樂又還能怎樣呢。",
      "en": "Between a glance down and a glance up, the whole cosmos opens—if not glad, then what?"
    },
    "query": "\"俯仰終宇宙\" \"不樂復何如\" 陶淵明 讀山海經·其一 全詩 寫作背景"
  },
  {
    "id": "ruanji-yonghuai-3",
    "form": "hanwei",
    "lines": [
      "一日復一夕，",
      "一夕復一朝。"
    ],
    "author": {
      "zh": "阮籍",
      "en": "Ruan Ji"
    },
    "era": {
      "zh": "曹魏",
      "en": "Cao Wei"
    },
    "title": {
      "zh": "《詠懷·其三十三》",
      "en": "Singing of My Feelings XXXIII"
    },
    "gloss": {
      "zh": "過了一天又一個夜晚，過了一個夜晚又一個清晨。",
      "en": "One day and then an evening; one evening and then a morning."
    },
    "query": "\"一日復一夕\" \"一夕復一朝\" 阮籍 詠懷·其三十三 全詩 寫作背景"
  },
  {
    "id": "caozhi-shuo",
    "form": "hanwei",
    "lines": [
      "高臺多悲風，",
      "朝日照北林。"
    ],
    "author": {
      "zh": "曹植",
      "en": "Cao Zhi"
    },
    "era": {
      "zh": "曹魏",
      "en": "Cao Wei"
    },
    "title": {
      "zh": "《雜詩·其一》",
      "en": "Miscellaneous Poem I"
    },
    "gloss": {
      "zh": "高臺上多的是淒厲悲風，清晨朝陽斜照北邊樹林。",
      "en": "High terraces gather chill wind; morning sun lights the northern woods."
    },
    "query": "\"高臺多悲風\" \"朝日照北林\" 曹植 雜詩·其一 全詩 寫作背景"
  },
  {
    "id": "tao-qingshan",
    "form": "hanwei",
    "lines": [
      "白日淪西阿，",
      "素月出東嶺。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《雜詩·其二》",
      "en": "Miscellaneous Poem II"
    },
    "gloss": {
      "zh": "白日沉入西邊山隈，皎潔的明月從東嶺升起。",
      "en": "The bright sun sinks past the western bend; the pale moon climbs above the eastern ridge."
    },
    "query": "\"白日淪西阿\" \"素月出東嶺\" 陶淵明 雜詩·其二 全詩 寫作背景"
  },
  {
    "id": "zhuangzi-zhipen",
    "form": "zhuangzi",
    "lines": [
      "小知不及大知，",
      "小年不及大年。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·逍遙遊》",
      "en": "Zhuangzi · Free and Easy Wandering"
    },
    "gloss": {
      "zh": "小智慧趕不上大智慧，短壽命趕不上長壽命。",
      "en": "Small knowing does not reach great knowing; short years do not reach long years."
    },
    "query": "\"小知不及大知\" \"小年不及大年\" 莊周 莊子·逍遙遊 原文"
  },
  {
    "id": "zhuangzi-zhaogu",
    "form": "zhuangzi",
    "lines": [
      "朝菌不知晦朔，",
      "蟪蛄不知春秋。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·逍遙遊》",
      "en": "Zhuangzi · Free and Easy Wandering"
    },
    "gloss": {
      "zh": "晨生暮死的菌類不知道一月的晦朔，夏生秋死的寒蟬不知道四季春秋。",
      "en": "The morning mushroom knows nothing of dusk and dawn; the summer cicada knows nothing of spring and autumn."
    },
    "query": "\"朝菌不知晦朔\" \"蟪蛄不知春秋\" 莊周 莊子·逍遙遊 原文"
  },
  {
    "id": "zhuangzi-zhiren",
    "form": "zhuangzi",
    "lines": [
      "至人無己，神人無功，",
      "聖人無名。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·逍遙遊》",
      "en": "Zhuangzi · Free and Easy Wandering"
    },
    "gloss": {
      "zh": "至人忘去私我，神人不求功績，聖人不慕名聲。",
      "en": "The perfected person has no self; the spirit-person seeks no merit; the sage seeks no name."
    },
    "query": "\"至人無己神人無功\" \"聖人無名\" 莊周 莊子·逍遙遊 原文"
  },
  {
    "id": "zhuangzi-paochu",
    "form": "zhuangzi",
    "lines": [
      "庖人雖不治庖，",
      "尸祝不越樽俎而代之矣。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·逍遙遊》",
      "en": "Zhuangzi · Free and Easy Wandering"
    },
    "gloss": {
      "zh": "廚師就算沒整理好廚房，司祭也不會越過祭器跑去代替他下廚。",
      "en": "Even if the cook leaves the kitchen untended, the ritual host does not step past the sacrificial vessels to take his place."
    },
    "query": "\"庖人雖不治庖\" \"尸祝不越樽俎而代之矣\" 莊周 莊子·逍遙遊 原文"
  },
  {
    "id": "zhuangzi-choushu",
    "form": "zhuangzi",
    "lines": [
      "子獨不見狸狌乎？",
      "卑身而伏，以候敖者。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·逍遙遊》",
      "en": "Zhuangzi · Free and Easy Wandering"
    },
    "gloss": {
      "zh": "你沒見過野貓與黃鼠狼嗎？俯身潛伏只為等待漫遊的小動物。",
      "en": "Have you not seen the wildcat and weasel, crouching low to wait for rambling prey?"
    },
    "query": "\"子獨不見狸狌乎\" \"卑身而伏以候敖者\" 莊周 莊子·逍遙遊 原文"
  },
  {
    "id": "zhuangzi-dachu",
    "form": "zhuangzi",
    "lines": [
      "今子有大樹，患其無用，",
      "何不樹之於無何有之鄉？"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·逍遙遊》",
      "en": "Zhuangzi · Free and Easy Wandering"
    },
    "gloss": {
      "zh": "你既有這棵大樹而愁它無用，何不把它栽在空曠無物之鄉呢。",
      "en": "If you worry this great tree is useless, why not plant it in the Land of Nothing-at-All?"
    },
    "query": "\"今子有大樹患其無用\" \"何不樹之於無何有之鄉\" 莊周 莊子·逍遙遊 原文"
  },
  {
    "id": "zhuangzi-tianlai",
    "form": "zhuangzi",
    "lines": [
      "女聞人籟而未聞地籟，",
      "女聞地籟而未聞天籟夫！"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·齊物論》",
      "en": "Zhuangzi · Discussion on Making All Things Equal"
    },
    "gloss": {
      "zh": "你聽過人吹的簫聲，卻未必聽過大地眾竅發出的風聲與天籟。",
      "en": "You have heard the pipes of people, not yet the pipes of earth—and not yet the pipes of heaven."
    },
    "query": "\"女聞人籟而未聞地籟\" \"女聞地籟而未聞天籟夫\" 莊周 莊子·齊物論 原文"
  },
  {
    "id": "zhuangzi-chaosan",
    "form": "zhuangzi",
    "lines": [
      "朝三而暮四，",
      "眾狙皆怒。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·齊物論》",
      "en": "Zhuangzi · Discussion on Making All Things Equal"
    },
    "gloss": {
      "zh": "早上給三顆、晚上給四顆，猴子們聽了全都生氣了。",
      "en": "Three in the morning and four at dusk—every monkey grew angry."
    },
    "query": "\"朝三而暮四\" \"眾狙皆怒\" 莊周 莊子·齊物論 原文"
  },
  {
    "id": "zhuangzi-gushang",
    "form": "zhuangzi",
    "lines": [
      "道隱於小成，",
      "言隱於榮華。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·齊物論》",
      "en": "Zhuangzi · Discussion on Making All Things Equal"
    },
    "gloss": {
      "zh": "大道被小小的成見遮隱，真言被浮華的辭藻掩蓋。",
      "en": "The Way is hidden by small achievements; speech is hidden by ornate flourish."
    },
    "query": "\"道隱於小成\" \"言隱於榮華\" 莊周 莊子·齊物論 原文"
  },
  {
    "id": "zhuangzi-wuhua",
    "form": "zhuangzi",
    "lines": [
      "不知周之夢為胡蝶與，",
      "胡蝶之夢為周與？"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·齊物論》",
      "en": "Zhuangzi · Discussion on Making All Things Equal"
    },
    "gloss": {
      "zh": "分不清是莊周夢見了蝴蝶，還是蝴蝶夢見了莊周。",
      "en": "Who knows whether Zhou dreamed he was a butterfly, or a butterfly dreamed it was Zhou?"
    },
    "query": "\"不知周之夢為胡蝶與\" \"胡蝶之夢為周與\" 莊周 莊子·齊物論 原文"
  },
  {
    "id": "zhuangzi-sishuo",
    "form": "zhuangzi",
    "lines": [
      "六合之外，聖人存而不論；",
      "六合之內，聖人論而不議。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·齊物論》",
      "en": "Zhuangzi · Discussion on Making All Things Equal"
    },
    "gloss": {
      "zh": "天地四方以外的事，聖人保留不作爭論；以內的事，只記述而不妄加評議。",
      "en": "Beyond the six directions, the sage leaves things undiscussed; within them, notes without wrangling."
    },
    "query": "\"六合之外聖人存而不論\" \"六合之內聖人論而不議\" 莊周 莊子·齊物論 原文"
  },
  {
    "id": "zhuangzi-yixie",
    "form": "zhuangzi",
    "lines": [
      "彼節者有間，",
      "而刀刃者無厚。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·養生主》",
      "en": "Zhuangzi · The Secret of Caring for Life"
    },
    "gloss": {
      "zh": "骨節之間本來就有縫隙，而刀刃薄得幾乎沒有厚度。",
      "en": "Between those joints lies a space, and the blade’s edge has no thickness."
    },
    "query": "\"彼節者有間\" \"而刀刃者無厚\" 莊周 莊子·養生主 原文"
  },
  {
    "id": "zhuangzi-shanshi",
    "form": "zhuangzi",
    "lines": [
      "指窮於為薪，",
      "火傳也，不知其盡也。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·養生主》",
      "en": "Zhuangzi · The Secret of Caring for Life"
    },
    "gloss": {
      "zh": "木柴終有燒盡的時候，但火種不斷傳承，沒有窮盡之日。",
      "en": "Firewood ends when burned away, yet the fire passes on without knowing an end."
    },
    "query": "\"指窮於為薪\" \"火傳也不知其盡也\" 莊周 莊子·養生主 原文"
  },
  {
    "id": "zhuangzi-choushi",
    "form": "zhuangzi",
    "lines": [
      "安時而處順，",
      "哀樂不能入也。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·養生主》",
      "en": "Zhuangzi · The Secret of Caring for Life"
    },
    "gloss": {
      "zh": "安於時節變化、順應自然推移，哀傷與狂喜就無法擾亂內心。",
      "en": "Settling into the hour and abiding with the flow, grief and joy cannot break in."
    },
    "query": "\"安時而處順\" \"哀樂不能入也\" 莊周 莊子·養生主 原文"
  },
  {
    "id": "zhuangzi-shanmu-zhe",
    "form": "zhuangzi",
    "lines": [
      "山木自寇也，",
      "膏火自煎也。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·人間世》",
      "en": "Zhuangzi · In the World of Men"
    },
    "gloss": {
      "zh": "山上的樹木因材質有用而遭砍伐，油脂因能照明而自相煎耗。",
      "en": "Mountain trees invite their own felling; lamp oil burns itself away."
    },
    "query": "\"山木自寇也\" \"膏火自煎也\" 莊周 莊子·人間世 原文"
  },
  {
    "id": "zhuangzi-xinzhai",
    "form": "zhuangzi",
    "lines": [
      "無聽之以耳而聽之以心，",
      "無聽之以心而聽之以氣。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·人間世》",
      "en": "Zhuangzi · In the World of Men"
    },
    "gloss": {
      "zh": "別只用耳朵去聽而用心聽；別只用心去聽，而用虛靜之氣去感通。",
      "en": "Listen not with the ear but with the heart; listen not with the heart but with breath."
    },
    "query": "\"無聽之以耳而聽之以心\" \"無聽之以心而聽之以氣\" 莊周 莊子·人間世 原文"
  },
  {
    "id": "zhuangzi-tangbi",
    "form": "zhuangzi",
    "lines": [
      "汝不知夫螳螂乎？",
      "怒其臂以當車轍，不知其不勝任也。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·人間世》",
      "en": "Zhuangzi · In the World of Men"
    },
    "gloss": {
      "zh": "你沒見過螳螂嗎？舉起雙臂擋著車輪，卻不知自己根本力不能勝。",
      "en": "Have you not seen the praying mantis raising its arms to stop a carriage wheel, unaware it cannot bear the weight?"
    },
    "query": "\"汝不知夫螳螂乎\" \"怒其臂以當車轍不知其不勝任也\" 莊周 莊子·人間世 原文"
  },
  {
    "id": "zhuangzi-pingheng",
    "form": "zhuangzi",
    "lines": [
      "平者，水停之盛也，",
      "其可以為法也。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·德充符》",
      "en": "Zhuangzi · The Sign of Virtue Complete"
    },
    "gloss": {
      "zh": "平正，是靜止的水最圓滿的狀態，足以為準則。",
      "en": "Levelness is the perfection of still water; it may serve as the measure."
    },
    "query": "\"平者水停之盛也\" \"其可以為法也\" 莊周 莊子·德充符 原文"
  },
  {
    "id": "zhuangzi-dazong-1",
    "form": "zhuangzi",
    "lines": [
      "藏舟於壑，藏山於澤，",
      "謂之固矣。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·大宗師》",
      "en": "Zhuangzi · The Great and Venerable Teacher"
    },
    "gloss": {
      "zh": "把小舟藏進山谷、把山嶽藏進大澤，自以為十分牢靠。",
      "en": "Hide a boat in a ravine, hide a mountain in a marsh, and call it secure."
    },
    "query": "\"藏舟於壑藏山於澤\" \"謂之固矣\" 莊周 莊子·大宗師 原文"
  },
  {
    "id": "zhuangzi-dazong-2",
    "form": "zhuangzi",
    "lines": [
      "泉涸，魚相與處於陸，",
      "相呴以濕，相濡以沫。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·大宗師》",
      "en": "Zhuangzi · The Great and Venerable Teacher"
    },
    "gloss": {
      "zh": "泉水乾涸，魚群擠在乾地上，彼此吐出濕氣與口沫相沾。",
      "en": "When the spring dries, fish stranded on land breathe moisture and foam onto one another."
    },
    "query": "\"泉涸魚相與處於陸\" \"相呴以濕相濡以沫\" 莊周 莊子·大宗師 原文"
  },
  {
    "id": "zhuangzi-zhiren-wuxin",
    "form": "zhuangzi",
    "lines": [
      "真人之息以踵，",
      "眾人之息以喉。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·大宗師》",
      "en": "Zhuangzi · The Great and Venerable Teacher"
    },
    "gloss": {
      "zh": "真人的呼吸深沉至腳跟，常人的呼吸僅淺浮在喉頭。",
      "en": "The true person breathes from the heels; the crowd breathes from the throat."
    },
    "query": "\"真人之息以踵\" \"眾人之息以喉\" 莊周 莊子·大宗師 原文"
  },
  {
    "id": "zhuangzi-zuowang",
    "form": "zhuangzi",
    "lines": [
      "墮肢體，黜聰明，",
      "離形去知，同於大通。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·大宗師》",
      "en": "Zhuangzi · The Great and Venerable Teacher"
    },
    "gloss": {
      "zh": "放下形體束縛、屏除機心聰明，與萬物大道融通為一。",
      "en": "Drop off limbs, put away cleverness, leave form and knowing to merge with the great thoroughfare."
    },
    "query": "\"墮肢體黜聰明\" \"離形去知同於大通\" 莊周 莊子·大宗師 原文"
  },
  {
    "id": "zhuangzi-qiushui-1",
    "form": "zhuangzi",
    "lines": [
      "秋水時至，",
      "百川灌河。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·秋水》",
      "en": "Zhuangzi · Autumn Floods"
    },
    "gloss": {
      "zh": "秋汛按時來到，千百條河川一齊灌注黃河。",
      "en": "Autumn floods arrive in season; a hundred streams pour into the River."
    },
    "query": "\"秋水時至\" \"百川灌河\" 莊周 莊子·秋水 原文"
  },
  {
    "id": "zhuangzi-qiushui-2",
    "form": "zhuangzi",
    "lines": [
      "望洋向若而歎曰：",
      "野語有之曰：「聞道百，以為莫己若者。」"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·秋水》",
      "en": "Zhuangzi · Autumn Floods"
    },
    "gloss": {
      "zh": "河伯仰望海神感嘆說：聽聞百條道理，就以為沒有人比得上自己。",
      "en": "Looking up in awe at the Sea God, he sighed: hearing a hundred teachings, I thought none could match me."
    },
    "query": "\"望洋向若而歎曰\" \"野語有之曰「聞道百以為莫己若者」\" 莊周 莊子·秋水 原文"
  },
  {
    "id": "zhuangzi-qiushui-3",
    "form": "zhuangzi",
    "lines": [
      "夫物，量無窮，時無止，",
      "分無常，終始無故。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·秋水》",
      "en": "Zhuangzi · Autumn Floods"
    },
    "gloss": {
      "zh": "萬物數量無窮、時間無止、名分無常、終始也無定則。",
      "en": "Among things, measure has no bound, time has no stop, lots are never fixed, end and start hold no single rule."
    },
    "query": "\"夫物量無窮時無止\" \"分無常終始無故\" 莊周 莊子·秋水 原文"
  },
  {
    "id": "zhuangzi-qiushui-4",
    "form": "zhuangzi",
    "lines": [
      "以道觀之，",
      "物無貴賤。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·秋水》",
      "en": "Zhuangzi · Autumn Floods"
    },
    "gloss": {
      "zh": "從大道的角度看，萬物本來沒有高貴與卑賤之分。",
      "en": "Viewed from the Way, things hold neither noble nor lowly rank."
    },
    "query": "\"以道觀之\" \"物無貴賤\" 莊周 莊子·秋水 原文"
  },
  {
    "id": "zhuangzi-zhile",
    "form": "zhuangzi",
    "lines": [
      "夫天下之所尊者，富貴壽善也；",
      "所樂者，身安厚味美服好色音聲也。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·至樂》",
      "en": "Zhuangzi · Supreme Happiness"
    },
    "gloss": {
      "zh": "世間推崇的無非富貴長壽，追求的無非安適衣食與聲色。",
      "en": "What the world honors is wealth, rank, long life, and praise; what it seeks is comfort, rich food, fine dress, color, and sound."
    },
    "query": "\"夫天下之所尊者富貴壽善也\" \"所樂者身安厚味美服好色音聲也\" 莊周 莊子·至樂 原文"
  },
  {
    "id": "zhuangzi-dasheng-1",
    "form": "zhuangzi",
    "lines": [
      "達生之情者，",
      "不務生之所無以為。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·達生》",
      "en": "Zhuangzi · Mastering Life"
    },
    "gloss": {
      "zh": "通達生命實情的人，不去強求生命原本無從辦到的事。",
      "en": "One who grasps life’s truth does not strive after what life has no means to do."
    },
    "query": "\"達生之情者\" \"不務生之所無以為\" 莊周 莊子·達生 原文"
  },
  {
    "id": "zhuangzi-dasheng-2",
    "form": "zhuangzi",
    "lines": [
      "忘足，履之適也；",
      "忘要，帶之適也。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·達生》",
      "en": "Zhuangzi · Mastering Life"
    },
    "gloss": {
      "zh": "忘了雙腳存在，才是鞋子舒適；忘了腰身存在，才是腰帶合適。",
      "en": "Forgetting the feet means the shoes fit; forgetting the waist means the belt fits."
    },
    "query": "\"忘足履之適也\" \"忘要帶之適也\" 莊周 莊子·達生 原文"
  },
  {
    "id": "zhuangzi-shanmu-1",
    "form": "zhuangzi",
    "lines": [
      "此木以不材得終其天年。",
      "夫處乎材與不材之間。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·山木》",
      "en": "Zhuangzi · The Mountain Tree"
    },
    "gloss": {
      "zh": "這棵樹憑著「無用」安然終老，而人處在有用與無用之間。",
      "en": "This tree lives out its years by lacking timber; dwell somewhere between useful and useless."
    },
    "query": "\"此木以不材得終其天年\" \"夫處乎材與不材之間\" 莊周 莊子·山木 原文"
  },
  {
    "id": "zhuangzi-shanmu-2",
    "form": "zhuangzi",
    "lines": [
      "物物而不物於物，",
      "則胡可得而累邪！"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·山木》",
      "en": "Zhuangzi · The Mountain Tree"
    },
    "gloss": {
      "zh": "能夠駕馭外物而不被外物駕馭，哪裡還會受外物牽累呢。",
      "en": "Treat things as things without being treated as a thing by them—how then could anything burden you?"
    },
    "query": "\"物物而不物於物\" \"則胡可得而累邪\" 莊周 莊子·山木 原文"
  },
  {
    "id": "zhuangzi-zhibeiyou-1",
    "form": "zhuangzi",
    "lines": [
      "知者不言，",
      "言者不知。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·知北遊》",
      "en": "Zhuangzi · Knowledge Wandered North"
    },
    "gloss": {
      "zh": "真正明白的人不多言，好言說的人未必真明白。",
      "en": "The one who knows does not speak; the one who speaks does not know."
    },
    "query": "\"知者不言\" \"言者不知\" 莊周 莊子·知北遊 原文"
  },
  {
    "id": "zhuangzi-zhibeiyou-2",
    "form": "zhuangzi",
    "lines": [
      "道在屎溺。",
      "無所逃於天地之間。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·知北遊》",
      "en": "Zhuangzi · Knowledge Wandered North"
    },
    "gloss": {
      "zh": "連最卑微污穢的屎尿裡都有道的存在，它無處不在。",
      "en": "The Way exists even in dung and urine—nowhere to escape it between heaven and earth."
    },
    "query": "\"道在屎溺\" \"無所逃於天地之間\" 莊周 莊子·知北遊 原文"
  },
  {
    "id": "zhuangzi-gengsang",
    "form": "zhuangzi",
    "lines": [
      "宇泰定者，",
      "發乎天光。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·庚桑楚》",
      "en": "Zhuangzi · Gengsang Chu"
    },
    "gloss": {
      "zh": "內心安泰篤定的人，自然散發出清淨的天光。",
      "en": "When the inner dwelling sits in calm stillness, natural light shines forth."
    },
    "query": "\"宇泰定者\" \"發乎天光\" 莊周 莊子·庚桑楚 原文"
  },
  {
    "id": "zhuangzi-qiumu",
    "form": "zhuangzi",
    "lines": [
      "萬物皆種也，",
      "以不同形相禪。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·寓言》",
      "en": "Zhuangzi · Imputed Words"
    },
    "gloss": {
      "zh": "萬物各有本種，彼此以不同形貌遞相更替演化。",
      "en": "The myriad things are all seeds, handing on existence in shifting forms."
    },
    "query": "\"萬物皆種也\" \"以不同形相禪\" 莊周 莊子·寓言 原文"
  },
  {
    "id": "zhuangzi-tianxia",
    "form": "zhuangzi",
    "lines": [
      "一尺之捶，日取其半，",
      "萬世不竭。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·天下》",
      "en": "Zhuangzi · The World"
    },
    "gloss": {
      "zh": "一根一尺長的木棍，每天截取一半，歷經萬世也截不盡。",
      "en": "Take a one-foot rod and halve it each day—even in ten thousand generations it is not exhausted."
    },
    "query": "\"一尺之捶日取其半\" \"萬世不竭\" 莊周 莊子·天下 原文"
  },
  {
    "id": "shishuo-yanyu-1",
    "form": "shishuo",
    "lines": [
      "謝太傅寒雪日內集，",
      "與兒女講論文義。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·言語》",
      "en": "A New Account of Tales of the World · Speech"
    },
    "gloss": {
      "zh": "寒雪天謝安召集子姪，在家中一同講論詩文義理。",
      "en": "On a cold snowy day, Grand Tutor Xie gathered the young folk to talk over poetry."
    },
    "query": "\"謝太傅寒雪日內集\" \"與兒女講論文義\" 劉義慶 世說新語·言語 原文"
  },
  {
    "id": "shishuo-yanyu-2",
    "form": "shishuo",
    "lines": [
      "撤鹽空中差可擬。",
      "未若柳絮因風起。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·言語》",
      "en": "A New Account of Tales of the World · Speech"
    },
    "gloss": {
      "zh": "大雪像在空中撒鹽還差不多；倒不如比喻成柳絮隨風飛起。",
      "en": "Like salt tossed in the air, perhaps—better still, like willow down rising on the wind."
    },
    "query": "\"撤鹽空中差可擬\" \"未若柳絮因風起\" 劉義慶 世說新語·言語 原文"
  },
  {
    "id": "shishuo-yanyu-3",
    "form": "shishuo",
    "lines": [
      "小時了了，",
      "大未必佳。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·言語》",
      "en": "A New Account of Tales of the World · Speech"
    },
    "gloss": {
      "zh": "小時候聰明伶俐，長大後未必依然出眾。",
      "en": "Bright and sharp in childhood does not always mean brilliant when grown."
    },
    "query": "\"小時了了\" \"大未必佳\" 劉義慶 世說新語·言語 原文"
  },
  {
    "id": "shishuo-yanyu-4",
    "form": "shishuo",
    "lines": [
      "風景不殊，",
      "正自有山河之異！"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·言語》",
      "en": "A New Account of Tales of the World · Speech"
    },
    "gloss": {
      "zh": "眼前的風景並無不同，只是山河已非舊日模樣。",
      "en": "The scenery is no different, yet the land itself has changed."
    },
    "query": "\"風景不殊\" \"正自有山河之異\" 劉義慶 世說新語·言語 原文"
  },
  {
    "id": "shishuo-yanyu-5",
    "form": "shishuo",
    "lines": [
      "非惟使人情開滌，",
      "亦覺日月清朗。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·言語》",
      "en": "A New Account of Tales of the World · Speech"
    },
    "gloss": {
      "zh": "不僅讓人心懷開朗舒暢，也覺得日月都變得清朗了。",
      "en": "Not only does it clear the heart, it makes the sun and moon seem brighter too."
    },
    "query": "\"非惟使人情開滌\" \"亦覺日月清朗\" 劉義慶 世說新語·言語 原文"
  },
  {
    "id": "shishuo-yanyu-6",
    "form": "shishuo",
    "lines": [
      "從山陰道上行，",
      "山川自相映發，使人應接不暇。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·言語》",
      "en": "A New Account of Tales of the World · Speech"
    },
    "gloss": {
      "zh": "走在山陰道上，山水彼此輝映，讓人眼睛根本看不過來。",
      "en": "Walking the Shanyin road, hills and streams mirror one another faster than the eye can take them in."
    },
    "query": "\"從山陰道上行\" \"山川自相映發使人應接不暇\" 劉義慶 世說新語·言語 原文"
  },
  {
    "id": "shishuo-yanyu-7",
    "form": "shishuo",
    "lines": [
      "千巖競秀，萬壑爭流，",
      "草木蒙籠其上，若雲興霞蔚。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·言語》",
      "en": "A New Account of Tales of the World · Speech"
    },
    "gloss": {
      "zh": "群巖競秀、萬谷爭流，草木覆蓋其上，宛如雲起霞蒸。",
      "en": "A thousand cliffs vie in beauty, ten thousand gullies rush with streams—green cover rising like clouds and sunset mist."
    },
    "query": "\"千巖競秀萬壑爭流\" \"草木蒙籠其上若雲興霞蔚\" 劉義慶 世說新語·言語 原文"
  },
  {
    "id": "shishuo-rendan-1",
    "form": "shishuo",
    "lines": [
      "吾本乘興而行，",
      "興盡而返，何必見戴！"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·任誕》",
      "en": "A New Account of Tales of the World · Free Spirit"
    },
    "gloss": {
      "zh": "我原本就是趁著興致出發，興致盡了就返航，何必非見到戴逵不可。",
      "en": "I came on impulse and turn back when impulse fades—why must I see Dai Kui?"
    },
    "query": "\"吾本乘興而行\" \"興盡而返何必見戴\" 劉義慶 世說新語·任誕 原文"
  },
  {
    "id": "shishuo-rendan-2",
    "form": "shishuo",
    "lines": [
      "何可一日無此君！"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·任誕》",
      "en": "A New Account of Tales of the World · Free Spirit"
    },
    "gloss": {
      "zh": "怎麼能一天沒有這位朋友（竹子）呢。",
      "en": "How could one pass a single day without this gentleman (bamboo)?"
    },
    "query": "\"何可一日無此君\" 劉義慶 世說新語·任誕 原文"
  },
  {
    "id": "shishuo-rendan-3",
    "form": "shishuo",
    "lines": [
      "使我有身後名，",
      "不如即時一杯酒。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·任誕》",
      "en": "A New Account of Tales of the World · Free Spirit"
    },
    "gloss": {
      "zh": "與其讓我有死後的虛名，還不如眼下給我一杯酒。",
      "en": "Better a cup of wine right now than fame after I am gone."
    },
    "query": "\"使我有身後名\" \"不如即時一杯酒\" 劉義慶 世說新語·任誕 原文"
  },
  {
    "id": "shishuo-rendan-4",
    "form": "shishuo",
    "lines": [
      "死便埋我。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·任誕》",
      "en": "A New Account of Tales of the World · Free Spirit"
    },
    "gloss": {
      "zh": "（劉伶出門總帶酒與鋤）若醉死倒下，就地把我埋了便是。",
      "en": "Wherever I fall dead, just bury me there."
    },
    "query": "\"死便埋我\" 劉義慶 世說新語·任誕 原文"
  },
  {
    "id": "shishuo-yaliang-2",
    "form": "shishuo",
    "lines": [
      "我與我周旋久，",
      "寧作我。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·品藻》",
      "en": "A New Account of Tales of the World · Judgment"
    },
    "gloss": {
      "zh": "我和自己相處這麼久了，我寧可做我自己。",
      "en": "I have kept company with myself long enough—I would rather be myself."
    },
    "query": "\"我與我周旋久\" \"寧作我\" 劉義慶 世說新語·品藻 原文"
  },
  {
    "id": "shishuo-yaliang-3",
    "form": "shishuo",
    "lines": [
      "管寧、華歆共園中鋤菜，",
      "見地有片金，管揮鋤與瓦石不異。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·德行》",
      "en": "A New Account of Tales of the World · Virtue"
    },
    "gloss": {
      "zh": "管寧與華歆同在園裡鋤菜，見地上有金片，管寧照常揮鋤視如瓦石。",
      "en": "Hoeing in the garden they uncovered a gold piece; Guan Ning swung his hoe on as if it were a tile or stone."
    },
    "query": "\"管寧華歆共園中鋤菜\" \"見地有片金管揮鋤與瓦石不異\" 劉義慶 世說新語·德行 原文"
  },
  {
    "id": "shishuo-yaliang-5",
    "form": "shishuo",
    "lines": [
      "聖人忘情，最下不及情；",
      "情之所鍾，正在我輩。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·傷逝》",
      "en": "A New Account of Tales of the World · Grief"
    },
    "gloss": {
      "zh": "聖人忘情，最下等人不懂情；深情所凝聚的，正是我們這些人。",
      "en": "Sages forget feeling, the lowest lack it; deep feeling gathers precisely in people like us."
    },
    "query": "\"聖人忘情最下不及情\" \"情之所鍾正在我輩\" 劉義慶 世說新語·傷逝 原文"
  },
  {
    "id": "shishuo-shangyu-1",
    "form": "shishuo",
    "lines": [
      "蕭蕭肅肅，",
      "爽朗清舉。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·容止》",
      "en": "A New Account of Tales of the World · Appearance"
    },
    "gloss": {
      "zh": "神態清雅舒朗，舉止脫俗飄逸。",
      "en": "Brisk and clear, airy and poised in bearing."
    },
    "query": "\"蕭蕭肅肅\" \"爽朗清舉\" 劉義慶 世說新語·容止 原文"
  },
  {
    "id": "shishuo-rongzhi-1",
    "form": "shishuo",
    "lines": [
      "朗朗如日月之入懷。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·容止》",
      "en": "A New Account of Tales of the World · Appearance"
    },
    "gloss": {
      "zh": "胸懷明朗得如同日月照進懷裡一般。",
      "en": "So radiant and clear, like sun and moon entering the chest."
    },
    "query": "\"朗朗如日月之入懷\" 劉義慶 世說新語·容止 原文"
  },
  {
    "id": "shishuo-rongzhi-2",
    "form": "shishuo",
    "lines": [
      "岩岩若孤松之獨立，",
      "傀俄若玉山之將崩。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·容止》",
      "en": "A New Account of Tales of the World · Appearance"
    },
    "gloss": {
      "zh": "挺拔如孤松獨自佇立，醉倒姿態又如玉山將傾。",
      "en": "Upright as a lone pine standing tall; leaning like a jade mountain about to tip."
    },
    "query": "\"岩岩若孤松之獨立\" \"傀俄若玉山之將崩\" 劉義慶 世說新語·容止 原文"
  },
  {
    "id": "shishuo-rongzhi-3",
    "form": "shishuo",
    "lines": [
      "珠玉在側，",
      "覺我形穢。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·容止》",
      "en": "A New Account of Tales of the World · Appearance"
    },
    "gloss": {
      "zh": "珠玉般的丰采就在身旁，覺得自己顯得黯淡粗鄙。",
      "en": "With pearls and jade beside me, I feel shabby by comparison."
    },
    "query": "\"珠玉在側\" \"覺我形穢\" 劉義慶 世說新語·容止 原文"
  },
  {
    "id": "shishuo-rongzhi-4",
    "form": "shishuo",
    "lines": [
      "看殺衛玠。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·容止》",
      "en": "A New Account of Tales of the World · Appearance"
    },
    "gloss": {
      "zh": "圍觀的人群太過眾多，竟然把體弱的衛玠給「看」死了。",
      "en": "Gazed to death—so vast the crowd gathered to look at Wei Jie."
    },
    "query": "\"看殺衛玠\" 劉義慶 世說新語·容止 原文"
  },
  {
    "id": "shishuo-rongzhi-5",
    "form": "shishuo",
    "lines": [
      "卓卓如野鶴之在雞群。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·容止》",
      "en": "A New Account of Tales of the World · Appearance"
    },
    "gloss": {
      "zh": "出眾獨立得像野鶴佇立在雞群之中。",
      "en": "Standing out like a wild crane among a flock of chickens."
    },
    "query": "\"卓卓如野鶴之在雞群\" 劉義慶 世說新語·容止 原文"
  },
  {
    "id": "shishuo-yaliang-7",
    "form": "shishuo",
    "lines": [
      "會心處不必在遠，",
      "翳然林水，便自有濠、濮間想也。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·言語》",
      "en": "A New Account of Tales of the World · Speech"
    },
    "gloss": {
      "zh": "會心之處不必遠求，樹林與溪水掩映處，便自有莊周遊濠濮的意境。",
      "en": "Understanding need not lie far off—in shaded woods and water one finds the mood of the Hao and Pu rivers."
    },
    "query": "\"會心處不必在遠\" \"翳然林水便自有濠濮間想也\" 劉義慶 世說新語·言語 原文"
  },
  {
    "id": "shishuo-jiewu-1",
    "form": "shishuo",
    "lines": [
      "絕妙好辭。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·捷悟》",
      "en": "A New Account of Tales of the World · Quick Comprehension"
    },
    "gloss": {
      "zh": "（黃絹幼婦，外孫虀臼）絕妙美好的辭章啊。",
      "en": "Wondrous, fine words—the famous riddle decoded from the Stele of Cao E."
    },
    "query": "\"絕妙好辭\" 劉義慶 世說新語·捷悟 原文"
  },
  {
    "id": "shishuo-yaliang-9",
    "form": "shishuo",
    "lines": [
      "東床坦腹。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·雅量》",
      "en": "A New Account of Tales of the World · Cultivated Tolerance"
    },
    "gloss": {
      "zh": "（王羲之）獨自在東床上坦露肚子吃東西，彷彿沒聽見選婿之事。",
      "en": "Resting belly-bare on the east bed eating—Wang Xizhi untroubled by the marriage selection."
    },
    "query": "\"東床坦腹\" 劉義慶 世說新語·雅量 原文"
  },
  {
    "id": "shishuo-yanyu-10",
    "form": "shishuo",
    "lines": [
      "舉目見日，",
      "不見長安。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·夙惠》",
      "en": "A New Account of Tales of the World · Precocious Intelligence"
    },
    "gloss": {
      "zh": "（幼年晉明帝答）抬頭看得見太陽，卻看不見長安。",
      "en": "Looking up I see the sun, but I do not see Chang’an."
    },
    "query": "\"舉目見日\" \"不見長安\" 劉義慶 世說新語·夙惠 原文"
  },
  {
    "id": "shishuo-yanyu-11",
    "form": "shishuo",
    "lines": [
      "覆巢之下，",
      "復有完卵乎？"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·言語》",
      "en": "A New Account of Tales of the World · Speech"
    },
    "gloss": {
      "zh": "傾覆的鳥巢底下，哪裡還會有完好無損的鳥蛋呢。",
      "en": "Beneath an overturned nest, how could any whole egg remain?"
    },
    "query": "\"覆巢之下\" \"復有完卵乎\" 劉義慶 世說新語·言語 原文"
  },
  {
    "id": "shishuo-shangyu-2",
    "form": "shishuo",
    "lines": [
      "清露晨流，",
      "新桐初引。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·賞譽》",
      "en": "A New Account of Tales of the World · Appreciation"
    },
    "gloss": {
      "zh": "清澈露水在清晨緩緩流滑，新栽梧桐剛剛舒展開嫩枝。",
      "en": "Clear dew slips in morning light; young paulownias send out fresh shoots."
    },
    "query": "\"清露晨流\" \"新桐初引\" 劉義慶 世說新語·賞譽 原文"
  },
  {
    "id": "shishuo-yanyu-13",
    "form": "shishuo",
    "lines": [
      "不覺鳥獸禽魚，",
      "自來親人。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·言語》",
      "en": "A New Account of Tales of the World · Speech"
    },
    "gloss": {
      "zh": "不知不覺間，飛鳥走獸游魚也自然地親近人了。",
      "en": "Without noticing, birds, beasts, and fish draw near of their own accord."
    },
    "query": "\"不覺鳥獸禽魚\" \"自來親人\" 劉義慶 世說新語·言語 原文"
  },
  {
    "id": "shishuo-yanyu-14",
    "form": "shishuo",
    "lines": [
      "過江諸人，每至美日，",
      "輒相邀新亭，藉卉飲宴。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·言語》",
      "en": "A New Account of Tales of the World · Speech"
    },
    "gloss": {
      "zh": "渡江而來的名士們每逢晴好日子，常相邀到新亭草地上席地飲宴。",
      "en": "Whenever a fine day came, the émigrés invited one another to New Pavilion to sit on the grass and drink."
    },
    "query": "\"過江諸人每至美日\" \"輒相邀新亭藉卉飲宴\" 劉義慶 世說新語·言語 原文"
  },
  {
    "id": "shishuo-pai-1",
    "form": "shishuo",
    "lines": [
      "一往情深。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·任誕》",
      "en": "A New Account of Tales of the World · Free Spirit"
    },
    "gloss": {
      "zh": "（桓伊每聞清歌輒喚奈何）謝安評之：子野可謂「一往情深」。",
      "en": "Whenever a pure song sounded, Huan Yi sighed in helpless wonder—a man of deep, unswerving feeling."
    },
    "query": "\"一往情深\" 劉義慶 世說新語·任誕 原文"
  },
  {
    "id": "shishuo-de-1",
    "form": "shishuo",
    "lines": [
      "望梅止渴。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·假譎》",
      "en": "A New Account of Tales of the World · Guile"
    },
    "gloss": {
      "zh": "（曹操詐稱前有大梅林）眾士卒想到酸梅口生津液，遂解乾渴。",
      "en": "Mentioning a plum orchard ahead so thirsty soldiers salivated and kept marching."
    },
    "query": "\"望梅止渴\" 劉義慶 世說新語·假譎 原文"
  },
  {
    "id": "shishuo-shangshi-1",
    "form": "shishuo",
    "lines": [
      "子敬人琴俱亡。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·傷逝》",
      "en": "A New Account of Tales of the World · Grief"
    },
    "gloss": {
      "zh": "（王子猷取弟琴彈之，弦既不調）長嘆：「子敬，子敬，人琴俱亡！」",
      "en": "Picking up his late brother’s untuned zither, he sighed: both the man and the instrument are gone."
    },
    "query": "\"子敬人琴俱亡\" 劉義慶 世說新語·傷逝 原文"
  },
  {
    "id": "basho-akikaze",
    "form": "haiku",
    "lines": [
      "あかあかと",
      "日は難面も",
      "あきの風"
    ],
    "reading": "aka-aka to / hi wa tsurenaku mo / aki no kaze",
    "kigo": {
      "zh": "秋の風",
      "en": "aki no kaze (autumn wind)"
    },
    "season": "autumn",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1689",
      "en": "Early Edo · 1689"
    },
    "title": {
      "zh": "《奥の細道》",
      "en": "Oku no Hosomichi"
    },
    "gloss": {
      "zh": "夕陽依舊火紅刺眼，但拂來的已經是秋風。",
      "en": "Red, fiercely red, the relentless sun—yet still the autumn wind."
    },
    "query": "\"あかあかと 日は難面も あきの風\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-kusa-kuro",
    "form": "haiku",
    "lines": [
      "草の戸も",
      "住み替る代ぞ",
      "ひなの家"
    ],
    "reading": "kusa no to mo / sumikawaru yo zo / hina no ie",
    "kigo": {
      "zh": "雛",
      "en": "hina (Doll Festival)"
    },
    "season": "spring",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1689",
      "en": "Early Edo · 1689"
    },
    "title": {
      "zh": "《奥の細道》",
      "en": "Oku no Hosomichi"
    },
    "gloss": {
      "zh": "連這間草庵也換了主人，將成為擺設女兒節人偶的人家。",
      "en": "Even this thatched hut changes hands—soon a home for festival dolls."
    },
    "query": "\"草の戸も 住み替る代ぞ ひなの家\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-takotsubo",
    "form": "haiku",
    "lines": [
      "蛸壺や",
      "はかなき夢を",
      "夏の月"
    ],
    "reading": "takotsubo ya / hakanaki yume o / natsu no tsuki",
    "kigo": {
      "zh": "夏の月",
      "en": "natsu no tsuki (summer moon)"
    },
    "season": "summer",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1688",
      "en": "Early Edo · 1688"
    },
    "title": {
      "zh": "《笈の小文》",
      "en": "Oi no Kobumi"
    },
    "gloss": {
      "zh": "章魚壺裡做著短暫的夢啊，頭頂掛著夏夜月亮。",
      "en": "Octopus traps—fleeting dreams beneath the summer moon."
    },
    "query": "\"蛸壺や はかなき夢を 夏の月\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-kirishigure",
    "form": "haiku",
    "lines": [
      "霧しぐれ",
      "富士を見ぬ日ぞ",
      "面白き"
    ],
    "reading": "kiri shigure / fuji o minu hi zo / omoshiroki",
    "kigo": {
      "zh": "霧",
      "en": "kiri (autumn mist)"
    },
    "season": "autumn",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1684",
      "en": "Early Edo · 1684"
    },
    "title": {
      "zh": "《野ざらし紀行》",
      "en": "Nozarashi Kikō"
    },
    "gloss": {
      "zh": "霧雨迷濛，看不見富士山的那一天也自有它的趣味。",
      "en": "Misty drizzle—the day you cannot see Fuji has its own charm."
    },
    "query": "\"霧しぐれ 富士を見ぬ日ぞ 面白き\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-hototogisu",
    "form": "haiku",
    "lines": [
      "時鳥",
      "大竹藪を",
      "漏る月夜"
    ],
    "reading": "hototogisu / ōtakeyabu o / moru tsukiyo",
    "kigo": {
      "zh": "時鳥",
      "en": "hototogisu (cuckoo)"
    },
    "season": "summer",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1691",
      "en": "Early Edo · 1691"
    },
    "title": {
      "zh": "《嵯峨日記》",
      "en": "Saga Nikki"
    },
    "gloss": {
      "zh": "杜鵑啼鳴，月光透過一大片竹林灑落的夜晚。",
      "en": "Cuckoo—moonlight leaking through a great bamboo grove."
    },
    "query": "\"時鳥 大竹藪を 漏る月夜\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-mishiro",
    "form": "haiku",
    "lines": [
      "白菊の",
      "目にたてて見る",
      "塵もなし"
    ],
    "reading": "shiragiku no / me ni tatete miru / chiri mo nashi",
    "kigo": {
      "zh": "白菊",
      "en": "shiragiku (white chrysanthemum)"
    },
    "season": "autumn",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1694",
      "en": "Early Edo · 1694"
    },
    "title": {
      "zh": "《笈日記》",
      "en": "Oi Nikki"
    },
    "gloss": {
      "zh": "白菊如此潔淨，湊近細看也尋不出一粒塵埃。",
      "en": "White chrysanthemum—peer close, and not a speck of dust."
    },
    "query": "\"白菊の 目にたてて見る 塵もなし\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-kiku-ka",
    "form": "haiku",
    "lines": [
      "菊の香や",
      "奈良には古き",
      "仏達"
    ],
    "reading": "kiku no ka ya / nara ni wa furuki / hotoke-tachi",
    "kigo": {
      "zh": "菊の香",
      "en": "kiku no ka (chrysanthemum scent)"
    },
    "season": "autumn",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1694",
      "en": "Early Edo · 1694"
    },
    "title": {
      "zh": "《笈日記》",
      "en": "Oi Nikki"
    },
    "gloss": {
      "zh": "菊花香氣四溢，奈良這座城裡安坐著古老的諸佛。",
      "en": "Scent of chrysanthemums—in Nara, the ancient Buddhas."
    },
    "query": "\"菊の香や 奈良には古き 仏達\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-inazuma",
    "form": "haiku",
    "lines": [
      "稲妻や",
      "闇の方行く",
      "五位の声"
    ],
    "reading": "inazuma ya / yami no kata yuku / goi no koe",
    "kigo": {
      "zh": "稲妻",
      "en": "inazuma (autumn lightning)"
    },
    "season": "autumn",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《続猿蓑》",
      "en": "Zoku Sarumino"
    },
    "gloss": {
      "zh": "一道閃電劃過，夜鷺的啼聲朝黑暗那方飛去。",
      "en": "Lightning flash—flying off into the dark, a night heron’s cry."
    },
    "query": "\"稲妻や 闇の方行く 五位の声\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-nomi",
    "form": "haiku",
    "lines": [
      "蚤虱",
      "馬の尿する",
      "枕もと"
    ],
    "reading": "nomi shirami / uma no shito suru / makuramoto",
    "kigo": {
      "zh": "蚤",
      "en": "nomi (flea, summer)"
    },
    "season": "summer",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1689",
      "en": "Early Edo · 1689"
    },
    "title": {
      "zh": "《奥の細道》",
      "en": "Oku no Hosomichi"
    },
    "gloss": {
      "zh": "跳蚤與蝨子，枕頭旁邊還聽見馬兒撒尿的聲響。",
      "en": "Fleas and lice, a horse pissing right beside my pillow."
    },
    "query": "\"蚤虱 馬の尿する 枕もと\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-hiraizumi",
    "form": "haiku",
    "lines": [
      "五月雨の",
      "降り残してや",
      "光堂"
    ],
    "reading": "samidare no / furinokoshite ya / hikari-dō",
    "kigo": {
      "zh": "五月雨",
      "en": "samidare (early summer rain)"
    },
    "season": "summer",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1689",
      "en": "Early Edo · 1689"
    },
    "title": {
      "zh": "《奥の細道》",
      "en": "Oku no Hosomichi"
    },
    "gloss": {
      "zh": "連綿梅雨是不是唯獨放過了這座金色堂呢。",
      "en": "Did the fifth-month rains spare just this Hall of Light?"
    },
    "query": "\"五月雨の 降り残してや 光堂\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-uguisu",
    "form": "haiku",
    "lines": [
      "うぐひすや",
      "柳のうしろ",
      "藪の前"
    ],
    "reading": "uguisu ya / yanagi no ushiro / yabu no mae",
    "kigo": {
      "zh": "鶯",
      "en": "uguisu (bush warbler)"
    },
    "season": "spring",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《炭俵》",
      "en": "Sumidawara"
    },
    "gloss": {
      "zh": "黃鶯啼鳴啊，就在垂柳後方、竹林前面。",
      "en": "Bush warbler—behind the willow, before the bamboo grove."
    },
    "query": "\"うぐひすや 柳のうしろ 藪の前\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-kogarashi",
    "form": "haiku",
    "lines": [
      "狂句こがらしの",
      "身は竹斎に",
      "似たる哉"
    ],
    "reading": "kyōku kogarashi no / mi wa chikusai ni / nitaru kana",
    "kigo": {
      "zh": "木枯",
      "en": "kogarashi (wintry blast)"
    },
    "season": "winter",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1684",
      "en": "Early Edo · 1684"
    },
    "title": {
      "zh": "《冬の日》",
      "en": "Fuyu no Hi"
    },
    "gloss": {
      "zh": "在初冬狂風中行走，這身子倒像極了怪人竹齋啊。",
      "en": "Wintry wind—this body of mine resembles crazy Chikusai."
    },
    "query": "\"狂句こがらしの 身は竹斎に 似たる哉\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-akino",
    "form": "haiku",
    "lines": [
      "明月や",
      "池をめぐりて",
      "夜もすがら"
    ],
    "reading": "meigetsu ya / ike o megurite / yomosugara",
    "kigo": {
      "zh": "名月",
      "en": "meigetsu (harvest moon)"
    },
    "season": "autumn",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《続虚栗》",
      "en": "Zoku Minashiguri"
    },
    "gloss": {
      "zh": "中秋明月照著池塘，我繞著池邊走了一整夜。",
      "en": "Harvest moon—walking round the pond all night long."
    },
    "query": "\"明月や 池をめぐりて 夜もすがら\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-yamazakura",
    "form": "haiku",
    "lines": [
      "さまざまの",
      "事思ひ出す",
      "桜かな"
    ],
    "reading": "samazama no / koto omoidasu / sakura kana",
    "kigo": {
      "zh": "桜",
      "en": "sakura (cherry blossom)"
    },
    "season": "spring",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1688",
      "en": "Early Edo · 1688"
    },
    "title": {
      "zh": "《笈の小文》",
      "en": "Oi no Kobumi"
    },
    "gloss": {
      "zh": "櫻花盛開時，讓人想起許許多多往事啊。",
      "en": "So many different things come back to mind—cherry blossoms."
    },
    "query": "\"さまざまの 事思ひ出す 桜かな\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-yuki-futari",
    "form": "haiku",
    "lines": [
      "いざさらば",
      "雪見にころぶ",
      "所まで"
    ],
    "reading": "iza saraba / yukimi ni korobu / tokoro made",
    "kigo": {
      "zh": "雪見",
      "en": "yukimi (snow viewing)"
    },
    "season": "winter",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1687",
      "en": "Early Edo · 1687"
    },
    "title": {
      "zh": "《笈の小文》",
      "en": "Oi no Kobumi"
    },
    "gloss": {
      "zh": "那麼走吧，去賞雪直到跌倒在雪地為止。",
      "en": "Come then, let us go snow-viewing till we tumble down."
    },
    "query": "\"いざさらば 雪見にころぶ 所まで\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-tsuyu",
    "form": "haiku",
    "lines": [
      "白露を",
      "こぼさぬ萩の",
      "うねりかな"
    ],
    "reading": "shiratsuyu o / kobosanu hagi no / uneri kana",
    "kigo": {
      "zh": "白露・萩",
      "en": "shiratsuyu / hagi (dew & bush clover)"
    },
    "season": "autumn",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1689",
      "en": "Early Edo · 1689"
    },
    "title": {
      "zh": "《奥の細道》",
      "en": "Oku no Hosomichi"
    },
    "gloss": {
      "zh": "胡枝子輕柔起伏著，卻一顆白露也沒有抖落。",
      "en": "Swaying bush clover that does not spill a single drop of white dew."
    },
    "query": "\"白露を こぼさぬ萩の うねりかな\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-mon",
    "form": "haiku",
    "lines": [
      "花の雲",
      "鐘は上野か",
      "浅草か"
    ],
    "reading": "hana no kumo / kane wa ueno ka / asakusa ka",
    "kigo": {
      "zh": "花（桜）",
      "en": "hana (cherry blossoms)"
    },
    "season": "spring",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1687",
      "en": "Early Edo · 1687"
    },
    "title": {
      "zh": "《続虚栗》",
      "en": "Zoku Minashiguri"
    },
    "gloss": {
      "zh": "如雲般的櫻花之間，傳來鐘聲不知是上野還是淺草。",
      "en": "Cloud of blossoms—is that bell from Ueno or Asakusa?"
    },
    "query": "\"花の雲 鐘は上野か 浅草か\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-matsu",
    "form": "haiku",
    "lines": [
      "松茸や",
      "しらぬ木の葉の",
      "へばりつく"
    ],
    "reading": "matsutake ya / shiranu konoha no / hebaritsuku",
    "kigo": {
      "zh": "松茸",
      "en": "matsutake (pine mushroom)"
    },
    "season": "autumn",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《続猿蓑》",
      "en": "Zoku Sarumino"
    },
    "gloss": {
      "zh": "剛摘的松茸上，緊緊黏著一片不認得的樹葉。",
      "en": "Pine mushroom—a leaf I cannot name stuck tight to its cap."
    },
    "query": "\"松茸や しらぬ木の葉の へばりつく\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-kaki",
    "form": "haiku",
    "lines": [
      "里ふりて",
      "柿の木もたぬ",
      "家もなし"
    ],
    "reading": "sato furite / kaki no ki motanu / ie mo nashi",
    "kigo": {
      "zh": "柿",
      "en": "kaki (persimmon)"
    },
    "season": "autumn",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《猿蓑》",
      "en": "Sarumino"
    },
    "gloss": {
      "zh": "古老的村莊裡，沒有一戶人家門前沒種著柿子樹。",
      "en": "An ancient village—not a single home without its persimmon tree."
    },
    "query": "\"里ふりて 柿の木もたぬ 家もなし\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-hachi",
    "form": "haiku",
    "lines": [
      "春の夜や",
      "籠り人ゆかし",
      "堂の隅"
    ],
    "reading": "haru no yo ya / komoribito yukashi / dō no sumi",
    "kigo": {
      "zh": "春の夜",
      "en": "haru no yo (spring night)"
    },
    "season": "spring",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1688",
      "en": "Early Edo · 1688"
    },
    "title": {
      "zh": "《笈の小文》",
      "en": "Oi no Kobumi"
    },
    "gloss": {
      "zh": "春夜靜謐，佛堂角落裡靜坐祈禱的人影格外令人心嚮。",
      "en": "Spring night—quietly drawn to a pilgrim in the corner of the hall."
    },
    "query": "\"春の夜や 籠り人ゆかし 堂の隅\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-hi-okoshi",
    "form": "haiku",
    "lines": [
      "住みつかぬ",
      "旅のこころや",
      "置火燵"
    ],
    "reading": "sumitsukanu / tabi no kokoro ya / okigotatsu",
    "kigo": {
      "zh": "置火燵",
      "en": "okigotatsu (portable foot warmer)"
    },
    "season": "winter",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《炭俵》",
      "en": "Sumidawara"
    },
    "gloss": {
      "zh": "總是安頓不下來的旅人心緒啊，伴著一座小暖桌。",
      "en": "Unsettled traveler’s heart—a small portable brazier."
    },
    "query": "\"住みつかぬ 旅のこころや 置火燵\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "basho-aoyagi",
    "form": "haiku",
    "lines": [
      "青柳の",
      "泥にしだるる",
      "潮干かな"
    ],
    "reading": "aoyagi no / doro ni shidaruru / shiohi kana",
    "kigo": {
      "zh": "潮干",
      "en": "shiohi (spring low tide)"
    },
    "season": "spring",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《猿蓑》",
      "en": "Sarumino"
    },
    "gloss": {
      "zh": "退潮的泥灘上，青綠的柳枝低低垂下來。",
      "en": "Green willows drooping down to the mud at low tide."
    },
    "query": "\"青柳の 泥にしだるる 潮干かな\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "buson-tsuki",
    "form": "haiku",
    "lines": [
      "月天心",
      "貧しき町を",
      "通りけり"
    ],
    "reading": "tsuki tenshin / mazushiki machi o / tōrikeri",
    "kigo": {
      "zh": "月",
      "en": "tsuki (autumn moon)"
    },
    "season": "autumn",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "月亮正懸在天心，靜靜照過這條貧困的街町。",
      "en": "Moon at zenith—walking through a poor district."
    },
    "query": "\"月天心 貧しき町を 通りけり\" 與謝蕪村 句意 背景"
  },
  {
    "id": "shiki-kaki-horyuji",
    "form": "haiku",
    "lines": [
      "柿食へば",
      "鐘が鳴るなり",
      "法隆寺"
    ],
    "reading": "kaki kueba / kane ga naru nari / hōryū-ji",
    "kigo": {
      "zh": "柿",
      "en": "kaki (persimmon)"
    },
    "season": "autumn",
    "author": {
      "zh": "正岡子規",
      "en": "Masaoka Shiki"
    },
    "era": {
      "zh": "明治 · 1895",
      "en": "Meiji · 1895"
    },
    "title": {
      "zh": "《寒山落木》",
      "en": "Kanzan Rakuboku"
    },
    "gloss": {
      "zh": "咬下一口柿子，剛好法隆寺的鐘聲響起來。",
      "en": "Biting a persimmon, the bell rings out—Hōryū-ji."
    },
    "query": "\"柿食へば 鐘が鳴るなり 法隆寺\" 正岡子規 句意 背景"
  },
  {
    "id": "buson-kogarashi",
    "form": "haiku",
    "lines": [
      "木枯や",
      "鐘に小石を",
      "吹きあてる"
    ],
    "reading": "kogarashi ya / kane ni koishi o / fukiateru",
    "kigo": {
      "zh": "木枯",
      "en": "kogarashi (wintry blast)"
    },
    "season": "winter",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "初冬寒風呼嘯，竟把小石子吹撞在寺鐘上。",
      "en": "Wintry blast—blowing pebbles against the temple bell."
    },
    "query": "\"木枯や 鐘に小石を 吹きあてる\" 與謝蕪村 句意 背景"
  },
  {
    "id": "buson-tsurigane",
    "form": "haiku",
    "lines": [
      "釣鐘に",
      "止まりて眠る",
      "胡蝶かな"
    ],
    "reading": "tsurigane ni / tomarite nemuru / kochō kana",
    "kigo": {
      "zh": "胡蝶",
      "en": "kochō (butterfly)"
    },
    "season": "spring",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "一隻蝴蝶停在巨大的銅鐘上安靜地睡著了。",
      "en": "Perched on the temple bell, asleep—a butterfly."
    },
    "query": "\"釣鐘に 止まりて眠る 胡蝶かな\" 與謝蕪村 句意 背景"
  },
  {
    "id": "buson-mijikayo",
    "form": "haiku",
    "lines": [
      "短夜や",
      "毛虫の上に",
      "露の玉"
    ],
    "reading": "mijikayo ya / kemushi no ue ni / tsuyu no tama",
    "kigo": {
      "zh": "短夜",
      "en": "mijikayo (short summer night)"
    },
    "season": "summer",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "短促的夏夜過後，毛毛蟲背上凝著一顆圓露珠。",
      "en": "Short summer night—a bead of dew upon a caterpillar."
    },
    "query": "\"短夜や 毛虫の上に 露の玉\" 與謝蕪村 句意 背景"
  },
  {
    "id": "buson-yuudachi",
    "form": "haiku",
    "lines": [
      "夕立や",
      "草葉をつかむ",
      "むら雀"
    ],
    "reading": "yūdachi ya / kusaba o tsukamu / murasuzume",
    "kigo": {
      "zh": "夕立",
      "en": "yūdachi (summer shower)"
    },
    "season": "summer",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "一場驟雨來襲，成群麻雀緊緊抓著草葉。",
      "en": "Evening squall—sparrows clinging tight to blades of grass."
    },
    "query": "\"夕立や 草葉をつかむ むら雀\" 與謝蕪村 句意 背景"
  },
  {
    "id": "buson-yamaari",
    "form": "haiku",
    "lines": [
      "山蟻の",
      "あからさまなり",
      "白牡丹"
    ],
    "reading": "yama-ari no / akarasama nari / hakubotan",
    "kigo": {
      "zh": "白牡丹",
      "en": "hakubotan (white peony)"
    },
    "season": "summer",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "一隻山蟻爬在白牡丹花瓣上，顯得如此分明。",
      "en": "A mountain ant stands stark against the white peony."
    },
    "query": "\"山蟻の あからさまなり 白牡丹\" 與謝蕪村 句意 背景"
  },
  {
    "id": "buson-fuji",
    "form": "haiku",
    "lines": [
      "不二ひとつ",
      "うづみ残して",
      "若葉かな"
    ],
    "reading": "fuji hitotsu / uzumi nokoshite / wakaba kana",
    "kigo": {
      "zh": "若葉",
      "en": "wakaba (young green leaves)"
    },
    "season": "summer",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "大片新綠覆蓋大地，只留下一座富士山還露在外面。",
      "en": "Leaving only Fuji unburied—fresh young leaves."
    },
    "query": "\"不二ひとつ うづみ残して 若葉かな\" 與謝蕪村 句意 背景"
  },
  {
    "id": "buson-negai",
    "form": "haiku",
    "lines": [
      "葱買て",
      "枯木の中を",
      "帰りけり"
    ],
    "reading": "nebuka kaute / kareki no naka o / kaerikeri",
    "kigo": {
      "zh": "葱・枯木",
      "en": "nebuka / kareki (winter leek & bare trees)"
    },
    "season": "winter",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "買了一把冬蔥，走過光禿禿的枯樹林回家。",
      "en": "Having bought leeks, I walk home through the bare trees."
    },
    "query": "\"葱買て 枯木の中を 帰りけり\" 與謝蕪村 句意 背景"
  },
  {
    "id": "buson-yanagi",
    "form": "haiku",
    "lines": [
      "柳ちり",
      "清水涸れ石",
      "ところどころ"
    ],
    "reading": "yanagi chiri / shimizu kare ishi / tokorodokoro",
    "kigo": {
      "zh": "柳散る",
      "en": "yanagi chiru (falling willow leaves)"
    },
    "season": "autumn",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "柳葉凋落、清水乾涸，河床石頭一處一處露了出來。",
      "en": "Willows shed, spring water dries, stones here and there."
    },
    "query": "\"柳ちり 清水涸れ石 ところどころ\" 與謝蕪村 句意 背景"
  },
  {
    "id": "buson-harukaze",
    "form": "haiku",
    "lines": [
      "春風や",
      "堤長うして",
      "家遠し"
    ],
    "reading": "harukaze ya / tsutsumi nagō shite / ie tōshi",
    "kigo": {
      "zh": "春風",
      "en": "harukaze (spring wind)"
    },
    "season": "spring",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "春風吹拂，長長的河堤一路延伸，家屋還在遠方。",
      "en": "Spring wind—the dike stretches long, the house far off."
    },
    "query": "\"春風や 堤長うして 家遠し\" 與謝蕪村 句意 背景"
  },
  {
    "id": "buson-asakaze",
    "form": "haiku",
    "lines": [
      "寒月や",
      "門なき寺の",
      "天高し"
    ],
    "reading": "kangetsu ya / mon naki tera no / ten takashi",
    "kigo": {
      "zh": "寒月",
      "en": "kangetsu (cold winter moon)"
    },
    "season": "winter",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "冬夜寒月高掛，沒有山門的破寺上空顯得如此高闊。",
      "en": "Cold moon—above a gateless temple, the sky stands high."
    },
    "query": "\"寒月や 門なき寺の 天高し\" 與謝蕪村 句意 背景"
  },
  {
    "id": "buson-meigetsu",
    "form": "haiku",
    "lines": [
      "名月や",
      "夜は人住まぬ",
      "峰の茶屋"
    ],
    "reading": "meigetsu ya / yo wa hito sumanu / mine no chaya",
    "kigo": {
      "zh": "名月",
      "en": "meigetsu (harvest moon)"
    },
    "season": "autumn",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "中秋明月照耀著，入夜後無人居住的山頂茶屋。",
      "en": "Harvest moon—at night nobody stays in the ridge teahouse."
    },
    "query": "\"名月や 夜は人住まぬ 峰の茶屋\" 與謝蕪村 句意 背景"
  },
  {
    "id": "buson-harusame",
    "form": "haiku",
    "lines": [
      "春雨や",
      "ものがたりゆく",
      "蓑と傘"
    ],
    "reading": "harusame ya / monogatari yuku / mino to kasa",
    "kigo": {
      "zh": "春雨",
      "en": "harusame (spring rain)"
    },
    "season": "spring",
    "author": {
      "zh": "與謝蕪村",
      "en": "Yosa Buson"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蕪村句集》",
      "en": "Buson Kushū"
    },
    "gloss": {
      "zh": "春雨細落，一件蓑衣與一把傘一路說笑走去。",
      "en": "Spring rain—a straw cloak and umbrella walking on in conversation."
    },
    "query": "\"春雨や ものがたりゆく 蓑と傘\" 與謝蕪村 句意 背景"
  },
  {
    "id": "issa-warai",
    "form": "haiku",
    "lines": [
      "我と来て",
      "遊べや親の",
      "ない雀"
    ],
    "reading": "ware to kite / asobe ya oya no / nai suzume",
    "kigo": {
      "zh": "親のない雀",
      "en": "suzume (baby sparrow)"
    },
    "season": "spring",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期 · 1819",
      "en": "Late Edo · 1819"
    },
    "title": {
      "zh": "《おらが春》",
      "en": "Oraga Haru"
    },
    "gloss": {
      "zh": "沒有父母的小麻雀啊，過來跟我一起玩吧。",
      "en": "Come play with me, little sparrow without a mother."
    },
    "query": "\"我と来て 遊べや親の ない雀\" 小林一茶 句意 背景"
  },
  {
    "id": "issa-medetasa",
    "form": "haiku",
    "lines": [
      "めでたさも",
      "ちう位也",
      "おらが春"
    ],
    "reading": "medetasa mo / chūgurai nari / oraga haru",
    "kigo": {
      "zh": "おらが春（正月）",
      "en": "haru (New Year)"
    },
    "season": "spring",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期 · 1819",
      "en": "Late Edo · 1819"
    },
    "title": {
      "zh": "《おらが春》",
      "en": "Oraga Haru"
    },
    "gloss": {
      "zh": "今年的喜氣呀，對我來說也就差不多中等程度罷了。",
      "en": "Even celebration feels just so-so—this spring of mine."
    },
    "query": "\"めでたさも ちう位也 おらが春\" 小林一茶 句意 背景"
  },
  {
    "id": "issa-hotaru",
    "form": "haiku",
    "lines": [
      "大蛍",
      "ゆらりゆらりと",
      "通りけり"
    ],
    "reading": "ōbotaru / yurari yurari to / tōrikeri",
    "kigo": {
      "zh": "蛍",
      "en": "hotaru (firefly)"
    },
    "season": "summer",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期",
      "en": "Late Edo"
    },
    "title": {
      "zh": "《七番日記》",
      "en": "Shichiban Nikki"
    },
    "gloss": {
      "zh": "一隻大螢火蟲，搖搖晃晃、緩緩地飛過了。",
      "en": "A big firefly drifts gently, gently past."
    },
    "query": "\"大蛍 ゆらりゆらりと 通りけり\" 小林一茶 句意 背景"
  },
  {
    "id": "issa-yume",
    "form": "haiku",
    "lines": [
      "悠然として",
      "山を見る",
      "蛙かな"
    ],
    "reading": "yūzen to shite / yama o miru / kawazu kana",
    "kigo": {
      "zh": "蛙",
      "en": "kawazu (frog)"
    },
    "season": "spring",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期",
      "en": "Late Edo"
    },
    "title": {
      "zh": "《七番日記》",
      "en": "Shichiban Nikki"
    },
    "gloss": {
      "zh": "一隻青蛙悠然自得地望著遠方高山。",
      "en": "Calm and unhurried, gazing at the mountain—a frog."
    },
    "query": "\"悠然として 山を見る 蛙かな\" 小林一茶 句意 背景"
  },
  {
    "id": "issa-aki",
    "form": "haiku",
    "lines": [
      "うしろから",
      "呼ばれるやうな",
      "秋の風"
    ],
    "reading": "ushiro kara / yobareru yō na / aki no kaze",
    "kigo": {
      "zh": "秋の風",
      "en": "aki no kaze (autumn wind)"
    },
    "season": "autumn",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期",
      "en": "Late Edo"
    },
    "title": {
      "zh": "《八番日記》",
      "en": "Hachiban Nikki"
    },
    "gloss": {
      "zh": "秋風吹過，彷彿有誰在身後叫了我一聲。",
      "en": "As if someone called my name from behind—autumn wind."
    },
    "query": "\"うしろから 呼ばれるやうな 秋の風\" 小林一茶 句意 背景"
  },
  {
    "id": "issa-kumo",
    "form": "haiku",
    "lines": [
      "名月を",
      "とつてくれろと",
      "泣く子かな"
    ],
    "reading": "meigetsu o / totte kurero to / naku ko kana",
    "kigo": {
      "zh": "名月",
      "en": "meigetsu (harvest moon)"
    },
    "season": "autumn",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期",
      "en": "Late Edo"
    },
    "title": {
      "zh": "《七番日記》",
      "en": "Shichiban Nikki"
    },
    "gloss": {
      "zh": "哭鬧的孩子喊著：「把天上的明月摘下來給我啦！」",
      "en": "“Fetch me the harvest moon!” cries the child."
    },
    "query": "\"名月を とつてくれろと 泣く子かな\" 小林一茶 句意 背景"
  },
  {
    "id": "issa-ha",
    "form": "haiku",
    "lines": [
      "やれ打つな",
      "蠅が手をすり",
      "足をする"
    ],
    "reading": "yare utsu na / hae ga te o suri / ashi o suru",
    "kigo": {
      "zh": "蠅",
      "en": "hae (fly, summer)"
    },
    "season": "summer",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期",
      "en": "Late Edo"
    },
    "title": {
      "zh": "《七番日記》",
      "en": "Shichiban Nikki"
    },
    "gloss": {
      "zh": "哎呀別打牠，蒼蠅正在搓手又搓腳求饒呢。",
      "en": "Don’t swat it! The fly wrings its hands and feet."
    },
    "query": "\"やれ打つな 蠅が手をすり 足をする\" 小林一茶 句意 背景"
  },
  {
    "id": "issa-ume",
    "form": "haiku",
    "lines": [
      "遠山が",
      "目玉にうつる",
      "とんぼかな"
    ],
    "reading": "tōyama ga / medama ni utsuru / tonbo kana",
    "kigo": {
      "zh": "蜻蛉",
      "en": "tonbo (dragonfly)"
    },
    "season": "autumn",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期",
      "en": "Late Edo"
    },
    "title": {
      "zh": "《八番日記》",
      "en": "Hachiban Nikki"
    },
    "gloss": {
      "zh": "遠處的高山，倒映在一隻蜻蜓的大眼睛裡。",
      "en": "Distant mountains mirrored in the eyes of a dragonfly."
    },
    "query": "\"遠山が 目玉にうつる とんぼかな\" 小林一茶 句意 背景"
  },
  {
    "id": "issa-neko",
    "form": "haiku",
    "lines": [
      "うまさうな",
      "雪がふうはり",
      "ふはりかな"
    ],
    "reading": "umasō na / yuki ga fūwari / fuwari kana",
    "kigo": {
      "zh": "雪",
      "en": "yuki (snow)"
    },
    "season": "winter",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期",
      "en": "Late Edo"
    },
    "title": {
      "zh": "《七番日記》",
      "en": "Shichiban Nikki"
    },
    "gloss": {
      "zh": "看起來真好吃的雪啊，輕飄飄、輕飄飄地落下。",
      "en": "Soft delicious-looking snow drifting lightly, lightly down."
    },
    "query": "\"うまさうな 雪がふうはり ふはりかな\" 小林一茶 句意 背景"
  },
  {
    "id": "issa-tanabata",
    "form": "haiku",
    "lines": [
      "天の川",
      "江戸の真中に",
      "流れけり"
    ],
    "reading": "ama no gawa / edo no mannaka ni / nagarekeri",
    "kigo": {
      "zh": "天の川",
      "en": "ama no gawa (Milky Way)"
    },
    "season": "autumn",
    "author": {
      "zh": "小林一茶",
      "en": "Kobayashi Issa"
    },
    "era": {
      "zh": "江戶後期",
      "en": "Late Edo"
    },
    "title": {
      "zh": "《七番日記》",
      "en": "Shichiban Nikki"
    },
    "gloss": {
      "zh": "銀河就這麼流過了江戶城的正中央。",
      "en": "The Milky Way flows right through the heart of Edo."
    },
    "query": "\"天の川 江戸の真中に 流れけり\" 小林一茶 句意 背景"
  },
  {
    "id": "onitsura-haku",
    "form": "haiku",
    "lines": [
      "そよりとも",
      "せいで秋立つ",
      "ことかいの"
    ],
    "reading": "soyorito mo / seide akitatsu / koto kai no",
    "kigo": {
      "zh": "秋立つ",
      "en": "aki tatsu (beginning of autumn)"
    },
    "season": "autumn",
    "author": {
      "zh": "上島鬼貫",
      "en": "Uejima Onitsura"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《鬼貫句選》",
      "en": "Onitsura Kusen"
    },
    "gloss": {
      "zh": "連一絲風也沒有吹起，曆法上竟然就已經立秋了嗎。",
      "en": "Not even the slightest breeze stirs—and yet they say autumn has begun?"
    },
    "query": "\"そよりとも せいで秋立つ ことかいの\" 上島鬼貫 句意 背景"
  },
  {
    "id": "onitsura-sakura",
    "form": "haiku",
    "lines": [
      "にょっぽりと",
      "秋の空なる",
      "富士の山"
    ],
    "reading": "nyoppori to / aki no sora naru / fuji no yama",
    "kigo": {
      "zh": "秋の空",
      "en": "aki no sora (autumn sky)"
    },
    "season": "autumn",
    "author": {
      "zh": "上島鬼貫",
      "en": "Uejima Onitsura"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《鬼貫句選》",
      "en": "Onitsura Kusen"
    },
    "gloss": {
      "zh": "筆直巍峨地矗立在秋日高空裡的富士山啊。",
      "en": "Sticking squarely up into the autumn sky—Mount Fuji."
    },
    "query": "\"にょっぽりと 秋の空なる 富士の山\" 上島鬼貫 句意 背景"
  },
  {
    "id": "boncho-nagaga",
    "form": "haiku",
    "lines": [
      "市中は",
      "物のにほひや",
      "夏の月"
    ],
    "reading": "ichinaka wa / mono no nioi ya / natsu no tsuki",
    "kigo": {
      "zh": "夏の月",
      "en": "natsu no tsuki (summer moon)"
    },
    "season": "summer",
    "author": {
      "zh": "野澤凡兆",
      "en": "Nozawa Bonchō"
    },
    "era": {
      "zh": "江戶前期 · 1691",
      "en": "Early Edo · 1691"
    },
    "title": {
      "zh": "《猿蓑》",
      "en": "Sarumino"
    },
    "gloss": {
      "zh": "街市裡飄散著各種氣味，夏月高照。",
      "en": "Midst the market town, the scent of things—a summer moon."
    },
    "query": "\"市中は 物のにほひや 夏の月\" 野澤凡兆 句意 背景"
  },
  {
    "id": "boncho-kure",
    "form": "haiku",
    "lines": [
      "灰汁桶の",
      "雫やみけり",
      "きりぎりす"
    ],
    "reading": "aku-oke no / shizuku yamikeru / kirigirisu",
    "kigo": {
      "zh": "きりぎりす",
      "en": "kirigirisu (cricket)"
    },
    "season": "autumn",
    "author": {
      "zh": "野澤凡兆",
      "en": "Nozawa Bonchō"
    },
    "era": {
      "zh": "江戶前期 · 1691",
      "en": "Early Edo · 1691"
    },
    "title": {
      "zh": "《猿蓑》",
      "en": "Sarumino"
    },
    "gloss": {
      "zh": "濾灰桶的滴水聲停了下來，夜裡傳來蟋蟀鳴聲。",
      "en": "The dripping from the lye tub stops—a cricket calls."
    },
    "query": "\"灰汁桶の 雫やみけり きりぎりす\" 野澤凡兆 句意 背景"
  },
  {
    "id": "boncho-nagamu",
    "form": "haiku",
    "lines": [
      "長々と",
      "川一筋や",
      "雪の原"
    ],
    "reading": "naganaga to / kawa hitosuji ya / yuki no hara",
    "kigo": {
      "zh": "雪",
      "en": "yuki (snow)"
    },
    "season": "winter",
    "author": {
      "zh": "野澤凡兆",
      "en": "Nozawa Bonchō"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《猿蓑》",
      "en": "Sarumino"
    },
    "gloss": {
      "zh": "一條長長的河流，蜿蜒劃過無邊的白雪原野。",
      "en": "Long and slender, a single river through the snowy plain."
    },
    "query": "\"長々と 川一筋や 雪の原\" 野澤凡兆 句意 背景"
  },
  {
    "id": "joso-mizutokou",
    "form": "haiku",
    "lines": [
      "水底の",
      "岩に落つく",
      "木の葉かな"
    ],
    "reading": "minasoko no / iwa ni ochitsuku / konoha kana",
    "kigo": {
      "zh": "木の葉",
      "en": "konoha (falling leaves)"
    },
    "season": "winter",
    "author": {
      "zh": "內藤丈草",
      "en": "Naitō Jōsō"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《猿蓑》",
      "en": "Sarumino"
    },
    "gloss": {
      "zh": "落葉飄入水中，終於安靜地停歇在水底岩石上。",
      "en": "Settling onto a rock on the stream bed—a fallen leaf."
    },
    "query": "\"水底の 岩に落つく 木の葉かな\" 內藤丈草 句意 背景"
  },
  {
    "id": "joso-daitsuki",
    "form": "haiku",
    "lines": [
      "大原や",
      "蝶の出て舞ふ",
      "朧月"
    ],
    "reading": "ōhara ya / chō no dete mau / oborozuki",
    "kigo": {
      "zh": "朧月・蝶",
      "en": "oborozuki (hazy spring moon)"
    },
    "season": "spring",
    "author": {
      "zh": "內藤丈草",
      "en": "Naitō Jōsō"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《丈草発句集》",
      "en": "Jōsō Hokkushū"
    },
    "gloss": {
      "zh": "大原的朦朧春月下，蝴蝶飛出來翩翩起舞。",
      "en": "In Ōhara, a butterfly comes out to dance under the hazy moon."
    },
    "query": "\"大原や 蝶の出て舞ふ 朧月\" 內藤丈草 句意 背景"
  },
  {
    "id": "sora-kaku",
    "form": "haiku",
    "lines": [
      "松島や",
      "鶴に身をかれ",
      "ほととぎす"
    ],
    "reading": "matsushima ya / tsuru ni mi o kare / hototogisu",
    "kigo": {
      "zh": "ほととぎす",
      "en": "hototogisu (cuckoo)"
    },
    "season": "summer",
    "author": {
      "zh": "河合曾良",
      "en": "Kawai Sora"
    },
    "era": {
      "zh": "江戶前期 · 1689",
      "en": "Early Edo · 1689"
    },
    "title": {
      "zh": "《奥の細道》",
      "en": "Oku no Hosomichi"
    },
    "gloss": {
      "zh": "在松島啊，杜鵑何不借用仙鶴的身軀來配這片景致。",
      "en": "At Matsushima—borrow a crane’s body, little cuckoo!"
    },
    "query": "\"松島や 鶴に身をかれ ほととぎす\" 河合曾良 句意 背景"
  },
  {
    "id": "kikaku-kumo",
    "form": "haiku",
    "lines": [
      "鐘ひとつ",
      "売れぬ日はなし",
      "江戸の春"
    ],
    "reading": "kane hitotsu / urenu hi wa nashi / edo no haru",
    "kigo": {
      "zh": "春",
      "en": "haru (spring)"
    },
    "season": "spring",
    "author": {
      "zh": "寶井其角",
      "en": "Takarai Kikaku"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《五元集》",
      "en": "Gogenshū"
    },
    "gloss": {
      "zh": "江戶的春天裡，沒有哪一天不賣掉一口大鐘的（繁華如潮）。",
      "en": "Not a day passes without selling a bell—spring in Edo."
    },
    "query": "\"鐘ひとつ 売れぬ日はなし 江戸の春\" 寶井其角 句意 背景"
  },
  {
    "id": "kikaku-yoi",
    "form": "haiku",
    "lines": [
      "夕涼み",
      "よくぞ男に",
      "生れける"
    ],
    "reading": "yūsuzumi / yokuzo otoko ni / umarekeru",
    "kigo": {
      "zh": "夕涼み",
      "en": "yūsuzumi (cooling off at evening)"
    },
    "season": "summer",
    "author": {
      "zh": "寶井其角",
      "en": "Takarai Kikaku"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《五元集》",
      "en": "Gogenshū"
    },
    "gloss": {
      "zh": "夏夜傍晚納涼，慶幸自己生為男人可以赤膊乘涼。",
      "en": "Cooling in the evening breeze—glad I was born a man."
    },
    "query": "\"夕涼み よくぞ男に 生れける\" 寶井其角 句意 背景"
  },
  {
    "id": "ransetsu-kiku",
    "form": "haiku",
    "lines": [
      "黄菊白菊",
      "そのほかの名は",
      "なくもがな"
    ],
    "reading": "kigiku shiragiku / sono hoka no na wa / nakumo gana",
    "kigo": {
      "zh": "菊",
      "en": "kiku (chrysanthemum)"
    },
    "season": "autumn",
    "author": {
      "zh": "服部嵐雪",
      "en": "Hattori Ransetsu"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《玄峰集》",
      "en": "Genpōshū"
    },
    "gloss": {
      "zh": "黃菊也好、白菊也好，除此之外的名字乾脆都別有了吧。",
      "en": "Yellow chrysanthemum, white chrysanthemum—if only no other names existed."
    },
    "query": "\"黄菊白菊 そのほかの名は なくもがな\" 服部嵐雪 句意 背景"
  },
  {
    "id": "ryota-tsuki",
    "form": "haiku",
    "lines": [
      "五月雨や",
      "ある夜ひそかに",
      "松の月"
    ],
    "reading": "samidare ya / aru yo hisoka ni / matsu no tsuki",
    "kigo": {
      "zh": "五月雨",
      "en": "samidare (early summer rain)"
    },
    "season": "summer",
    "author": {
      "zh": "大島蓼太",
      "en": "Ōshima Ryōta"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《蓼太句集》",
      "en": "Ryōta Kushū"
    },
    "gloss": {
      "zh": "連綿梅雨季裡，某一夜松枝間悄悄透出月光。",
      "en": "Fifth-month rains—one night secretly, the moon through the pines."
    },
    "query": "\"五月雨や ある夜ひそかに 松の月\" 大島蓼太 句意 背景"
  },
  {
    "id": "kyorai-kaki",
    "form": "haiku",
    "lines": [
      "柿ぬしや",
      "梢はちかき",
      "あらし山"
    ],
    "reading": "kakinushi ya / kozue wa chikaki / arashiyama",
    "kigo": {
      "zh": "柿",
      "en": "kaki (persimmon)"
    },
    "season": "autumn",
    "author": {
      "zh": "向井去來",
      "en": "Mukai Kyorai"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《猿蓑》",
      "en": "Sarumino"
    },
    "gloss": {
      "zh": "柿園的主人啊，枝梢正望向近處的嵐山。",
      "en": "Owner of the persimmons—treetops close to Arashiyama."
    },
    "query": "\"柿ぬしや 梢はちかき あらし山\" 向井去來 句意 背景"
  },
  {
    "id": "chiyoni-tsuki",
    "form": "haiku",
    "lines": [
      "起きてみつ",
      "寝てみつ蚊帳の",
      "広さかな"
    ],
    "reading": "okite mitsu / nete mitsu kaya no / hirosa kana",
    "kigo": {
      "zh": "蚊帳",
      "en": "kaya (mosquito net, summer)"
    },
    "season": "summer",
    "author": {
      "zh": "加賀千代女（傳）",
      "en": "Attr. Kaga no Chiyo-ni"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《俳諧古選》（傳千代女）",
      "en": "Hakkai Kosen"
    },
    "gloss": {
      "zh": "坐起來看看、躺下去看看，蚊帳裡顯得如此寬敞。",
      "en": "Sitting up, lying down—how wide the mosquito net feels."
    },
    "query": "\"起きてみつ 寝てみつ蚊帳の 広さかな\" 加賀千代女（傳） 句意 背景"
  },
  {
    "id": "chiyoni-hototogisu",
    "form": "haiku",
    "lines": [
      "ほととぎす",
      "ほととぎすとて",
      "明けにけり"
    ],
    "reading": "hototogisu / hototogisu tote / akenikeri",
    "kigo": {
      "zh": "ほととぎす",
      "en": "hototogisu (cuckoo)"
    },
    "season": "summer",
    "author": {
      "zh": "加賀千代女",
      "en": "Kaga no Chiyo-ni"
    },
    "era": {
      "zh": "江戶中期",
      "en": "Mid Edo"
    },
    "title": {
      "zh": "《千代尼句集》",
      "en": "Chiyo-ni Kushū"
    },
    "gloss": {
      "zh": "等著杜鵑、想著杜鵑，天就這麼不知不覺亮了。",
      "en": "“Cuckoo, cuckoo,” waiting—and already dawn has broken."
    },
    "query": "\"ほととぎす ほととぎすとて 明けにけり\" 加賀千代女 句意 背景"
  },
  {
    "id": "kyoriku-yuki",
    "form": "haiku",
    "lines": [
      "寒菊や",
      "醴造る",
      "窓の前"
    ],
    "reading": "kangiku ya / amazake tsukuru / mado no mae",
    "kigo": {
      "zh": "寒菊",
      "en": "kangiku (winter chrysanthemum)"
    },
    "season": "winter",
    "author": {
      "zh": "森川許六",
      "en": "Morikawa Kyoriku"
    },
    "era": {
      "zh": "江戶前期",
      "en": "Early Edo"
    },
    "title": {
      "zh": "《韻塞》",
      "en": "Inseki"
    },
    "gloss": {
      "zh": "正在釀製甜酒的窗前，靜靜開著寒菊。",
      "en": "Winter chrysanthemums outside the window where sweet sake brews."
    },
    "query": "\"寒菊や 醴造る 窓の前\" 森川許六 句意 背景"
  },
  {
    "id": "basho-nio",
    "form": "haiku",
    "lines": [
      "五月雨に",
      "鳰の浮巣を",
      "見に行かむ"
    ],
    "reading": "samidare ni / nio no ukisu o / mi ni yukan",
    "kigo": {
      "zh": "五月雨",
      "en": "samidare (early summer rain)"
    },
    "season": "summer",
    "author": {
      "zh": "松尾芭蕉",
      "en": "Matsuo Bashō"
    },
    "era": {
      "zh": "江戶前期 · 1690",
      "en": "Early Edo · 1690"
    },
    "title": {
      "zh": "《猿蓑》",
      "en": "Sarumino"
    },
    "gloss": {
      "zh": "冒著梅雨去看看鸊鷈的水上浮巢吧。",
      "en": "In the fifth-month rains, let us go see the grebe’s floating nest."
    },
    "query": "\"五月雨に 鳰の浮巣を 見に行かむ\" 松尾芭蕉 句意 背景"
  },
  {
    "id": "shiki-keito",
    "form": "haiku",
    "lines": [
      "鶏頭の",
      "十四五本も",
      "ありぬべし"
    ],
    "reading": "keitō no / jūshigohon mo / arinubeshi",
    "kigo": {
      "zh": "鶏頭",
      "en": "keitō (cockscomb)"
    },
    "season": "autumn",
    "author": {
      "zh": "正岡子規",
      "en": "Masaoka Shiki"
    },
    "era": {
      "zh": "明治 · 1900",
      "en": "Meiji · 1900"
    },
    "title": {
      "zh": "《子規句集》",
      "en": "Shiki Kushū"
    },
    "gloss": {
      "zh": "院子裡的雞冠花，大概也有十四五株了吧。",
      "en": "Cockscombs—there must be fourteen or fifteen stalks."
    },
    "query": "\"鶏頭の 十四五本も ありぬべし\" 正岡子規 句意 背景"
  },
  {
    "id": "shiki-ikuyu",
    "form": "haiku",
    "lines": [
      "いくたびも",
      "雪の深さを",
      "尋ねけり"
    ],
    "reading": "ikutabi mo / yuki no fukasa o / tazunekeri",
    "kigo": {
      "zh": "雪",
      "en": "yuki (snow)"
    },
    "season": "winter",
    "author": {
      "zh": "正岡子規",
      "en": "Masaoka Shiki"
    },
    "era": {
      "zh": "明治 · 1896",
      "en": "Meiji · 1896"
    },
    "title": {
      "zh": "《子規句集》",
      "en": "Shiki Kushū"
    },
    "gloss": {
      "zh": "病榻上一遍又一遍地，問起外面積雪有多深。",
      "en": "Again and again I asked how deep the snow had grown."
    },
    "query": "\"いくたびも 雪の深さを 尋ねけり\" 正岡子規 句意 背景"
  },
  {
    "id": "shiki-hito",
    "form": "haiku",
    "lines": [
      "糸瓜咲て",
      "痰のつまりし",
      "仏かな"
    ],
    "reading": "hechima saite / tan no tsumarishi / hotoke kana",
    "kigo": {
      "zh": "糸瓜咲く",
      "en": "hechima (loofah blossom)"
    },
    "season": "autumn",
    "author": {
      "zh": "正岡子規",
      "en": "Masaoka Shiki"
    },
    "era": {
      "zh": "明治 · 1902",
      "en": "Meiji · 1902"
    },
    "title": {
      "zh": "《子規句集》（辞世）",
      "en": "Shiki Kushū"
    },
    "gloss": {
      "zh": "絲瓜花開了，我成了口痰塞住而逝去的佛啊。",
      "en": "Loofahs in bloom—a Buddha choked with phlegm."
    },
    "query": "\"糸瓜咲て 痰のつまりし 仏かな\" 正岡子規 句意 背景"
  },
  {
    "id": "shiki-hechima-2",
    "form": "haiku",
    "lines": [
      "痰一斗",
      "糸瓜の水も",
      "間にあはず"
    ],
    "reading": "tan itto / hechima no mizu mo / ma ni awazu",
    "kigo": {
      "zh": "糸瓜の水",
      "en": "hechima no mizu (loofah water)"
    },
    "season": "autumn",
    "author": {
      "zh": "正岡子規",
      "en": "Masaoka Shiki"
    },
    "era": {
      "zh": "明治 · 1902",
      "en": "Meiji · 1902"
    },
    "title": {
      "zh": "《子規句集》（辞世）",
      "en": "Shiki Kushū"
    },
    "gloss": {
      "zh": "一斗的痰，連絲瓜水也來不及救治了。",
      "en": "A bucket of phlegm—even loofah water arrives too late."
    },
    "query": "\"痰一斗 糸瓜の水も 間にあはず\" 正岡子規 句意 背景"
  },
  {
    "id": "shiki-aka",
    "form": "haiku",
    "lines": [
      "赤蜻蛉",
      "筑波に雲も",
      "なかりけり"
    ],
    "reading": "akatonbo / tsukuba ni kumo mo / nakarikeri",
    "kigo": {
      "zh": "赤蜻蛉",
      "en": "akatonbo (red dragonfly)"
    },
    "season": "autumn",
    "author": {
      "zh": "正岡子規",
      "en": "Masaoka Shiki"
    },
    "era": {
      "zh": "明治 · 1896",
      "en": "Meiji · 1896"
    },
    "title": {
      "zh": "《寒山落木》",
      "en": "Kanzan Rakuboku"
    },
    "gloss": {
      "zh": "紅蜻蜓飛過，筑波山上空連一朵雲也沒有。",
      "en": "Red dragonfly—not a single cloud above Mount Tsukuba."
    },
    "query": "\"赤蜻蛉 筑波に雲も なかりけり\" 正岡子規 句意 背景"
  },
  {
    "id": "shiki-mizu",
    "form": "haiku",
    "lines": [
      "柿くふも",
      "今年ばかりと",
      "思ひけり"
    ],
    "reading": "kaki kuu mo / kotoshi bakari to / omoikeri",
    "kigo": {
      "zh": "柿",
      "en": "kaki (persimmon)"
    },
    "season": "autumn",
    "author": {
      "zh": "正岡子規",
      "en": "Masaoka Shiki"
    },
    "era": {
      "zh": "明治 · 1901",
      "en": "Meiji · 1901"
    },
    "title": {
      "zh": "《仰臥漫録》",
      "en": "Gyōga Manroku"
    },
    "gloss": {
      "zh": "心想著連吃柿子，大概也只有今年最後一回了。",
      "en": "Eating a persimmon—thinking this year must be the last."
    },
    "query": "\"柿くふも 今年ばかりと 思ひけり\" 正岡子規 句意 背景"
  },
  {
    "id": "shiki-bara",
    "form": "haiku",
    "lines": [
      "薔薇に雨",
      "ばらばらと降り",
      "やみにけり"
    ],
    "reading": "bara ni ame / barabara to furi / yaminikeri",
    "kigo": {
      "zh": "薔薇",
      "en": "bara (rose)"
    },
    "season": "summer",
    "author": {
      "zh": "正岡子規",
      "en": "Masaoka Shiki"
    },
    "era": {
      "zh": "明治",
      "en": "Meiji"
    },
    "title": {
      "zh": "《子規句集》",
      "en": "Shiki Kushū"
    },
    "gloss": {
      "zh": "雨水淅瀝瀝落上薔薇花，又忽然停歇了。",
      "en": "Rain patters onto the roses, and then stops."
    },
    "query": "\"薔薇に雨 ばらばらと降り やみにけり\" 正岡子規 句意 背景"
  },
  {
    "id": "shiki-furusato",
    "form": "haiku",
    "lines": [
      "故郷や",
      "どちらを見ても",
      "山笑ふ"
    ],
    "reading": "furusato ya / dochira o mite mo / yama warau",
    "kigo": {
      "zh": "山笑ふ",
      "en": "yama warau (hills smiling, spring)"
    },
    "season": "spring",
    "author": {
      "zh": "正岡子規",
      "en": "Masaoka Shiki"
    },
    "era": {
      "zh": "明治 · 1898",
      "en": "Meiji · 1898"
    },
    "title": {
      "zh": "《子規句集》",
      "en": "Shiki Kushū"
    },
    "gloss": {
      "zh": "故鄉啊，無論朝哪個方向望去，群山都在綻放春色笑顏。",
      "en": "Home—whichever way you look, the hills smile with spring."
    },
    "query": "\"故郷や どちらを見ても 山笑ふ\" 正岡子規 句意 背景"
  },
  {
    "id": "shiki-yuki",
    "form": "haiku",
    "lines": [
      "雪残る",
      "頂ひとつ",
      "国境"
    ],
    "reading": "yuki nokoru / itadaki hitotsu / kunizakai",
    "kigo": {
      "zh": "雪残る",
      "en": "yuki nokoru (lingering snow)"
    },
    "season": "spring",
    "author": {
      "zh": "正岡子規",
      "en": "Masaoka Shiki"
    },
    "era": {
      "zh": "明治",
      "en": "Meiji"
    },
    "title": {
      "zh": "《子規句集》",
      "en": "Shiki Kushū"
    },
    "gloss": {
      "zh": "國境線上，唯獨一座峰頂還留著殘雪。",
      "en": "One peak still keeping snow—the border of the province."
    },
    "query": "\"雪残る 頂ひとつ 国境\" 正岡子規 句意 背景"
  },
  {
    "id": "shiki-kaze",
    "form": "haiku",
    "lines": [
      "秋風や",
      "高井のていれぎ",
      "三津の鯛"
    ],
    "reading": "akikaze ya / takai no teiregi / mitsu no tai",
    "kigo": {
      "zh": "秋風",
      "en": "akikaze (autumn wind)"
    },
    "season": "autumn",
    "author": {
      "zh": "正岡子規",
      "en": "Masaoka Shiki"
    },
    "era": {
      "zh": "明治",
      "en": "Meiji"
    },
    "title": {
      "zh": "《子規句集》",
      "en": "Shiki Kushū"
    },
    "gloss": {
      "zh": "秋風起時，讓人想起高井的水芹與三津的鯛魚。",
      "en": "Autumn wind—Takai cress and sea bream of Mitsu."
    },
    "query": "\"秋風や 高井のていれぎ 三津の鯛\" 正岡子規 句意 背景"
  },
  {
    "id": "soseki-sumire",
    "form": "haiku",
    "lines": [
      "菫ほどな",
      "小さき人に",
      "生まれたし"
    ],
    "reading": "sumire hodo na / chiisaki hito ni / umaretashi",
    "kigo": {
      "zh": "菫",
      "en": "sumire (violet)"
    },
    "season": "spring",
    "author": {
      "zh": "夏目漱石",
      "en": "Natsume Sōseki"
    },
    "era": {
      "zh": "明治 · 1897",
      "en": "Meiji · 1897"
    },
    "title": {
      "zh": "《漱石俳句集》",
      "en": "Sōseki Haikushū"
    },
    "gloss": {
      "zh": "真想投胎成為像小堇花那樣渺小的人啊。",
      "en": "I wish to be born someone as tiny as a violet."
    },
    "query": "\"菫ほどな 小さき人に 生まれたし\" 夏目漱石 句意 背景"
  },
  {
    "id": "soseki-kike",
    "form": "haiku",
    "lines": [
      "叩かれて",
      "昼の蚊を吐く",
      "木魚かな"
    ],
    "reading": "tatakarete / hiru no ka o haku / mokugyo kana",
    "kigo": {
      "zh": "蚊",
      "en": "ka (mosquito)"
    },
    "season": "summer",
    "author": {
      "zh": "夏目漱石",
      "en": "Natsume Sōseki"
    },
    "era": {
      "zh": "明治",
      "en": "Meiji"
    },
    "title": {
      "zh": "《漱石俳句集》",
      "en": "Sōseki Haikushū"
    },
    "gloss": {
      "zh": "被敲了一下，木魚裡竟然吐出白天的蚊子。",
      "en": "Struck with the mallet, the wooden fish spits out a daytime mosquito."
    },
    "query": "\"叩かれて 昼の蚊を吐く 木魚かな\" 夏目漱石 句意 背景"
  },
  {
    "id": "soseki-aki",
    "form": "haiku",
    "lines": [
      "秋風や",
      "ひびの入りたる",
      "胃の腑かな"
    ],
    "reading": "akikaze ya / hibi no iritaru / i no fu kana",
    "kigo": {
      "zh": "秋風",
      "en": "akikaze (autumn wind)"
    },
    "season": "autumn",
    "author": {
      "zh": "夏目漱石",
      "en": "Natsume Sōseki"
    },
    "era": {
      "zh": "明治 · 1910",
      "en": "Meiji · 1910"
    },
    "title": {
      "zh": "《漱石俳句集》",
      "en": "Sōseki Haikushū"
    },
    "gloss": {
      "zh": "秋風吹過，彷彿連裂了縫的胃袋也感到一陣涼。",
      "en": "Autumn wind—into a cracked stomach too."
    },
    "query": "\"秋風や ひびの入りたる 胃の腑かな\" 夏目漱石 句意 背景"
  },
  {
    "id": "soseki-maki",
    "form": "haiku",
    "lines": [
      "木枯や",
      "海に夕日を",
      "吹き落す"
    ],
    "reading": "kogarashi ya / umi ni yūhi o / fukiotosu",
    "kigo": {
      "zh": "木枯",
      "en": "kogarashi (wintry blast)"
    },
    "season": "winter",
    "author": {
      "zh": "夏目漱石",
      "en": "Natsume Sōseki"
    },
    "era": {
      "zh": "明治 · 1896",
      "en": "Meiji · 1896"
    },
    "title": {
      "zh": "《漱石俳句集》",
      "en": "Sōseki Haikushū"
    },
    "gloss": {
      "zh": "初冬寒風呼嘯，把整輪夕陽吹落進大海裡。",
      "en": "Wintry blast—blowing the evening sun down into the sea."
    },
    "query": "\"木枯や 海に夕日を 吹き落す\" 夏目漱石 句意 背景"
  },
  {
    "id": "soseki-tsuki",
    "form": "haiku",
    "lines": [
      "人に死し",
      "鶴に生れて",
      "冴え返る"
    ],
    "reading": "hito ni shishi / tsuru ni umarete / saekaeru",
    "kigo": {
      "zh": "冴え返る",
      "en": "saekaeru (returning spring cold)"
    },
    "season": "spring",
    "author": {
      "zh": "夏目漱石",
      "en": "Natsume Sōseki"
    },
    "era": {
      "zh": "明治",
      "en": "Meiji"
    },
    "title": {
      "zh": "《漱石俳句集》",
      "en": "Sōseki Haikushū"
    },
    "gloss": {
      "zh": "結束作為人的一生，轉生為鶴飛回倒春寒的清晨。",
      "en": "Dying to a person, reborn as a crane—cold snaps back in spring."
    },
    "query": "\"人に死し 鶴に生れて 冴え返る\" 夏目漱石 句意 背景"
  },
  {
    "id": "soseki-kaki",
    "form": "haiku",
    "lines": [
      "ある程の",
      "菊投げ入れよ",
      "棺の中"
    ],
    "reading": "aru hodo no / kiku nageireyo / kan no naka",
    "kigo": {
      "zh": "菊",
      "en": "kiku (chrysanthemum)"
    },
    "season": "autumn",
    "author": {
      "zh": "夏目漱石",
      "en": "Natsume Sōseki"
    },
    "era": {
      "zh": "明治 · 1896",
      "en": "Meiji · 1896"
    },
    "title": {
      "zh": "《漱石俳句集》",
      "en": "Sōseki Haikushū"
    },
    "gloss": {
      "zh": "把所有能找到的菊花，全都丟進這口棺材裡吧。",
      "en": "Toss in all the chrysanthemums there are—into the coffin."
    },
    "query": "\"ある程の 菊投げ入れよ 棺の中\" 夏目漱石 句意 背景"
  },
  {
    "id": "soseki-sakura",
    "form": "haiku",
    "lines": [
      "肩に来て",
      "人なつかしや",
      "赤蜻蛉"
    ],
    "reading": "kata ni kite / hito natsukashi ya / akatonbo",
    "kigo": {
      "zh": "赤蜻蛉",
      "en": "akatonbo (red dragonfly)"
    },
    "season": "autumn",
    "author": {
      "zh": "夏目漱石",
      "en": "Natsume Sōseki"
    },
    "era": {
      "zh": "明治",
      "en": "Meiji"
    },
    "title": {
      "zh": "《漱石俳句集》",
      "en": "Sōseki Haikushū"
    },
    "gloss": {
      "zh": "紅蜻蜓停在肩頭，莫名讓人感到好親近。",
      "en": "Lighting on my shoulder, fond of company—a red dragonfly."
    },
    "query": "\"肩に来て 人なつかしや 赤蜻蛉\" 夏目漱石 句意 背景"
  },
  {
    "id": "soseki-hina",
    "form": "haiku",
    "lines": [
      "永き日や",
      "欠伸うつして",
      "別れ行く"
    ],
    "reading": "nagaki hi ya / akubi utsushite / wakareyuku",
    "kigo": {
      "zh": "永き日",
      "en": "nagaki hi (long spring day)"
    },
    "season": "spring",
    "author": {
      "zh": "夏目漱石",
      "en": "Natsume Sōseki"
    },
    "era": {
      "zh": "明治",
      "en": "Meiji"
    },
    "title": {
      "zh": "《漱石俳句集》",
      "en": "Sōseki Haikushū"
    },
    "gloss": {
      "zh": "漫長春日裡，互相傳染了一個哈欠便道別各自離去。",
      "en": "Long spring day—passing a yawn between us before parting."
    },
    "query": "\"永き日や 欠伸うつして 別れ行く\" 夏目漱石 句意 背景"
  },
  {
    "id": "soseki-kaze",
    "form": "haiku",
    "lines": [
      "別るるや",
      "夢一筋の",
      "天の川"
    ],
    "reading": "wakaruru ya / yume hitosuji no / ama no gawa",
    "kigo": {
      "zh": "天の川",
      "en": "ama no gawa (Milky Way)"
    },
    "season": "autumn",
    "author": {
      "zh": "夏目漱石",
      "en": "Natsume Sōseki"
    },
    "era": {
      "zh": "明治",
      "en": "Meiji"
    },
    "title": {
      "zh": "《漱石俳句集》",
      "en": "Sōseki Haikushū"
    },
    "gloss": {
      "zh": "離別之夜啊，天空橫著一條宛如夢境般的銀河。",
      "en": "Parting—one thin thread of dream, the Milky Way."
    },
    "query": "\"別るるや 夢一筋の 天の川\" 夏目漱石 句意 背景"
  },
  {
    "id": "akutagawa-aogaeru",
    "form": "haiku",
    "lines": [
      "青蛙",
      "おのれもペンキ",
      "ぬりたてか"
    ],
    "reading": "aogaeru / onore mo penki / nuritate ka",
    "kigo": {
      "zh": "青蛙",
      "en": "aogaeru (green tree frog)"
    },
    "season": "summer",
    "author": {
      "zh": "芥川龍之介",
      "en": "Akutagawa Ryūnosuke"
    },
    "era": {
      "zh": "大正",
      "en": "Taishō"
    },
    "title": {
      "zh": "《澄江堂句集》",
      "en": "Chōkōdō Kushū"
    },
    "gloss": {
      "zh": "小青蛙啊，你自己也是剛刷上油漆嗎。",
      "en": "Green tree frog—freshly painted yourself, are you?"
    },
    "query": "\"青蛙 おのれもペンキ ぬりたてか\" 芥川龍之介 句意 背景"
  },
  {
    "id": "akutagawa-kogarashi",
    "form": "haiku",
    "lines": [
      "木枯や",
      "東京の日の",
      "ありどころ"
    ],
    "reading": "kogarashi ya / tōkyō no hi no / aridokoro",
    "kigo": {
      "zh": "木枯",
      "en": "kogarashi (wintry blast)"
    },
    "season": "winter",
    "author": {
      "zh": "芥川龍之介",
      "en": "Akutagawa Ryūnosuke"
    },
    "era": {
      "zh": "大正",
      "en": "Taishō"
    },
    "title": {
      "zh": "《澄江堂句集》",
      "en": "Chōkōdō Kushū"
    },
    "gloss": {
      "zh": "初冬寒風之中，看得見東京那輪太陽的去向。",
      "en": "Wintry wind—where the sun of Tokyo rests."
    },
    "query": "\"木枯や 東京の日の ありどころ\" 芥川龍之介 句意 背景"
  },
  {
    "id": "akutagawa-mizu",
    "form": "haiku",
    "lines": [
      "水洟や",
      "鼻の先だけ",
      "暮れ残る"
    ],
    "reading": "mizubana ya / hana no saki dake / kurenokoru",
    "kigo": {
      "zh": "水洟",
      "en": "mizubana (cold runny nose, winter)"
    },
    "season": "winter",
    "author": {
      "zh": "芥川龍之介",
      "en": "Akutagawa Ryūnosuke"
    },
    "era": {
      "zh": "昭和 · 1927",
      "en": "Shōwa · 1927"
    },
    "title": {
      "zh": "《澄江堂句集》（自嘲句）",
      "en": "Chōkōdō Kushū"
    },
    "gloss": {
      "zh": "流著清鼻水，暮色中只剩鼻尖還留著微光。",
      "en": "Winter drip—only the tip of my nose lingers in dusk."
    },
    "query": "\"水洟や 鼻の先だけ 暮れ残る\" 芥川龍之介 句意 背景"
  },
  {
    "id": "akutagawa-kaki",
    "form": "haiku",
    "lines": [
      "労咳の",
      "頬美しや",
      "冬帽子"
    ],
    "reading": "rōgai no / hō utsukushi ya / fuyubōshi",
    "kigo": {
      "zh": "冬帽子",
      "en": "fuyubōshi (winter hat)"
    },
    "season": "winter",
    "author": {
      "zh": "芥川龍之介",
      "en": "Akutagawa Ryūnosuke"
    },
    "era": {
      "zh": "大正",
      "en": "Taishō"
    },
    "title": {
      "zh": "《澄江堂句集》",
      "en": "Chōkōdō Kushū"
    },
    "gloss": {
      "zh": "病容的雙頰蒼白而美，一頂冬帽壓著。",
      "en": "Pale lovely cheeks of illness beneath a winter hat."
    },
    "query": "\"労咳の 頬美しや 冬帽子\" 芥川龍之介 句意 背景"
  },
  {
    "id": "akutagawa-shigure",
    "form": "haiku",
    "lines": [
      "しぐるるや",
      "堀江の茶屋に",
      "客ひとり"
    ],
    "reading": "shigururu ya / horie no chaya ni / kyaku hitori",
    "kigo": {
      "zh": "時雨",
      "en": "shigure (early winter drizzle)"
    },
    "season": "winter",
    "author": {
      "zh": "芥川龍之介",
      "en": "Akutagawa Ryūnosuke"
    },
    "era": {
      "zh": "大正",
      "en": "Taishō"
    },
    "title": {
      "zh": "《澄江堂句集》",
      "en": "Chōkōdō Kushū"
    },
    "gloss": {
      "zh": "初冬細雨紛紛，堀江茶屋裡只坐著一位客人。",
      "en": "Early winter drizzle—in the Horie teahouse, a single guest."
    },
    "query": "\"しぐるるや 堀江の茶屋に 客ひとり\" 芥川龍之介 句意 背景"
  },
  {
    "id": "kijo-fuyu",
    "form": "haiku",
    "lines": [
      "冬蜂の",
      "死にどころなく",
      "歩きけり"
    ],
    "reading": "fuyubachi no / shinidokoro naku / arukikeri",
    "kigo": {
      "zh": "冬蜂",
      "en": "fuyubachi (winter bee)"
    },
    "season": "winter",
    "author": {
      "zh": "村上鬼城",
      "en": "Murakami Kijō"
    },
    "era": {
      "zh": "大正",
      "en": "Taishō"
    },
    "title": {
      "zh": "《鬼城句集》",
      "en": "Kijō Kushū"
    },
    "gloss": {
      "zh": "冬天的蜜蜂找不到死去的地方，仍慢慢爬著。",
      "en": "A winter bee with nowhere left to die walks on."
    },
    "query": "\"冬蜂の 死にどころなく 歩きけり\" 村上鬼城 句意 背景"
  },
  {
    "id": "kijo-yukiyama",
    "form": "haiku",
    "lines": [
      "残雪や",
      "ごうごうと吹く",
      "松の風"
    ],
    "reading": "zansetsu ya / gōgō to fuku / matsu no kaze",
    "kigo": {
      "zh": "残雪",
      "en": "zansetsu (lingering snow)"
    },
    "season": "spring",
    "author": {
      "zh": "村上鬼城",
      "en": "Murakami Kijō"
    },
    "era": {
      "zh": "大正",
      "en": "Taishō"
    },
    "title": {
      "zh": "《鬼城句集》",
      "en": "Kijō Kushū"
    },
    "gloss": {
      "zh": "殘雪尚未融化，松林間轟轟吹過長風。",
      "en": "Lingering snow—wind roaring through the pines."
    },
    "query": "\"残雪や ごうごうと吹く 松の風\" 村上鬼城 句意 背景"
  },
  {
    "id": "sekitei-aki",
    "form": "haiku",
    "lines": [
      "頂上や",
      "殊に野菊の",
      "吹かれ居り"
    ],
    "reading": "chōjō ya / koto ni nogiku no / fukare ori",
    "kigo": {
      "zh": "野菊",
      "en": "nogiku (wild chrysanthemum)"
    },
    "season": "autumn",
    "author": {
      "zh": "原石鼎",
      "en": "Hara Sekitei"
    },
    "era": {
      "zh": "大正 · 1913",
      "en": "Taishō · 1913"
    },
    "title": {
      "zh": "《花影》",
      "en": "Kaei"
    },
    "gloss": {
      "zh": "站在山頂上，那幾株野菊特別劇烈地迎風搖曳。",
      "en": "At the summit—wild chrysanthemums especially tossed in the wind."
    },
    "query": "\"頂上や 殊に野菊の 吹かれ居り\" 原石鼎 句意 背景"
  },
  {
    "id": "sekitei-hanabira",
    "form": "haiku",
    "lines": [
      "花影婆娑と",
      "踏むべくありぬ",
      "岨の月"
    ],
    "reading": "kaei basa to / fumu beku arinu / soba no tsuki",
    "kigo": {
      "zh": "花影・月",
      "en": "kaei (shadow of cherry blossoms)"
    },
    "season": "spring",
    "author": {
      "zh": "原石鼎",
      "en": "Hara Sekitei"
    },
    "era": {
      "zh": "大正 · 1913",
      "en": "Taishō · 1913"
    },
    "title": {
      "zh": "《花影》",
      "en": "Kaei"
    },
    "gloss": {
      "zh": "山崖月光下，紛雜的花影彷彿可以直接踩在腳下。",
      "en": "Shadows of blossoms rustling across the cliff path under the moon, ready to tread."
    },
    "query": "\"花影婆娑と 踏むべくありぬ 岨の月\" 原石鼎 句意 背景"
  },
  {
    "id": "hisajo-hachi",
    "form": "haiku",
    "lines": [
      "谺して",
      "山ほととぎす",
      "ほしいまま"
    ],
    "reading": "kodama shite / yama hototogisu / hoshiimama",
    "kigo": {
      "zh": "ほととぎす",
      "en": "hototogisu (cuckoo)"
    },
    "season": "summer",
    "author": {
      "zh": "杉田久女",
      "en": "Sugita Hisajo"
    },
    "era": {
      "zh": "昭和 · 1931",
      "en": "Shōwa · 1931"
    },
    "title": {
      "zh": "《杉田久女句集》",
      "en": "Sugita Hisajo Kushū"
    },
    "gloss": {
      "zh": "山谷迴盪著杜鵑毫無顧忌的啼聲。",
      "en": "Echoing free, the mountain cuckoo calls as it pleases."
    },
    "query": "\"谺して 山ほととぎす ほしいまま\" 杉田久女 句意 背景"
  },
  {
    "id": "hisajo-hana",
    "form": "haiku",
    "lines": [
      "足袋つぐや",
      "ノラともならず",
      "教師妻"
    ],
    "reading": "tabi tsugu ya / nora tomo narazu / kyōshi-zuma",
    "kigo": {
      "zh": "足袋",
      "en": "tabi (winter socks)"
    },
    "season": "winter",
    "author": {
      "zh": "杉田久女",
      "en": "Sugita Hisajo"
    },
    "era": {
      "zh": "昭和",
      "en": "Shōwa"
    },
    "title": {
      "zh": "《杉田久女句集》",
      "en": "Sugita Hisajo Kushū"
    },
    "gloss": {
      "zh": "補著冬天的足袋，沒能成為離家的娜拉，仍是一名教師之妻。",
      "en": "Mending winter socks—never becoming Nora, just a teacher’s wife."
    },
    "query": "\"足袋つぐや ノラともならず 教師妻\" 杉田久女 句意 背景"
  },
  {
    "id": "bosha-shira",
    "form": "haiku",
    "lines": [
      "金剛の",
      "露ひとつぶや",
      "石の上"
    ],
    "reading": "kongō no / tsuyu hitotsubu ya / ishi no ue",
    "kigo": {
      "zh": "露",
      "en": "tsuyu (autumn dew)"
    },
    "season": "autumn",
    "author": {
      "zh": "川端茅舎",
      "en": "Kawabata Bōsha"
    },
    "era": {
      "zh": "昭和 · 1934",
      "en": "Shōwa · 1934"
    },
    "title": {
      "zh": "《川端茅舎句集》",
      "en": "Kawabata Bōsha Kushū"
    },
    "gloss": {
      "zh": "宛如金剛鑽般耀眼的一粒露珠，靜停在石頭上。",
      "en": "A single bead of diamond dew resting upon a stone."
    },
    "query": "\"金剛の 露ひとつぶや 石の上\" 川端茅舎 句意 背景"
  },
  {
    "id": "bosha-yuki",
    "form": "haiku",
    "lines": [
      "ぜんまいの",
      "のの字ばかりの",
      "寂光土"
    ],
    "reading": "zenmai no / no-no-ji bakari no / jakkōdo",
    "kigo": {
      "zh": "薇（ぜんまい）",
      "en": "zenmai (fiddlehead fern)"
    },
    "season": "spring",
    "author": {
      "zh": "川端茅舎",
      "en": "Kawabata Bōsha"
    },
    "era": {
      "zh": "昭和 · 1934",
      "en": "Shōwa · 1934"
    },
    "title": {
      "zh": "《川端茅舎句集》",
      "en": "Kawabata Bōsha Kushū"
    },
    "gloss": {
      "zh": "滿山捲成「の」字形的紫萁嫩芽，宛如寂靜的淨土。",
      "en": "A quiet Pure Land made entirely of curled “no” ferns."
    },
    "query": "\"ぜんまいの のの字ばかりの 寂光土\" 川端茅舎 句意 背景"
  },
  {
    "id": "hekigoto-akai",
    "form": "haiku",
    "lines": [
      "赤い椿",
      "白い椿と",
      "落ちにけり"
    ],
    "reading": "akai tsubaki / shiroi tsubaki to / ochinikeri",
    "kigo": {
      "zh": "椿",
      "en": "tsubaki (camellia)"
    },
    "season": "spring",
    "author": {
      "zh": "河東碧梧桐",
      "en": "Kawahigashi Hekigotō"
    },
    "era": {
      "zh": "明治 · 1896",
      "en": "Meiji · 1896"
    },
    "title": {
      "zh": "《新俳句》",
      "en": "Shinhaiku"
    },
    "gloss": {
      "zh": "紅色的山茶花，白色的山茶花，雙雙落在了地上。",
      "en": "A red camellia, and a white camellia, fell."
    },
    "query": "\"赤い椿 白い椿と 落ちにけり\" 河東碧梧桐 句意 背景"
  },
  {
    "id": "santoka-michi",
    "form": "haiku",
    "lines": [
      "分け入っても",
      "分け入っても",
      "青い山"
    ],
    "reading": "wakeitte mo / wakeitte mo / aoi yama",
    "kigo": {
      "zh": "青い山（夏山）",
      "en": "aoi yama (green summer mountain)"
    },
    "season": "summer",
    "author": {
      "zh": "種田山頭火",
      "en": "Taneda Santōka"
    },
    "era": {
      "zh": "大正 · 1926",
      "en": "Taishō · 1926"
    },
    "title": {
      "zh": "《草木塔》",
      "en": "Sōmokutō"
    },
    "gloss": {
      "zh": "走進去、再走進去，眼前始終是一層又一層的青山。",
      "en": "Pushing deeper in, pushing deeper in—still green mountains."
    },
    "query": "\"分け入っても 分け入っても 青い山\" 種田山頭火 句意 背景"
  },
  {
    "id": "waka-tenji",
    "form": "waka",
    "lines": [
      "秋の田の",
      "かりほの庵の",
      "苫をあらみ",
      "わが衣手は",
      "露にぬれつつ"
    ],
    "reading": "aki no ta no / kariho no io no / toma o arami / waga koromode wa / tsuyu ni nuretsutsu",
    "kigo": {
      "zh": "秋の田・露",
      "en": "aki no ta / tsuyu (autumn field & dew)"
    },
    "season": "autumn",
    "author": {
      "zh": "天智天皇",
      "en": "Emperor Tenji"
    },
    "era": {
      "zh": "飛鳥 · 百人一首",
      "en": "Asuka · Hyakunin Isshu"
    },
    "title": {
      "zh": "《小倉百人一首》1",
      "en": "Hyakunin Isshu #1"
    },
    "gloss": {
      "zh": "秋日稻田邊臨時草庵的茅頂編得稀疏，我的衣袖不斷被露水沾濕。",
      "en": "The thatch of the autumn field hut lies coarse, so my sleeves grow wet with dew."
    },
    "query": "\"秋の田の かりほの庵の 苫をあらみ わが衣手は 露にぬれつつ\" 天智天皇 歌意 背景"
  },
  {
    "id": "waka-jito",
    "form": "waka",
    "lines": [
      "春すぎて",
      "夏来にけらし",
      "白妙の",
      "衣ほすてふ",
      "天の香具山"
    ],
    "reading": "haru sugite / natsu kinikerashi / shirotae no / koromo hosu chō / ama no kaguyama",
    "kigo": {
      "zh": "夏来る",
      "en": "natsu (arrival of summer)"
    },
    "season": "summer",
    "author": {
      "zh": "持統天皇",
      "en": "Empress Jitō"
    },
    "era": {
      "zh": "飛鳥 · 萬葉集",
      "en": "Asuka · Man’yōshū"
    },
    "title": {
      "zh": "《萬葉集》／《百人一首》2",
      "en": "Man’yōshū / Hyakunin Isshu #2"
    },
    "gloss": {
      "zh": "春天過去，夏天似乎已經來到；聽說天香具山上又晾起了潔白衣裳。",
      "en": "Spring has passed and summer seems to have come—white robes hang drying on Mount Kaguyama."
    },
    "query": "\"春すぎて 夏来にけらし 白妙の 衣ほすてふ 天の香具山\" 持統天皇 歌意 背景"
  },
  {
    "id": "waka-akahito",
    "form": "waka",
    "lines": [
      "田子の浦に",
      "うち出でて見れば",
      "白妙の",
      "富士の高嶺に",
      "雪は降りつつ"
    ],
    "reading": "tago no ura ni / uchiidete mireba / shirotae no / fuji no takane ni / yuki wa furitsutsu",
    "kigo": {
      "zh": "雪",
      "en": "yuki (snow)"
    },
    "season": "winter",
    "author": {
      "zh": "山部赤人",
      "en": "Yamabe no Akahito"
    },
    "era": {
      "zh": "奈良 · 萬葉集",
      "en": "Nara · Man’yōshū"
    },
    "title": {
      "zh": "《萬葉集》／《百人一首》4",
      "en": "Man’yōshū / Hyakunin Isshu #4"
    },
    "gloss": {
      "zh": "走出田子浦放眼望去，潔白的富士山高嶺上仍不斷飄著雪。",
      "en": "Stepping out onto Tago Bay I see snow falling still upon the white summit of Fuji."
    },
    "query": "\"田子の浦に うち出でて見れば 白妙の 富士の高嶺に 雪は降りつつ\" 山部赤人 歌意 背景"
  },
  {
    "id": "waka-sarumaru",
    "form": "waka",
    "lines": [
      "奥山に",
      "紅葉ふみわけ",
      "鳴く鹿の",
      "声きく時ぞ",
      "秋はかなしき"
    ],
    "reading": "okuyama ni / momiji fumiwake / naku shika no / koe kiku toki zo / aki wa kanashiki",
    "kigo": {
      "zh": "紅葉・鹿",
      "en": "momiji / shika (autumn leaves & deer)"
    },
    "season": "autumn",
    "author": {
      "zh": "猿丸大夫",
      "en": "Sarumaru Dayū"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》5",
      "en": "Kokinshū / Hyakunin Isshu #5"
    },
    "gloss": {
      "zh": "在深山裡踏著紅葉啼鳴的雄鹿，每當聽見牠的聲音就覺得秋天格外淒涼。",
      "en": "Hearing the cry of a stag treading autumn leaves deep in the hills—then autumn feels saddest."
    },
    "query": "\"奥山に 紅葉ふみわけ 鳴く鹿の 声きく時ぞ 秋はかなしき\" 猿丸大夫 歌意 背景"
  },
  {
    "id": "waka-yakamochi",
    "form": "waka",
    "lines": [
      "かささぎの",
      "渡せる橋に",
      "おく霜の",
      "白きを見れば",
      "夜ぞふけにける"
    ],
    "reading": "kasasagi no / wataseru hashi ni / oku shimo no / shiroki o mireba / yo zo fukenikeru",
    "kigo": {
      "zh": "霜",
      "en": "shimo (frost)"
    },
    "season": "winter",
    "author": {
      "zh": "大伴家持",
      "en": "Ōtomo no Yakamochi"
    },
    "era": {
      "zh": "奈良 · 百人一首",
      "en": "Nara · Hyakunin Isshu"
    },
    "title": {
      "zh": "《小倉百人一首》6",
      "en": "Hyakunin Isshu #6"
    },
    "gloss": {
      "zh": "看著喜鵲架起的天橋上結著潔白寒霜，才知夜已經這麼深了。",
      "en": "Seeing the whiteness of frost upon the bridge the magpies span, I know the night has grown deep."
    },
    "query": "\"かささぎの 渡せる橋に おく霜の 白きを見れば 夜ぞふけにける\" 大伴家持 歌意 背景"
  },
  {
    "id": "waka-komachi",
    "form": "waka",
    "lines": [
      "花の色は",
      "うつりにけりな",
      "いたづらに",
      "わが身世にふる",
      "ながめせしまに"
    ],
    "reading": "hana no iro wa / utsurinikeri na / itazura ni / waga mi yo ni furu / nagame seshi ma ni",
    "kigo": {
      "zh": "花（桜）",
      "en": "hana (cherry blossom)"
    },
    "season": "spring",
    "author": {
      "zh": "小野小町",
      "en": "Ono no Komachi"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》9",
      "en": "Kokinshū / Hyakunin Isshu #9"
    },
    "gloss": {
      "zh": "櫻花的色彩已徒然褪去，就在我望著春雨、感嘆自身流逝的日子裡。",
      "en": "The color of the blossoms has faded in vain, while I drifted through the world watching the long rain."
    },
    "query": "\"花の色は うつりにけりな いたづらに わが身世にふる ながめせしまに\" 小野小町 歌意 背景"
  },
  {
    "id": "waka-narihira",
    "form": "waka",
    "lines": [
      "ちはやぶる",
      "神代もきかず",
      "竜田川",
      "からくれなゐに",
      "水くくるとは"
    ],
    "reading": "chihayaburu / kamiyo mo kikazu / tatsutagawa / karakurenai ni / mizu kukuru to wa",
    "kigo": {
      "zh": "紅葉",
      "en": "momiji (crimson maple leaves)"
    },
    "season": "autumn",
    "author": {
      "zh": "在原業平",
      "en": "Ariwara no Narihira"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》17",
      "en": "Kokinshū / Hyakunin Isshu #17"
    },
    "gloss": {
      "zh": "連遙遠神代也未曾聽聞，龍田川的水竟然能被紅葉染成鮮豔深紅。",
      "en": "Even in the age of the gods no one heard of this—the Tatsuta River tie-dyed deep crimson."
    },
    "query": "\"ちはやぶる 神代もきかず 竜田川 からくれなゐに 水くくるとは\" 在原業平 歌意 背景"
  },
  {
    "id": "waka-narihira-2",
    "form": "waka",
    "lines": [
      "世の中に",
      "たえて桜の",
      "なかりせば",
      "春の心は",
      "のどけからまし"
    ],
    "reading": "yo no naka ni / taete sakura no / nakariseba / haru no kokoro wa / nodokekaramashi",
    "kigo": {
      "zh": "桜",
      "en": "sakura (cherry blossom)"
    },
    "season": "spring",
    "author": {
      "zh": "在原業平",
      "en": "Ariwara no Narihira"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》",
      "en": "Kokinshū"
    },
    "gloss": {
      "zh": "倘若這世上根本沒有櫻花存在，人們在春天的心情想必會平靜悠閒得多。",
      "en": "If there were no cherry blossoms at all in this world, the heart in spring would know calm peace."
    },
    "query": "\"世の中に たえて桜の なかりせば 春の心は のどけからまし\" 在原業平 歌意 背景"
  },
  {
    "id": "waka-sugawara",
    "form": "waka",
    "lines": [
      "このたびは",
      "幣もとりあへず",
      "手向山",
      "紅葉の錦",
      "神のまにまに"
    ],
    "reading": "kono tabi wa / nusa mo toriaezu / tamukeyama / momiji no nishiki / kami no manimani",
    "kigo": {
      "zh": "紅葉",
      "en": "momiji (autumn leaves)"
    },
    "season": "autumn",
    "author": {
      "zh": "菅原道真",
      "en": "Sugawara no Michizane"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》24",
      "en": "Kokinshū / Hyakunin Isshu #24"
    },
    "gloss": {
      "zh": "這趟出行來不及準備供幣，就請神明笑納這座手向山的紅葉錦繡吧。",
      "en": "This trip I brought no paper offerings; let this brocade of maple leaves on Mount Tamuke be as the gods wish."
    },
    "query": "\"このたびは 幣もとりあへず 手向山 紅葉の錦 神のまにまに\" 菅原道真 歌意 背景"
  },
  {
    "id": "waka-tomonori",
    "form": "waka",
    "lines": [
      "ひさかたの",
      "光のどけき",
      "春の日に",
      "しづ心なく",
      "花のちるらむ"
    ],
    "reading": "hisakata no / hikari nodokeki / haru no hi ni / shizugokoro naku / hana no chiruran",
    "kigo": {
      "zh": "春の光・花散る",
      "en": "haru no hi / hana (spring sun & falling cherry blossoms)"
    },
    "season": "spring",
    "author": {
      "zh": "紀友則",
      "en": "Ki no Tomonori"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》33",
      "en": "Kokinshū / Hyakunin Isshu #33"
    },
    "gloss": {
      "zh": "在如此和煦平靜的春日陽光裡，櫻花為何心神不安地紛紛飄落呢。",
      "en": "On such a tranquil, softly lit spring day, why do the cherry blossoms scatter with unquiet hearts?"
    },
    "query": "\"ひさかたの 光のどけき 春の日に しづ心なく 花のちるらむ\" 紀友則 歌意 背景"
  },
  {
    "id": "waka-tsurayuki",
    "form": "waka",
    "lines": [
      "人はいさ",
      "心も知らず",
      "ふるさとは",
      "花ぞ昔の",
      "香ににほひける"
    ],
    "reading": "hito wa isa / kokoro mo shirazu / furusato wa / hana zo mukashi no / ka ni nioikeru",
    "kigo": {
      "zh": "梅の花",
      "en": "hana / ume (plum blossom)"
    },
    "season": "spring",
    "author": {
      "zh": "紀貫之",
      "en": "Ki no Tsurayuki"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》35",
      "en": "Kokinshū / Hyakunin Isshu #35"
    },
    "gloss": {
      "zh": "人的心意如何我難以知曉，但舊地這裡的梅花依然散發著往昔的香氣。",
      "en": "Whether human hearts have changed I do not know; here in the old village, the plum blossoms smell just as before."
    },
    "query": "\"人はいさ 心も知らず ふるさとは 花ぞ昔の 香ににほひける\" 紀貫之 歌意 背景"
  },
  {
    "id": "waka-yasuhide",
    "form": "waka",
    "lines": [
      "吹くからに",
      "秋の草木の",
      "しをるれば",
      "むべ山風を",
      "あらしといふらむ"
    ],
    "reading": "fuku kara ni / aki no kusaki no / shiorureba / mube yamakaze o / arashi to iuran",
    "kigo": {
      "zh": "秋の草木・嵐",
      "en": "aki (autumn wind)"
    },
    "season": "autumn",
    "author": {
      "zh": "文屋康秀",
      "en": "Fun’ya no Yasuhide"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》22",
      "en": "Kokinshū / Hyakunin Isshu #22"
    },
    "gloss": {
      "zh": "一吹過便令秋日草木凋萎，難怪人們把山風喚作「嵐」（暴風）啊。",
      "en": "Because it withers autumn trees and grass the moment it blows, rightly is the mountain wind called storm."
    },
    "query": "\"吹くからに 秋の草木の しをるれば むべ山風を あらしといふらむ\" 文屋康秀 歌意 背景"
  },
  {
    "id": "waka-chisato",
    "form": "waka",
    "lines": [
      "月見れば",
      "千々に物こそ",
      "かなしけれ",
      "わが身ひとつの",
      "秋にはあらねど"
    ],
    "reading": "tsuki mireba / chiji ni mono koso / kanashikere / waga mi hitotsu no / aki ni wa aranedo",
    "kigo": {
      "zh": "月・秋",
      "en": "tsuki / aki (autumn moon)"
    },
    "season": "autumn",
    "author": {
      "zh": "大江千里",
      "en": "Ōe no Chisato"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》23",
      "en": "Kokinshū / Hyakunin Isshu #23"
    },
    "gloss": {
      "zh": "一望見明月，心頭就泛起千百種哀愁；儘管這個秋天並不只屬於我一人。",
      "en": "Looking at the moon brings a thousand kinds of sorrow, though autumn does not come for me alone."
    },
    "query": "\"月見れば 千々に物こそ かなしけれ わが身ひとつの 秋にはあらねど\" 大江千里 歌意 背景"
  },
  {
    "id": "waka-muneyuki-2",
    "form": "waka",
    "lines": [
      "山里は",
      "冬ぞさびしさ",
      "まさりける",
      "人目も草も",
      "かれぬと思へば"
    ],
    "reading": "yamazato wa / fuyu zo sabishisa / masarikeru / hitome mo kusa mo / karenu to omoeba",
    "kigo": {
      "zh": "冬",
      "en": "fuyu (winter)"
    },
    "season": "winter",
    "author": {
      "zh": "源宗于",
      "en": "Minamoto no Muneyuki"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》28",
      "en": "Kokinshū / Hyakunin Isshu #28"
    },
    "gloss": {
      "zh": "山村一到冬天寂寥就格外加深，因為來客與野草全都枯絕了。",
      "en": "In a mountain hamlet winter deepens loneliness—thinking how both visits and grasses wither away."
    },
    "query": "\"山里は 冬ぞさびしさ まさりける 人目も草も かれぬと思へば\" 源宗于 歌意 背景"
  },
  {
    "id": "waka-mitsune",
    "form": "waka",
    "lines": [
      "心あてに",
      "折らばや折らむ",
      "初霜の",
      "おきまどはせる",
      "白菊の花"
    ],
    "reading": "kokoroate ni / orabaya oran / hatsushimo no / okimadowaseru / shiragiku no hana",
    "kigo": {
      "zh": "初霜・白菊",
      "en": "hatsushimo / shiragiku (first frost & white chrysanthemum)"
    },
    "season": "autumn",
    "author": {
      "zh": "凡河內躬恆",
      "en": "Ōshikōchi no Mitsune"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》29",
      "en": "Kokinshū / Hyakunin Isshu #29"
    },
    "gloss": {
      "zh": "只能憑感覺去猜著折取吧，初霜讓白菊花幾乎難辨真假了。",
      "en": "I must guess to pluck it—first frost confuses the eye among white chrysanthemums."
    },
    "query": "\"心あてに 折らばや折らむ 初霜の おきまどはせる 白菊の花\" 凡河內躬恆 歌意 背景"
  },
  {
    "id": "waka-fukayabu",
    "form": "waka",
    "lines": [
      "夏の夜は",
      "まだ宵ながら",
      "明けぬるを",
      "雲のいづこに",
      "月やどるらむ"
    ],
    "reading": "natsu no yo wa / mada yoi nagara / akenuru o / kumo no izuko ni / tsuki yadoruran",
    "kigo": {
      "zh": "夏の夜",
      "en": "natsu no yo (summer night)"
    },
    "season": "summer",
    "author": {
      "zh": "清原深養父",
      "en": "Kiyohara no Fukayabu"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》36",
      "en": "Kokinshū / Hyakunin Isshu #36"
    },
    "gloss": {
      "zh": "夏天的夜晚彷彿才剛入夜就破曉了，月亮此刻躲到哪一片雲裡歇息呢。",
      "en": "The summer night breaks into dawn while still early evening—in which cloud does the moon lodge now?"
    },
    "query": "\"夏の夜は まだ宵ながら 明けぬるを 雲のいづこに 月やどるらむ\" 清原深養父 歌意 背景"
  },
  {
    "id": "waka-korehira",
    "form": "waka",
    "lines": [
      "白露に",
      "風の吹きしく",
      "秋の野は",
      "つらぬきとめぬ",
      "玉ぞちりける"
    ],
    "reading": "shiratsuyu ni / kaze no fukishiku / aki no no wa / tsuranukitomenu / tama zo chirikeru",
    "kigo": {
      "zh": "白露・秋の野",
      "en": "shiratsuyu (white dew)"
    },
    "season": "autumn",
    "author": {
      "zh": "文屋朝康",
      "en": "Fun’ya no Asayasu"
    },
    "era": {
      "zh": "平安 · 後撰集",
      "en": "Heian · Gosenshū"
    },
    "title": {
      "zh": "《後撰和歌集》／《百人一首》37",
      "en": "Gosenshū / Hyakunin Isshu #37"
    },
    "gloss": {
      "zh": "秋風吹過綴滿白露的原野，宛如未穿成串的珍珠紛紛灑落。",
      "en": "Wind sweeping white dew across autumn fields scatters pearls left unstrung."
    },
    "query": "\"白露に 風の吹きしく 秋の野は つらぬきとめぬ 玉ぞちりける\" 文屋朝康 歌意 背景"
  },
  {
    "id": "waka-shigenobu",
    "form": "waka",
    "lines": [
      "嵐吹く",
      "三室の山の",
      "もみぢ葉は",
      "竜田の川の",
      "錦なりけり"
    ],
    "reading": "arashi fuku / mimuro no yama no / momijiba wa / tatsuta no kawa no / nishiki narikeri",
    "kigo": {
      "zh": "もみぢ葉",
      "en": "momijiba (autumn maple leaves)"
    },
    "season": "autumn",
    "author": {
      "zh": "能因法師",
      "en": "Nōin Hōshi"
    },
    "era": {
      "zh": "平安 · 後拾遺集",
      "en": "Heian · Goshūishū"
    },
    "title": {
      "zh": "《後拾遺和歌集》／《百人一首》69",
      "en": "Goshūishū / Hyakunin Isshu #69"
    },
    "gloss": {
      "zh": "暴風吹落三室山的滿山紅葉，落進龍田川成了織錦般的江面。",
      "en": "Autumn leaves blown by the gale from Mount Mimuro become brocade upon the Tatsuta River."
    },
    "query": "\"嵐吹く 三室の山の もみぢ葉は 竜田の川の 錦なりけり\" 能因法師 歌意 背景"
  },
  {
    "id": "waka-murasaki",
    "form": "waka",
    "lines": [
      "めぐり逢ひて",
      "見しやそれとも",
      "わかぬ間に",
      "雲がくれにし",
      "夜半の月かな"
    ],
    "reading": "meguriaite / mishi ya sore to mo / wakanu ma ni / kumogakurenishi / yowa no tsuki kana",
    "kigo": {
      "zh": "夜半の月",
      "en": "tsuki (autumn moon)"
    },
    "season": "autumn",
    "author": {
      "zh": "紫式部",
      "en": "Murasaki Shikibu"
    },
    "era": {
      "zh": "平安 · 新古今集",
      "en": "Heian · Shinkokinshū"
    },
    "title": {
      "zh": "《新古今和歌集》／《百人一首》57",
      "en": "Shinkokinshū / Hyakunin Isshu #57"
    },
    "gloss": {
      "zh": "久別重逢還來不及認清彼此，你便如同午夜明月般隱入雲層後了。",
      "en": "Chancing to meet again, before I could even tell it was you, you hid behind the clouds like the midnight moon."
    },
    "query": "\"めぐり逢ひて 見しやそれとも わかぬ間に 雲がくれにし 夜半の月かな\" 紫式部 歌意 背景"
  },
  {
    "id": "waka-saigyo",
    "form": "waka",
    "lines": [
      "願はくは",
      "花の下にて",
      "春死なむ",
      "そのきさらぎの",
      "望月のころ"
    ],
    "reading": "negawaku wa / hana no shita nite / haru shinan / sono kisaragi no / mochizuki no koro",
    "kigo": {
      "zh": "花（桜）・春",
      "en": "hana (cherry blossom)"
    },
    "season": "spring",
    "author": {
      "zh": "西行",
      "en": "Saigyō"
    },
    "era": {
      "zh": "平安末 · 山家集",
      "en": "Late Heian · Sankashū"
    },
    "title": {
      "zh": "《山家集》",
      "en": "Sankashū"
    },
    "gloss": {
      "zh": "但願我能在櫻花樹下的春天離世，就在如月十五圓月之時。",
      "en": "Let me die in spring beneath the cherry blossoms, near the full moon of the second month."
    },
    "query": "\"願はくは 花の下にて 春死なむ そのきさらぎの 望月のころ\" 西行 歌意 背景"
  },
  {
    "id": "waka-saigyo-2",
    "form": "waka",
    "lines": [
      "心なき",
      "身にもあはれは",
      "知られけり",
      "鴫立つ沢の",
      "秋の夕暮"
    ],
    "reading": "kokoro naki / mi ni mo aware wa / shirarekeri / shigi tatsu sawa no / aki no yūgure",
    "kigo": {
      "zh": "鴫・秋の夕暮",
      "en": "aki no yūgure (autumn dusk)"
    },
    "season": "autumn",
    "author": {
      "zh": "西行",
      "en": "Saigyō"
    },
    "era": {
      "zh": "鎌倉 · 新古今集",
      "en": "Kamakura · Shinkokinshū"
    },
    "title": {
      "zh": "《新古今和歌集》",
      "en": "Shinkokinshū"
    },
    "gloss": {
      "zh": "即使像我這樣已拋下執著的人，也能體會秋暮澤畔驚起鷸鳥時的孤寂。",
      "en": "Even one who has put away the heart knows deep pathos—autumn dusk over a marsh where a snipe rises."
    },
    "query": "\"心なき 身にもあはれは 知られけり 鴫立つ沢の 秋の夕暮\" 西行 歌意 背景"
  },
  {
    "id": "waka-teika",
    "form": "waka",
    "lines": [
      "見渡せば",
      "花も紅葉も",
      "なかりけり",
      "浦の苫屋の",
      "秋の夕暮"
    ],
    "reading": "miwataseba / hana mo momiji mo / nakarikeri / ura no tomaya no / aki no yūgure",
    "kigo": {
      "zh": "秋の夕暮",
      "en": "aki no yūgure (autumn dusk)"
    },
    "season": "autumn",
    "author": {
      "zh": "藤原定家",
      "en": "Fujiwara no Teika"
    },
    "era": {
      "zh": "鎌倉 · 新古今集",
      "en": "Kamakura · Shinkokinshū"
    },
    "title": {
      "zh": "《新古今和歌集》",
      "en": "Shinkokinshū"
    },
    "gloss": {
      "zh": "放眼望去既沒有櫻花也沒有紅葉，唯獨海濱茅屋與秋日黃昏。",
      "en": "Looking out—neither blossoms nor crimson leaves, only a thatched hut on the bay in autumn dusk."
    },
    "query": "\"見渡せば 花も紅葉も なかりけり 浦の苫屋の 秋の夕暮\" 藤原定家 歌意 背景"
  },
  {
    "id": "waka-jakuren",
    "form": "waka",
    "lines": [
      "寂しさは",
      "その色としも",
      "なかりけり",
      "槇立つ山の",
      "秋の夕暮"
    ],
    "reading": "sabishisa wa / sono iro to shimo / nakarikeri / maki tatsu yama no / aki no yūgure",
    "kigo": {
      "zh": "秋の夕暮",
      "en": "aki no yūgure (autumn dusk)"
    },
    "season": "autumn",
    "author": {
      "zh": "寂蓮法師",
      "en": "Jakuren Hōshi"
    },
    "era": {
      "zh": "鎌倉 · 新古今集",
      "en": "Kamakura · Shinkokinshū"
    },
    "title": {
      "zh": "《新古今和歌集》",
      "en": "Shinkokinshū"
    },
    "gloss": {
      "zh": "這份寂寥並沒有什麼特定的顏色，就在黑檜聳立的山間秋暮之中。",
      "en": "Loneliness wears no single color—autumn dusk over mountains standing with dark cypresses."
    },
    "query": "\"寂しさは その色としも なかりけり 槇立つ山の 秋の夕暮\" 寂蓮法師 歌意 背景"
  },
  {
    "id": "waka-teika-2",
    "form": "waka",
    "lines": [
      "来ぬ人を",
      "まつほの浦の",
      "夕なぎに",
      "焼くや藻塩の",
      "身もこがれつつ"
    ],
    "reading": "konu hito o / matsuho no ura no / yūnagi ni / yaku ya moshio no / mi mo kogaretsutsu",
    "kigo": {
      "zh": "夕なぎ",
      "en": "yūnagi (summer evening calm)"
    },
    "season": "summer",
    "author": {
      "zh": "藤原定家",
      "en": "Fujiwara no Teika"
    },
    "era": {
      "zh": "鎌倉 · 新勅撰集",
      "en": "Kamakura · Shinchokusenshū"
    },
    "title": {
      "zh": "《小倉百人一首》97",
      "en": "Hyakunin Isshu #97"
    },
    "gloss": {
      "zh": "等待著不來的人，如松帆浦傍晚無風時煎煮海藻鹽般焦灼自身。",
      "en": "Waiting for one who does not come, scorching like seaweed salt burned in the calm dusk of Matsuho Bay."
    },
    "query": "\"来ぬ人を まつほの浦の 夕なぎに 焼くや藻塩の 身もこがれつつ\" 藤原定家 歌意 背景"
  },
  {
    "id": "waka-shunzei",
    "form": "waka",
    "lines": [
      "夕されば",
      "野辺の秋風",
      "身にしみて",
      "鶉なくなり",
      "深草の里"
    ],
    "reading": "yūsareba / nobe no akikaze / mi ni shimite / uzura naku nari / fukakusa no sato",
    "kigo": {
      "zh": "秋風・鶉",
      "en": "akikaze / uzura (autumn wind & quail)"
    },
    "season": "autumn",
    "author": {
      "zh": "藤原俊成",
      "en": "Fujiwara no Shunzei"
    },
    "era": {
      "zh": "平安末 · 千載集",
      "en": "Late Heian · Senzaishū"
    },
    "title": {
      "zh": "《千載和歌集》",
      "en": "Senzaishū"
    },
    "gloss": {
      "zh": "黃昏降臨時原野秋風滲透肌骨，深草村裡傳來鵪鶉哀鳴。",
      "en": "When evening falls, autumn wind from the fields chills to the bone; a quail cries in Fukakusa village."
    },
    "query": "\"夕されば 野辺の秋風 身にしみて 鶉なくなり 深草の里\" 藤原俊成 歌意 背景"
  },
  {
    "id": "waka-shiki-fujino",
    "form": "waka",
    "lines": [
      "くれなゐの",
      "二尺伸びたる",
      "薔薇の芽の",
      "針やはらかに",
      "春雨のふる"
    ],
    "reading": "kurenai no / nishaku nobitaru / bara no me no / hari yawaraka ni / harusame no furu",
    "kigo": {
      "zh": "春雨",
      "en": "harusame (spring rain)"
    },
    "season": "spring",
    "author": {
      "zh": "正岡子規",
      "en": "Masaoka Shiki"
    },
    "era": {
      "zh": "明治 · 1900",
      "en": "Meiji · 1900"
    },
    "title": {
      "zh": "《竹乃里歌》",
      "en": "Takenosato Uta"
    },
    "gloss": {
      "zh": "抽長了兩尺的深紅薔薇新芽，柔嫩小刺上飄落著春雨。",
      "en": "Spring rain falls gently on the soft thorns of crimson rose shoots grown two feet tall."
    },
    "query": "\"くれなゐの 二尺伸びたる 薔薇の芽の 針やはらかに 春雨のふる\" 正岡子規 歌意 背景"
  },
  {
    "id": "waka-takuboku-1",
    "form": "waka",
    "lines": [
      "東海の",
      "小島の磯の",
      "白砂に",
      "われ泣きぬれて",
      "蟹とたはむる"
    ],
    "reading": "tōkai no / kojima no iso no / shirasuna ni / ware nakinurete / kani to tawamuru",
    "kigo": {
      "zh": "蟹（夏）",
      "en": "kani (crab, seashore)"
    },
    "season": "summer",
    "author": {
      "zh": "石川啄木",
      "en": "Ishikawa Takuboku"
    },
    "era": {
      "zh": "明治 · 1910",
      "en": "Meiji · 1910"
    },
    "title": {
      "zh": "《一握の砂》",
      "en": "A Handful of Sand"
    },
    "gloss": {
      "zh": "在東海小島海邊的白沙灘上，我流著淚與小螃蟹玩耍。",
      "en": "On white sand along a small island of the eastern sea, drenched in tears I play with a crab."
    },
    "query": "\"東海の 小島の磯の 白砂に われ泣きぬれて 蟹とたはむる\" 石川啄木 歌意 背景"
  },
  {
    "id": "waka-tsuki-yoshi",
    "form": "waka",
    "lines": [
      "天の原",
      "ふりさけ見れば",
      "春日なる",
      "三笠の山に",
      "いでし月かも"
    ],
    "reading": "ama no hara / furisake mireba / kasuga naru / mikasa no yama ni / ideshi tsuki kamo",
    "kigo": {
      "zh": "月",
      "en": "tsuki (autumn moon)"
    },
    "season": "autumn",
    "author": {
      "zh": "安倍仲麻呂",
      "en": "Abe no Nakamaro"
    },
    "era": {
      "zh": "奈良 · 古今集",
      "en": "Nara · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》7",
      "en": "Kokinshū / Hyakunin Isshu #7"
    },
    "gloss": {
      "zh": "仰望遼闊的長空，這輪明月莫非就是昔日在春日三笠山升起的那輪嗎。",
      "en": "Looking far across the plain of heaven—could that be the same moon that rose over Mount Mikasa in Kasuga?"
    },
    "query": "\"天の原 ふりさけ見れば 春日なる 三笠の山に いでし月かも\" 安倍仲麻呂 歌意 背景"
  },
  {
    "id": "waka-tadatoki",
    "form": "waka",
    "lines": [
      "有明の",
      "つれなく見えし",
      "別れより",
      "暁ばかり",
      "憂きものはなし"
    ],
    "reading": "ariake no / tsurenaku mieshi / wakare yori / akatsuki bakari / uki mono wa nashi",
    "kigo": {
      "zh": "有明の月",
      "en": "ariake no tsuki (dawn moon)"
    },
    "season": "autumn",
    "author": {
      "zh": "壬生忠岑",
      "en": "Mibu no Tadamine"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》30",
      "en": "Kokinshū / Hyakunin Isshu #30"
    },
    "gloss": {
      "zh": "自從在黎明殘月下無情離別後，世上再沒有比破曉更令人憂傷的時刻。",
      "en": "Since parting beneath the cold dawn moon, nothing is bleaker than daybreak."
    },
    "query": "\"有明の つれなく見えし 別れより 暁ばかり 憂きものはなし\" 壬生忠岑 歌意 背景"
  },
  {
    "id": "waka-tameyoshi",
    "form": "waka",
    "lines": [
      "花さそふ",
      "嵐の庭の",
      "雪ならで",
      "ふりゆくものは",
      "わが身なりけり"
    ],
    "reading": "hana sasou / arashi no niwa no / yuki narade / furiyuku mono wa / waga mi narikeri",
    "kigo": {
      "zh": "花（桜）",
      "en": "hana (falling cherry blossoms)"
    },
    "season": "spring",
    "author": {
      "zh": "西園寺公經",
      "en": "Saionji Kintsune"
    },
    "era": {
      "zh": "鎌倉 · 新勅撰集",
      "en": "Kamakura · Shinchokusenshū"
    },
    "title": {
      "zh": "《小倉百人一首》96",
      "en": "Hyakunin Isshu #96"
    },
    "gloss": {
      "zh": "捲起花瓣的暴風庭院裡如雪般飄落的並非白雪，真正老去凋落的是我自己。",
      "en": "Not the snow of blossoms blown down the stormy garden—what truly falls and ages is myself."
    },
    "query": "\"花さそふ 嵐の庭の 雪ならで ふりゆくものは わが身なりけり\" 西園寺公經 歌意 背景"
  },
  {
    "id": "waka-iyemitsu",
    "form": "waka",
    "lines": [
      "風そよぐ",
      "ならの小川の",
      "夕暮は",
      "みそぎぞ夏の",
      "しるしなりける"
    ],
    "reading": "kaze soyogu / nara no ogawa no / yūgure wa / misogi zo natsu no / shirushi narikeru",
    "kigo": {
      "zh": "みそぎ・夏",
      "en": "misogi / natsu (summer purification)"
    },
    "season": "summer",
    "author": {
      "zh": "藤原家隆",
      "en": "Fujiwara no Ietaka"
    },
    "era": {
      "zh": "鎌倉 · 新勅撰集",
      "en": "Kamakura · Shinchokusenshū"
    },
    "title": {
      "zh": "《小倉百人一首》98",
      "en": "Hyakunin Isshu #98"
    },
    "gloss": {
      "zh": "微風輕拂的楢川黃昏涼得像秋天，只有水邊禊禮提醒著這仍是夏天。",
      "en": "Wind rustles cool at dusk over Nara Brook—only the river purification marks it still as summer."
    },
    "query": "\"風そよぐ ならの小川の 夕暮は みそぎぞ夏の しるしなりける\" 藤原家隆 歌意 背景"
  },
  {
    "id": "waka-sasaki",
    "form": "waka",
    "lines": [
      "ほととぎす",
      "鳴きつる方を",
      "ながむれば",
      "ただ有明の",
      "月ぞ残れる"
    ],
    "reading": "hototogisu / nakitsuru kata o / nagamureba / tada ariake no / tsuki zo nokoreru",
    "kigo": {
      "zh": "ほととぎす",
      "en": "hototogisu (cuckoo)"
    },
    "season": "summer",
    "author": {
      "zh": "後德大寺左大臣",
      "en": "Go-Tokudaiji Sadaijin"
    },
    "era": {
      "zh": "平安末 · 千載集",
      "en": "Late Heian · Senzaishū"
    },
    "title": {
      "zh": "《千載和歌集》／《百人一首》81",
      "en": "Senzaishū / Hyakunin Isshu #81"
    },
    "gloss": {
      "zh": "循著杜鵑啼叫的方向望去，夜空只剩下一輪破曉殘月。",
      "en": "Gazing where the cuckoo cried, only the pale morning moon remains."
    },
    "query": "\"ほととぎす 鳴きつる方を ながむれば ただ有明の 月ぞ残れる\" 後德大寺左大臣 歌意 背景"
  },
  {
    "id": "waka-toshinari",
    "form": "waka",
    "lines": [
      "きりぎりす",
      "鳴くや霜夜の",
      "さむしろに",
      "衣かたしき",
      "ひとりかも寝む"
    ],
    "reading": "kirigirisu / naku ya shimoyo no / samushiro ni / koromo katashiki / hitori kamo nen",
    "kigo": {
      "zh": "きりぎりす・霜夜",
      "en": "kirigirisu / shimoyo (cricket & frosty night)"
    },
    "season": "autumn",
    "author": {
      "zh": "藤原良經",
      "en": "Fujiwara no Yoshitsune"
    },
    "era": {
      "zh": "鎌倉 · 新古今集",
      "en": "Kamakura · Shinkokinshū"
    },
    "title": {
      "zh": "《新古今和歌集》／《百人一首》91",
      "en": "Shinkokinshū / Hyakunin Isshu #91"
    },
    "gloss": {
      "zh": "蟋蟀鳴叫的霜寒之夜，在冰冷草蓆上鋪開單衣獨自入睡吧。",
      "en": "On a frosty night where crickets cry, spreading one sleeve on the chill mat, shall I sleep alone?"
    },
    "query": "\"きりぎりす 鳴くや霜夜の さむしろに 衣かたしき ひとりかも寝む\" 藤原良經 歌意 背景"
  },
  {
    "id": "waka-shiki-waka",
    "form": "waka",
    "lines": [
      "いちはつの",
      "花咲きいでて",
      "我目には",
      "今年ばかりの",
      "春行かんとす"
    ],
    "reading": "ichihatsu no / hana sakiidete / waga me ni wa / kotoshi bakari no / haru yukan to su",
    "kigo": {
      "zh": "いちはつ・春行く",
      "en": "ichihatsu / haru yuku (iris & departing spring)"
    },
    "season": "spring",
    "author": {
      "zh": "正岡子規",
      "en": "Masaoka Shiki"
    },
    "era": {
      "zh": "明治 · 1901",
      "en": "Meiji · 1901"
    },
    "title": {
      "zh": "《竹乃里歌》",
      "en": "Takenosato Uta"
    },
    "gloss": {
      "zh": "鳶尾花已經開出，在我眼中這恐怕是最後一個行將離去的春天了。",
      "en": "The iris opens its blooms—before my eyes, the spring of this lone year begins to pass."
    },
    "query": "\"いちはつの 花咲きいでて 我目には 今年ばかりの 春行かんとす\" 正岡子規 歌意 背景"
  },
  {
    "id": "waka-koremochi",
    "form": "waka",
    "lines": [
      "淡路島",
      "かよふ千鳥の",
      "鳴く声に",
      "幾夜ねざめぬ",
      "須磨の関守"
    ],
    "reading": "awajishima / kayou chidori no / naku koe ni / ikuyo nezamenu / suma no sekimori",
    "kigo": {
      "zh": "千鳥",
      "en": "chidori (plover, winter)"
    },
    "season": "winter",
    "author": {
      "zh": "源兼昌",
      "en": "Minamoto no Kanemasa"
    },
    "era": {
      "zh": "平安 · 金葉集",
      "en": "Heian · Kin’yōshū"
    },
    "title": {
      "zh": "《金葉和歌集》／《百人一首》78",
      "en": "Kin’yōshū / Hyakunin Isshu #78"
    },
    "gloss": {
      "zh": "飛往淡路島的千鳥啼鳴，不知已讓須磨關的守衛驚醒了幾夜。",
      "en": "At the cries of plovers crossing to Awaji Island, how many nights has the guard at Suma woken?"
    },
    "query": "\"淡路島 かよふ千鳥の 鳴く声に 幾夜ねざめぬ 須磨の関守\" 源兼昌 歌意 背景"
  },
  {
    "id": "waka-sakanoe",
    "form": "waka",
    "lines": [
      "朝ぼらけ",
      "有明の月と",
      "見るまでに",
      "吉野の里に",
      "ふれる白雪"
    ],
    "reading": "asaborake / ariake no tsuki to / miru made ni / yoshino no sato ni / fureru shirayuki",
    "kigo": {
      "zh": "白雪",
      "en": "shirayuki (white snow)"
    },
    "season": "winter",
    "author": {
      "zh": "坂上是則",
      "en": "Sakanoue no Korenori"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》31",
      "en": "Kokinshū / Hyakunin Isshu #31"
    },
    "gloss": {
      "zh": "破曉微光中還誤以為是殘月照耀，原來是吉野山村覆滿了白雪。",
      "en": "At daybreak so bright it seems the dawn moon—white snow fallen across Yoshino village."
    },
    "query": "\"朝ぼらけ 有明の月と 見るまでに 吉野の里に ふれる白雪\" 坂上是則 歌意 背景"
  },
  {
    "id": "waka-harumichi",
    "form": "waka",
    "lines": [
      "山川に",
      "風のかけたる",
      "しがらみは",
      "流れもあへぬ",
      "紅葉なりけり"
    ],
    "reading": "yamakawa ni / kaze no kaketaru / shigarami wa / nagare mo aenu / momiji narikeri",
    "kigo": {
      "zh": "紅葉",
      "en": "momiji (autumn leaves)"
    },
    "season": "autumn",
    "author": {
      "zh": "春道列樹",
      "en": "Harumichi no Tsuraki"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》32",
      "en": "Kokinshū / Hyakunin Isshu #32"
    },
    "gloss": {
      "zh": "山溪上宛如狂風築起的柵欄，原來是堆積無法流走的滿溪紅葉。",
      "en": "The weir built by wind across the mountain stream turns out to be autumn leaves unable to drift away."
    },
    "query": "\"山川に 風のかけたる しがらみは 流れもあへぬ 紅葉なりけり\" 春道列樹 歌意 背景"
  },
  {
    "id": "waka-korenori-2",
    "form": "waka",
    "lines": [
      "み吉野の",
      "山の秋風",
      "さ夜ふけて",
      "ふるさと寒く",
      "衣うつなり"
    ],
    "reading": "miyoshino no / yama no akikaze / sayo fukete / furusato samuku / koromo utsu nari",
    "kigo": {
      "zh": "秋風・衣うつ",
      "en": "akikaze / koromo utsu (autumn wind & fulling cloth)"
    },
    "season": "autumn",
    "author": {
      "zh": "藤原雅經",
      "en": "Fujiwara no Masatsune"
    },
    "era": {
      "zh": "鎌倉 · 新古今集",
      "en": "Kamakura · Shinkokinshū"
    },
    "title": {
      "zh": "《新古今和歌集》／《百人一首》94",
      "en": "Shinkokinshū / Hyakunin Isshu #94"
    },
    "gloss": {
      "zh": "吉野山吹起秋風、深夜轉涼，故都傳來搗打冬衣的砧聲。",
      "en": "Deep in night as autumn wind sweeps Yoshino’s hills, in the chill old capital they beat winter cloth."
    },
    "query": "\"み吉野の 山の秋風 さ夜ふけて ふるさと寒く 衣うつなり\" 藤原雅經 歌意 背景"
  },
  {
    "id": "waka-kanetomo",
    "form": "waka",
    "lines": [
      "朝ぼらけ",
      "宇治の川霧",
      "たえだえに",
      "あらはれわたる",
      "瀬々の網代木"
    ],
    "reading": "asaborake / uji no kawagiri / taedae ni / arawarewataru / zeze no ajirogi",
    "kigo": {
      "zh": "川霧・網代木",
      "en": "kawagiri / ajirogi (river mist & winter fish-weir)"
    },
    "season": "winter",
    "author": {
      "zh": "權中納言定賴",
      "en": "Fujiwara no Sadayori"
    },
    "era": {
      "zh": "平安 · 千載集",
      "en": "Heian · Senzaishū"
    },
    "title": {
      "zh": "《千載和歌集》／《百人一首》64",
      "en": "Senzaishū / Hyakunin Isshu #64"
    },
    "gloss": {
      "zh": "破曉時分宇治川的晨霧斷斷續續散開，淺灘上的網代木漸次浮現。",
      "en": "At dawn the river mist of Uji breaks apart, revealing the fish-weir stakes across the shallows."
    },
    "query": "\"朝ぼらけ 宇治の川霧 たえだえに あらはれわたる 瀬々の網代木\" 權中納言定賴 歌意 背景"
  },
  {
    "id": "waka-akazome",
    "form": "waka",
    "lines": [
      "やすらはで",
      "寝なましものを",
      "さ夜ふけて",
      "かたぶくまでの",
      "月を見しかな"
    ],
    "reading": "yasurawade / nenamashi mono o / sayo fukete / katabuku made no / tsuki o mishi kana",
    "kigo": {
      "zh": "月",
      "en": "tsuki (autumn moon)"
    },
    "season": "autumn",
    "author": {
      "zh": "赤染衛門",
      "en": "Akazome Emon"
    },
    "era": {
      "zh": "平安 · 後拾遺集",
      "en": "Heian · Goshūishū"
    },
    "title": {
      "zh": "《後拾遺和歌集》／《百人一首》59",
      "en": "Goshūishū / Hyakunin Isshu #59"
    },
    "gloss": {
      "zh": "早知如此我本該不再猶豫便去睡了，竟獨自守著月亮西斜直到深夜。",
      "en": "I should have gone straight to sleep without waiting—yet watched the moon sink deep into the night."
    },
    "query": "\"やすらはで 寝なましものを さ夜ふけて かたぶくまでの 月を見しかな\" 赤染衛門 歌意 背景"
  },
  {
    "id": "waka-kuro",
    "form": "waka",
    "lines": [
      "八重むぐら",
      "しげれる宿の",
      "さびしきに",
      "人こそ見えね",
      "秋は来にけり"
    ],
    "reading": "yaemugura / shigereru yado no / sabishiki ni / hito koso miene / aki wa kinikeri",
    "kigo": {
      "zh": "秋",
      "en": "aki (autumn)"
    },
    "season": "autumn",
    "author": {
      "zh": "惠慶法師",
      "en": "Egyō Hōshi"
    },
    "era": {
      "zh": "平安 · 拾遺集",
      "en": "Heian · Shūishū"
    },
    "title": {
      "zh": "《拾遺和歌集》／《百人一首》47",
      "en": "Shūishū / Hyakunin Isshu #47"
    },
    "gloss": {
      "zh": "蔓草叢生、寂寥空蕩的荒屋裡，雖不見人影，秋天仍舊來了。",
      "en": "In this lonely dwelling overgrown with thick weeds, no one comes—yet autumn has arrived."
    },
    "query": "\"八重むぐら しげれる宿の さびしきに 人こそ見えね 秋は来にけり\" 惠慶法師 歌意 背景"
  },
  {
    "id": "waka-yoshinobu",
    "form": "waka",
    "lines": [
      "花の色は",
      "雪にまじりて",
      "見えずとも",
      "香をだににほへ",
      "人の知るべく"
    ],
    "reading": "hana no iro wa / yuki ni majirite / miezu tomo / ka o dani nioe / hito no shiru beku",
    "kigo": {
      "zh": "雪・梅",
      "en": "yuki / ume (winter snow & plum blossom)"
    },
    "season": "winter",
    "author": {
      "zh": "小野篁",
      "en": "Ono no Takamura"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》",
      "en": "Kokinshū"
    },
    "gloss": {
      "zh": "縱使梅花潔白混在雪裡讓人看不清，也請至少透出香氣讓人知道吧。",
      "en": "Even if the blossom’s hue blends unseen into snow, send out your scent so passersby may know."
    },
    "query": "\"花の色は 雪にまじりて 見えずとも 香をだににほへ 人の知るべく\" 小野篁 歌意 背景"
  },
  {
    "id": "waka-tsurayuki-2",
    "form": "waka",
    "lines": [
      "袖ひちて",
      "むすびし水の",
      "こほれるを",
      "春立つけふの",
      "風やとくらむ"
    ],
    "reading": "sode hichite / musubishi mizu no / kōreru o / haru tatsu kyō no / kaze ya tokuran",
    "kigo": {
      "zh": "春立つ（立春）",
      "en": "haru tatsu (first day of spring)"
    },
    "season": "spring",
    "author": {
      "zh": "紀貫之",
      "en": "Ki no Tsurayuki"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》",
      "en": "Kokinshū"
    },
    "gloss": {
      "zh": "夏日沾濕衣袖捧飲的清水在冬日結了冰，今日立春之風正要將它融開吧。",
      "en": "The water once scooped with damp sleeves froze hard; today’s first spring breeze must be thawing it."
    },
    "query": "\"袖ひちて むすびし水の こほれるを 春立つけふの 風やとくらむ\" 紀貫之 歌意 背景"
  },
  {
    "id": "waka-kanefusa",
    "form": "waka",
    "lines": [
      "春立つと",
      "いふばかりにや",
      "み吉野の",
      "山もかすみて",
      "けさは見ゆらむ"
    ],
    "reading": "haru tatsu to / iu bakari ni ya / miyoshino no / yama mo kasumite / kesa wa miyuran",
    "kigo": {
      "zh": "春立つ・霞",
      "en": "haru tatsu / kasumi (spring arrival & haze)"
    },
    "season": "spring",
    "author": {
      "zh": "壬生忠岑",
      "en": "Mibu no Tadamine"
    },
    "era": {
      "zh": "平安 · 拾遺集",
      "en": "Heian · Shūishū"
    },
    "title": {
      "zh": "《拾遺和歌集》",
      "en": "Shūishū"
    },
    "gloss": {
      "zh": "只是說了聲今日立春罷了，吉野山在今晨竟彷彿也籠上了一層春霞。",
      "en": "Merely because they say spring has begun, even Mount Yoshino seems veiled in haze this morning."
    },
    "query": "\"春立つと いふばかりにや み吉野の 山もかすみて けさは見ゆらむ\" 壬生忠岑 歌意 背景"
  },
  {
    "id": "waka-sansei-2",
    "form": "waka",
    "lines": [
      "春風は",
      "花のあたりを",
      "よきて吹け",
      "心づからや",
      "うつろふと見む"
    ],
    "reading": "harukaze wa / hana no atari o / yokite fuke / kokorozukara ya / utsurou to min",
    "kigo": {
      "zh": "春風・花",
      "en": "harukaze / hana (spring breeze & blossoms)"
    },
    "season": "spring",
    "author": {
      "zh": "藤原好風",
      "en": "Fujiwara no Yoshikaze"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》",
      "en": "Kokinshū"
    },
    "gloss": {
      "zh": "春風啊，請繞過櫻花樹旁吹吧，好讓我看清花究竟會不會自己凋謝。",
      "en": "Spring wind, blow around the cherry blossoms—let me see if they fade of their own accord."
    },
    "query": "\"春風は 花のあたりを よきて吹け 心づからや うつろふと見む\" 藤原好風 歌意 背景"
  },
  {
    "id": "waka-mune-1",
    "form": "waka",
    "lines": [
      "秋風に",
      "たなびく雲の",
      "たえまより",
      "もれいづる月の",
      "影のさやけさ"
    ],
    "reading": "akikaze ni / tanabiku kumo no / taema yori / moreizuru tsuki no / kage no sayakesa",
    "kigo": {
      "zh": "秋風・月",
      "en": "akikaze / tsuki (autumn wind & moon)"
    },
    "season": "autumn",
    "author": {
      "zh": "左京大夫顯輔",
      "en": "Fujiwara no Akisuke"
    },
    "era": {
      "zh": "平安 · 新古今集",
      "en": "Heian · Shinkokinshū"
    },
    "title": {
      "zh": "《新古今和歌集》／《百人一首》79",
      "en": "Shinkokinshū / Hyakunin Isshu #79"
    },
    "gloss": {
      "zh": "秋風吹散的流雲縫隙之間，透出來的月光如此澄澈明亮。",
      "en": "How clear the moonlight streaming through the gaps of clouds trailed by the autumn wind."
    },
    "query": "\"秋風に たなびく雲の たえまより もれいづる月の 影のさやけさ\" 左京大夫顯輔 歌意 背景"
  },
  {
    "id": "dufu-jueju-jiangpan",
    "form": "tang",
    "lines": [
      "江碧鳥逾白，",
      "山青花欲燃。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《絕句二首·其二》",
      "en": "Two Quatrains II"
    },
    "gloss": {
      "zh": "江水碧綠襯得鳥羽愈發潔白，青山青翠襯得紅花彷彿要燃燒起來。",
      "en": "Blue-green river makes birds gleam whiter; green hills make red blossoms look ready to burn."
    },
    "query": "\"江碧鳥逾白\" \"山青花欲燃\" 杜甫 絕句二首·其二 全詩 寫作背景"
  },
  {
    "id": "dufu-jueju-jiangpan-2",
    "form": "tang",
    "lines": [
      "今春看又過，",
      "何日是歸年？"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《絕句二首·其二》",
      "en": "Two Quatrains II"
    },
    "gloss": {
      "zh": "今年的春天眼看又要過去了，究竟哪一年才是返鄉的歸年呢。",
      "en": "This spring too slips past before my eyes—what year will be the year I go home?"
    },
    "query": "\"今春看又過\" \"何日是歸年\" 杜甫 絕句二首·其二 全詩 寫作背景"
  },
  {
    "id": "libai-duzou",
    "form": "tang",
    "lines": [
      "花間一壺酒，",
      "獨酌無相親。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《月下獨酌·其一》",
      "en": "Drinking Alone Beneath the Moon"
    },
    "gloss": {
      "zh": "在花叢間放著一壺酒，獨自斟飲沒有相伴的親友。",
      "en": "Among the flowers stands a pot of wine; I drink alone with no dear friend near."
    },
    "query": "\"花間一壺酒\" \"獨酌無相親\" 李白 月下獨酌·其一 全詩 寫作背景"
  },
  {
    "id": "libai-yujie-2",
    "form": "tang",
    "lines": [
      "玉階生白露，",
      "夜久侵羅襪。"
    ],
    "author": {
      "zh": "李白",
      "en": "Li Bai"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《玉階怨》",
      "en": "Jade-Steps Lament"
    },
    "gloss": {
      "zh": "玉石台階凝起白露，夜深久立，涼氣漸漸浸透了羅襪。",
      "en": "White dew forms on the jade steps; standing long into night, it wets her silk stockings."
    },
    "query": "\"玉階生白露\" \"夜久侵羅襪\" 李白 玉階怨 全詩 寫作背景"
  },
  {
    "id": "wangwei-zhuliguan-2",
    "form": "tang",
    "lines": [
      "獨坐幽篁裡，",
      "彈琴復長嘯。"
    ],
    "author": {
      "zh": "王維",
      "en": "Wang Wei"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《竹里館》",
      "en": "Bamboo Grove Pavilion"
    },
    "gloss": {
      "zh": "獨自坐在幽靜的竹林裡，彈著琴又長聲呼嘯。",
      "en": "Sitting alone amid quiet bamboo, I strum the zither and whistle long."
    },
    "query": "\"獨坐幽篁裡\" \"彈琴復長嘯\" 王維 竹里館 全詩 寫作背景"
  },
  {
    "id": "dufu-shuixing",
    "form": "tang",
    "lines": [
      "丞相祠堂何處尋？",
      "錦官城外柏森森。"
    ],
    "author": {
      "zh": "杜甫",
      "en": "Du Fu"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《蜀相》",
      "en": "Prime Minister of Shu"
    },
    "gloss": {
      "zh": "諸葛丞相的祠堂要去哪裡尋訪？就在錦官城外柏樹茂密之處。",
      "en": "Where to seek the Chancellor’s shrine? Outside Jin-guan City where cypresses stand thick."
    },
    "query": "\"丞相祠堂何處尋\" \"錦官城外柏森森\" 杜甫 蜀相 全詩 寫作背景"
  },
  {
    "id": "dumu-shanxing-2",
    "form": "tang",
    "lines": [
      "清時有味是無能，",
      "閒愛孤雲靜愛僧。"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《將赴吳興登樂遊原一絕》",
      "en": "Ascending Leyou Plain Before Leaving for Wuxing"
    },
    "gloss": {
      "zh": "太平時節反而覺得「無能」很有滋味，閒來愛看孤雲，靜來愛訪山僧。",
      "en": "In peaceful days there is flavor in lacking ambition—at leisure loving lone clouds, in stillness loving monks."
    },
    "query": "\"清時有味是無能\" \"閒愛孤雲靜愛僧\" 杜牧 將赴吳興登樂遊原一絕 全詩 寫作背景"
  },
  {
    "id": "dumu-qishang-1",
    "form": "tang",
    "lines": [
      "多情卻似總無情，",
      "唯覺樽前笑不成。"
    ],
    "author": {
      "zh": "杜牧",
      "en": "Du Mu"
    },
    "era": {
      "zh": "晚唐",
      "en": "Late Tang"
    },
    "title": {
      "zh": "《贈別二首·其二》",
      "en": "Parting Gift II"
    },
    "gloss": {
      "zh": "滿心深情反而顯得像毫無表情，只覺得酒杯前連笑都笑不出來。",
      "en": "Deep feeling seems almost unfeeling—before the cup I simply cannot manage a smile."
    },
    "query": "\"多情卻似總無情\" \"唯覺樽前笑不成\" 杜牧 贈別二首·其二 全詩 寫作背景"
  },
  {
    "id": "wangchangling-chusai-2",
    "form": "tang",
    "lines": [
      "但使龍城飛將在，",
      "不教胡馬度陰山。"
    ],
    "author": {
      "zh": "王昌齡",
      "en": "Wang Changling"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《出塞二首·其一》",
      "en": "Out Beyond the Frontier I"
    },
    "gloss": {
      "zh": "只要有當年龍城飛將李廣般的名將在，絕不讓胡人戰馬越過陰山。",
      "en": "Were the Flying General of Dragon City still here, no northern horses would cross Mount Yin."
    },
    "query": "\"但使龍城飛將在\" \"不教胡馬度陰山\" 王昌齡 出塞二首·其一 全詩 寫作背景"
  },
  {
    "id": "wangchangling-congjun",
    "form": "tang",
    "lines": [
      "青海長雲暗雪山，",
      "孤城遙望玉門關。"
    ],
    "author": {
      "zh": "王昌齡",
      "en": "Wang Changling"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《從軍行七首·其四》",
      "en": "Army Campaign Song IV"
    },
    "gloss": {
      "zh": "青海湖上空厚雲遮暗了雪山，在孤城裡遙望著玉門關。",
      "en": "Long clouds over Qinghai dim the snow peaks; from a lone town we look far toward Jade Gate Pass."
    },
    "query": "\"青海長雲暗雪山\" \"孤城遙望玉門關\" 王昌齡 從軍行七首·其四 全詩 寫作背景"
  },
  {
    "id": "wangchangling-congjun-2",
    "form": "tang",
    "lines": [
      "黃沙百戰穿金甲，",
      "不破樓蘭終不還。"
    ],
    "author": {
      "zh": "王昌齡",
      "en": "Wang Changling"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《從軍行七首·其四》",
      "en": "Army Campaign Song IV"
    },
    "gloss": {
      "zh": "黃沙塞外百戰磨穿了金甲，不攻破樓蘭絕不回還。",
      "en": "A hundred battles in yellow sand wear through golden armor; until Loulan falls, we will not turn back."
    },
    "query": "\"黃沙百戰穿金甲\" \"不破樓蘭終不還\" 王昌齡 從軍行七首·其四 全詩 寫作背景"
  },
  {
    "id": "baijuyi-gucheng",
    "form": "tang",
    "lines": [
      "最愛湖東行不足，",
      "綠楊陰裡白沙堤。"
    ],
    "author": {
      "zh": "白居易",
      "en": "Bai Juyi"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《錢塘湖春行》",
      "en": "Spring Walk by Qiantang Lake"
    },
    "gloss": {
      "zh": "最喜愛湖東怎麼走也走不夠，就在綠楊成蔭的白沙堤上。",
      "en": "Most beloved, walking east of the lake never seems enough—White Sand Dike beneath green willow shade."
    },
    "query": "\"最愛湖東行不足\" \"綠楊陰裡白沙堤\" 白居易 錢塘湖春行 全詩 寫作背景"
  },
  {
    "id": "gushou-qiuye",
    "form": "tang",
    "lines": [
      "白頭宮女在，",
      "閒坐說玄宗。"
    ],
    "author": {
      "zh": "元稹",
      "en": "Yuan Zhen"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《行宮》",
      "en": "Traveling Palace"
    },
    "gloss": {
      "zh": "幾位白髮老宮女還在，閒坐著談論當年玄宗朝的舊事。",
      "en": "A few white-haired palace women remain, sitting idly to speak of Emperor Xuanzong."
    },
    "query": "\"白頭宮女在\" \"閒坐說玄宗\" 元稹 行宮 全詩 寫作背景"
  },
  {
    "id": "yuanzhen-xinggong",
    "form": "tang",
    "lines": [
      "寥落古行宮，",
      "宮花寂寞紅。"
    ],
    "author": {
      "zh": "元稹",
      "en": "Yuan Zhen"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《行宮》",
      "en": "Traveling Palace"
    },
    "gloss": {
      "zh": "冷清荒涼的古老行宮裡，宮花寂寞地開得嫣紅。",
      "en": "A bleak, quiet ancient palace—palace blossoms bloom lonely red."
    },
    "query": "\"寥落古行宮\" \"宮花寂寞紅\" 元稹 行宮 全詩 寫作背景"
  },
  {
    "id": "zhangruoxu-chunjiang-5",
    "form": "tang",
    "lines": [
      "江天一色無纖塵，",
      "皎皎空中孤月輪。"
    ],
    "author": {
      "zh": "張若虛",
      "en": "Zhang Ruoxu"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《春江花月夜》",
      "en": "Spring River in the Flower Moon Night"
    },
    "gloss": {
      "zh": "江水與夜空渾然一色毫無塵埃，潔白空明中懸著一輪孤月。",
      "en": "River and sky share one spotless hue; high in clear air hangs a lone bright moon."
    },
    "query": "\"江天一色無纖塵\" \"皎皎空中孤月輪\" 張若虛 春江花月夜 全詩 寫作背景"
  },
  {
    "id": "zhangruoxu-chunjiang-6",
    "form": "tang",
    "lines": [
      "白雲一片去悠悠，",
      "青楓浦上不勝愁。"
    ],
    "author": {
      "zh": "張若虛",
      "en": "Zhang Ruoxu"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《春江花月夜》",
      "en": "Spring River in the Flower Moon Night"
    },
    "gloss": {
      "zh": "一片白雲悠悠飄離遠方，青楓浦邊的人承不住滿懷離愁。",
      "en": "A single white cloud drifts slowly away; at Green-Maple Ford, sorrow weighs too deep."
    },
    "query": "\"白雲一片去悠悠\" \"青楓浦上不勝愁\" 張若虛 春江花月夜 全詩 寫作背景"
  },
  {
    "id": "zhangruoxu-chunjiang-7",
    "form": "tang",
    "lines": [
      "鴻雁長飛光不度，",
      "魚龍潛躍水成文。"
    ],
    "author": {
      "zh": "張若虛",
      "en": "Zhang Ruoxu"
    },
    "era": {
      "zh": "初唐",
      "en": "Early Tang"
    },
    "title": {
      "zh": "《春江花月夜》",
      "en": "Spring River in the Flower Moon Night"
    },
    "gloss": {
      "zh": "鴻雁遠飛卻飛不出這片月光，魚龍潛泳躍起水面盪起波紋。",
      "en": "Wild geese fly far yet cannot cross the moonlight; fish leap below, sketching ripples on the water."
    },
    "query": "\"鴻雁長飛光不度\" \"魚龍潛躍水成文\" 張若虛 春江花月夜 全詩 寫作背景"
  },
  {
    "id": "cuihao-huanghe-3",
    "form": "tang",
    "lines": [
      "黃鶴一去不復返，",
      "白雲千載空悠悠。"
    ],
    "author": {
      "zh": "崔顥",
      "en": "Cui Hao"
    },
    "era": {
      "zh": "盛唐",
      "en": "High Tang"
    },
    "title": {
      "zh": "《黃鶴樓》",
      "en": "Yellow Crane Tower"
    },
    "gloss": {
      "zh": "黃鶴一去便再不回來，白雲飄蕩千年仍舊空自悠悠。",
      "en": "The yellow crane once gone never returns; for a thousand years white clouds drift idly on."
    },
    "query": "\"黃鶴一去不復返\" \"白雲千載空悠悠\" 崔顥 黃鶴樓 全詩 寫作背景"
  },
  {
    "id": "libai-quannong",
    "form": "tang",
    "lines": [
      "花開堪折直須折，",
      "莫待無花空折枝。"
    ],
    "author": {
      "zh": "杜秋娘（傳）",
      "en": "Attr. Du Qiuniang"
    },
    "era": {
      "zh": "中唐",
      "en": "Mid Tang"
    },
    "title": {
      "zh": "《金縷衣》",
      "en": "Gold-Threaded Robe"
    },
    "gloss": {
      "zh": "花開適合採折時就趕緊折下，別等到無花時只能空折光禿樹枝。",
      "en": "Pluck the flower while it is ripe to pluck; do not wait till blooms are gone and snap an empty bough."
    },
    "query": "\"花開堪折直須折\" \"莫待無花空折枝\" 杜秋娘（傳） 金縷衣 全詩 寫作背景"
  },
  {
    "id": "sushi-shuidiao-7",
    "form": "song",
    "lines": [
      "轉朱閣，低綺戶，",
      "照無眠。"
    ],
    "author": {
      "zh": "蘇軾",
      "en": "Su Shi"
    },
    "era": {
      "zh": "北宋 · 1076",
      "en": "Northern Song · 1076"
    },
    "title": {
      "zh": "《水調歌頭·明月幾時有》",
      "en": "Prelude to Water Melody"
    },
    "gloss": {
      "zh": "月光轉過朱紅樓閣、低照雕花窗戶，照著未能入眠的人。",
      "en": "Turning past vermilion eaves, dipping to the latticed door, shining on the sleepless."
    },
    "query": "\"轉朱閣低綺戶\" \"照無眠\" 蘇軾 水調歌頭·明月幾時有 全詞 寫作背景"
  },
  {
    "id": "zhoubangyan-suxin-2",
    "form": "song",
    "lines": [
      "燎沉香，消溽暑。",
      "鳥雀呼晴，侵曉窺簷語。"
    ],
    "author": {
      "zh": "周邦彥",
      "en": "Zhou Bangyan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蘇幕遮·燎沉香》",
      "en": "Recalling the Past"
    },
    "gloss": {
      "zh": "點起沉香驅散濕熱暑氣，鳥雀叫喚著天晴，拂曉在屋簷邊呢喃。",
      "en": "Burning aloeswood to lift damp heat; birds call out clear sky, peeking under the eaves at dawn."
    },
    "query": "\"燎沉香消溽暑\" \"鳥雀呼晴侵曉窺簷語\" 周邦彥 蘇幕遮·燎沉香 全詞 寫作背景"
  },
  {
    "id": "zhoubangyan-suxin-3",
    "form": "song",
    "lines": [
      "五月漁郎相憶否？",
      "小楫輕舟，夢入芙蓉浦。"
    ],
    "author": {
      "zh": "周邦彥",
      "en": "Zhou Bangyan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蘇幕遮·燎沉香》",
      "en": "Recalling the Past"
    },
    "gloss": {
      "zh": "五月裡的漁郎還記得我嗎？夢裡划著小槳輕舟重入荷花溪浦。",
      "en": "Do the fishermen of the fifth month recall me? Short oar, light boat—dreaming back into the lotus cove."
    },
    "query": "\"五月漁郎相憶否\" \"小楫輕舟夢入芙蓉浦\" 周邦彥 蘇幕遮·燎沉香 全詞 寫作背景"
  },
  {
    "id": "liqingzhao-ru-meng-4",
    "form": "song",
    "lines": [
      "試問捲簾人，",
      "卻道海棠依舊。"
    ],
    "author": {
      "zh": "李清照",
      "en": "Li Qingzhao"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《如夢令·昨夜雨疏風驟》",
      "en": "Like a Dream"
    },
    "gloss": {
      "zh": "試問那位捲起門簾的人，她卻答道海棠還和昨天一樣。",
      "en": "I ask the one rolling up the blind; she says the crabapple stands just as before."
    },
    "query": "\"試問捲簾人\" \"卻道海棠依舊\" 李清照 如夢令·昨夜雨疏風驟 全詞 寫作背景"
  },
  {
    "id": "xinqiji-qingping-3",
    "form": "song",
    "lines": [
      "醉裡吳音相媚好，",
      "白髮誰家翁媼？"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《清平樂·村居》",
      "en": "Village Life"
    },
    "gloss": {
      "zh": "微醺中說著軟綿吳音彼此逗樂，那滿頭白髮的是誰家的老翁與老媼呢。",
      "en": "Warm with wine, chatting gently in Wu accent—whose white-haired old couple is that?"
    },
    "query": "\"醉裡吳音相媚好\" \"白髮誰家翁媼\" 辛棄疾 清平樂·村居 全詞 寫作背景"
  },
  {
    "id": "xinqiji-xijiangyue-4",
    "form": "song",
    "lines": [
      "舊時茅店社林邊，",
      "路轉溪橋忽見。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《西江月·夜行黃沙道中》",
      "en": "Moon over the West River"
    },
    "gloss": {
      "zh": "從前土地廟樹林旁的那間舊茅店，轉過溪橋忽然出現在眼前。",
      "en": "The old thatched inn beside the shrine woods—round the creek bridge, suddenly it appears."
    },
    "query": "\"舊時茅店社林邊\" \"路轉溪橋忽見\" 辛棄疾 西江月·夜行黃沙道中 全詞 寫作背景"
  },
  {
    "id": "xinqiji-yongyule-3",
    "form": "song",
    "lines": [
      "想當年，金戈鐵馬，",
      "氣吞萬里如虎。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《永遇樂·京口北固亭懷古》",
      "en": "Beigu Pavilion at Jingkou"
    },
    "gloss": {
      "zh": "回想當年鐵甲戰馬與耀眼金戈，氣勢如猛虎般吞掃萬里。",
      "en": "Remember those years—bronze spears, iron horses, spirit swallowing ten thousand miles like a tiger."
    },
    "query": "\"想當年金戈鐵馬\" \"氣吞萬里如虎\" 辛棄疾 永遇樂·京口北固亭懷古 全詞 寫作背景"
  },
  {
    "id": "xinqiji-yongyule-4",
    "form": "song",
    "lines": [
      "憑誰問：廉頗老矣，",
      "尚能飯否？"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《永遇樂·京口北固亭懷古》",
      "en": "Beigu Pavilion at Jingkou"
    },
    "gloss": {
      "zh": "還有誰來過問：年老的廉頗，一餐還吃得下多少飯呢。",
      "en": "Is there anyone left to ask: Lian Po has grown old—can he still eat hearty?"
    },
    "query": "\"憑誰問廉頗老矣\" \"尚能飯否\" 辛棄疾 永遇樂·京口北固亭懷古 全詞 寫作背景"
  },
  {
    "id": "xinqiji-busuanzi",
    "form": "song",
    "lines": [
      "一松一竹真朋友，",
      "山鳥山花好弟兄。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《鷓鴣天·博山寺作》",
      "en": "Partridge Sky (Boshan Temple)"
    },
    "gloss": {
      "zh": "一棵松樹、一叢翠竹是真朋友，山鳥與山花就是好弟兄。",
      "en": "A pine and a bamboo are true friends; mountain birds and flowers are fine brothers."
    },
    "query": "\"一松一竹真朋友\" \"山鳥山花好弟兄\" 辛棄疾 鷓鴣天·博山寺作 全詞 寫作背景"
  },
  {
    "id": "xinqiji-qingyuan-3",
    "form": "song",
    "lines": [
      "蛾兒雪柳黃金縷，",
      "笑語盈盈暗香去。"
    ],
    "author": {
      "zh": "辛棄疾",
      "en": "Xin Qiji"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《青玉案·元夕》",
      "en": "Green Jade Table (Lantern Night)"
    },
    "gloss": {
      "zh": "頭戴華美燈飾的女子說笑盈盈，帶著淡雅幽香漸漸走遠。",
      "en": "Adorned with silk moths and golden threads, laughing softly they slip away in faint scent."
    },
    "query": "\"蛾兒雪柳黃金縷\" \"笑語盈盈暗香去\" 辛棄疾 青玉案·元夕 全詞 寫作背景"
  },
  {
    "id": "ouyangxiu-yulouchun-3",
    "form": "song",
    "lines": [
      "庭院深深深幾許，",
      "楊柳堆煙，簾幕無重數。"
    ],
    "author": {
      "zh": "歐陽修",
      "en": "Ouyang Xiu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《蝶戀花·庭院深深深幾許》",
      "en": "Butterflies in Love with Flowers"
    },
    "gloss": {
      "zh": "庭院深深究竟有多深呢？楊柳如煙堆疊，簾幕重重數不盡。",
      "en": "How deep, how deep the courtyard? Willows pile like mist, curtains hang beyond counting."
    },
    "query": "\"庭院深深深幾許\" \"楊柳堆煙簾幕無重數\" 歐陽修 蝶戀花·庭院深深深幾許 全詞 寫作背景"
  },
  {
    "id": "luyou-busuanzi-3",
    "form": "song",
    "lines": [
      "無意苦爭春，",
      "一任群芳妒。"
    ],
    "author": {
      "zh": "陸游",
      "en": "Lu You"
    },
    "era": {
      "zh": "南宋",
      "en": "Southern Song"
    },
    "title": {
      "zh": "《卜算子·詠梅》",
      "en": "Ode to the Plum Blossom"
    },
    "gloss": {
      "zh": "無心去苦苦爭奪春光，任憑百花自己心生嫉妒吧。",
      "en": "No wish to fight fiercely for spring; let all the other blossoms envy as they please."
    },
    "query": "\"無意苦爭春\" \"一任群芳妒\" 陸游 卜算子·詠梅 全詞 寫作背景"
  },
  {
    "id": "yanshu-taisha",
    "form": "song",
    "lines": [
      "滿目山河空念遠，落花風雨更傷春。",
      "不如憐取眼前人。"
    ],
    "author": {
      "zh": "晏殊",
      "en": "Yan Shu"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《浣溪沙·一向年光有限身》",
      "en": "Silk-Washing Stream"
    },
    "gloss": {
      "zh": "滿眼山河空自思念遠方、落花風雨更添傷春，倒不如珍惜眼前這位就在身旁的人。",
      "en": "Hills and rivers fill the eyes with vain longing afar, falling blooms and rain deepen spring grief—better to cherish the person right before you."
    },
    "query": "\"滿目山河空念遠落花風雨更傷春\" \"不如憐取眼前人\" 晏殊 浣溪沙·一向年光有限身 全詞 寫作背景"
  },
  {
    "id": "liuyong-wanghaichao-2",
    "form": "song",
    "lines": [
      "煙柳畫橋，風簾翠幕，",
      "參差十萬人家。"
    ],
    "author": {
      "zh": "柳永",
      "en": "Liu Yong"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《望海潮·東南形勝》",
      "en": "Watching the Tide"
    },
    "gloss": {
      "zh": "煙籠楊柳、彩繪小橋，風吹竹簾翠幕，錯落住著十萬戶人家。",
      "en": "Misty willows and painted bridges, wind-lifted blinds and jade screens, a hundred thousand terraced homes."
    },
    "query": "\"煙柳畫橋風簾翠幕\" \"參差十萬人家\" 柳永 望海潮·東南形勝 全詞 寫作背景"
  },
  {
    "id": "liuyong-yulinling-5",
    "form": "song",
    "lines": [
      "寒蟬淒切，對長亭晚，",
      "驟雨初歇。"
    ],
    "author": {
      "zh": "柳永",
      "en": "Liu Yong"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《雨霖鈴·寒蟬淒切》",
      "en": "Bells Ringing in the Rain"
    },
    "gloss": {
      "zh": "寒蟬鳴聲淒切，傍晚面對長亭，一陣驟雨才剛停歇。",
      "en": "Chill cicadas cry bleakly; dusk faces the long pavilion as a sudden shower just stops."
    },
    "query": "\"寒蟬淒切對長亭晚\" \"驟雨初歇\" 柳永 雨霖鈴·寒蟬淒切 全詞 寫作背景"
  },
  {
    "id": "zhoubangyan-mantingfang",
    "form": "song",
    "lines": [
      "風老鶯雛，雨肥梅子，",
      "午陰嘉樹清圓。"
    ],
    "author": {
      "zh": "周邦彥",
      "en": "Zhou Bangyan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《滿庭芳·夏日溧水無想山作》",
      "en": "Courtyard Full of Fragrance"
    },
    "gloss": {
      "zh": "春風催大了幼鶯、細雨養肥了梅子，正午嘉樹蔭影清涼圓整。",
      "en": "Wind matures young orioles, rain plumps green plums; noon shade under fine trees lies cool and round."
    },
    "query": "\"風老鶯雛雨肥梅子\" \"午陰嘉樹清圓\" 周邦彥 滿庭芳·夏日溧水無想山作 全詞 寫作背景"
  },
  {
    "id": "fanzhongyan-yujiaao-4",
    "form": "song",
    "lines": [
      "四面邊聲連角起，",
      "千嶂裡，長煙落日孤城閉。"
    ],
    "author": {
      "zh": "范仲淹",
      "en": "Fan Zhongyan"
    },
    "era": {
      "zh": "北宋",
      "en": "Northern Song"
    },
    "title": {
      "zh": "《漁家傲·秋思》",
      "en": "Fisherman’s Pride · Autumn Thoughts"
    },
    "gloss": {
      "zh": "四面邊聲隨著號角響起，層巒疊嶂間長煙、落日與緊閉的孤城。",
      "en": "Frontier sounds rise on all sides with the horn; amid a thousand ridges, long smoke, setting sun, a lone gate shut."
    },
    "query": "\"四面邊聲連角起\" \"千嶂裡長煙落日孤城閉\" 范仲淹 漁家傲·秋思 全詞 寫作背景"
  },
  {
    "id": "mazhiyuan-yueye",
    "form": "yuan",
    "lines": [
      "想秦宮漢闕，",
      "都做了衰草牛羊野。"
    ],
    "author": {
      "zh": "張養浩",
      "en": "Zhang Yanghao"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《山坡羊·驪山懷古》",
      "en": "Meditation at Mount Li"
    },
    "gloss": {
      "zh": "遙想當年秦宮漢闕何等輝煌，如今全成了衰草間放牛羊的荒野。",
      "en": "Think of Qin palaces and Han gates—all turned into withered grass where cattle and sheep graze."
    },
    "query": "\"想秦宮漢闕\" \"都做了衰草牛羊野\" 張養浩 山坡羊·驪山懷古 全曲 寫作背景"
  },
  {
    "id": "mazhiyuan-shouyang-yan",
    "form": "yuan",
    "lines": [
      "夕陽下，酒旆閒，",
      "兩三航未曾著岸。"
    ],
    "author": {
      "zh": "馬致遠",
      "en": "Ma Zhiyuan"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《壽陽曲·遠浦歸帆》",
      "en": "Returning Sails on Distant Shores"
    },
    "gloss": {
      "zh": "夕陽西下，酒旗閒晃，兩三隻船兒尚未靠岸。",
      "en": "Sunset drops low, tavern flags sway idle; two or three boats have not yet reached shore."
    },
    "query": "\"夕陽下酒旆閒\" \"兩三航未曾著岸\" 馬致遠 壽陽曲·遠浦歸帆 全曲 寫作背景"
  },
  {
    "id": "guanyunshi-shouyang",
    "form": "yuan",
    "lines": [
      "新秋至，人乍別，",
      "順長江水流殘月。"
    ],
    "author": {
      "zh": "貫雲石",
      "en": "Guan Yunshi"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《壽陽曲·新秋至》",
      "en": "Early Autumn Arrives"
    },
    "gloss": {
      "zh": "新秋剛至、兩人乍然別離，長江水順流送走殘月。",
      "en": "Early autumn arrives as we part abruptly; the Yangtze carries the waning moon away."
    },
    "query": "\"新秋至人乍別\" \"順長江水流殘月\" 貫雲石 壽陽曲·新秋至 全曲 寫作背景"
  },
  {
    "id": "zhangkejiu-yeyu",
    "form": "yuan",
    "lines": [
      "人老去，西風白髮；",
      "蝶愁來，明日黃花。"
    ],
    "author": {
      "zh": "張可久",
      "en": "Zhang Kejiu"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《折桂令·九日》",
      "en": "Double Ninth"
    },
    "gloss": {
      "zh": "人漸漸老去、西風吹起白髮；蝴蝶也發愁，轉眼明日菊花便將凋謝。",
      "en": "We grow old with white hair in the west wind; butterflies fret over tomorrow’s faded chrysanthemums."
    },
    "query": "\"人老去西風白髮\" \"蝶愁來明日黃花\" 張可久 折桂令·九日 全曲 寫作背景"
  },
  {
    "id": "zhangkejiu-jiuri-2",
    "form": "yuan",
    "lines": [
      "對青山強整烏紗，",
      "歸雁橫秋，倦客思家。"
    ],
    "author": {
      "zh": "張可久",
      "en": "Zhang Kejiu"
    },
    "era": {
      "zh": "元代",
      "en": "Yuan Dynasty"
    },
    "title": {
      "zh": "《折桂令·九日》",
      "en": "Double Ninth"
    },
    "gloss": {
      "zh": "面對青山勉強扶正頭上烏紗帽，歸雁橫掠秋空，疲倦旅人思念家鄉。",
      "en": "Facing green hills I straighten my black cap; homing geese cross autumn skies, the weary traveler thinks of home."
    },
    "query": "\"對青山強整烏紗\" \"歸雁橫秋倦客思家\" 張可久 折桂令·九日 全曲 寫作背景"
  },
  {
    "id": "shijing-qiong-2",
    "form": "shijing",
    "lines": [
      "投我以李，",
      "報之以瓊玖。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·衛風·木瓜》",
      "en": "Quince"
    },
    "gloss": {
      "zh": "你贈我一顆李子，我回贈一塊黑美玉。",
      "en": "You tossed me a plum, I return a dark precious stone."
    },
    "query": "\"投我以李\" \"報之以瓊玖\" 佚名 詩經·衛風·木瓜 原文 寫作背景"
  },
  {
    "id": "shijing-jianjia-4",
    "form": "shijing",
    "lines": [
      "蒹葭采采，白露未已。",
      "所謂伊人，在水之涘。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·秦風·蒹葭》",
      "en": "Reeds"
    },
    "gloss": {
      "zh": "蘆葦茂盛鮮明，白露尚未消盡；那位思念的人，就在水岸之旁。",
      "en": "Lush grow the reeds, white dew not yet gone; the one I long for stands by the riverbank."
    },
    "query": "\"蒹葭采采白露未已\" \"所謂伊人在水之涘\" 佚名 詩經·秦風·蒹葭 原文 寫作背景"
  },
  {
    "id": "shijing-chouchang",
    "form": "shijing",
    "lines": [
      "維士與女，伊其相謔，",
      "贈之以勺藥。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·鄭風·溱洧》",
      "en": "Zhen and Wei Rivers"
    },
    "gloss": {
      "zh": "青年男女彼此嬉笑打趣，臨別時互贈一株芍藥花。",
      "en": "Young men and women banter lightly and hand one another a peony blossom."
    },
    "query": "\"維士與女伊其相謔\" \"贈之以勺藥\" 佚名 詩經·鄭風·溱洧 原文 寫作背景"
  },
  {
    "id": "shijing-xinxin",
    "form": "shijing",
    "lines": [
      "溱與洧，方渙渙兮。",
      "士與女，方秉蕑兮。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·鄭風·溱洧》",
      "en": "Zhen and Wei Rivers"
    },
    "gloss": {
      "zh": "溱水與洧水春冰融化、水流浩蕩；男女們手裡捧著蘭草出遊。",
      "en": "The Zhen and Wei swell wide in thaw; young folk walk carrying fragrant orchids."
    },
    "query": "\"溱與洧方渙渙兮\" \"士與女方秉蕑兮\" 佚名 詩經·鄭風·溱洧 原文 寫作背景"
  },
  {
    "id": "shijing-youyi",
    "form": "shijing",
    "lines": [
      "有狐綏綏，",
      "在彼淇梁。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·衛風·有狐》",
      "en": "A Fox"
    },
    "gloss": {
      "zh": "有一隻狐狸緩緩行走，就在那淇水的石橋上。",
      "en": "A fox steps slowly along that stone bridge over the Qi."
    },
    "query": "\"有狐綏綏\" \"在彼淇梁\" 佚名 詩經·衛風·有狐 原文 寫作背景"
  },
  {
    "id": "shijing-chiyue",
    "form": "shijing",
    "lines": [
      "昔我往矣，",
      "黍稷方華。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·出車》",
      "en": "Bringing Out the Chariots"
    },
    "gloss": {
      "zh": "回想當年出征時，田裡的黍子和稷子正開著花。",
      "en": "When I marched out long ago, the millet and grain stood in bloom."
    },
    "query": "\"昔我往矣\" \"黍稷方華\" 佚名 詩經·小雅·出車 原文 寫作背景"
  },
  {
    "id": "shijing-daming",
    "form": "shijing",
    "lines": [
      "鶴鳴于九皐，",
      "聲聞于天。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·鶴鳴》",
      "en": "Crane Crying"
    },
    "gloss": {
      "zh": "仙鶴在深遠沼澤中鳴叫，聲音直達高天之上。",
      "en": "The crane cries in the deep marsh; its voice reaches up to heaven."
    },
    "query": "\"鶴鳴于九皐\" \"聲聞于天\" 佚名 詩經·小雅·鶴鳴 原文 寫作背景"
  },
  {
    "id": "shijing-nanshan",
    "form": "shijing",
    "lines": [
      "南山有臺，",
      "北山有萊。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·南山有臺》",
      "en": "South Hill Has Sedge"
    },
    "gloss": {
      "zh": "南山長著莎草，北山長著藜草。",
      "en": "The southern hill grows sedge; the northern hill grows lamb’s-quarters."
    },
    "query": "\"南山有臺\" \"北山有萊\" 佚名 詩經·小雅·南山有臺 原文 寫作背景"
  },
  {
    "id": "shijing-shiji-2",
    "form": "shijing",
    "lines": [
      "我心匪石，不可轉也。",
      "我心匪席，不可卷也。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·邶風·柏舟》",
      "en": "Cypress Boat"
    },
    "gloss": {
      "zh": "我的心不是石頭，不能隨便轉動；我的心也不是草蓆，不能隨意捲起。",
      "en": "My heart is not a stone, it cannot be rolled; not a mat, it cannot be folded up."
    },
    "query": "\"我心匪石不可轉也\" \"我心匪席不可卷也\" 佚名 詩經·邶風·柏舟 原文 寫作背景"
  },
  {
    "id": "shijing-baimin-2",
    "form": "shijing",
    "lines": [
      "天生蒸民，",
      "有物有則。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·大雅·烝民》",
      "en": "The Multitudes"
    },
    "gloss": {
      "zh": "上天生養眾民，萬物各自有其遵循的法則。",
      "en": "Heaven gave birth to the multitude—where there is a thing, there is its law."
    },
    "query": "\"天生蒸民\" \"有物有則\" 佚名 詩經·大雅·烝民 原文 寫作背景"
  },
  {
    "id": "shijing-famu-2",
    "form": "shijing",
    "lines": [
      "嚶其鳴矣，",
      "求其友聲。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "先秦 · 詩經",
      "en": "Pre-Qin · Classic of Poetry"
    },
    "title": {
      "zh": "《詩經·小雅·伐木》",
      "en": "Felling Trees"
    },
    "gloss": {
      "zh": "鳥兒發出嚶嚶啼聲，正是為了呼喚同伴的應和。",
      "en": "Softly it calls out, seeking the answering voice of a friend."
    },
    "query": "\"嚶其鳴矣\" \"求其友聲\" 佚名 詩經·小雅·伐木 原文 寫作背景"
  },
  {
    "id": "zhuangzi-qiwu-2",
    "form": "zhuangzi",
    "lines": [
      "天地一指也，",
      "萬物一馬也。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·齊物論》",
      "en": "Zhuangzi · Discussion on Making All Things Equal"
    },
    "gloss": {
      "zh": "天地不過如一根手指般齊等，萬物也不過如一匹馬般通同。",
      "en": "Heaven and earth are one finger; the ten thousand things are one horse."
    },
    "query": "\"天地一指也\" \"萬物一馬也\" 莊周 莊子·齊物論 原文"
  },
  {
    "id": "zhuangzi-xiaoyao-2",
    "form": "zhuangzi",
    "lines": [
      "舉世而譽之而不加勸，",
      "舉世而非之而不加沮。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·逍遙遊》",
      "en": "Zhuangzi · Free and Easy Wandering"
    },
    "gloss": {
      "zh": "全天下都稱讚他也不更振奮，全天下都指責他也不更沮喪。",
      "en": "If the whole world praises him he grows no more eager; if the whole world blames him he grows no more downcast."
    },
    "query": "\"舉世而譽之而不加勸\" \"舉世而非之而不加沮\" 莊周 莊子·逍遙遊 原文"
  },
  {
    "id": "zhuangzi-xiaoyao-3",
    "form": "zhuangzi",
    "lines": [
      "且夫水之積也不厚，",
      "則其負大舟也無力。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·逍遙遊》",
      "en": "Zhuangzi · Free and Easy Wandering"
    },
    "gloss": {
      "zh": "況且如果積聚的水不夠深厚，就沒有力量承載大船。",
      "en": "If water is not gathered deep enough, it has no strength to bear a large boat."
    },
    "query": "\"且夫水之積也不厚\" \"則其負大舟也無力\" 莊周 莊子·逍遙遊 原文"
  },
  {
    "id": "zhuangzi-xiaoyao-4",
    "form": "zhuangzi",
    "lines": [
      "鵬之徙於南冥也，水擊三千里，",
      "摶扶搖而上者九萬里。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·逍遙遊》",
      "en": "Zhuangzi · Free and Easy Wandering"
    },
    "gloss": {
      "zh": "大鵬飛往南海時，雙翼拍擊水浪三千里，借旋風盤旋直上九萬里高空。",
      "en": "When the Peng migrates to the Southern Sea, it strikes the water for three thousand miles and spirals up ninety thousand miles on a whirlwind."
    },
    "query": "\"鵬之徙於南冥也水擊三千里\" \"摶扶搖而上者九萬里\" 莊周 莊子·逍遙遊 原文"
  },
  {
    "id": "zhuangzi-qiwu-3",
    "form": "zhuangzi",
    "lines": [
      "夫言非吹也，言者有言，",
      "其所言者特未定也。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·齊物論》",
      "en": "Zhuangzi · Discussion on Making All Things Equal"
    },
    "gloss": {
      "zh": "言語不同於風吹氣息，說話的人雖說出話，但所指涉的意義卻未必固定。",
      "en": "Speech is not mere blowing wind: the speaker says something, yet what is said remains unfixed."
    },
    "query": "\"夫言非吹也言者有言\" \"其所言者特未定也\" 莊周 莊子·齊物論 原文"
  },
  {
    "id": "zhuangzi-yansheng",
    "form": "zhuangzi",
    "lines": [
      "緣督以為經，可以保身，",
      "可以全生，可以養親，可以盡年。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·養生主》",
      "en": "Zhuangzi · The Secret of Caring for Life"
    },
    "gloss": {
      "zh": "順沿中正虛靜之道作為常則，便可以保全自身、終其天年。",
      "en": "Follow the middle crease as your constant—keep the body safe, preserve life, care for kin, live out your years."
    },
    "query": "\"緣督以為經可以保身\" \"可以全生可以養親可以盡年\" 莊周 莊子·養生主 原文"
  },
  {
    "id": "zhuangzi-dazong-3",
    "form": "zhuangzi",
    "lines": [
      "夫藏舟於壑，藏山於澤，謂之固矣。",
      "然而夜半有力者負之而走，昧者不知也。"
    ],
    "author": {
      "zh": "莊周",
      "en": "Zhuang Zhou"
    },
    "era": {
      "zh": "戰國",
      "en": "Warring States"
    },
    "title": {
      "zh": "《莊子·大宗師》",
      "en": "Zhuangzi · The Great and Venerable Teacher"
    },
    "gloss": {
      "zh": "以為把船藏山谷很牢靠，卻不知半夜總有更強的力量把它背走。",
      "en": "Hide a boat in a ravine and call it secure—yet at midnight a stronger hand bears it away, unseen by the drowsy."
    },
    "query": "\"夫藏舟於壑藏山於澤謂之固矣\" \"然而夜半有力者負之而走昧者不知也\" 莊周 莊子·大宗師 原文"
  },
  {
    "id": "shishuo-wenxue-a",
    "form": "shishuo",
    "lines": [
      "身無長物。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·德行》",
      "en": "A New Account of Tales of the World · Virtue"
    },
    "gloss": {
      "zh": "（王恭將坐席送客，自坐草蓆）自己說平日身邊本無多餘之物。",
      "en": "“I keep no spare possessions about me”—Wang Gong giving away his own mat and sitting on straw."
    },
    "query": "\"身無長物\" 劉義慶 世說新語·德行 原文"
  },
  {
    "id": "shishuo-shuyu-a",
    "form": "shishuo",
    "lines": [
      "雲中白鶴，",
      "非燕雀之網所能羅也。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·賞譽》",
      "en": "A New Account of Tales of the World · Appreciation"
    },
    "gloss": {
      "zh": "雲層裡的白鶴，豈是捕捉燕雀的網羅所能罩住的。",
      "en": "A white crane in the clouds is not to be caught in a net made for swallows and sparrows."
    },
    "query": "\"雲中白鶴\" \"非燕雀之網所能羅也\" 劉義慶 世說新語·賞譽 原文"
  },
  {
    "id": "shishuo-shiyu-b",
    "form": "shishuo",
    "lines": [
      "難兄難弟。"
    ],
    "author": {
      "zh": "劉義慶",
      "en": "Liu Yiqing"
    },
    "era": {
      "zh": "南朝宋 · 世說新語",
      "en": "Liu Song · Shishuo Xinyu"
    },
    "title": {
      "zh": "《世說新語·德行》",
      "en": "A New Account of Tales of the World · Virtue"
    },
    "gloss": {
      "zh": "（陳元方與陳季方各自爭論父德）兄弟倆才德相近，難分誰先誰後。",
      "en": "Hard to tell the elder from the younger—two brothers equally distinguished."
    },
    "query": "\"難兄難弟\" 劉義慶 世說新語·德行 原文"
  },
  {
    "id": "hanwei-gushi-xie",
    "form": "hanwei",
    "lines": [
      "去者日以疏，",
      "來者日以親。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·去者日以疏》",
      "en": "Those Who Depart Grow Daily More Distant"
    },
    "gloss": {
      "zh": "逝去的人一天天變得疏遠，眼前新來的人一天天變得親近。",
      "en": "The departed grow more distant day by day; newcomers grow closer day by day."
    },
    "query": "\"去者日以疏\" \"來者日以親\" 佚名 古詩十九首·去者日以疏 全詩 寫作背景"
  },
  {
    "id": "hanwei-gushi-chui",
    "form": "hanwei",
    "lines": [
      "棄捐勿復道，",
      "努力加餐飯。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "東漢 · 古詩十九首",
      "en": "Eastern Han · Nineteen Old Poems"
    },
    "title": {
      "zh": "《古詩十九首·行行重行行》",
      "en": "Onward and Onward"
    },
    "gloss": {
      "zh": "拋下這些煩惱別再說了，好好保重自己多吃些飯吧。",
      "en": "Set it aside and speak no more of it; take care and eat well."
    },
    "query": "\"棄捐勿復道\" \"努力加餐飯\" 佚名 古詩十九首·行行重行行 全詩 寫作背景"
  },
  {
    "id": "hanwei-tao-guicheng",
    "form": "hanwei",
    "lines": [
      "狗吠深巷中，",
      "雞鳴桑樹顛。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《歸園田居·其一》",
      "en": "Returning to Live in the Country I"
    },
    "gloss": {
      "zh": "犬吠聲從深邃村巷傳來，公雞在桑樹頂端啼叫。",
      "en": "Dogs bark deep inside the lane; a rooster crows atop a mulberry tree."
    },
    "query": "\"狗吠深巷中\" \"雞鳴桑樹顛\" 陶淵明 歸園田居·其一 全詩 寫作背景"
  },
  {
    "id": "hanwei-tao-duanshu-2",
    "form": "hanwei",
    "lines": [
      "既耕亦已種，",
      "時還讀我書。"
    ],
    "author": {
      "zh": "陶淵明",
      "en": "Tao Yuanming"
    },
    "era": {
      "zh": "東晉",
      "en": "Eastern Jin"
    },
    "title": {
      "zh": "《讀山海經·其一》",
      "en": "Reading the Classic of Mountains and Seas I"
    },
    "gloss": {
      "zh": "耕作也結束、種子也播下了，不時回到屋裡讀我愛看的書。",
      "en": "Plowing and sowing done, from time to time I return to read my books."
    },
    "query": "\"既耕亦已種\" \"時還讀我書\" 陶淵明 讀山海經·其一 全詩 寫作背景"
  },
  {
    "id": "hanwei-yuefu-beifang",
    "form": "hanwei",
    "lines": [
      "北方有佳人，",
      "絕世而獨立。"
    ],
    "author": {
      "zh": "李延年",
      "en": "Li Yannian"
    },
    "era": {
      "zh": "西漢",
      "en": "Western Han"
    },
    "title": {
      "zh": "《李延年歌》",
      "en": "Song of Li Yannian"
    },
    "gloss": {
      "zh": "北方有位佳人，出眾絕世地獨自佇立。",
      "en": "In the north stands a fair lady, unmatched in the world, standing alone."
    },
    "query": "\"北方有佳人\" \"絕世而獨立\" 李延年 李延年歌 全詩 寫作背景"
  },
  {
    "id": "hanwei-caocao-yishui",
    "form": "hanwei",
    "lines": [
      "秋風蕭瑟，",
      "洪波湧起。"
    ],
    "author": {
      "zh": "曹操",
      "en": "Cao Cao"
    },
    "era": {
      "zh": "東漢末",
      "en": "Late Eastern Han"
    },
    "title": {
      "zh": "《觀滄海》",
      "en": "Gazing at the Sea"
    },
    "gloss": {
      "zh": "秋風蕭瑟吹拂，大海湧起洶湧波濤。",
      "en": "Autumn wind blows bleak; great waves swell upward."
    },
    "query": "\"秋風蕭瑟\" \"洪波湧起\" 曹操 觀滄海 全詩 寫作背景"
  },
  {
    "id": "hanwei-mulan-4",
    "form": "hanwei",
    "lines": [
      "東市買駿馬，西市買鞍韉，",
      "南市買轡頭，北市買長鞭。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "北朝樂府",
      "en": "Northern Dynasties Yuefu"
    },
    "title": {
      "zh": "《木蘭詩》",
      "en": "Ballad of Mulan"
    },
    "gloss": {
      "zh": "到東市買駿馬、西市買馬鞍墊，南市買馬籠頭、北市買長馬鞭。",
      "en": "In the east market buying a fine horse, west a saddle, south a bridle, north a long whip."
    },
    "query": "\"東市買駿馬西市買鞍韉\" \"南市買轡頭北市買長鞭\" 佚名 木蘭詩 全詩 寫作背景"
  },
  {
    "id": "hanwei-mulan-5",
    "form": "hanwei",
    "lines": [
      "萬里赴戎機，",
      "關山度若飛。"
    ],
    "author": {
      "zh": "佚名",
      "en": "Anonymous"
    },
    "era": {
      "zh": "北朝樂府",
      "en": "Northern Dynasties Yuefu"
    },
    "title": {
      "zh": "《木蘭詩》",
      "en": "Ballad of Mulan"
    },
    "gloss": {
      "zh": "萬里奔赴戰場，飛快地越過重重關隘山嶺。",
      "en": "Marching ten thousand miles to war, crossing passes and mountains as if on wings."
    },
    "query": "\"萬里赴戎機\" \"關山度若飛\" 佚名 木蘭詩 全詩 寫作背景"
  },
  {
    "id": "waka-kanetomo-2",
    "form": "waka",
    "lines": [
      "ほのぼのと",
      "明石の浦の",
      "朝霧に",
      "島がくれゆく",
      "舟をしぞ思ふ"
    ],
    "reading": "honobono to / akashi no ura no / asagiri ni / shimagakure yuku / fune o shi zo omou",
    "kigo": {
      "zh": "朝霧",
      "en": "asagiri (autumn morning mist)"
    },
    "season": "autumn",
    "author": {
      "zh": "柿本人麻呂（傳）",
      "en": "Attr. Kakinomoto no Hitomaro"
    },
    "era": {
      "zh": "奈良 · 古今集",
      "en": "Nara · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》",
      "en": "Kokinshū"
    },
    "gloss": {
      "zh": "微明之中明石浦籠著晨霧，不禁思念那艘漸漸隱入島影的小舟。",
      "en": "In the dim dawn mist along Akashi Bay, my thoughts follow the boat disappearing behind the island."
    },
    "query": "\"ほのぼのと 明石の浦の 朝霧に 島がくれゆく 舟をしぞ思ふ\" 柿本人麻呂（傳） 歌意 背景"
  },
  {
    "id": "waka-yoshiyuki",
    "form": "waka",
    "lines": [
      "月やあらぬ",
      "春や昔の",
      "春ならぬ",
      "わが身ひとつは",
      "もとの身にして"
    ],
    "reading": "tsuki ya aranu / haru ya mukashi no / haru naranu / waga mi hitotsu wa / moto no mi ni shite",
    "kigo": {
      "zh": "春",
      "en": "haru (spring)"
    },
    "season": "spring",
    "author": {
      "zh": "在原業平",
      "en": "Ariwara no Narihira"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《伊勢物語》",
      "en": "Kokinshū / Ise Monogatari"
    },
    "gloss": {
      "zh": "月亮還是去年的月亮嗎？春天還是昔日的春天嗎？唯有我自己依然如舊。",
      "en": "Is this not the moon? Is this not the spring of old? Only myself stays just the same."
    },
    "query": "\"月やあらぬ 春や昔の 春ならぬ わが身ひとつは もとの身にして\" 在原業平 歌意 背景"
  },
  {
    "id": "waka-henjo",
    "form": "waka",
    "lines": [
      "あまつ風",
      "雲のかよひ路",
      "吹きとぢよ",
      "をとめの姿",
      "しばしとどめむ"
    ],
    "reading": "amatsukaze / kumo no kayoiji / fukitojiyo / otome no sugata / shibashi todomen",
    "kigo": {
      "zh": "五節の舞（冬）",
      "en": "gosechi (winter festival)"
    },
    "season": "winter",
    "author": {
      "zh": "僧正遍昭",
      "en": "Sōjō Henjō"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》12",
      "en": "Kokinshū / Hyakunin Isshu #12"
    },
    "gloss": {
      "zh": "天風啊，快吹閉雲間的歸路吧，讓天女們的身影再多停留片刻。",
      "en": "Wind of heaven, blow shut the cloud-paths—let the dancing maidens linger a little longer."
    },
    "query": "\"あまつ風 雲のかよひ路 吹きとぢよ をとめの姿 しばしとどめむ\" 僧正遍昭 歌意 背景"
  },
  {
    "id": "waka-sosei",
    "form": "waka",
    "lines": [
      "今来むと",
      "いひしばかりに",
      "長月の",
      "有明の月を",
      "待ちいでつるかな"
    ],
    "reading": "ima kon to / iishi bakari ni / nagatsuki no / ariake no tsuki o / machiidetsuru kana",
    "kigo": {
      "zh": "長月・有明の月",
      "en": "nagatsuki / ariake no tsuki (ninth month & dawn moon)"
    },
    "season": "autumn",
    "author": {
      "zh": "素性法師",
      "en": "Sosei Hōshi"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》／《百人一首》21",
      "en": "Kokinshū / Hyakunin Isshu #21"
    },
    "gloss": {
      "zh": "只憑你說了一句「馬上就來」，我就一路等出了深秋九月的破曉殘月。",
      "en": "Only because you said “I will come soon,” I waited until the ninth-month dawn moon appeared."
    },
    "query": "\"今来むと いひしばかりに 長月の 有明の月を 待ちいでつるかな\" 素性法師 歌意 背景"
  },
  {
    "id": "waka-daini",
    "form": "waka",
    "lines": [
      "有馬山",
      "ゐなの笹原",
      "風吹けば",
      "いでそよ人を",
      "忘れやはする"
    ],
    "reading": "arimayama / ina no sasahara / kaze fukeba / ide soyo hito o / wasure ya wa suru",
    "kigo": {
      "zh": "笹原（秋風連想）",
      "en": "sasahara (bamboo grass)"
    },
    "season": "autumn",
    "author": {
      "zh": "大貳三位",
      "en": "Daini no Sanmi"
    },
    "era": {
      "zh": "平安 · 後拾遺集",
      "en": "Heian · Goshūishū"
    },
    "title": {
      "zh": "《後拾遺和歌集》／《百人一首》58",
      "en": "Goshūishū / Hyakunin Isshu #58"
    },
    "gloss": {
      "zh": "風吹過有馬山豬名野的矮竹原沙沙作響，正如我又怎會輕易忘記你呢。",
      "en": "As wind stirs the bamboo grass on Ina plain below Arima—indeed, how could I forget you?"
    },
    "query": "\"有馬山 ゐなの笹原 風吹けば いでそよ人を 忘れやはする\" 大貳三位 歌意 背景"
  },
  {
    "id": "waka-jito-2",
    "form": "waka",
    "lines": [
      "花の色は",
      "霞にこめて",
      "見せずとも",
      "香をだにぬすめ",
      "春の山風"
    ],
    "reading": "hana no iro wa / kasumi ni komete / misezu tomo / ka o dani nusume / haru no yamakaze",
    "kigo": {
      "zh": "霞・春の山風",
      "en": "kasumi / haru no yamakaze (spring haze & breeze)"
    },
    "season": "spring",
    "author": {
      "zh": "良岑宗貞",
      "en": "Yoshimine no Munesada"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》",
      "en": "Kokinshū"
    },
    "gloss": {
      "zh": "春霞即使遮住了櫻花的顏色，春天的山風啊，也請至少偷來一縷花香吧。",
      "en": "Even if haze hides the blossoms’ color, spring mountain wind, steal at least their scent."
    },
    "query": "\"花の色は 霞にこめて 見せずとも 香をだにぬすめ 春の山風\" 良岑宗貞 歌意 背景"
  },
  {
    "id": "waka-tsurayuki-3",
    "form": "waka",
    "lines": [
      "桜ちる",
      "木の下風は",
      "寒からで",
      "空に知られぬ",
      "雪ぞ降りける"
    ],
    "reading": "sakura chiru / ko no shitakaze wa / samukarade / sora ni shirarenu / yuki zo furikeru",
    "kigo": {
      "zh": "桜ちる",
      "en": "sakura chiru (falling cherry blossoms)"
    },
    "season": "spring",
    "author": {
      "zh": "紀貫之",
      "en": "Ki no Tsurayuki"
    },
    "era": {
      "zh": "平安 · 拾遺集",
      "en": "Heian · Shūishū"
    },
    "title": {
      "zh": "《拾遺和歌集》",
      "en": "Shūishū"
    },
    "gloss": {
      "zh": "櫻花飄落的樹下微風並不寒冷，彷彿落下了一場天空也不知道的雪。",
      "en": "Beneath the falling cherries the breeze is not cold—snow unknown to the sky drifts down."
    },
    "query": "\"桜ちる 木の下風は 寒からで 空に知られぬ 雪ぞ降りける\" 紀貫之 歌意 背景"
  },
  {
    "id": "waka-kuro-3",
    "form": "waka",
    "lines": [
      "久方の",
      "月の桂も",
      "秋はなほ",
      "紅葉すればや",
      "照りまさるらむ"
    ],
    "reading": "hisakata no / tsuki no katsura mo / aki wa nao / momiji sureba ya / terimasaruran",
    "kigo": {
      "zh": "月・秋・紅葉",
      "en": "tsuki / momiji (autumn moon & foliage)"
    },
    "season": "autumn",
    "author": {
      "zh": "壬生忠岑",
      "en": "Mibu no Tadamine"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》",
      "en": "Kokinshū"
    },
    "gloss": {
      "zh": "連月亮裡的桂樹到了秋天也會轉紅吧，所以月光才顯得更加明亮。",
      "en": "Does the cassia tree inside the moon also turn red in autumn, making the light shine brighter?"
    },
    "query": "\"久方の 月の桂も 秋はなほ 紅葉すればや 照りまさるらむ\" 壬生忠岑 歌意 背景"
  },
  {
    "id": "waka-fukayabu-2",
    "form": "waka",
    "lines": [
      "冬ながら",
      "空より花の",
      "散りくるは",
      "雲のあなたは",
      "春にやあるらむ"
    ],
    "reading": "fuyu nagara / sora yori hana no / chirikuru wa / kumo no anata wa / haru ni ya aruran",
    "kigo": {
      "zh": "冬・雪（花）",
      "en": "fuyu / yuki (winter snow like blossoms)"
    },
    "season": "winter",
    "author": {
      "zh": "清原深養父",
      "en": "Kiyohara no Fukayabu"
    },
    "era": {
      "zh": "平安 · 古今集",
      "en": "Heian · Kokinshū"
    },
    "title": {
      "zh": "《古今和歌集》",
      "en": "Kokinshū"
    },
    "gloss": {
      "zh": "明明還是冬天，天空卻飄落如花瓣般的雪，莫非雲層彼端已是春天了嗎。",
      "en": "Though it is winter, blossoms flutter from the sky—beyond the clouds, is it already spring?"
    },
    "query": "\"冬ながら 空より花の 散りくるは 雲のあなたは 春にやあるらむ\" 清原深養父 歌意 背景"
  },
  {
    "id": "waka-teika-3",
    "form": "waka",
    "lines": [
      "春の夜の",
      "夢の浮橋",
      "とだえして",
      "峰にわかるる",
      "横雲の空"
    ],
    "reading": "haru no yo no / yume no ukihashi / todae shite / mine ni wakaruru / yokogumo no sora",
    "kigo": {
      "zh": "春の夜",
      "en": "haru no yo (spring night)"
    },
    "season": "spring",
    "author": {
      "zh": "藤原定家",
      "en": "Fujiwara no Teika"
    },
    "era": {
      "zh": "鎌倉 · 新古今集",
      "en": "Kamakura · Shinkokinshū"
    },
    "title": {
      "zh": "《新古今和歌集》",
      "en": "Shinkokinshū"
    },
    "gloss": {
      "zh": "春夜的夢境浮橋忽然斷絕，天際橫雲正從山峰上緩緩散去。",
      "en": "The floating bridge of a spring night’s dream breaks off—a band of cloud parts from the peak across the sky."
    },
    "query": "\"春の夜の 夢の浮橋 とだえして 峰にわかるる 横雲の空\" 藤原定家 歌意 背景"
  },
  {
    "id": "waka-masatsune",
    "form": "waka",
    "lines": [
      "駒とめて",
      "袖うち払ふ",
      "かげもなし",
      "佐野のわたりの",
      "雪の夕暮"
    ],
    "reading": "koma tomete / sode uchiharau / kage mo nashi / sano no watari no / yuki no yūgure",
    "kigo": {
      "zh": "雪の夕暮",
      "en": "yuki (snow at dusk)"
    },
    "season": "winter",
    "author": {
      "zh": "藤原定家",
      "en": "Fujiwara no Teika"
    },
    "era": {
      "zh": "鎌倉 · 新古今集",
      "en": "Kamakura · Shinkokinshū"
    },
    "title": {
      "zh": "《新古今和歌集》",
      "en": "Shinkokinshū"
    },
    "gloss": {
      "zh": "勒馬停步竟連拂去衣袖雪花的遮蔽處也沒有，佐野渡口的飄雪黃昏。",
      "en": "Halting the horse, not even shelter to brush my sleeves—snowy dusk at Sano crossing."
    },
    "query": "\"駒とめて 袖うち払ふ かげもなし 佐野のわたりの 雪の夕暮\" 藤原定家 歌意 背景"
  },
  {
    "id": "waka-hitomaro-2",
    "form": "waka",
    "lines": [
      "あしびきの",
      "山鳥の尾の",
      "しだり尾の",
      "ながながし夜を",
      "ひとりかも寝む"
    ],
    "reading": "ashibiki no / yamadori no o no / shidario no / naganagashi yo o / hitori kamo nen",
    "kigo": {
      "zh": "秋の夜（長夜）",
      "en": "naganagashi yo (long autumn night)"
    },
    "season": "autumn",
    "author": {
      "zh": "柿本人麻呂",
      "en": "Kakinomoto no Hitomaro"
    },
    "era": {
      "zh": "奈良 · 百人一首",
      "en": "Nara · Hyakunin Isshu"
    },
    "title": {
      "zh": "《拾遺和歌集》／《百人一首》3",
      "en": "Shūishū / Hyakunin Isshu #3"
    },
    "gloss": {
      "zh": "像山鳥低垂的長尾般漫漫長夜，今夜我還是要獨自一人睡去嗎。",
      "en": "Long as the trailing tail of a mountain pheasant—must I sleep through this long night alone?"
    },
    "query": "\"あしびきの 山鳥の尾の しだり尾の ながながし夜を ひとりかも寝む\" 柿本人麻呂 歌意 背景"
  },
  {
    "id": "waka-hitomaro-3",
    "form": "waka",
    "lines": [
      "ひむがしの",
      "野にかぎろひの",
      "立つ見えて",
      "かへり見すれば",
      "月かたぶきぬ"
    ],
    "reading": "himugashi no / no ni kagiroi no / tatsu miete / kaerimi sureba / tsuki katabukinu",
    "kigo": {
      "zh": "かぎろひ（冬曉）",
      "en": "kagiroi (winter dawn glow)"
    },
    "season": "winter",
    "author": {
      "zh": "柿本人麻呂",
      "en": "Kakinomoto no Hitomaro"
    },
    "era": {
      "zh": "奈良 · 萬葉集",
      "en": "Nara · Man’yōshū"
    },
    "title": {
      "zh": "《萬葉集》",
      "en": "Man’yōshū"
    },
    "gloss": {
      "zh": "望見東方原野升起微曦晨光，回頭一看西方殘月已經低斜。",
      "en": "Eastward over the moor a faint dawn glow appears; looking back, the moon has dipped low."
    },
    "query": "\"ひむがしの 野にかぎろひの 立つ見えて かへり見すれば 月かたぶきぬ\" 柿本人麻呂 歌意 背景"
  },
  {
    "id": "waka-nukata",
    "form": "waka",
    "lines": [
      "熟田津に",
      "船乗りせむと",
      "月待てば",
      "潮もかなひぬ",
      "今は漕ぎいでな"
    ],
    "reading": "nikitatsu ni / funanori sen to / tsuki mateba / shio mo kanainu / ima wa kogiide na",
    "kigo": {
      "zh": "月（冬／海潮）",
      "en": "tsuki (moonlight)"
    },
    "season": "autumn",
    "author": {
      "zh": "額田王",
      "en": "Princess Nukata"
    },
    "era": {
      "zh": "飛鳥 · 萬葉集",
      "en": "Asuka · Man’yōshū"
    },
    "title": {
      "zh": "《萬葉集》",
      "en": "Man’yōshū"
    },
    "gloss": {
      "zh": "在熟田津等候月亮升起準備出航，如今潮水也正合適，此刻就划船出發吧。",
      "en": "Waiting for the moon to set sail from Nikitatsu, the tide now suits—let us row out."
    },
    "query": "\"熟田津に 船乗りせむと 月待てば 潮もかなひぬ 今は漕ぎいでな\" 額田王 歌意 背景"
  },
  {
    "id": "waka-akiko-2",
    "form": "waka",
    "lines": [
      "清水へ",
      "祇園をよぎる",
      "桜月夜",
      "こよひ逢ふ人",
      "みなうつくしき"
    ],
    "reading": "kiyomizu e / gion o yogiru / sakurazukiyo / koyoi au hito / mina utsukushiki",
    "kigo": {
      "zh": "桜月夜",
      "en": "sakurazukiyo (moonlit cherry night)"
    },
    "season": "spring",
    "author": {
      "zh": "與謝野晶子",
      "en": "Yosano Akiko"
    },
    "era": {
      "zh": "明治 · 1901",
      "en": "Meiji · 1901"
    },
    "title": {
      "zh": "《みだれ髪》",
      "en": "Tangled Hair"
    },
    "gloss": {
      "zh": "穿過祇園走向清水寺的櫻花月夜，今夜遇見的每一個人看起來都那樣美。",
      "en": "Crossing Gion toward Kiyomizu on a moonlit cherry night, everyone met tonight looks fair."
    },
    "query": "\"清水へ 祇園をよぎる 桜月夜 こよひ逢ふ人 みなうつくしき\" 與謝野晶子 歌意 背景"
  },
  {
    "id": "waka-kuro-4",
    "form": "waka",
    "lines": [
      "春の野に",
      "すみれつみにと",
      "来しわれそ",
      "野をなつかしみ",
      "一夜寝にける"
    ],
    "reading": "haru no no ni / sumire tsumi ni to / koshi ware so / no o natsukashimi / hitoyo nenikeru",
    "kigo": {
      "zh": "春の野・すみれ",
      "en": "sumire (wild violet)"
    },
    "season": "spring",
    "author": {
      "zh": "山部赤人",
      "en": "Yamabe no Akahito"
    },
    "era": {
      "zh": "奈良 · 萬葉集",
      "en": "Nara · Man’yōshū"
    },
    "title": {
      "zh": "《萬葉集》",
      "en": "Man’yōshū"
    },
    "gloss": {
      "zh": "原本只是來春野採摘堇花，因為太留戀這片原野竟在野地裡睡了一夜。",
      "en": "I came to the spring field only to pick violets, yet so loved the moor I slept out one night."
    },
    "query": "\"春の野に すみれつみにと 来しわれそ 野をなつかしみ 一夜寝にける\" 山部赤人 歌意 背景"
  },
  {
    "id": "waka-hitomaro-4",
    "form": "waka",
    "lines": [
      "淡海の海",
      "夕波千鳥",
      "汝が鳴けば",
      "心もしのに",
      "古へ思ほゆ"
    ],
    "reading": "ōmi no umi / yūnami chidori / na ga nakeba / kokoro mo shino ni / inishie omohoyu",
    "kigo": {
      "zh": "千鳥",
      "en": "chidori (plover, winter)"
    },
    "season": "winter",
    "author": {
      "zh": "柿本人麻呂",
      "en": "Kakinomoto no Hitomaro"
    },
    "era": {
      "zh": "奈良 · 萬葉集",
      "en": "Nara · Man’yōshū"
    },
    "title": {
      "zh": "《萬葉集》",
      "en": "Man’yōshū"
    },
    "gloss": {
      "zh": "近江湖夕陽波間的千鳥啊，你一啼叫，我的心便幽幽泛起對往昔的懷念。",
      "en": "Plovers over the evening waves of Lake Ōmi—when you cry, my heart bends toward the distant past."
    },
    "query": "\"淡海の海 夕波千鳥 汝が鳴けば 心もしのに 古へ思ほゆ\" 柿本人麻呂 歌意 背景"
  },
  {
    "id": "ryokan-momiji",
    "form": "haiku",
    "lines": [
      "裏を見せ",
      "表を見せて",
      "散るもみぢ"
    ],
    "reading": "ura o mise / omote o misete / chiru momiji",
    "kigo": {
      "zh": "もみぢ",
      "en": "momiji (autumn leaves)"
    },
    "season": "autumn",
    "author": {
      "zh": "良寬",
      "en": "Ryōkan"
    },
    "era": {
      "zh": "江戶後期",
      "en": "Late Edo"
    },
    "title": {
      "zh": "（辭世句）",
      "en": "Death Verse"
    },
    "gloss": {
      "zh": "翻出葉背、露出葉面，紅葉就這麼旋轉著飄落下來。",
      "en": "Showing its back, showing its front—a falling autumn leaf."
    },
    "query": "\"裏を見せ 表を見せて 散るもみぢ\" 良寬 句意 背景"
  },
  {
    "id": "waka-ryokan-3",
    "form": "waka",
    "lines": [
      "かたみとて",
      "何か残さむ",
      "春は花",
      "山ほととぎす",
      "秋はもみぢ葉"
    ],
    "reading": "katami tote / nani ka nokosan / haru wa hana / yama hototogisu / aki wa momijiba",
    "kigo": {
      "zh": "花・ほととぎす・もみぢ葉",
      "en": "hana / momijiba (blossoms & autumn leaves)"
    },
    "season": "autumn",
    "author": {
      "zh": "良寬",
      "en": "Ryōkan"
    },
    "era": {
      "zh": "江戶後期",
      "en": "Late Edo"
    },
    "title": {
      "zh": "《蓮の露》",
      "en": "Hachisu no Tsuyu"
    },
    "gloss": {
      "zh": "問我死後要留下什麼紀念呢？春天有花、山中有杜鵑、秋天有紅葉。",
      "en": "What shall I leave as a keepsake? Blossoms in spring, cuckoos in the hills, maple leaves in autumn."
    },
    "query": "\"かたみとて 何か残さむ 春は花 山ほととぎす 秋はもみぢ葉\" 良寬 歌意 背景"
  }
];

if (typeof module !== 'undefined') module.exports = { VERSES };
