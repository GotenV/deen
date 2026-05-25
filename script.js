let timings = {};
let tasbih = Number(localStorage.getItem("tasbih") || 0);
let activeDhikr = localStorage.getItem("dhikr") || "Subhanallah";
let currentSurah = null;
let surahs = [];

const $ = (id) => document.getElementById(id);

document.addEventListener("DOMContentLoaded", () => {
  localStorage.removeItem("prayerTimes");
  $("tasbihCount").textContent = tasbih;
  $("dhikrName").textContent = activeDhikr;
  $("dateText").textContent = new Date().toLocaleDateString("de-CH", {weekday:"short", day:"2-digit", month:"short"});
  loadPrayerTimes();
  loadSurahs();
  renderDuas();
  renderHadiths();
  renderAlphabet();
  registerServiceWorker();
  $("surahSearch").addEventListener("input", e => renderSurahs(e.target.value));
});

function openTab(tab){
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav").forEach(n => n.classList.remove("active"));
  $(tab).classList.add("active");
  const nav = document.querySelector(`.nav[data-tab="${tab}"]`);
  if(nav) nav.classList.add("active");
}

async function loadPrayerTimes(){
  $("locationText").textContent = `Zürich · Diyanet`;
  $("prayerList").innerHTML = "<p class='muted' style='padding:14px'>Diyanet Gebetszeiten werden geladen…</p>";

  // GitHub Pages/Safari blocks many external pages through CORS.
  // Therefore this app uses the built-in Diyanet Zürich table only.
  // This prevents old wrong values from ever showing.
  const todayKey = new Date().toISOString().slice(0,10);
  const localDay = DIYANET_ZURICH_TIMES[todayKey] || DIYANET_ZURICH_TIMES["2026-05-25"];

  timings = {
    Fajr: localDay.Fajr,
    Sunrise: localDay.Sunrise,
    Dhuhr: localDay.Dhuhr,
    Asr: localDay.Asr,
    Maghrib: localDay.Maghrib,
    Isha: localDay.Isha
  };

  window.diyanetInfo = {
    source:"Diyanet Zürich",
    date:localDay.date,
    hijri:localDay.hijri,
    qibla:"124",
    bayram:"27 Mayıs 2026 Çarşamba",
    bayramPrayer:"06:17"
  };

  renderPrayerTimes();
}

function renderPrayerTimes(){
  const names = [
    ["Fajr","Fajr","Sabah","الفجر"],
    ["Sunrise","Sonnenaufgang","Güneş","الشروق"],
    ["Dhuhr","Dhuhr","Öğle","الظهر"],
    ["Asr","Asr","İkindi","العصر"],
    ["Maghrib","Maghrib","Akşam","المغرب"],
    ["Isha","Isha","Yatsı","العشاء"]
  ];
  const next = getNextPrayer(names);
  $("nextPrayerName").textContent = next.label;
  $("nextPrayerTime").textContent = next.time;
  $("suhoorTime").textContent = timings.Fajr || "--:--";
  $("iftarTime").textContent = timings.Maghrib || "--:--";
  $("prayerList").innerHTML = names.map(row=>{
    const [key,de,tr,ar] = row;
    const active = key === next.key ? "active" : "";
    return `<div class="prayer-row ${active}">
      <strong>${de}<br><small>${tr} · ${ar}</small></strong>
      <span>${(timings[key]||"--:--").slice(0,5)}</span>
    </div>`
  }).join("");
  updateCountdown(next);
}

function getNextPrayer(names){
  const now = new Date();
  for(const [key,de] of names){
    if(!timings[key]) continue;
    const [h,m] = timings[key].slice(0,5).split(":").map(Number);
    const t = new Date(); t.setHours(h,m,0,0);
    if(t > now) return {key,label:de,time:timings[key].slice(0,5),date:t};
  }
  const [h,m] = (timings.Fajr||"05:42").slice(0,5).split(":").map(Number);
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate()+1); tomorrow.setHours(h,m,0,0);
  return {key:"Fajr",label:"Fajr",time:(timings.Fajr||"05:42").slice(0,5),date:tomorrow};
}

function updateCountdown(next){
  const diff = Math.max(0, next.date - new Date());
  const h = Math.floor(diff/3600000);
  const m = Math.floor((diff%3600000)/60000);
  $("countdown").textContent = h ? `in ${h}h ${m}m` : `in ${m}m`;
  setTimeout(()=> timings.Fajr && renderPrayerTimes(), 60000);
}

async function loadSurahs(){
  try{
    const res = await fetch("https://api.alquran.cloud/v1/surah");
    const json = await res.json();
    surahs = json.data.map(s => ({number:s.number, name:s.englishName, ar:s.name, ayahs:s.numberOfAyahs}));
  }catch(e){
    surahs = [
      {number:1,name:"Al-Fatiha",ar:"الفاتحة",ayahs:7},
      {number:2,name:"Al-Baqara",ar:"البقرة",ayahs:286},
      {number:18,name:"Al-Kahf",ar:"الكهف",ayahs:110},
      {number:36,name:"Yasin",ar:"يس",ayahs:83},
      {number:67,name:"Al-Mulk",ar:"الملك",ayahs:30},
      {number:112,name:"Al-Ikhlas",ar:"الإخلاص",ayahs:4}
    ];
  }
  renderSurahs("");
}

function renderSurahs(query=""){
  const q = query.toLowerCase();
  $("surahList").innerHTML = surahs.filter(s => s.name.toLowerCase().includes(q) || s.ar.includes(query) || String(s.number).includes(q)).map(s => `
    <button class="surah-row" onclick="openSurah(${s.number}, '${s.name.replaceAll("'","")}')">
      <div><b>${s.number}. ${s.name}</b><br><small class="muted">${s.ayahs} Ayat</small></div>
      <div class="arabic" style="font-size:24px">${s.ar}</div>
    </button>
  `).join("");
}

async function openSurah(number, name){
  currentSurah = {number,name};
  $("readerTitle").textContent = name;
  $("reader").classList.add("open");
  $("ayahList").innerHTML = "<p class='muted'>Lade Ayat…</p>";
  try{
    const [arRes,deRes,trRes] = await Promise.all([
      fetch(`https://api.alquran.cloud/v1/surah/${number}/quran-uthmani`),
      fetch(`https://api.alquran.cloud/v1/surah/${number}/de.aburida`),
      fetch(`https://api.alquran.cloud/v1/surah/${number}/tr.diyanet`)
    ]);
    const ar = (await arRes.json()).data.ayahs;
    const de = (await deRes.json()).data.ayahs;
    const tr = (await trRes.json()).data.ayahs;
    $("ayahList").innerHTML = ar.map((a,i)=> ayahHtml(i+1, a.text, de[i]?.text || "", tr[i]?.text || "")).join("");
  }catch(e){
    $("ayahList").innerHTML = APP_DATA.sampleAyat.map(a=>ayahHtml(a.n,a.ar,a.de,a.tr)).join("");
  }
}


function transliterateArabic(input){
  const map = {
    "ا":"a","أ":"a","إ":"i","آ":"ā","ٱ":"a","ب":"b","ت":"t","ث":"th","ج":"j","ح":"ḥ","خ":"kh",
    "د":"d","ذ":"dh","ر":"r","ز":"z","س":"s","ش":"sh","ص":"ṣ","ض":"ḍ","ط":"ṭ","ظ":"ẓ",
    "ع":"ʿ","غ":"gh","ف":"f","ق":"q","ك":"k","ل":"l","م":"m","ن":"n","ه":"h","ة":"h",
    "و":"w","ؤ":"u","ي":"y","ى":"ā","ئ":"i","ء":"ʾ",
    "َ":"a","ِ":"i","ُ":"u","ً":"an","ٍ":"in","ٌ":"un","ْ":"","ّ":"","ٰ":"ā","ٓ":"","ـ":"",
    "ۢ":"","ۭ":"","ۚ":"","ۖ":"","ۗ":"","ۙ":"","ۘ":"","ۛ":"","ۜ":"","۝":""
  };
  return [...input].map(ch => map[ch] !== undefined ? map[ch] : (/[\s0-9،؛؟.]/.test(ch) ? ch : "")).join("")
    .replace(/aa/g,"ā")
    .replace(/ii/g,"ī")
    .replace(/uu/g,"ū")
    .replace(/\s+/g," ")
    .trim();
}

function ayahHtml(n, ar, de, tr){
  const latin = transliterateArabic(ar);
  return `<article class="ayah">
    <p class="ar">${ar} <span class="pill">${n}</span></p>
    <p class="latin">${latin}</p>
    <p class="de">${de}</p>
    <p class="tr">${tr}</p>
  </article>`;
}
function closeReader(){ $("reader").classList.remove("open"); }
function playSurah(){
  if(!currentSurah) return;
  const audio = new Audio(`https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${currentSurah.number}.mp3`);
  audio.play();
}

function renderDuas(){
  const cats = [...new Map(APP_DATA.duas.map(d=>[d.cat,d])).values()];
  $("duaCategories").innerHTML = cats.map(d=>`<button class="card dhikr-btn" onclick="filterDuas('${d.cat}')">${d.icon}<br><b>${d.cat}</b><br><small>${d.title}</small></button>`).join("");
  filterDuas("Morgen");
}
function filterDuas(cat){
  $("duaList").innerHTML = APP_DATA.duas.filter(d=>d.cat===cat || cat==="all").map(d=>`
    <article class="dua-row"><div><b>${d.icon} ${d.title}</b><p class="arabic" style="font-size:22px">${d.ar}</p><small>${d.de}</small><br><small class="muted">${d.tr}</small></div></article>
  `).join("");
}

function renderHadiths(){
  $("hadithList").innerHTML = APP_DATA.hadiths.map(h=>`
    <article class="hadith-row"><div><p class="arabic" style="font-size:22px">${h.ar}</p><b>${h.de}</b><br><small class="muted">${h.tr}</small><br><span class="pill">${h.src}</span></div></article>
  `).join("");
}

function addTasbih(){
  tasbih++;
  localStorage.setItem("tasbih", tasbih);
  $("tasbihCount").textContent = tasbih;
  if(navigator.vibrate) navigator.vibrate(18);
}
function resetTasbih(){ tasbih=0; localStorage.setItem("tasbih",0); $("tasbihCount").textContent=0; }
function setDhikr(name){ activeDhikr=name; localStorage.setItem("dhikr",name); $("dhikrName").textContent=name; resetTasbih(); }

function getQibla(){
  if(!navigator.geolocation){ $("qiblaInfo").textContent = "Standort nicht verfügbar"; return; }
  navigator.geolocation.getCurrentPosition(pos=>{
    const lat = pos.coords.latitude * Math.PI/180;
    const lon = pos.coords.longitude * Math.PI/180;
    const makkahLat = 21.4225 * Math.PI/180;
    const makkahLon = 39.8262 * Math.PI/180;
    const dLon = makkahLon - lon;
    const y = Math.sin(dLon);
    const x = Math.cos(lat)*Math.tan(makkahLat) - Math.sin(lat)*Math.cos(dLon);
    let brng = Math.atan2(y,x) * 180/Math.PI;
    brng = (brng + 360) % 360;
    $("qiblaDegree").textContent = `${Math.round(brng)}°`;
    $("qiblaInfo").textContent = `Qibla: ${Math.round(brng)}°`;
    $("needle").style.transform = `translateX(-50%) rotate(${brng}deg)`;
  },()=> $("qiblaInfo").textContent = "Standort wurde abgelehnt");
}

function setLanguage(lang){
  localStorage.setItem("lang",lang);
  document.documentElement.lang = lang;
  if(lang === "ar") document.body.style.direction = "rtl";
  else document.body.style.direction = "ltr";
}


function renderAlphabet(){
  const grid = $("alphabetGrid");
  if(!grid || typeof ARABIC_ALPHABET === "undefined") return;
  grid.innerHTML = ARABIC_ALPHABET.map(l => `
    <article class="letter-card">
      <div class="letter">${l.ar}</div>
      <b>${l.name} · ${l.latin}</b>
      <small>DE: ${l.de}</small>
      <small>TR: ${l.tr}</small>
    </article>
  `).join("");
}

function registerServiceWorker(){
  if("serviceWorker" in navigator){
    navigator.serviceWorker.register("sw.js").catch(()=>{});
  }
}
