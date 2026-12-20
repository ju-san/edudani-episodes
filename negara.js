/* Episode 15 (ipa3 in ipas.js) for the other languages: the map, the traditional houses and the questions of the country that belongs to the language.
   Indonesian keeps the map of Indonesia, which is written in ipas.js. Needs ipas.js listed before it in index.json.
   Every text is written only in the language of its country, so it does not go through L() or the dictionaries.
   To add a country: add a block to NEGARA under its language id, and its five houses to RUMAH (same ids as `daerah`). Checked by test/ipas.mjs.

   proj    [lon, lat] in the middle of the board, sk: size of one degree of latitude, w: width of the board
   peta    outline(s) of each region as [longitude, latitude]; netral: land without a question, drawn a little lower
   titik   where the house stands; label: where the name is written (both lon, lat); r: how near a house must be dropped; s: size of the houses
   rumah   [name, who lives in it, hint after a wrong answer]
   asal    what is asked: [region, name, where exactly]; three for each region */
(function(){
const NEGARA={
  /* ================= United States ================= */
  en:{
    proj:[-95.8,37.2],sk:0.168,w:8.2,r:0.6,s:0.62,
    daerah:['ne','se','mw','sw','west'],
    nama:{ne:'Northeast',se:'Southeast',mw:'Midwest',sw:'Southwest',west:'West'},
    warna:{ne:0x6bb35a,se:0xe98a2c,mw:0xe0b02c,sw:0xd9654f,west:0x3d9a62},
    peta:{
      ne:[[[-80.5,40.6],[-80.5,42],[-79,42.8],[-79,43.3],[-76.5,43.5],[-76.2,44.2],[-74.8,45],[-71.5,45],[-70.3,45.9],[-70,46.7],[-69.2,47.4],[-68.2,47.3],[-67.8,45.8],[-67,44.8],[-68.8,44.3],[-70.2,43.6],[-70.8,42.7],[-70,41.8],[-71.3,41.4],[-72.2,41],[-74,40.5],[-74.1,39.7],[-75,39],[-75.1,38.4],[-76,37.95],[-77,38.4],[-77.7,39.3],[-79.5,39.2],[-79.5,39.7],[-80.5,39.7]]],
      se:[[[-80.5,40.6],[-80.5,39.7],[-79.5,39.7],[-79.5,39.2],[-77.7,39.3],[-77,38.4],[-76,37.95],[-76,36.9],[-75.6,35.3],[-76.6,34.7],[-78,33.9],[-79.3,33],[-81,32],[-81.4,30.7],[-80.5,28.3],[-80.1,26.8],[-80.4,25.2],[-81.2,25.2],[-81.8,26.2],[-82.7,27.8],[-82.8,29],[-84,30.1],[-85.3,29.7],[-86.5,30.4],[-88.1,30.3],[-89.5,30.2],[-89.2,29.1],[-90.6,29.1],[-92,29.6],[-93.8,29.7],[-93.7,30],[-94.04,31],[-94.04,33],[-94.4,33.6],[-94.45,35.4],[-94.6,36.5],[-90.3,36.5],[-90.4,36],[-89.5,36.5],[-89.1,37],[-88,37.8],[-86,38],[-84.8,39.1],[-82.2,38.5]]],
      mw:[[[-104.05,49],[-95.2,49],[-94.6,48.7],[-93,48.6],[-91,48.2],[-89.6,48],[-92,46.7],[-90.5,46.9],[-88,47.4],[-87.5,46.5],[-84.6,46.5],[-84.4,45.98],[-87,45.75],[-88,44.6],[-87.8,43],[-87.6,41.7],[-86.5,42.1],[-86.3,43.9],[-85.5,45],[-84.8,45.65],[-83.4,45.1],[-83.9,43.7],[-82.6,43.9],[-82.5,42.9],[-83.3,41.8],[-81.5,41.6],[-80.5,42],[-80.5,40.6],[-82.2,38.5],[-84.8,39.1],[-86,38],[-88,37.8],[-89.1,37],[-89.5,36.5],[-90.4,36],[-90.3,36.5],[-94.6,36.5],[-94.6,37],[-102.05,37],[-102.05,41],[-104.05,41]]],
      sw:[[[-114.05,37],[-94.6,37],[-94.45,35.4],[-94.4,33.6],[-94.04,33],[-94.04,31],[-93.7,30],[-93.8,29.7],[-95,29.1],[-97.2,27.6],[-97.2,25.9],[-99.2,26.4],[-100.3,28.3],[-101.4,29.8],[-102.7,29.7],[-103.2,29],[-104.5,29.6],[-106.5,31.8],[-108.2,31.8],[-108.2,31.3],[-111,31.3],[-114.7,32.7],[-114.6,35]]],
      // with Alaska and Hawaii below it, smaller and moved, as on most school maps
      west:[[[-124.7,48.4],[-122.8,48.4],[-122.8,49],[-104.05,49],[-104.05,41],[-102.05,41],[-102.05,37],[-114.05,37],[-114.6,35],[-114.7,32.7],[-117.1,32.5],[-118.4,33.8],[-120.6,34.6],[-121.9,36.6],[-122.5,37.8],[-123.8,39.3],[-124.4,40.4],[-124.1,42],[-124.5,42.9],[-124,45],[-124,46.3]],
        [[-119.8,30],[-122.5,30.6],[-124.1,29.8],[-123.4,29.1],[-124.5,28.8],[-123.2,28.4],[-123.9,27.6],[-123.4,26.8],[-122.4,26.5],[-123.8,25.2],[-121.7,26.3],[-121.2,27.2],[-120,27],[-118.8,26.6],[-117.6,25.5],[-117.4,25.8],[-118.5,27],[-119.8,27.1]],
        [[-110.6,26],[-110,26.5],[-109.6,26.1],[-110,25.4]],[[-111.6,26.4],[-111.1,26.6],[-110.9,26.3],[-111.4,26.1]],[[-113.2,26.8],[-112.7,27],[-112.5,26.7],[-113,26.5]]]
    },
    netral:[],
    titik:{ne:[-75.2,42.2],se:[-84.5,33.8],mw:[-94.5,42.3],sw:[-105.5,33.6],west:[-115.5,42.2]},
    label:{ne:[-69.3,39.6],se:[-84.5,30.6],mw:[-94.5,39],sw:[-106,30],west:[-115.5,38.4]},
    rumah:{
      ne:['Longhouse','home of the Haudenosaunee people','Not quite. The Haudenosaunee (Iroquois) come from New York, in the Northeast.'],
      se:['Chickee','home of the Seminole people','Not quite. The Seminole live in Florida, in the Southeast.'],
      mw:['Tipi','home of the Lakota people','Not quite. The Lakota live on the plains of the Dakotas, in the Midwest.'],
      sw:['Adobe house','home of the Pueblo people','Not quite. The Pueblo people live in New Mexico, in the Southwest.'],
      west:['Plank house','home of the Makah people','Not quite. The Makah live on the Pacific coast of Washington, in the West.']},
    asal:{
      liberty:['ne','the Statue of Liberty','New York City'],maple:['ne','the state that makes the most maple syrup','Vermont'],chowder:['ne','New England clam chowder','Massachusetts'],
      gumbo:['se','gumbo, a thick seafood stew','New Orleans, Louisiana'],glades:['se','the Everglades, a wetland full of alligators','Florida'],mammoth:['se','Mammoth Cave, the longest cave in the world','Kentucky'],
      rushmore:['mw','Mount Rushmore','South Dakota'],pizza:['mw','the home of deep-dish pizza','Chicago, Illinois'],arch:['mw','the Gateway Arch','St. Louis, Missouri'],
      canyon:['sw','the Grand Canyon','Arizona'],navajo:['sw','the home of Navajo rugs','Arizona and New Mexico'],alamo:['sw','the Alamo','San Antonio, Texas'],
      golden:['west','the Golden Gate Bridge','San Francisco, California'],geyser:['west','Old Faithful, a famous geyser','Yellowstone, Wyoming'],hula:['west','the home of hula dancing','Hawaii']},
    teks:{guru:'Teacher: "The United States has many peoples and cultures. Let us get to know them!"',tempat:'Place 5 traditional homes',asal:'Find the right region',judul:'Traditional homes',
      nomor:n=>`Where is it? ${n} of 5`,tanya:x=>`In which region do we find ${x}?`,ketuk:'Tap the region on the map.',bukan:d=>`Not in the ${d}. Try another region.`,betul:t=>`Right! The answer is ${t}.`}
  },

  /* ================= Japan ================= */
  ja:{
    proj:[137.9,38.3],sk:0.278,w:6,r:0.46,s:0.5,
    daerah:['hokkaido','tohoku','chubu','kinki','kyushu'],
    nama:{hokkaido:'北海道',tohoku:'東北',chubu:'中部',kinki:'近畿',kyushu:'九州・沖縄'},
    warna:{hokkaido:0x6bb35a,tohoku:0xe98a2c,chubu:0xe0b02c,kinki:0xa86bb5,kyushu:0xd9654f},
    peta:{
      hokkaido:[[[140,41.45],[141.1,41.8],[140.4,42.3],[141,42.55],[143.2,42],[143.5,42.7],[144.4,43],[145.7,43.3],[145.2,44.2],[143.8,44.1],[142.8,44.8],[141.9,45.5],[141.6,45],[141.7,44],[141.3,43.2],[140.4,43.3],[139.8,42.5],[140,41.9]]],
      tohoku:[[[141,36.9],[140,37],[139.2,37],[139.6,38],[139.5,38.6],[140,39.5],[139.8,40],[140,40.6],[140.3,41.2],[140.8,40.9],[141,41.4],[141.4,41.4],[141.5,40.5],[142,39.6],[141.5,38.3],[141,38]]],
      chubu:[[[139.5,38.5],[139.6,38],[139.2,37],[138.6,36.6],[138.5,36.1],[138.9,35.6],[139.1,35.1],[138.9,34.65],[138.5,35],[138.2,34.6],[137,34.65],[136.8,35],[136.7,35.1],[136.3,35.5],[135.5,35.5],[136,35.9],[136.7,36.9],[136.8,37.35],[137.3,37.5],[137,36.9],[137.5,36.85],[138.5,37.3],[139.1,38.1]]],
      kinki:[[[136.3,35.5],[136.7,35.1],[136.5,34.7],[136.9,34.3],[136.3,34],[135.8,33.45],[135.1,33.9],[135.2,34.3],[135.4,34.65],[134.4,34.75],[134.3,35.6],[135.2,35.75],[135.5,35.5]]],
      // Okinawa is drawn north of Kyushu, in a frame, as on many school maps
      kyushu:[[[130.9,33.9],[131.7,33.6],[131.9,33],[131.4,31.5],[131,31.3],[130.7,31.1],[130.6,31.6],[130.2,31.3],[130.2,32.1],[130.6,32.7],[129.8,32.7],[129.6,33.3],[130.4,33.6]],
        [[129.6,37.1],[130,37],[130.4,37.7],[131.2,38.3],[131,38.6],[130.2,38]]]
    },
    netral:[[[141,36.9],[140.6,36.3],[140.8,35.7],[139.9,34.95],[139.7,35.5],[139.1,35.2],[138.8,35.6],[138.4,36.2],[138.7,36.8],[139.2,37],[140,37]],
      [[134.4,34.75],[133.9,34.5],[132.5,34.25],[132,33.85],[130.9,34],[131,34.4],[132,34.9],[132.7,35.45],[134.3,35.6]],
      [[134.6,34.2],[134.7,33.8],[134.2,33.3],[133.5,33.5],[133,32.75],[132.4,33.4],[132.9,34.05],[133.6,34.25],[134,34.35]]],
    bingkai:[[128.8,36.4],[132.2,39.2]],
    titik:{hokkaido:[142.9,43.3],tohoku:[140.7,39.5],chubu:[138.1,36.3],kinki:[135.5,34.6],kyushu:[130.9,32.6]},
    label:{hokkaido:[147.2,44.2],tohoku:[144,40.2],chubu:[135.2,39.1],kinki:[136.2,33],kyushu:[128.2,34.6]},
    rumah:{
      hokkaido:['チセ','アイヌの人々の家。かべも屋根も草','おしい。アイヌの人々は北海道にくらしてきました。'],
      tohoku:['曲り家','人と馬がいっしょにくらしたL字の家','おしい。曲り家は東北の岩手県に多くのこっています。'],
      chubu:['合掌造り','雪がすべり落ちる急な屋根の家','おしい。合掌造りで有名な白川郷は中部の岐阜県にあります。'],
      kinki:['京町家','細長くて、こうしのまどがある町の家','おしい。京町家は近畿の京都にあります。'],
      kyushu:['赤がわらの家','台風に強い、石がきにかこまれた低い家','おしい。赤がわらの家は、台風の多い沖縄の家です。']},
    asal:{
      yuki:['hokkaido','さっぽろ雪まつり','北海道の札幌市'],tancho:['hokkaido','タンチョウがすむ釧路しつげん','北海道の釧路市など'],jingisu:['hokkaido','羊の焼き肉ジンギスカン','北海道'],
      nebuta:['tohoku','大きな灯ろうのねぶた祭','青森県'],wanko:['tohoku','わんこそば','岩手県'],wappa:['tohoku','木のおべんとう箱「曲げわっぱ」','秋田県'],
      fuji:['chubu','日本一高い富士山','静岡県と山梨県'],kishimen:['chubu','平たいめんのきしめん','愛知県'],wajima:['chubu','うるしの器「輪島ぬり」','石川県'],
      himeji:['kinki','白くて美しい姫路城','兵庫県'],takoyaki:['kinki','たこ焼き','大阪府'],biwa:['kinki','日本一大きな湖、びわ湖','滋賀県'],
      sakura:['kyushu','けむりを上げる火山、桜島','鹿児島県'],arita:['kyushu','焼き物の有田焼','佐賀県'],goya:['kyushu','にがい野菜のゴーヤーチャンプルー','沖縄県']},
    teks:{guru:'先生: "日本には、地方ごとにちがう文化があります。いっしょに知りましょう！"',tempat:'伝統の家を5つ置く',asal:'どの地方か見つける',judul:'伝統の家',
      nomor:n=>`どこのもの？ ${n}/5`,tanya:x=>`${x}で有名なのは、どの地方？`,ketuk:'地図の地方をタップしよう。',bukan:d=>`${d}ではありません。ほかの地方をさがそう。`,betul:t=>`正かい！${t}です。`}
  },

  /* ================= South Korea ================= */
  ko:{
    proj:[128.05,35.9],sk:0.74,w:5,r:0.55,s:0.62,
    daerah:['seoul','gangwon','jeolla','gyeongsang','jeju'],
    nama:{seoul:'서울·경기',gangwon:'강원도',jeolla:'전라도',gyeongsang:'경상도',jeju:'제주도'},
    warna:{seoul:0xa86bb5,gangwon:0x3d9a62,jeolla:0xe0b02c,gyeongsang:0xe98a2c,jeju:0xd9654f},
    peta:{
      seoul:[[[126.6,37.8],[126.9,38.2],[127.3,38.3],[127.6,38.1],[127.5,37.6],[127.8,37.4],[127.7,37.1],[127.4,36.95],[126.9,36.95],[126.7,37.1],[126.6,37.5]]],
      gangwon:[[[127.3,38.3],[128.35,38.6],[128.9,37.8],[129.35,37.1],[128.6,37.1],[127.9,37.2],[127.8,37.4],[127.5,37.6],[127.6,38.1]]],
      jeolla:[[[126.6,36.05],[126.9,36.15],[127.5,36],[127.7,35.8],[127.6,35.3],[127.8,34.95],[127.6,34.6],[127.2,34.6],[126.9,34.4],[126.5,34.3],[126.2,34.7],[126.4,35.3],[126.7,35.6]]],
      gyeongsang:[[[128.6,37.1],[129.35,37.1],[129.45,36.5],[129.4,36.1],[129.55,36.05],[129.4,35.5],[129.1,35.15],[128.6,35.05],[128.5,34.8],[128,34.9],[127.8,34.95],[127.6,35.3],[127.7,35.8],[127.9,36.1],[127.9,36.5],[128.3,36.8]],
        [[130.75,37.5],[130.87,37.57],[130.97,37.5],[130.87,37.43]]],
      jeju:[[[126.15,33.3],[126.3,33.45],[126.6,33.55],[126.93,33.5],[126.85,33.35],[126.5,33.22],[126.25,33.2]]]
    },
    netral:[[[126.7,37.1],[126.9,36.95],[127.4,36.95],[127.7,37.1],[127.9,37.2],[128.6,37.1],[128.3,36.8],[127.9,36.5],[127.9,36.1],[127.5,36],[126.9,36.15],[126.6,36.1],[126.4,36.5],[126.1,36.7],[126.4,37]]],
    titik:{seoul:[127.1,37.55],gangwon:[128.5,37.75],jeolla:[126.95,35.25],gyeongsang:[128.6,35.95],jeju:[126.55,33.38]},
    label:{seoul:[125.7,37.6],gangwon:[130.6,38.5],jeolla:[125.5,35.3],gyeongsang:[130.4,35.7],jeju:[128,33.4]},
    rumah:{
      seoul:['기와집 한옥','궁궐 가까이 북촌에 모여 있는 집','아쉬워요. 북촌 한옥마을은 서울에 있어요.'],
      gangwon:['너와집','나무가 많은 산골에서 나무판으로 지붕을 인 집','아쉬워요. 너와집은 산이 많은 강원도에 있어요.'],
      jeolla:['초가집','넓은 들에서 나온 볏짚으로 지붕을 인 집','아쉬워요. 볏짚이 많은 넓은 들은 전라도에 있어요.'],
      gyeongsang:['ㅁ자 집','안동 양반들이 마당을 둘러싸게 지은 집','아쉬워요. 안동은 경상도에 있어요.'],
      jeju:['돌담집','센 바람에 견디게 줄로 지붕을 묶은 집','아쉬워요. 바람과 돌이 많은 곳은 제주도예요.']},
    asal:{
      palace:['seoul','경복궁','서울'],hwaseong:['seoul','수원 화성','경기도 수원'],dojagi:['seoul','이천 도자기','경기도 이천'],
      seorak:['gangwon','설악산','강원도 속초와 인제'],dak:['gangwon','춘천 닭갈비','강원도 춘천'],gamja:['gangwon','감자로 만든 감자옹심이','강원도 강릉'],
      bibim:['jeolla','전주비빔밥','전라도 전주'],ganggang:['jeolla','둥글게 돌며 노는 강강술래','전라도 남쪽 바닷가'],nokcha:['jeolla','보성 녹차밭','전라도 보성'],
      hahoe:['gyeongsang','안동 하회탈','경상도 안동'],cheom:['gyeongsang','별을 보던 첨성대','경상도 경주'],haeundae:['gyeongsang','해운대 바닷가','부산'],
      halla:['jeju','남한에서 가장 높은 한라산','제주도'],haenyeo:['jeju','바닷속에서 일하는 해녀','제주도'],gyul:['jeju','감귤이 가장 많이 나는 곳','제주도']},
    teks:{guru:'선생님: "우리나라는 지역마다 문화가 달라요. 함께 알아봐요!"',tempat:'전통 집 5채 놓기',asal:'어느 지역인지 찾기',judul:'전통 집',
      nomor:n=>`어디일까요? ${n}/5`,tanya:x=>`어느 지역일까요? ${x}`,ketuk:'지도에서 지역을 누르세요.',bukan:d=>`${d}: 아니에요. 다른 지역을 찾아보세요.`,betul:t=>`맞아요! 정답은 ${t}!`}
  },

  /* ================= China ================= */
  zh:{
    proj:[104,36.2],sk:0.113,w:7.4,r:0.5,s:0.5,
    daerah:['beijing','neimeng','shaanxi','fujian','yunnan'],
    nama:{beijing:'北京·河北',neimeng:'内蒙古',shaanxi:'陕西',fujian:'福建',yunnan:'云南'},
    warna:{beijing:0xd9654f,neimeng:0x6bb35a,shaanxi:0xe0b02c,fujian:0xa86bb5,yunnan:0xe98a2c},
    peta:{
      beijing:[[[114.5,41.8],[116,42],[117.5,42.5],[118.5,41.3],[119.8,40],[119,39.2],[117.7,39],[117.8,38.4],[116.8,37.7],[115.5,36.4],[114,36.3],[113.6,38],[114.4,39.8],[113.9,41]]],
      neimeng:[[[97.2,42.7],[101,42.6],[105,41.6],[110,42.6],[112,43.8],[114,44.8],[117,46.4],[119.8,46.7],[118.5,47.9],[115.7,47.9],[116.7,49.8],[119.8,50],[120.8,52.6],[122,53.2],[124.5,50.3],[125.5,48.4],[122.8,46],[123.3,43.3],[120,42],[117.5,42.5],[116,42],[114.5,41.8],[113.9,41],[111.5,39.6],[111,39.5],[109,38.7],[107.5,37.8],[106.8,39.3],[104,38.4],[102,39.2],[99.8,40]]],
      shaanxi:[[[111,39.5],[110.4,37.5],[110.3,34.6],[111,33.3],[109.6,31.9],[106.2,32.8],[105.6,33.7],[107,35],[108.6,35.6],[107.5,37.6],[109,38.7]]],
      fujian:[[[120.4,27.2],[119.6,25.9],[118.1,24.4],[117.1,23.8],[116,24.9],[116.6,26.5],[118.4,28.2]]],
      yunnan:[[[98.7,27.5],[99.2,29],[101.2,26],[103,27.6],[104.2,26.6],[104.4,24.8],[106.1,23.6],[105.3,23.3],[103.5,22.6],[101.7,21.2],[99.5,22.7],[97.7,24]]]
    },
    netral:[[[73.7,39.5],[75,40.5],[80.3,42],[80.3,45],[82.5,45.2],[83,47.2],[85.7,48.3],[87.8,49.1],[91,45.2],[96.4,42.7],[101,42.6],[105,41.6],[110,42.6],[112,43.8],[114,44.8],[117,46.4],[119.8,46.7],[118.5,47.9],[115.7,47.9],[116.7,49.8],[119.8,50],[120.8,52.6],[123.5,53.5],[126,52.8],[127.5,49.9],[130.8,48.9],[131,47.7],[135,48.4],[133.1,45.1],[131.2,44.9],[131,43],[128,42],[126.9,41.7],[124.3,39.9],[121.6,38.9],[121.2,40.9],[119,39.2],[117.7,39],[118.9,37.4],[121,37.8],[122.5,37.4],[119.3,35.1],[121.8,32],[121.9,30.9],[122,29.8],[121.5,28.3],[119.6,25.9],[118.1,24.4],[116.7,23.2],[113.8,22.2],[110.4,21.2],[109.7,21.5],[108,21.5],[106.7,22.2],[105.3,23.3],[103.5,22.6],[101.7,21.2],[99.5,22.7],[97.7,24],[98.7,27.5],[97,28.3],[94,29.2],[91.7,27.8],[88.8,27.9],[86,28],[82,30.2],[79,31.5],[78.7,33.5],[76,35.8]],
      [[108.7,19.2],[109.6,20],[110.6,20.1],[111,19.6],[110.1,18.4],[108.8,18.5]]],
    titik:{beijing:[116,39.2],neimeng:[120.5,48.4],shaanxi:[108.7,35.2],fujian:[118.2,26.2],yunnan:[101.6,24.8]},
    label:{beijing:[126.5,38.4],neimeng:[106,47.6],shaanxi:[99.5,37],fujian:[125.5,26.2],yunnan:[94.5,22.6]},
    rumah:{
      beijing:['四合院','四面房屋围着一个院子，胡同里最多','还差一点。胡同和四合院在北京。'],
      neimeng:['蒙古包','牧民的圆形帐篷，可以拆开搬走','还差一点。牧民生活在内蒙古大草原上。'],
      shaanxi:['窑洞','在黄土坡上挖出来的家，冬暖夏凉','还差一点。黄土高原上的窑洞在陕西最多。'],
      fujian:['土楼','客家人住的圆形大楼，一座能住几百人','还差一点。圆形的客家土楼在福建。'],
      yunnan:['竹楼','傣族人住的竹子高脚屋','还差一点。傣族人生活在云南。']},
    asal:{
      gugong:['beijing','故宫','北京'],jingju:['beijing','京剧','北京'],chengde:['beijing','避暑山庄','河北承德'],
      nadam:['neimeng','赛马和摔跤的那达慕大会','内蒙古'],naicha:['neimeng','咸奶茶','内蒙古'],hulun:['neimeng','呼伦贝尔大草原','内蒙古'],
      bingma:['shaanxi','兵马俑','陕西西安'],paomo:['shaanxi','西安羊肉泡馍','陕西西安'],dayan:['shaanxi','大雁塔','陕西西安'],
      wuyi:['fujian','武夷山','福建武夷山市'],dehua:['fujian','德化白瓷','福建德化'],gulang:['fujian','鼓浪屿','福建厦门'],
      mixian:['yunnan','过桥米线','云南蒙自'],shilin:['yunnan','石头像树林一样的石林','云南昆明'],gajah:['yunnan','野生亚洲象','云南西双版纳']},
    teks:{guru:'老师: "我们国家有许多民族和文化。一起来认识吧！"',tempat:'摆放5座传统民居',asal:'找到它在哪里',judul:'传统民居',
      nomor:n=>`它在哪里？${n}/5`,tanya:x=>`${x}：在哪个地方？`,ketuk:'在地图上点一点那个地方。',bukan:d=>`不在${d}。试试别的地方。`,betul:t=>`答对了！在${t}。`}
  },

  /* ================= Saudi Arabia ================= */
  ar:{
    proj:[45.1,24.2],sk:0.25,w:6.4,r:0.6,s:0.62,
    daerah:['utara','barat','tengah','timur','selatan'],
    nama:{utara:'الشمال',barat:'الغرب',tengah:'الوسط',timur:'الشرق',selatan:'الجنوب'},
    warna:{utara:0x6bb35a,barat:0xa86bb5,tengah:0xe0b02c,timur:0xe98a2c,selatan:0x3d9a62},
    peta:{
      utara:[[[37,31.5],[39.2,32.15],[42,31.1],[44.7,29.2],[44,28.2],[41.5,27],[39,27.3],[37.7,28.6],[36.1,29.2],[37.5,30],[38,30.5]]],
      barat:[[[35,29.35],[36.1,29.2],[37.7,28.6],[39,27.3],[41.5,27],[41.7,24.5],[42.2,22.3],[41.8,20.3],[41,19.6],[40,20.4],[39.1,21.5],[38.9,22.6],[37.8,24.1],[37.2,24.9],[36.6,26],[35.5,27.3],[34.6,28.05]]],
      tengah:[[[44,28.2],[44.7,29.2],[46,28.4],[47.2,26.4],[48,24.6],[47.8,22],[48,18.6],[45.5,19.3],[43.5,20.2],[41.8,20.3],[42.2,22.3],[41.7,24.5],[41.5,27]]],
      timur:[[[44.7,29.2],[46.5,29.1],[47.5,28.5],[48.4,28.5],[49,27.4],[50.1,26.7],[50.2,25.6],[50.8,24.75],[51.4,24.6],[51.6,24.1],[52.5,22.9],[55.1,22.7],[55.7,22],[55,20],[52,19],[49.1,18.6],[48,18.1],[48,18.6],[47.8,22],[48,24.6],[47.2,26.4],[46,28.4]]],
      selatan:[[[41,19.6],[41.8,20.3],[43.5,20.2],[45.5,19.3],[48,18.6],[48,18.1],[47.6,17.1],[45.3,17.4],[43.6,17.4],[42.8,16.4],[42.2,17.6],[41.5,18.8]]]
    },
    netral:[],
    titik:{utara:[40.6,29.6],barat:[39.4,24.6],tengah:[44.9,24.6],timur:[50,23.6],selatan:[44,18.8]},
    label:{utara:[44.6,31.2],barat:[36.2,22.6],tengah:[46.4,22.9],timur:[53,21.9],selatan:[40,17.4]},
    rumah:{
      utara:['بيت الشَّعر','خيمة سوداء لأهل البادية يسهل نقلها','ليس بعد. كان البدو ينصبون بيوت الشَّعر في بوادي الشمال.'],
      barat:['بيت الرواشين','بيت عالٍ في جدة القديمة بنوافذ خشبية','ليس بعد. جدة تقع في غرب المملكة.'],
      tengah:['بيت الطين النجدي','بيت من الطين في نجد بفتحات مثلثة','ليس بعد. نجد تقع في وسط المملكة.'],
      timur:['العريش','بيت من سعف النخيل قرب واحات الأحساء','ليس بعد. الأحساء تقع في شرق المملكة.'],
      selatan:['البيت الحجري','بيت من الحجر في جبال عسير الممطرة','ليس بعد. جبال عسير تقع في جنوب المملكة.']},
    asal:{
      zaitun:['utara','مزارع الزيتون في الجوف','منطقة الجوف'],marid:['utara','قلعة مارد','دومة الجندل'],jubbah:['utara','نقوش جُبّة الصخرية','منطقة حائل'],
      kaabah:['barat','الكعبة المشرفة','مكة المكرمة'],saleeq:['barat','أكلة السليق','الطائف'],ward:['barat','الورد الطائفي','الطائف'],
      jareesh:['tengah','أكلة الجريش النجدية','نجد'],diriyah:['tengah','حي الطريف في الدرعية','الدرعية'],ardah:['tengah','العرضة النجدية','نجد'],
      ahsa:['timur','أكبر واحة نخيل في العالم','الأحساء'],minyak:['timur','أول بئر للنفط في المملكة','الظهران'],mutiara:['timur','غوص الأجداد بحثًا عن اللؤلؤ','ساحل الخليج العربي'],
      qatt:['selatan','القَطّ العسيري، نقوش ملونة على الجدران','عسير'],sudah:['selatan','جبال السودة الباردة','عسير'],areeka:['selatan','أكلة العريكة','عسير']},
    teks:{guru:'المعلمة: "في المملكة مناطق كثيرة، ولكل منطقة تراثها. هيا نتعرّف عليها!"',tempat:'ضع 5 بيوت تراثية',asal:'اعثر على المنطقة الصحيحة',judul:'البيوت التراثية',
      nomor:n=>`أين نجده؟ ${n} من 5`,tanya:x=>`في أي جهة من المملكة نجد: ${x}؟`,ketuk:'اضغط على المنطقة في الخريطة.',bukan:d=>`ليس في ${d}. جرّب منطقة أخرى.`,betul:t=>`صحيح! الجواب: ${t}.`}
  }
};
K.ipas.NEGARA=NEGARA;
if(!K.kit||!K.tempat)return; // only the data is needed for the test

/* ---------- the traditional houses, about 1 wide ---------- */
const {m,PI}=K.kit,{box,part,lathe,ell,M}=K,{gable,post,thatch}=K.ipas.bantu;
const two={side:THREE.DoubleSide},grp=()=>new THREE.Group(),tube=(a,b,h,n=20)=>new THREE.CylinderGeometry(a,b,h,n),disc=r=>new THREE.CylinderGeometry(r,r,0.02,22).rotateX(PI/2);
const bark=M(0x8d6b48),barkD=M(0x6b4e33),adobe=M(0xcf9560),hide=M(0xeadfc4),straw=M(0xd9b763,two),strawD=M(0xb8934a),grass=M(0xa98f4e,two),slate=M(0x55606b,two),plaster=M(0xf4efe4),cedar=M(0x9a6a42),paper=M(0xf7ecd0),
  mud=M(0xd8b07a),mudD=M(0xbf945c),tent=M(0x2e2926,two),coral=M(0xf1e4c9),stone=M(0x8e8a80),stoneD=M(0x6c6a63),palm=M(0xc3a565),bamboo=M(0xcdb15c),clayR=M(0xc9553a,two),earth=M(0xd0a260),lattice=M(0x2f8577),lion=M(0xe0863c),white=m.white;
// a roof with two straight slopes: w along the ridge, d across, h high
const roof=(w,d,h,mt,g,y,x=0,z=0)=>part(gable(w,h,d,0),mt,g,[x,y,z]);
// the triangles that close the house under a straight roof
const ends=(w,d,h,mt,g,y,x=0,z=0)=>{const s=new THREE.Shape();s.moveTo(-d/2,0);s.lineTo(d/2,0);s.lineTo(0,h);s.closePath();const geo=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});geo.rotateY(PI/2);geo.translate(-w/2,0,0);part(geo,mt,g,[x,y,z]);};
// a roof that slopes on all four sides; top: size of the flat part
const hip=(w,d,h,mt,g,y,top=0.5)=>part(new THREE.CylinderGeometry(top*0.7071,0.7071,h,4,1).rotateY(PI/4).scale(w,1,d),mt,g,[0,y+h/2,0]);
const dome=(a,h,b)=>new THREE.SphereGeometry(1,28,14,0,PI*2,0,PI/2).scale(a,h,b);
const ball=r=>new THREE.SphereGeometry(r,12,10);
// four wings around a courtyard
const wing=(g,y,wall,inner,n,inW)=>(l,x,z,r)=>{const h=grp();h.position.set(x,y,z);h.rotation.y=r;g.add(h);box(l,0.2,0.2,wall,h,[0,0.1,0]);
  for(let i=0;i<n;i++)box(inW,0.16,0.21,inner,h,[-l/2+(i+0.5)*l/n,0.09,0],null,false);part(gable(l+0.12,0.13,0.33,0.035),slate,h,[0,0.19,0]);box(l+0.05,0.03,0.04,m.dark,h,[0,0.325,0]);};

const RUMAH={
  en:{
    ne(){const g=grp();part(new THREE.CylinderGeometry(0.24,0.24,1.1,22).rotateZ(PI/2),bark,g,[0,0.22,0]);box(1.1,0.22,0.48,bark,g,[0,0.11,0]);
      for(let i=0;i<6;i++){part(new THREE.TorusGeometry(0.246,0.014,6,20,PI).rotateY(PI/2),barkD,g,[-0.5+i*0.2,0.22,0]);for(const s of [-1,1])box(0.028,0.22,0.02,barkD,g,[-0.5+i*0.2,0.11,s*0.243]);}
      box(0.02,0.26,0.17,m.dark,g,[0.552,0.13,0],null,false);box(0.13,0.19,0.02,m.dark,g,[0,0.095,0.246],null,false);return g;},
    se(){const g=grp();post(g,[-0.36,0,0.36],[-0.2,0.2],0.4,cedar);box(0.84,0.05,0.5,m.wood,g,[0,0.17,0]);box(0.3,0.06,0.2,m.red,g,[-0.15,0.22,0]);roof(1.1,0.74,0.34,grass,g,0.38);ends(0.96,0.6,0.26,strawD,g,0.4);box(0.1,0.03,0.2,m.woodD,g,[0.2,0.08,0.32],[0.6,0,0]);return g;},
    mw(){const g=grp();part(new THREE.ConeGeometry(0.4,0.78,24),hide,g,[0,0.39,0]);part(tube(0.335,0.365,0.07,24),m.red,g,[0,0.1,0],null,false);part(tube(0.11,0.145,0.07,24),m.blue,g,[0,0.53,0],null,false);
      for(let i=0;i<6;i++){const a=i/6*PI*2;box(0.02,0.24,0.02,m.woodD,g,[Math.cos(a)*0.05,0.83,Math.sin(a)*0.05],[Math.sin(a)*0.45,0,-Math.cos(a)*0.45]);}
      part(new THREE.CircleGeometry(0.1,18).scale(1,1.45,1),m.dark,g,[0,0.16,0.325],[-0.47,0,0],false);return g;},
    sw(){const g=grp();box(1,0.24,0.62,adobe,g,[0,0.12,0]);box(0.66,0.22,0.44,adobe,g,[-0.1,0.35,-0.07]);box(0.34,0.2,0.3,adobe,g,[-0.18,0.56,-0.12]);
      for(let i=0;i<5;i++)box(0.035,0.035,0.06,barkD,g,[-0.4+i*0.2,0.19,0.33]);for(const [x,y,z] of [[-0.3,0.1,0.312],[0.28,0.1,0.312],[-0.26,0.34,0.152],[-0.18,0.55,0.032]])box(0.1,0.13,0.01,m.dark,g,[x,y,z],null,false);
      for(const s of [-1,1])box(0.022,0.52,0.022,m.woodD,g,[0.06+s*0.055,0.24,0.41],[-0.28,0,0]);for(let i=0;i<4;i++)box(0.12,0.018,0.018,m.woodD,g,[0.06,0.09+i*0.1,0.455-i*0.029]);return g;},
    west(){const g=grp();box(0.98,0.3,0.6,cedar,g,[0,0.15,0]);for(let i=0;i<8;i++)box(0.012,0.3,0.61,barkD,g,[-0.42+i*0.12,0.15,0],null,false);roof(1.06,0.7,0.16,m.woodD,g,0.29);ends(0.98,0.6,0.14,cedar,g,0.3);
      box(0.15,0.2,0.02,m.dark,g,[0,0.1,0.306],null,false);for(const s of [-1,1]){part(new THREE.TorusGeometry(0.07,0.018,8,20),m.red,g,[s*0.28,0.17,0.31]);part(ball(0.026),m.dark,g,[s*0.28,0.17,0.31]);}
      part(tube(0.055,0.06,0.72,14),m.woodD,g,[0.6,0.36,0.22]);for(const [y,c] of [[0.62,m.red],[0.42,m.teal],[0.22,white]])part(tube(0.066,0.066,0.07,14),c,g,[0.6,y,0.22],null,false);return g;}
  },
  ja:{
    hokkaido(){const g=grp();box(0.78,0.26,0.5,strawD,g,[0,0.13,0]);for(const y of [0.06,0.14,0.22])box(0.79,0.016,0.51,barkD,g,[0,y,0],null,false);
      for(let i=0;i<3;i++)hip(0.98-i*0.2,0.72-i*0.17,0.15,grass,g,0.25+i*0.1,0.7);box(0.42,0.05,0.07,barkD,g,[0,0.6,0]);box(0.15,0.2,0.02,m.dark,g,[0.18,0.1,0.256],null,false);box(0.26,0.2,0.3,strawD,g,[-0.5,0.1,0]);roof(0.3,0.42,0.14,grass,g,0.2,-0.5);return g;},
    tohoku(){const g=grp();box(0.96,0.2,0.36,plaster,g,[0,0.1,-0.1]);box(0.34,0.2,0.5,plaster,g,[0.3,0.1,0.24]);for(let i=0;i<5;i++)box(0.03,0.2,0.37,m.woodD,g,[-0.45+i*0.18,0.1,-0.1],null,false);
      roof(1.1,0.58,0.32,thatch,g,0.19,0,-0.1);ends(0.96,0.36,0.22,m.woodD,g,0.2,0,-0.1);part(gable(0.72,0.24,0.46,0),thatch,g,[0.3,0.19,0.16],[0,PI/2,0]);{const s=new THREE.Shape();s.moveTo(-0.17,0);s.lineTo(0.17,0);s.lineTo(0,0.19);s.closePath();part(new THREE.ShapeGeometry(s),m.woodD,g,[0.3,0.2,0.492]);}box(0.14,0.15,0.02,m.dark,g,[0.3,0.08,0.495],null,false);box(0.2,0.12,0.02,m.dark,g,[-0.18,0.1,0.086],null,false);box(0.9,0.04,0.06,barkD,g,[0,0.51,-0.1]);return g;},
    chubu(){const g=grp();box(0.66,0.2,0.5,m.woodD,g,[0,0.1,0]);box(0.67,0.07,0.51,plaster,g,[0,0.13,0],null,false);ends(0.66,0.52,0.56,m.wood,g,0.2);roof(0.84,0.74,0.68,thatch,g,0.17);box(0.84,0.045,0.07,barkD,g,[0,0.85,0]);
      for(const s of [-1,1])for(const [y,w] of [[0.3,0.26],[0.46,0.14]])box(0.01,0.08,w,white,g,[s*0.334,y,0],null,false);box(0.14,0.15,0.02,m.dark,g,[0,0.08,0.256],null,false);return g;},
    kinki(){const g=grp();box(0.72,0.46,0.5,m.wood,g,[0,0.23,0]);box(0.73,0.08,0.51,plaster,g,[0,0.42,0],null,false);for(let i=0;i<9;i++)if(i<4||i>5)box(0.022,0.17,0.02,m.dark,g,[-0.32+i*0.08,0.11,0.255],null,false);for(let i=0;i<9;i++)box(0.02,0.09,0.02,m.dark,g,[-0.3+i*0.075,0.35,0.255],null,false);
      box(0.12,0.18,0.015,m.blue,g,[0.04,0.11,0.262],null,false);box(0.82,0.03,0.17,slate,g,[0,0.24,0.31],[0.32,0,0]);roof(0.84,0.72,0.17,slate,g,0.45);ends(0.72,0.5,0.12,plaster,g,0.46);box(0.84,0.04,0.06,slate,g,[0,0.62,0]);return g;},
    kyushu(){const g=grp();for(const s of [-1,1]){box(0.34,0.11,0.07,stone,g,[s*0.34,0.055,0.42]);box(0.07,0.11,0.8,stone,g,[s*0.49,0.055,0.05]);}
      box(0.66,0.2,0.42,m.wood,g,[0,0.13,0]);for(const x of [-0.2,0,0.2])box(0.14,0.15,0.02,white,g,[x,0.12,0.213],null,false);hip(0.9,0.68,0.24,clayR,g,0.22,0.4);box(0.4,0.05,0.07,white,g,[0,0.46,0]);for(const x of [-0.24,0.24])part(ball(0.03),white,g,[x,0.46,0]);
      part(ball(0.05),lion,g,[0.1,0.46,0.18]);part(ell(0.045,0.06,0.045,10,8),lion,g,[0.1,0.4,0.16]);return g;}
  },
  ko:{
    seoul(){const g=grp();box(1,0.07,0.56,white,g,[0,0.035,0]);box(0.8,0.24,0.36,plaster,g,[0,0.19,0]);for(let i=0;i<5;i++)box(0.035,0.24,0.37,m.woodD,g,[-0.4+i*0.2,0.19,0],null,false);for(const x of [-0.3,-0.1,0.1,0.3])box(0.12,0.16,0.02,paper,g,[x,0.17,0.186],null,false);
      box(0.82,0.03,0.38,m.red,g,[0,0.3,0],null,false);part(gable(1.12,0.2,0.66,0.1),slate,g,[0,0.31,0]);box(0.8,0.05,0.06,m.dark,g,[0,0.52,0]);return g;},
    gangwon(){const g=grp();box(0.8,0.24,0.5,mud,g,[0,0.12,0]);for(const y of [0.04,0.13,0.22])box(0.82,0.045,0.52,cedar,g,[0,y,0],null,false);box(0.16,0.19,0.02,m.dark,g,[0.1,0.1,0.266],null,false);box(0.13,0.1,0.02,paper,g,[-0.2,0.13,0.266],null,false);
      ends(0.78,0.5,0.24,cedar,g,0.24);roof(1,0.72,0.3,barkD,g,0.22);for(const s of [-1,1])for(let r=0;r<3;r++)for(let i=0;i<6;i++)box(0.15,0.015,0.15,(i+r)%2?cedar:bark,g,[-0.41+i*0.165,0.285+r*0.088,s*(0.3-r*0.105)],[s*0.695,0,0]);for(const x of [-0.25,0.2])part(ball(0.04),stone,g,[x,0.4,0.22]);return g;},
    jeolla(){const g=grp();box(0.92,0.05,0.56,earth,g,[0,0.025,0]);box(0.76,0.22,0.4,mud,g,[0,0.16,0]);for(const x of [-0.38,-0.13,0.13,0.38])box(0.035,0.22,0.41,m.woodD,g,[x,0.16,0],null,false);for(const x of [-0.25,0.25])box(0.12,0.16,0.02,paper,g,[x,0.15,0.205],null,false);box(0.16,0.17,0.02,m.dark,g,[0,0.15,0.205],null,false);
      part(dome(0.56,0.27,0.38),straw,g,[0,0.25,0]);box(0.5,0.04,0.09,strawD,g,[0,0.515,0]);part(ball(0.045),white,g,[0.22,0.48,0.13]);part(ball(0.04),white,g,[-0.28,0.43,0.16]);return g;},
    gyeongsang(){const g=grp();box(1,0.05,0.84,stone,g,[0,0.025,0]);const w=wing(g,0.05,plaster,m.woodD,5,0.03);w(0.9,0,-0.31,0);w(0.5,-0.37,0,PI/2);w(0.5,0.37,0,PI/2);w(0.9,0,0.31,0);box(0.16,0.17,0.02,m.woodD,g,[0,0.135,0.42],null,false);return g;},
    jeju(){const g=grp();for(const [x,z] of [[-0.48,0.36],[-0.32,0.42],[-0.16,0.43],[0.16,0.43],[0.32,0.42],[0.48,0.36],[-0.55,0.2],[0.55,0.2],[-0.56,0.02],[0.56,0.02],[-0.55,-0.16],[0.55,-0.16]])part(new THREE.IcosahedronGeometry(0.095,0),stoneD,g,[x,0.07,z]);
      box(0.7,0.2,0.42,stoneD,g,[0,0.1,-0.04]);for(const [x,y] of [[-0.28,0.06],[-0.2,0.15],[0.22,0.06],[0.3,0.14]])box(0.1,0.06,0.02,stone,g,[x,y,0.172],null,false);box(0.14,0.17,0.02,m.wood,g,[0,0.09,0.175],null,false);
      const c=grp();c.position.set(0,0.19,-0.04);g.add(c);part(dome(0.46,0.2,0.32),straw,c);
      for(let i=-3;i<4;i++){const k=Math.sqrt(1-(i*0.125/0.47)**2);part(new THREE.TorusGeometry(1,0.02,6,24,PI).scale(0.325*k,0.208*k,0.5).rotateY(PI/2),barkD,c,[i*0.125,0,0]);}for(let i=-1;i<2;i++){const k=Math.sqrt(1-(i*0.15/0.33)**2);part(new THREE.TorusGeometry(1,0.02,6,24,PI).scale(0.465*k,0.208*k,0.5),barkD,c,[0,0,i*0.15]);}return g;}
  },
  zh:{
    beijing(){const g=grp();box(1,0.04,0.94,stone,g,[0,0.02,0]);const w=wing(g,0.04,M(0x9aa0a2),m.red,3,0.11);w(0.66,0,-0.34,0);w(0.42,-0.37,0,PI/2);w(0.42,0.37,0,PI/2);w(0.9,0,0.34,0);part(tube(0.02,0.025,0.24,8),m.woodD,g,[0,0.16,0]);part(ball(0.11),m.green,g,[0,0.36,0]);return g;},
    neimeng(){const g=grp();part(tube(0.42,0.42,0.28,32),plaster,g,[0,0.14,0]);part(lathe([[0.47,0],[0.3,0.15],[0.1,0.24],[0,0.25]],32),plaster,g,[0,0.27,0]);part(tube(0.09,0.1,0.05,18),m.red,g,[0,0.52,0]);part(tube(0.427,0.427,0.045,32),m.blue,g,[0,0.25,0],null,false);part(tube(0.427,0.427,0.02,32),m.blue,g,[0,0.04,0],null,false);
      for(let i=0;i<8;i++){const a=i/8*PI*2+0.39;box(0.07,0.07,0.012,m.blue,g,[Math.sin(a)*0.425,0.15,Math.cos(a)*0.425],[0,a,0.78],false);}box(0.17,0.23,0.03,m.red,g,[0,0.12,0.418]);box(0.12,0.18,0.035,m.gold,g,[0,0.11,0.42],null,false);return g;},
    shaanxi(){const g=grp();box(1.2,0.5,0.44,earth,g,[0,0.25,-0.06]);part(ell(0.62,0.16,0.24,22,12),earth,g,[0,0.48,-0.06]);part(ell(0.46,0.07,0.16,18,10),m.green,g,[0,0.6,-0.08]);
      for(const x of [-0.37,0,0.37]){box(0.25,0.2,0.02,mudD,g,[x,0.1,0.162],null,false);part(disc(0.125),mudD,g,[x,0.2,0.162],null,false);box(0.19,0.19,0.03,m.wood,g,[x,0.095,0.163],null,false);part(disc(0.095),paper,g,[x,0.2,0.17],null,false);box(0.085,0.17,0.035,m.red,g,[x,0.085,0.164],null,false);}
      for(const s of [-1,1])part(ball(0.035),m.red,g,[s*0.185,0.33,0.19]);return g;},
    fujian(){const g=grp();part(lathe([[0.5,0],[0.47,0.38]],40),M(0xd9b27a,two),g);part(lathe([[0.3,0],[0.3,0.38]],40),M(0x7a5233,two),g);part(lathe([[0.26,0.36],[0.4,0.47],[0.57,0.35]],40),slate,g);part(tube(0.3,0.3,0.03,30),stone,g,[0,0.015,0]);part(tube(0.1,0.1,0.1,16),plaster,g,[0,0.07,0]);part(new THREE.ConeGeometry(0.15,0.08,16),slate,g,[0,0.16,0]);
      for(let i=-4;i<5;i++)if(i)box(0.04,0.05,0.02,m.dark,g,[Math.sin(i*0.3)*0.482,0.27,Math.cos(i*0.3)*0.482],[0,i*0.3,0],false);box(0.14,0.2,0.02,m.dark,g,[0,0.1,0.495],null,false);box(0.16,0.04,0.022,m.red,g,[0,0.225,0.492],null,false);return g;},
    yunnan(){const g=grp();post(g,[-0.36,-0.12,0.12,0.36],[-0.2,0.2],0.24,bamboo);box(0.9,0.04,0.56,bamboo,g,[0,0.25,0]);box(0.66,0.2,0.36,bamboo,g,[-0.04,0.36,0]);for(let i=0;i<8;i++)box(0.012,0.2,0.365,strawD,g,[-0.34+i*0.086,0.36,0],null,false);box(0.13,0.17,0.02,m.dark,g,[0.1,0.35,0.183],null,false);
      hip(1.02,0.76,0.18,thatch,g,0.43,0.62);roof(0.66,0.48,0.2,thatch,g,0.6);ends(0.56,0.4,0.15,bamboo,g,0.6);for(let i=0;i<4;i++)box(0.16,0.02,0.07,m.wood,g,[0.3,0.03+i*0.06,0.5-i*0.055]);for(let i=0;i<9;i++)box(0.014,0.08,0.014,strawD,g,[-0.43+i*0.07,0.31,0.27]);return g;}
  },
  ar:{
    utara(){const g=grp();for(const x of [-0.5,-0.17,0.17,0.5])post(g,[x],[0.24],0.28);const n=12,p=[],ix=[];for(let i=0;i<=n;i++){const x=(i/n-0.5)*1.1,c=Math.cos(i/n*PI*6);p.push(x,0.04,-0.36,x,0.4+0.05*c,0,x,0.27+0.02*c,0.28);}
      for(let i=0;i<n;i++){const a=i*3,b=a+3;ix.push(a,a+1,b,b,a+1,b+1,a+1,a+2,b+1,b+1,a+2,b+2);}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(p,3));q.setIndex(ix);q.computeVertexNormals();part(q,tent,g);
      for(const s of [-1,1]){const t=new THREE.Shape();t.moveTo(-0.28,0);t.lineTo(0.36,0.02);t.lineTo(0,0.43);t.lineTo(-0.28,0.28);t.closePath();part(new THREE.ShapeGeometry(t),tent,g,[s*0.55,0,0],[0,PI/2,0]);}box(0.96,0.02,0.5,m.red,g,[0,0.012,0.12]);for(const x of [-0.25,0.25])box(0.05,0.022,0.5,m.gold,g,[x,0.013,0.12],null,false);
      for(const x of [-0.32,0.05,0.34])box(0.2,0.09,0.1,m.teal,g,[x,0.06,-0.05]);for(const s of [-1,1])box(0.36,0.012,0.012,hide,g,[s*0.68,0.13,0.3],[0,0,-s*0.75]);return g;},
    barat(){const g=grp();box(0.62,0.78,0.46,coral,g,[0,0.39,0]);box(0.66,0.05,0.5,white,g,[0,0.8,0]);for(let i=0;i<5;i++)box(0.07,0.07,0.06,white,g,[-0.28+i*0.14,0.85,0.2]);
      for(const x of [-0.18,0.18])for(const y of [0.34,0.6]){box(0.17,0.2,0.1,lattice,g,[x,y,0.27]);for(const s of [-1,1])box(0.19,0.025,0.12,m.woodD,g,[x,y+s*0.11,0.27]);for(let i=0;i<3;i++)box(0.012,0.18,0.102,m.woodD,g,[x-0.05+i*0.05,y,0.271],null,false);}
      box(0.15,0.19,0.02,m.woodD,g,[0,0.1,0.236],null,false);part(disc(0.075),m.woodD,g,[0,0.195,0.236],null,false);for(const y of [0.36,0.62])box(0.1,0.16,0.02,lattice,g,[0,y,0.233],null,false);return g;},
    tengah(){const g=grp();box(0.96,0.36,0.56,mud,g,[0,0.18,0]);box(0.3,0.66,0.3,mud,g,[-0.32,0.33,-0.1]);const tri=(x,y,z)=>part(new THREE.CircleGeometry(0.036,3),m.dark,g,[x,y,z],[0,0,PI/2],false);
      for(let i=0;i<6;i++)tri(-0.08+i*0.1,0.27,0.283);for(let i=0;i<3;i++)tri(-0.4+i*0.08,0.54,0.053);for(const [X,Y,Z,n,w] of [[0.15,0.36,0.25,6,0.6],[-0.32,0.66,0.02,3,0.24]])for(let i=0;i<n;i++)part(new THREE.ConeGeometry(0.05,0.1,4).rotateY(PI/4),white,g,[X-w/2+w*i/(n-1),Y+0.05,Z]);
      part(new THREE.ConeGeometry(0.05,0.1,4).rotateY(PI/4),white,g,[0.45,0.41,-0.25]);box(0.97,0.025,0.57,mudD,g,[0,0.215,0],null,false);box(0.17,0.24,0.02,m.wood,g,[0.12,0.12,0.283],null,false);for(const y of [0.07,0.17])box(0.17,0.018,0.025,m.red,g,[0.12,y,0.284],null,false);return g;},
    timur(){const g=grp();box(0.86,0.3,0.5,palm,g,[0,0.15,0]);for(let i=0;i<12;i++)box(0.018,0.3,0.51,strawD,g,[-0.41+i*0.075,0.15,0],null,false);for(const y of [0.08,0.22])box(0.87,0.018,0.515,barkD,g,[0,y,0],null,false);roof(1,0.66,0.24,grass,g,0.29);ends(0.86,0.5,0.18,palm,g,0.3);box(0.18,0.23,0.02,m.dark,g,[-0.1,0.12,0.258],null,false);
      const t=grp();t.position.set(0.58,0,0.2);g.add(t);part(tube(0.03,0.045,0.62,10),barkD,t,[0,0.31,0]);for(let i=0;i<7;i++){const f=grp();f.position.y=0.62;f.rotation.y=i/7*PI*2;t.add(f);part(ell(0.14,0.014,0.045,10,6),m.green,f,[0.12,-0.01,0],[0,0,-0.35]);}return g;},
    selatan(){const g=grp();for(let i=0;i<4;i++){const w=0.66-i*0.05,d=0.54-i*0.04;box(w,0.17,d,i%2?stoneD:stone,g,[0,0.085+i*0.18,0]);box(w+0.09,0.025,d+0.09,m.dark,g,[0,0.178+i*0.18,0]);}box(0.52,0.05,0.42,white,g,[0,0.745,0]);for(const x of [-0.22,0.22])for(const z of [-0.17,0.17])box(0.07,0.09,0.07,white,g,[x,0.8,z]);
      box(0.14,0.15,0.02,m.teal,g,[0,0.075,0.274],null,false);for(let i=1;i<4;i++)for(const s of [-1,1]){const z=(0.54-i*0.04)/2+0.004;box(0.1,0.1,0.012,white,g,[s*0.15,0.085+i*0.18,z],null,false);box(0.065,0.07,0.016,m.blue,g,[s*0.15,0.085+i*0.18,z+0.001],null,false);}return g;}
  }
};
// houses that are known by their gable are turned a little, because the camera looks down on the roofs
const PUTAR={en:{ne:-0.35,se:0.6,west:-0.45},ja:{tohoku:-0.35,chubu:0.95,kinki:-0.4},ko:{gangwon:0.4},zh:{yunnan:0.5},ar:{timur:-0.5,barat:-0.3,tengah:-0.2}};
for(const l of Object.keys(RUMAH)){NEGARA[l].model={};for(const [id,make] of Object.entries(RUMAH[l]))NEGARA[l].model[id]=()=>{const g=grp(),h=make();h.rotation.y=(PUTAR[l]||{})[id]||0;g.add(h);return g;};}
})();
