const APP_DATA = {
  duas: [
    {cat:"Morgen", icon:"☀️", title:"Morgen-Adhkar", ar:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ", de:"Wir sind in den Morgen eingetreten und die Herrschaft gehört Allah.", tr:"Sabaha girdik, mülk Allah’ındır."},
    {cat:"Abend", icon:"🌙", title:"Abend-Adhkar", ar:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ", de:"Wir sind in den Abend eingetreten und die Herrschaft gehört Allah.", tr:"Akşama girdik, mülk Allah’ındır."},
    {cat:"Schutz", icon:"🛡️", title:"Ayat al-Kursi", ar:"اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ", de:"Allah, es gibt keinen Gott außer Ihm, dem Lebendigen.", tr:"Allah, O’ndan başka ilah yoktur, Hayy ve Kayyum’dur."},
    {cat:"Schlaf", icon:"✨", title:"Vor dem Schlafen", ar:"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا", de:"In Deinem Namen, o Allah, sterbe und lebe ich.", tr:"Allah’ım, Senin adınla ölür ve dirilirim."},
    {cat:"Essen", icon:"🍽️", title:"Vor dem Essen", ar:"بِسْمِ اللَّهِ", de:"Im Namen Allahs.", tr:"Allah’ın adıyla."},
    {cat:"Reise", icon:"🧳", title:"Reise-Dua", ar:"سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا", de:"Preis sei Dem, der uns dies dienstbar gemacht hat.", tr:"Bunu bizim hizmetimize veren Allah’ı tesbih ederiz."}
  ],
  hadiths: [
    {de:"Der Beste unter euch ist, wer den Qur’an lernt und lehrt.", tr:"Sizin en hayırlınız Kur’an’ı öğrenen ve öğretendir.", ar:"خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ", src:"Bukhari"},
    {de:"Ein Lächeln für deinen Bruder ist Sadaqa.", tr:"Kardeşine tebessüm etmen sadakadır.", ar:"تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ صَدَقَةٌ", src:"Tirmidhi"},
    {de:"Allah ist schön und liebt Schönheit.", tr:"Allah güzeldir, güzelliği sever.", ar:"إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ", src:"Muslim"}
  ],
  sampleAyat: [
    {n:1, ar:"بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", de:"Im Namen Allahs, des Allerbarmers, des Barmherzigen.", tr:"Rahmân ve Rahîm olan Allah’ın adıyla."},
    {n:2, ar:"الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", de:"Alles Lob gebührt Allah, dem Herrn der Welten.", tr:"Hamd, âlemlerin Rabbi Allah’a mahsustur."},
    {n:3, ar:"الرَّحْمَٰنِ الرَّحِيمِ", de:"Dem Allerbarmer, dem Barmherzigen.", tr:"Rahmân ve Rahîm olana."}
  ]
};
const ARABIC_ALPHABET = [
  {ar:"ا", name:"Alif", latin:"ā / a", de:"wie langes A", tr:"uzun A"},
  {ar:"ب", name:"Ba", latin:"b", de:"wie B", tr:"B sesi"},
  {ar:"ت", name:"Ta", latin:"t", de:"wie T", tr:"T sesi"},
  {ar:"ث", name:"Tha", latin:"th", de:"wie engl. think", tr:"peltek S"},
  {ar:"ج", name:"Jim", latin:"j / dsch", de:"wie Dsch", tr:"C sesi"},
  {ar:"ح", name:"Ha", latin:"ḥ", de:"starkes H aus Kehle", tr:"boğazdan H"},
  {ar:"خ", name:"Kha", latin:"kh", de:"wie Bach-ch", tr:"hırıltılı H"},
  {ar:"د", name:"Dal", latin:"d", de:"wie D", tr:"D sesi"},
  {ar:"ذ", name:"Dhal", latin:"dh", de:"engl. this", tr:"peltek Z"},
  {ar:"ر", name:"Ra", latin:"r", de:"gerolltes R", tr:"R sesi"},
  {ar:"ز", name:"Zay", latin:"z", de:"stimmhaftes S", tr:"Z sesi"},
  {ar:"س", name:"Sin", latin:"s", de:"scharfes S", tr:"S sesi"},
  {ar:"ش", name:"Shin", latin:"sh / sch", de:"Sch", tr:"Ş sesi"},
  {ar:"ص", name:"Sad", latin:"ṣ", de:"starkes S", tr:"kalın S"},
  {ar:"ض", name:"Dad", latin:"ḍ", de:"starkes D", tr:"kalın D"},
  {ar:"ط", name:"Ta", latin:"ṭ", de:"starkes T", tr:"kalın T"},
  {ar:"ظ", name:"Dha", latin:"ẓ", de:"starkes Dh/Z", tr:"kalın Z"},
  {ar:"ع", name:"Ayn", latin:"ʿ", de:"Kehl-Laut", tr:"boğaz sesi"},
  {ar:"غ", name:"Ghayn", latin:"gh", de:"Rachen-R", tr:"ğ/gh"},
  {ar:"ف", name:"Fa", latin:"f", de:"wie F", tr:"F sesi"},
  {ar:"ق", name:"Qaf", latin:"q", de:"tiefes K", tr:"kalın K"},
  {ar:"ك", name:"Kaf", latin:"k", de:"wie K", tr:"K sesi"},
  {ar:"ل", name:"Lam", latin:"l", de:"wie L", tr:"L sesi"},
  {ar:"م", name:"Mim", latin:"m", de:"wie M", tr:"M sesi"},
  {ar:"ن", name:"Nun", latin:"n", de:"wie N", tr:"N sesi"},
  {ar:"ه", name:"Ha", latin:"h", de:"weiches H", tr:"H sesi"},
  {ar:"و", name:"Waw", latin:"w / ū", de:"W oder langes U", tr:"V/U"},
  {ar:"ي", name:"Ya", latin:"y / ī", de:"J oder langes I", tr:"Y/İ"}
];

const DIYANET_ZURICH_TIMES = {
  "2026-05-25": {date:"25 Mayıs 2026 Pazartesi", hijri:"8 Zilhicce 1447", Fajr:"03:44", Sunrise:"05:32", Dhuhr:"13:28", Asr:"17:37", Maghrib:"21:14", Isha:"22:57"},
  "2026-05-26": {date:"26 Mayıs 2026 Salı", hijri:"9 Zilhicce 1447", Fajr:"03:44", Sunrise:"05:31", Dhuhr:"13:28", Asr:"17:37", Maghrib:"21:15", Isha:"22:57"},
  "2026-05-27": {date:"27 Mayıs 2026 Çarşamba", hijri:"10 Zilhicce 1447", Fajr:"03:43", Sunrise:"05:30", Dhuhr:"13:28", Asr:"17:37", Maghrib:"21:16", Isha:"22:58"},
  "2026-05-28": {date:"28 Mayıs 2026 Perşembe", hijri:"11 Zilhicce 1447", Fajr:"03:43", Sunrise:"05:29", Dhuhr:"13:28", Asr:"17:38", Maghrib:"21:17", Isha:"22:58"},
  "2026-05-29": {date:"29 Mayıs 2026 Cuma", hijri:"12 Zilhicce 1447", Fajr:"03:43", Sunrise:"05:28", Dhuhr:"13:28", Asr:"17:38", Maghrib:"21:18", Isha:"22:59"},
  "2026-05-30": {date:"30 Mayıs 2026 Cumartesi", hijri:"13 Zilhicce 1447", Fajr:"03:42", Sunrise:"05:28", Dhuhr:"13:28", Asr:"17:39", Maghrib:"21:19", Isha:"22:59"},
  "2026-05-31": {date:"31 Mayıs 2026 Pazar", hijri:"14 Zilhicce 1447", Fajr:"03:42", Sunrise:"05:27", Dhuhr:"13:29", Asr:"17:39", Maghrib:"21:20", Isha:"23:00"},
  "2026-06-01": {date:"01 Haziran 2026 Pazartesi", hijri:"15 Zilhicce 1447", Fajr:"03:41", Sunrise:"05:26", Dhuhr:"13:29", Asr:"17:39", Maghrib:"21:21", Isha:"23:00"},
  "2026-06-02": {date:"02 Haziran 2026 Salı", hijri:"16 Zilhicce 1447", Fajr:"03:41", Sunrise:"05:26", Dhuhr:"13:29", Asr:"17:40", Maghrib:"21:22", Isha:"23:01"},
  "2026-06-03": {date:"03 Haziran 2026 Çarşamba", hijri:"17 Zilhicce 1447", Fajr:"03:40", Sunrise:"05:25", Dhuhr:"13:29", Asr:"17:40", Maghrib:"21:23", Isha:"23:01"},
  "2026-06-04": {date:"04 Haziran 2026 Perşembe", hijri:"18 Zilhicce 1447", Fajr:"03:40", Sunrise:"05:25", Dhuhr:"13:29", Asr:"17:41", Maghrib:"21:24", Isha:"23:02"},
  "2026-06-05": {date:"05 Haziran 2026 Cuma", hijri:"19 Zilhicce 1447", Fajr:"03:40", Sunrise:"05:24", Dhuhr:"13:29", Asr:"17:41", Maghrib:"21:25", Isha:"23:02"},
  "2026-06-06": {date:"06 Haziran 2026 Cumartesi", hijri:"20 Zilhicce 1447", Fajr:"03:39", Sunrise:"05:24", Dhuhr:"13:29", Asr:"17:41", Maghrib:"21:25", Isha:"23:03"},
  "2026-06-07": {date:"07 Haziran 2026 Pazar", hijri:"21 Zilhicce 1447", Fajr:"03:39", Sunrise:"05:23", Dhuhr:"13:30", Asr:"17:42", Maghrib:"21:26", Isha:"23:03"},
  "2026-06-08": {date:"08 Haziran 2026 Pazartesi", hijri:"22 Zilhicce 1447", Fajr:"03:38", Sunrise:"05:23", Dhuhr:"13:30", Asr:"17:42", Maghrib:"21:27", Isha:"23:04"},
  "2026-06-09": {date:"09 Haziran 2026 Salı", hijri:"23 Zilhicce 1447", Fajr:"03:38", Sunrise:"05:23", Dhuhr:"13:30", Asr:"17:42", Maghrib:"21:28", Isha:"23:04"},
  "2026-06-10": {date:"10 Haziran 2026 Çarşamba", hijri:"24 Zilhicce 1447", Fajr:"03:37", Sunrise:"05:22", Dhuhr:"13:30", Asr:"17:43", Maghrib:"21:28", Isha:"23:05"},
  "2026-06-11": {date:"11 Haziran 2026 Perşembe", hijri:"25 Zilhicce 1447", Fajr:"03:37", Sunrise:"05:22", Dhuhr:"13:30", Asr:"17:43", Maghrib:"21:29", Isha:"23:05"},
  "2026-06-12": {date:"12 Haziran 2026 Cuma", hijri:"26 Zilhicce 1447", Fajr:"03:36", Sunrise:"05:22", Dhuhr:"13:31", Asr:"17:43", Maghrib:"21:29", Isha:"23:06"},
  "2026-06-13": {date:"13 Haziran 2026 Cumartesi", hijri:"27 Zilhicce 1447", Fajr:"03:36", Sunrise:"05:22", Dhuhr:"13:31", Asr:"17:44", Maghrib:"21:30", Isha:"23:06"},
  "2026-06-14": {date:"14 Haziran 2026 Pazar", hijri:"28 Zilhicce 1447", Fajr:"03:36", Sunrise:"05:22", Dhuhr:"13:31", Asr:"17:44", Maghrib:"21:31", Isha:"23:07"},
  "2026-06-15": {date:"15 Haziran 2026 Pazartesi", hijri:"29 Zilhicce 1447", Fajr:"03:35", Sunrise:"05:22", Dhuhr:"13:31", Asr:"17:44", Maghrib:"21:31", Isha:"23:07"},
  "2026-06-16": {date:"16 Haziran 2026 Salı", hijri:"1 Muharrem 1448", Fajr:"03:35", Sunrise:"05:21", Dhuhr:"13:31", Asr:"17:45", Maghrib:"21:32", Isha:"23:08"},
  "2026-06-17": {date:"17 Haziran 2026 Çarşamba", hijri:"2 Muharrem 1448", Fajr:"03:34", Sunrise:"05:22", Dhuhr:"13:32", Asr:"17:45", Maghrib:"21:32", Isha:"23:08"},
  "2026-06-18": {date:"18 Haziran 2026 Perşembe", hijri:"3 Muharrem 1448", Fajr:"03:34", Sunrise:"05:22", Dhuhr:"13:32", Asr:"17:45", Maghrib:"21:32", Isha:"23:09"},
  "2026-06-19": {date:"19 Haziran 2026 Cuma", hijri:"4 Muharrem 1448", Fajr:"03:33", Sunrise:"05:22", Dhuhr:"13:32", Asr:"17:45", Maghrib:"21:33", Isha:"23:09"},
  "2026-06-20": {date:"20 Haziran 2026 Cumartesi", hijri:"5 Muharrem 1448", Fajr:"03:33", Sunrise:"05:22", Dhuhr:"13:32", Asr:"17:46", Maghrib:"21:33", Isha:"23:10"},
  "2026-06-21": {date:"21 Haziran 2026 Pazar", hijri:"6 Muharrem 1448", Fajr:"03:33", Sunrise:"05:22", Dhuhr:"13:33", Asr:"17:46", Maghrib:"21:33", Isha:"23:10"},
  "2026-06-22": {date:"22 Haziran 2026 Pazartesi", hijri:"7 Muharrem 1448", Fajr:"03:33", Sunrise:"05:22", Dhuhr:"13:33", Asr:"17:46", Maghrib:"21:33", Isha:"23:10"},
  "2026-06-23": {date:"23 Haziran 2026 Salı", hijri:"8 Muharrem 1448", Fajr:"03:33", Sunrise:"05:22", Dhuhr:"13:33", Asr:"17:46", Maghrib:"21:34", Isha:"23:10"},
  "2026-06-24": {date:"24 Haziran 2026 Çarşamba", hijri:"9 Muharrem 1448", Fajr:"03:34", Sunrise:"05:23", Dhuhr:"13:33", Asr:"17:46", Maghrib:"21:34", Isha:"23:09"}
};
