"use strict";
/* Quiz App — 72 hand-written questions, streaks, lifelines, daily challenge.
   Everything runs locally; scores live in localStorage on this device only. */

var CATS = [
 {id:"gk", icon:"🌍", name:"General Knowledge", blurb:"World, words and things everyone half-knows."},
 {id:"tech", icon:"💻", name:"Tech & Coding", blurb:"Internet, code and the gadgets in your pocket."},
 {id:"cinema", icon:"🎬", name:"Bollywood & Cinema", blurb:"Films, stars and iconic dialogues."},
 {id:"sports", icon:"🏏", name:"Sports", blurb:"Cricket first, but not cricket only."},
 {id:"science", icon:"🔬", name:"Science", blurb:"Space, body, elements and everyday physics."},
 {id:"india", icon:"🪔", name:"India", blurb:"History, geography and desi facts."},
 {id:"mixed", icon:"🎲", name:"Mixed Bag", blurb:"A little of everything. Expect surprises."}
];

/* [question, [options], correctIndex, difficulty, explanation, hint] */
var BANK = {
gk:[
["Which is the largest ocean on Earth?",["Atlantic","Indian","Pacific","Arctic"],2,"easy","The Pacific covers about a third of Earth's surface — bigger than all land combined.","It borders Asia and the Americas."],
["How many sides does a hexagon have?",["Five","Six","Seven","Eight"],1,"easy","Hexa is Greek for six — think honeycomb cells.","A stop sign has two more."],
["Which country gifted the Statue of Liberty to the USA?",["England","Spain","France","Italy"],2,"easy","France gifted it in 1886 for America's centenary of independence.","Its designer also built a famous tower in Paris."],
["What is the smallest prime number?",["0","1","2","3"],2,"medium","2 is the only even prime; 1 is not counted as prime by definition.","It is even."],
["Which language has the most native speakers worldwide?",["English","Hindi","Spanish","Mandarin Chinese"],3,"medium","Mandarin has roughly 900 million native speakers, ahead of Spanish and English.","Think of the world's most populous region."],
["The Great Wall is located in which country?",["Japan","China","Mongolia","Korea"],1,"easy","China's Great Wall stretches over 21,000 km including all its branches.","It was built to keep northern invaders out."],
["Which planet is known as the Red Planet?",["Venus","Jupiter","Mars","Mercury"],2,"easy","Iron oxide — rust — on its surface gives Mars its red colour.","Named after the Roman god of war."],
["How many minutes are there in two and a half hours?",["120","140","150","180"],2,"easy","2.5 × 60 = 150 minutes.","60 minutes make one hour."],
["Which instrument measures earthquakes?",["Barometer","Seismograph","Thermometer","Altimeter"],1,"medium","A seismograph records ground shaking; the Richter scale rates its size.","Seismo comes from the Greek for shaking."],
["Who painted the Mona Lisa?",["Van Gogh","Picasso","Leonardo da Vinci","Rembrandt"],2,"easy","Leonardo painted her in the early 1500s; she now lives in the Louvre, Paris.","He also sketched flying machines."],
["Which is the longest river in the world?",["Amazon","Nile","Yangtze","Mississippi"],1,"medium","The Nile runs about 6,650 km through north-east Africa — slightly longer than the Amazon.","It flows through Egypt."],
["What does 'www' stand for in a web address?",["World Web Window","World Wide Web","Web World Wide","Wide World Web"],1,"easy","Tim Berners-Lee coined World Wide Web in 1989 at CERN.","Three words, all starting with W."]
],
tech:[
["What does 'CPU' stand for?",["Central Processing Unit","Computer Personal Unit","Central Program Utility","Core Processing Utility"],0,"easy","The CPU is the chip that executes instructions — the brain of the computer.","C is for Central."],
["Which company created the Android operating system originally?",["Google","Android Inc.","Samsung","Microsoft"],1,"hard","Android Inc. founded it in 2003; Google bought the company in 2005.","Google acquired it, not founded it."],
["In programming, what does 'HTML' stand for?",["HyperText Markup Language","HighText Machine Language","Hyperlink Text Mode Language","Home Tool Markup Language"],0,"easy","HTML structures web pages with markup tags like headings and links.","M is for Markup."],
["Which symbol starts a comment in JavaScript on a single line?",["#","//","<!--","**"],1,"medium","// comments out the rest of the line in JavaScript (and C, Java, Go).","It is two of the same slash."],
["How many bits are in one byte?",["4","8","16","32"],1,"easy","A byte is 8 bits, enough for values 0–255.","Two nibbles make one."],
["Who is known as the inventor of the World Wide Web?",["Bill Gates","Steve Jobs","Tim Berners-Lee","Elon Musk"],2,"easy","Tim Berners-Lee proposed the web in 1989 while at CERN.","A British scientist at CERN."],
["What does 'RAM' stand for?",["Rapid Access Memory","Random Access Memory","Read And Modify","Remote Access Machine"],1,"medium","RAM is the fast, temporary memory your apps use while running.","R is for Random."],
["Which of these is NOT a programming language?",["Python","Java","HTML","Rust"],2,"medium","HTML is a markup language — it describes structure, it does not run logic.","One of these only marks up text."],
["What year was the first iPhone released?",["2005","2007","2009","2010"],1,"medium","Steve Jobs unveiled it in January 2007; it launched that June.","Two years before the iPhone 3GS era ended."],
["In a URL, what does 'https' add over 'http'?",["Speed","Encryption","Images","Search"],1,"easy","The S is Secure — traffic is encrypted with TLS so others cannot read it.","S stands for Secure."],
["Which data structure works on LIFO — last in, first out?",["Queue","Stack","Array","Tree"],1,"hard","A stack pops the most recently pushed item first, like a pile of plates.","Think of stacked plates."],
["What does 'AI' stand for?",["Automated Internet","Artificial Intelligence","Advanced Interface","Algorithmic Input"],1,"easy","Artificial Intelligence — systems that learn patterns from data.","A is for Artificial."]
],
cinema:[
["Who played the role of Rancho in '3 Idiots'?",["Ranbir Kapoor","Aamir Khan","Shah Rukh Khan","Salman Khan"],1,"easy","Aamir Khan played Ranchoddas 'Rancho' Shamaldas Chanchad.","He also starred in Lagaan."],
["Which film features the dialogue 'Mere paas maa hai'?",["Sholay","Deewaar","Zanjeer","Don"],1,"medium","Shashi Kapoor's famous line to Amitabh Bachchan in the 1975 classic Deewaar.","A 1975 Amitabh–Shashi film."],
["Who directed 'Lagaan'?",["Ashutosh Gowariker","Karan Johar","Sanjay Leela Bhansali","Rajkumar Hirani"],0,"medium","Ashutosh Gowariker directed Lagaan (2001), which was Oscar-nominated.","He also directed Jodhaa Akbar."],
["Which was India's first full-length feature film?",["Alam Ara","Raja Harishchandra","Mother India","Mughal-e-Azam"],1,"hard","Dadasaheb Phalke's Raja Harishchandra (1913) is India's first feature film.","Made in 1913 by Dadasaheb Phalke."],
["In 'Sholay', what is Gabbar Singh's famous question?",["Kitne aadmi the?","Kaun hai woh?","Kya hua?","Kab aayega?"],0,"easy","'Kitne aadmi the?' — Amjad Khan's Gabbar asking about the failed ambush.","He asks about a number of men."],
["Who sang 'Kal Ho Naa Ho' title track?",["Sonu Nigam","Arijit Singh","Udit Narayan","Kumar Sanu"],0,"medium","Sonu Nigam's rendition won him the National Film Award for Best Playback Singer.","He also sang 'Abhi Mujh Mein Kahin'."],
["Which actor is known as the 'King of Bollywood'?",["Aamir Khan","Salman Khan","Shah Rukh Khan","Akshay Kumar"],2,"easy","Shah Rukh Khan — King Khan — reigns with DDLJ, Kuch Kuch Hota Hai and Pathaan.","His initials are SRK."],
["'DDLJ' — Dilwale Dulhania Le Jayenge — released in which year?",["1990","1995","2000","1988"],1,"medium","DDLJ released in 1995 and ran for decades at Mumbai's Maratha Mandir.","The year of Rangeela too."],
["Who played Munna Bhai in 'Munna Bhai M.B.B.S.'?",["Anil Kapoor","Sanjay Dutt","Govinda","Suniel Shetty"],1,"easy","Sanjay Dutt played Murli Prasad Sharma, the lovable goon-turned-doctor.","Circuit was his sidekick."],
["Which Indian film won the Oscar for Best Original Song with 'Naatu Naatu'?",["RRR","Dangal","Baahubali 2","KGF"],0,"easy","'Naatu Naatu' from S. S. Rajamouli's RRR won at the 2023 Oscars.","A Telugu blockbuster by Rajamouli."],
["Who is the music composer duo behind 'Tum Hi Ho' (Aashiqui 2)?",["Mithoon","A. R. Rahman","Pritam","Vishal–Shekhar"],0,"hard","Mithoon composed 'Tum Hi Ho', sung by Arijit Singh.","Not Rahman, not Pritam."],
["In 'Andaz Apna Apna', Amar and Prem are played by?",["Aamir & Salman","Shah Rukh & Saif","Akshay & Suniel","Govinda & Chunky"],0,"medium","Aamir Khan (Amar) and Salman Khan (Prem) in the 1994 cult comedy.","Two Khans, one cult classic."]
],
sports:[
["How many players from one cricket team are on the field at once?",["9","10","11","12"],2,"easy","Eleven players per side in cricket — the Playing XI.","One more than football's outfield ten."],
["In which year did India win its first Cricket World Cup?",["1975","1983","1996","2011"],1,"easy","Kapil Dev's team beat the West Indies at Lord's in 1983.","Kapil Dev lifted the trophy."],
["How often are the Summer Olympic Games held?",["Every 2 years","Every 3 years","Every 4 years","Every 5 years"],2,"easy","Summer Olympics run on a four-year cycle, offset from the Winter Games.","Same cycle as the FIFA World Cup."],
["Which country has won the most FIFA World Cups?",["Germany","Argentina","Brazil","Italy"],2,"medium","Brazil has five World Cup titles — more than any other nation.","Pele's country."],
["In tennis, what is a score of zero called?",["Nil","Love","Duck","Ace"],1,"medium","Zero is 'love' in tennis, possibly from the French l'oeuf — the egg.","It is also a feeling."],
["Who holds the record for most international centuries in cricket?",["Ricky Ponting","Sachin Tendulkar","Virat Kohli","Jacques Kallis"],1,"medium","Sachin Tendulkar scored 100 international centuries — 51 in Tests, 49 in ODIs.","The Master Blaster, 100 hundreds."],
["How long is a marathon, approximately?",["26 km","32 km","42 km","50 km"],2,"medium","A marathon is 42.195 km, standardised after the 1908 London Olympics.","Just over 42 kilometres."],
["Which sport uses a shuttlecock?",["Squash","Badminton","Table tennis","Volleyball"],1,"easy","Badminton players rally a feathered shuttlecock over the net.","P. V. Sindhu's sport."],
["In football, how many players does each team field?",["9","10","11","12"],2,"easy","Eleven per side, including the goalkeeper.","Same number as cricket."],
["Neeraj Chopra won Olympic gold for India in which event?",["Shot put","Javelin throw","Long jump","Discus"],1,"easy","Neeraj Chopra's 87.58 m javelin throw won gold at Tokyo 2020.","He throws a spear."],
["What does 'LBW' stand for in cricket?",["Leg Before Wicket","Long Ball Wide","Leg Break Wicket","Last Ball Win"],0,"easy","Leg Before Wicket — the ball would have hit the stumps but for the pad.","L is for Leg."],
["Which chess piece moves in an L-shape?",["Bishop","Rook","Knight","Queen"],2,"medium","The knight jumps two squares one way and one to the side — the only piece that leaps.","It is shaped like a horse."]
],
science:[
["What is the chemical symbol for water?",["CO2","H2O","O2","NaCl"],1,"easy","Two hydrogen atoms and one oxygen — H2O.","H for hydrogen."],
["Which organ pumps blood through the human body?",["Liver","Brain","Heart","Lung"],2,"easy","The heart beats about 100,000 times a day, pumping blood everywhere.","It beats in your chest."],
["What gas do plants absorb for photosynthesis?",["Oxygen","Nitrogen","Carbon dioxide","Helium"],2,"easy","Plants take in CO2 and release oxygen as a by-product.","The gas we exhale."],
["Which is the closest star to Earth?",["Proxima Centauri","The Sun","Sirius","Polaris"],1,"easy","The Sun is about 150 million km away; the next star is 4.2 light-years off.","It rises every morning."],
["How many bones are in the adult human body?",["106","206","306","406"],1,"medium","Adults have 206 bones; babies start with around 300 that fuse over time.","Just over two hundred."],
["What force keeps us on the ground?",["Magnetism","Friction","Gravity","Inertia"],2,"easy","Gravity pulls mass toward mass — Earth's pull keeps your feet planted.","Newton and the apple."],
["Which part of the atom carries a negative charge?",["Proton","Neutron","Electron","Nucleus"],2,"medium","Electrons orbit the nucleus and carry negative charge; protons are positive.","E for electron, and for the charge sign."],
["At what temperature does water boil at sea level?",["90°C","100°C","110°C","120°C"],1,"easy","100°C (212°F) at standard atmospheric pressure.","A round hundred."],
["Which vitamin does sunlight help your body make?",["Vitamin A","Vitamin B12","Vitamin C","Vitamin D"],3,"medium","UVB rays trigger vitamin D production in the skin.","D for daylight."],
["What is the powerhouse of the cell?",["Nucleus","Ribosome","Mitochondria","Golgi body"],2,"medium","Mitochondria produce ATP, the cell's energy currency.","Every biology textbook's favourite line."],
["Which planet has the largest ring system?",["Jupiter","Saturn","Uranus","Neptune"],1,"easy","Saturn's rings span 280,000 km yet are only about 10 metres thick in places.","Famous for its rings."],
["What is the speed of light in vacuum, roughly?",["300 km/s","3,000 km/s","300,000 km/s","3,000,000 km/s"],2,"hard","Light travels about 299,792 km every second — fast enough to circle Earth 7.5 times.","Three lakh kilometres per second."]
],
india:[
["Which is the capital of India?",["Mumbai","Kolkata","New Delhi","Chennai"],2,"easy","New Delhi, designed by Edwin Lutyens, became capital in 1911 (shifted from Kolkata).","It hosts Parliament House."],
["Who was the first Prime Minister of India?",["Sardar Patel","Jawaharlal Nehru","Lal Bahadur Shastri","Indira Gandhi"],1,"easy","Jawaharlal Nehru served from 1947 until his death in 1964.","He wrote letters to his daughter Indira."],
["The Taj Mahal is located in which city?",["Jaipur","Lucknow","Agra","Delhi"],2,"easy","Shah Jahan built the Taj Mahal in Agra, on the banks of the Yamuna.","On the Yamuna's banks."],
["Which is the longest river flowing through India?",["Yamuna","Godavari","Ganga","Brahmaputra"],2,"medium","The Ganga flows about 2,525 km from Gangotri to the Bay of Bengal.","It is also the holiest."],
["In which year did India gain independence?",["1942","1945","1947","1950"],2,"easy","15 August 1947 — India became independent from British rule.","15 August is the clue."],
["Which state is known as 'God's Own Country'?",["Goa","Kerala","Assam","Himachal Pradesh"],1,"easy","Kerala's backwaters and greenery earned it the tagline God's Own Country.","Backwaters and houseboats."],
["Who wrote the Indian national anthem 'Jana Gana Mana'?",["Bankim Chandra","Rabindranath Tagore","Sarojini Naidu","Subramania Bharati"],1,"medium","Rabindranath Tagore composed it in 1911; adopted as anthem in 1950.","He also wrote Bangladesh's anthem."],
["Which is the largest state in India by area?",["Madhya Pradesh","Maharashtra","Rajasthan","Uttar Pradesh"],2,"medium","Rajasthan covers about 342,000 sq km — the biggest state by area.","The Thar desert state."],
["The festival of Pongal is celebrated mainly in which state?",["Kerala","Tamil Nadu","Punjab","Odisha"],1,"easy","Pongal is Tamil Nadu's four-day harvest festival in mid-January.","A harvest festival in January."],
["Who is known as the 'Missile Man of India'?",["Vikram Sarabhai","A. P. J. Abdul Kalam","Homi Bhabha","Satish Dhawan"],1,"easy","Dr A. P. J. Abdul Kalam led India's missile programme and later became President.","He later became President."],
["Which Indian city is known as the 'Silicon Valley of India'?",["Hyderabad","Pune","Bengaluru","Gurugram"],2,"easy","Bengaluru hosts India's biggest tech ecosystem and startup scene.","Garden city turned tech city."],
["How many Union Territories does India have currently?",["6","7","8","9"],2,"hard","Eight UTs since J&K and Ladakh were reorganised in 2019 (Dadra & Nagar Haveli merged with Daman & Diu in 2020).","Delhi and Puducherry are two of them."]
]
};

var $ = function(id){ return document.getElementById(id); };
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function load(k, d){ try{ var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } }
function save(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
function shuffle(a){ a = a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i];a[i]=a[j];a[j]=t; } return a; }

/* ---------- theme & sound ---------- */
var dark = load("qa_dark", false), soundOn = load("qa_sound", true);
function applyTheme(){ document.body.classList.toggle("dark", dark); $("themeBtn").textContent = dark ? "☀️" : "🌙"; $("themeBtn").setAttribute("aria-pressed", dark); }
$("themeBtn").addEventListener("click", function(){ dark = !dark; save("qa_dark", dark); applyTheme(); });
function applySound(){ $("soundBtn").textContent = soundOn ? "🔊" : "🔇"; $("soundBtn").setAttribute("aria-pressed", soundOn); }
$("soundBtn").addEventListener("click", function(){ soundOn = !soundOn; save("qa_sound", soundOn); applySound(); if(soundOn) beep(660,.08); });
var AC = null;
function beep(freq, dur, type){
  if(!soundOn) return;
  try{
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    var o = AC.createOscillator(), g = AC.createGain();
    o.type = type || "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(.12, AC.currentTime);
    g.gain.exponentialRampToValueAtTime(.001, AC.currentTime + dur);
    o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + dur);
  }catch(e){}
}

/* ---------- home ---------- */
var settings = { count: 10, diff: "mixed" };
function segWire(id, attr, fn){
  $(id).addEventListener("click", function(e){
    var b = e.target.closest("button"); if(!b) return;
    this.querySelectorAll("button").forEach(function(x){ x.classList.remove("on"); });
    b.classList.add("on"); fn(b.getAttribute(attr)); beep(520,.05);
  });
}
segWire("countSeg","data-n",function(v){ settings.count = +v; });
segWire("diffSeg","data-d",function(v){ settings.diff = v; });

function catBest(id){ var b = load("qa_catbest", {}); return b[id]; }
function renderHome(){
  var best = load("qa_best", null);
  $("bestScore").textContent = best === null ? "—" : best;
  var played = load("qa_played", 0);
  $("playedCount").setAttribute("data-count", played);
  var grid = $("catGrid"); grid.innerHTML = "";
  CATS.forEach(function(c, i){
    var n = c.id === "mixed" ? 72 : BANK[c.id].length;
    var b = catBest(c.id);
    var btn = document.createElement("button");
    btn.className = "cat reveal"; btn.setAttribute("role","listitem");
    btn.style.transitionDelay = (i*60)+"ms";
    btn.innerHTML = '<span class="cat-icon" aria-hidden="true">'+c.icon+'</span><h3>'+c.name+'</h3><p>'+c.blurb+'</p>'+
      '<div class="cat-best">'+n+' questions'+(b!==undefined ? ' · best '+b : '')+'</div>';
    btn.addEventListener("click", function(){ startGame(c.id, settings.count, settings.diff, false); });
    grid.appendChild(btn);
  });
  /* daily state */
  var today = new Date().toDateString();
  var done = load("qa_daily", null);
  if(done && done.date === today){
    $("dailyText").textContent = "Done for today — you scored "+done.score+" points ("+done.correct+"/"+done.total+"). Come back tomorrow, or replay for practice.";
    $("dailyBtn").textContent = "Replay (practice) →";
  } else {
    $("dailyText").textContent = "Same 10 questions for everyone today. One shot at glory.";
    $("dailyBtn").textContent = "Play today →";
  }
  /* history */
  var hist = load("qa_history", []);
  $("historyBox").hidden = hist.length === 0;
  var ul = $("historyList"); ul.innerHTML = "";
  hist.slice(0,6).forEach(function(h){
    var li = document.createElement("li");
    li.innerHTML = '<span>'+h.icon+' <b>'+h.cat+'</b> <span class="h-when">'+h.when+'</span></span><span class="h-score">'+h.correct+'/'+h.total+' · '+h.score+' pts</span>';
    ul.appendChild(li);
  });
  revealAll(); countUps();
}
$("clearHistory").addEventListener("click", function(){ save("qa_history", []); renderHome(); });
$("dailyBtn").addEventListener("click", function(){ startGame("mixed", 10, "mixed", true); });
$("brandHome").addEventListener("click", function(e){ e.preventDefault(); show("home"); });

function revealAll(){
  document.querySelectorAll(".reveal:not(.in)").forEach(function(el, i){
    if(reduced){ el.classList.add("in"); return; }
    setTimeout(function(){ el.classList.add("in"); }, 60 + i*70);
  });
}
function countUps(){
  document.querySelectorAll("[data-count]").forEach(function(el){
    var target = +el.getAttribute("data-count") || 0;
    if(reduced || target === 0){ el.textContent = target; return; }
    var start = null;
    function step(ts){ if(!start) start = ts; var p = Math.min((ts-start)/900,1);
      el.textContent = Math.round(target * (1 - Math.pow(1-p,3)));
      if(p<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  });
}

/* ---------- game ---------- */
var G = null, timerInt = null;
var TIME_PER_Q = 15;
function pickQuestions(catId, count, diff, daily){
  var pool = [];
  var ids = catId === "mixed" ? Object.keys(BANK) : [catId];
  ids.forEach(function(id){ BANK[id].forEach(function(q){ pool.push(q); }); });
  if(diff !== "mixed" && !daily){
    var want = diff === "easy" ? ["easy","medium","hard"] : ["hard","medium","easy"];
    pool = want.reduce(function(acc, d){
      return acc.concat(shuffle(pool.filter(function(q){ return q[3] === d; })));
    }, []);
    return pool.slice(0, Math.min(count, pool.length));
  }
  if(daily){
    var seedStr = new Date().toDateString(), seed = 0;
    for(var i=0;i<seedStr.length;i++) seed = (seed*31 + seedStr.charCodeAt(i)) >>> 0;
    var rnd = function(){ seed = (seed*1103515245 + 12345) >>> 0; return seed/4294967296; };
    pool = pool.slice();
    for(var j=pool.length-1;j>0;j--){ var k = Math.floor(rnd()*(j+1)); var t=pool[j]; pool[j]=pool[k]; pool[k]=t; }
  } else pool = shuffle(pool);
  return pool.slice(0, Math.min(count, pool.length));
}
function show(name){
  ["home","quiz","result"].forEach(function(s){ $(s+"Screen").hidden = s !== name; });
  window.scrollTo({top:0, behavior: reduced ? "auto" : "smooth"});
}
function startGame(catId, count, diff, daily){
  var cat = CATS.filter(function(c){ return c.id === catId; })[0];
  G = { cat: cat, daily: daily, qs: pickQuestions(catId, count, diff, daily),
        idx: 0, score: 0, streak: 0, bestStreak: 0, correct: 0,
        answers: [], lifelines: {fifty:true, hint:true, skip:true},
        answered: false, timeLeft: TIME_PER_Q, times: [], qStart: 0 };
  $("quizCat").textContent = (daily ? "☀️ Daily · " : cat.icon+" ") + (daily ? "Today's 10" : cat.name);
  show("quiz"); renderQuestion();
}
function renderQuestion(){
  var q = G.qs[G.idx];
  G.answered = false; G.timeLeft = TIME_PER_Q; G.qStart = Date.now();
  $("qCounter").textContent = "Question "+(G.idx+1)+" of "+G.qs.length;
  $("scoreNow").textContent = G.score;
  $("progressFill").style.width = (G.idx / G.qs.length * 100) + "%";
  var d = $("qDiff"); d.textContent = q[3]; d.className = "q-diff " + q[3];
  $("qText").textContent = q[0];
  $("explain").hidden = true; $("nextBtn").hidden = true; $("hintLine").hidden = true;
  updateStreak(); updateLifelines();
  /* shuffle options, remember correct */
  var order = shuffle([0,1,2,3]);
  G.order = order; G.correctPos = order.indexOf(q[2]);
  var box = $("options"); box.innerHTML = "";
  order.forEach(function(origIdx, pos){
    var b = document.createElement("button");
    b.className = "opt"; b.dataset.pos = pos;
    b.innerHTML = '<span class="key">'+"ABCD"[pos]+'</span><span></span>';
    b.querySelector("span:last-child").textContent = q[1][origIdx];
    b.addEventListener("click", function(){ answer(pos); });
    box.appendChild(b);
  });
  var card = $("qCard"); card.classList.remove("enter"); void card.offsetWidth; card.classList.add("enter");
  startTimer();
}
function updateStreak(){
  $("streakBox").hidden = G.streak < 2;
  $("streakNow").textContent = G.streak;
}
function updateLifelines(){
  $("fiftyBtn").disabled = !G.lifelines.fifty || G.answered;
  $("hintBtn").disabled = !G.lifelines.hint || G.answered;
  $("skipBtn").disabled = !G.lifelines.skip || G.answered;
}
function startTimer(){
  clearInterval(timerInt); paintTimer();
  timerInt = setInterval(function(){
    G.timeLeft--;
    if(G.timeLeft <= 3 && G.timeLeft > 0) beep(880,.06,"square");
    paintTimer();
    if(G.timeLeft <= 0){ clearInterval(timerInt); timeUp(); }
  }, 1000);
}
function paintTimer(){
  var t = $("timerBox"); t.textContent = Math.max(G.timeLeft,0);
  t.classList.toggle("low", G.timeLeft <= 5);
  var f = $("timerFill");
  f.style.width = (Math.max(G.timeLeft,0) / TIME_PER_Q * 100) + "%";
  f.classList.toggle("low", G.timeLeft <= 5);
}
function lockOptions(pickedPos){
  document.querySelectorAll(".opt").forEach(function(b){
    var pos = +b.dataset.pos; b.disabled = true;
    if(pos === G.correctPos) b.classList.add("correct");
    else if(pos === pickedPos) b.classList.add("wrong");
    else b.classList.add("faded");
  });
}
function finishQuestion(pickedPos, skipped){
  var q = G.qs[G.idx];
  var secs = Math.min((Date.now() - G.qStart)/1000, TIME_PER_Q);
  G.times.push(secs);
  var isRight = pickedPos === G.correctPos;
  var gained = 0;
  if(isRight){
    G.correct++; G.streak++; G.bestStreak = Math.max(G.bestStreak, G.streak);
    var base = q[3] === "hard" ? 200 : q[3] === "medium" ? 150 : 100;
    gained = base + Math.round(G.timeLeft / TIME_PER_Q * 50) + Math.min(G.streak-1,5)*10;
    G.score += gained; beep(660,.1); setTimeout(function(){ beep(990,.14); }, 90);
  } else {
    G.streak = 0; beep(220,.18,"triangle");
  }
  G.answers.push({ q: q, picked: pickedPos === null ? null : q[1][G.order[pickedPos]],
                   right: q[1][q[2]], isRight: isRight, skipped: !!skipped, gained: gained });
  $("scoreNow").textContent = G.score;
  $("progressFill").style.width = ((G.idx+1) / G.qs.length * 100) + "%";
  updateStreak();
  var ex = $("explain");
  ex.innerHTML = "<b>"+(skipped ? "Skipped. " : pickedPos === null ? "Time up! " : isRight ? "Correct! +"+gained+" pts. " : "Not quite. ")+"</b>";
  ex.appendChild(document.createTextNode(q[4]));
  ex.hidden = false;
  var nb = $("nextBtn");
  nb.textContent = G.idx === G.qs.length - 1 ? "See my result →" : "Next question →";
  nb.hidden = false; nb.focus({preventScroll:true});
  updateLifelines();
}
function answer(pos){
  if(G.answered) return; G.answered = true; clearInterval(timerInt);
  lockOptions(pos); finishQuestion(pos, false);
}
function timeUp(){
  if(G.answered) return; G.answered = true;
  lockOptions(null); finishQuestion(null, false);
}
$("nextBtn").addEventListener("click", function(){
  beep(520,.05);
  if(G.idx === G.qs.length - 1) endGame();
  else { G.idx++; renderQuestion(); }
});
$("quitBtn").addEventListener("click", function(){
  clearInterval(timerInt); G = null; renderHome(); show("home");
});
/* lifelines */
$("fiftyBtn").addEventListener("click", function(){
  if(!G || G.answered || !G.lifelines.fifty) return;
  G.lifelines.fifty = false; beep(740,.08);
  var wrong = shuffle([0,1,2,3].filter(function(p){ return p !== G.correctPos; })).slice(0,2);
  document.querySelectorAll(".opt").forEach(function(b){
    if(wrong.indexOf(+b.dataset.pos) > -1){ b.classList.add("gone"); b.disabled = true; }
  });
  updateLifelines();
});
$("hintBtn").addEventListener("click", function(){
  if(!G || G.answered || !G.lifelines.hint) return;
  G.lifelines.hint = false; beep(740,.08);
  var h = $("hintLine"); h.textContent = "💡 " + G.qs[G.idx][5]; h.hidden = false;
  updateLifelines();
});
$("skipBtn").addEventListener("click", function(){
  if(!G || G.answered || !G.lifelines.skip) return;
  G.lifelines.skip = false; G.answered = true; clearInterval(timerInt);
  lockOptions(null); finishQuestion(null, true);
});
document.addEventListener("keydown", function(e){
  if($("quizScreen").hidden || !G) return;
  if(G.answered){ if(e.key === "Enter"){ e.preventDefault(); $("nextBtn").click(); } return; }
  var map = {"1":0,"2":1,"3":2,"4":3,"a":0,"b":1,"c":2,"d":3,"A":0,"B":1,"C":2,"D":3};
  if(e.key in map){
    var btn = document.querySelector('.opt[data-pos="'+map[e.key]+'"]');
    if(btn && !btn.disabled) answer(map[e.key]);
  }
});

/* ---------- result ---------- */
function endGame(){
  clearInterval(timerInt);
  var total = G.qs.length, pct = Math.round(G.correct/total*100);
  var avg = G.times.reduce(function(a,b){return a+b;},0) / Math.max(G.times.length,1);
  /* persist */
  var best = load("qa_best", null);
  if(best === null || G.score > best){ best = G.score; save("qa_best", best); }
  var cb = load("qa_catbest", {});
  if(cb[G.cat.id] === undefined || G.score > cb[G.cat.id]){ cb[G.cat.id] = G.score; save("qa_catbest", cb); }
  save("qa_played", load("qa_played",0) + 1);
  var hist = load("qa_history", []);
  hist.unshift({ cat: G.daily ? "Daily challenge" : G.cat.name, icon: G.daily ? "☀️" : G.cat.icon,
                 correct: G.correct, total: total, score: G.score,
                 when: new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short"}) });
  save("qa_history", hist.slice(0,20));
  if(G.daily) save("qa_daily", { date: new Date().toDateString(), score: G.score, correct: G.correct, total: total });
  /* paint */
  show("result");
  $("resultFrac").textContent = G.correct + "/" + total + " correct";
  $("rScore").textContent = G.score;
  $("rStreak").textContent = G.bestStreak + " 🔥";
  $("rTime").textContent = avg.toFixed(1) + "s";
  $("rBest").textContent = best;
  var title, sub;
  if(pct === 100){ title = "Perfect score! 🏆"; sub = "Flawless. Screenshot this — nobody will believe you otherwise."; }
  else if(pct >= 80){ title = "Sharp mind! 🎯"; sub = "That is genuinely impressive. Hard mode is calling your name."; }
  else if(pct >= 60){ title = "Well played! 👏"; sub = "Solid round. Check the review below — those few misses are free marks next time."; }
  else if(pct >= 40){ title = "Getting warmed up 🌱"; sub = "Every expert started somewhere. The explanations below are where the real learning is."; }
  else { title = "Tough round 😅"; sub = "The questions won this time. Read the review, then take your revenge."; }
  $("resultTitle").textContent = title; $("resultSub").textContent = sub;
  $("shareNote").textContent = "";
  /* ring + pct count-up */
  var ring = $("ringFg");
  ring.style.stroke = pct >= 60 ? "var(--green)" : pct >= 40 ? "var(--amber)" : "var(--coral)";
  ring.style.strokeDashoffset = 377;
  requestAnimationFrame(function(){ requestAnimationFrame(function(){
    ring.style.strokeDashoffset = 377 * (1 - pct/100);
  });});
  var start = null;
  function step(ts){ if(!start) start = ts; var p = Math.min((ts-start)/1100,1);
    $("resultPct").textContent = Math.round(pct * (1-Math.pow(1-p,3))) + "%";
    if(p<1) requestAnimationFrame(step); }
  if(reduced) $("resultPct").textContent = pct + "%"; else requestAnimationFrame(step);
  /* review */
  var rl = $("reviewList"); rl.innerHTML = "";
  G.answers.forEach(function(a, i){
    var div = document.createElement("div");
    div.className = "review-item" + (a.isRight ? "" : " miss");
    var your = a.skipped ? "Skipped" : a.picked === null ? "No answer (time up)" : a.picked;
    div.innerHTML = "<h3>"+(i+1)+". </h3><p>Your answer: <span class='"+(a.isRight?"ok":"no")+"'></span>"+
      (a.isRight ? " · +"+a.gained+" pts" : "<br>Correct answer: <span class='ok'></span>")+
      "<br></p>";
    div.querySelector("h3").appendChild(document.createTextNode(a.q[0]));
    div.querySelector("p span").textContent = your;
    if(!a.isRight) div.querySelectorAll("p span")[1].textContent = a.right;
    div.querySelector("p").appendChild(document.createTextNode(a.q[4]));
    rl.appendChild(div);
  });
  if(pct >= 70 && !reduced) confetti();
  beep(523,.12); setTimeout(function(){beep(659,.12);},120); setTimeout(function(){beep(784,.2);},240);
}
$("againBtn").addEventListener("click", function(){
  if(G) startGame(G.cat.id, G.qs.length, settings.diff, G.daily);
});
$("homeBtn").addEventListener("click", function(){ renderHome(); show("home"); });
$("shareBtn").addEventListener("click", function(){
  if(!G) return;
  var text = "🧠 Quiz App: I scored "+G.correct+"/"+G.qs.length+" ("+G.score+" pts) in "+
    (G.daily ? "today's Daily Challenge" : G.cat.name)+". Best streak "+G.bestStreak+" 🔥 — can you beat it? https://siddhesh3586.github.io/quiz-app/";
  function done(){ $("shareNote").textContent = "Copied! Paste it anywhere to challenge a friend."; }
  if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
  else fallback();
  function fallback(){
    var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta);
    ta.select(); try{ document.execCommand("copy"); done(); }catch(e){ $("shareNote").textContent = text; }
    ta.remove();
  }
});

/* ---------- confetti ---------- */
function confetti(){
  var cv = $("confetti"), ctx = cv.getContext("2d");
  cv.width = innerWidth; cv.height = innerHeight;
  var colors = ["#f2b33d","#2e9e6b","#e4573d","#14524e","#faf5ea"];
  var parts = [];
  for(var i=0;i<130;i++) parts.push({ x:Math.random()*cv.width, y:-20-Math.random()*cv.height*.4,
    w:6+Math.random()*7, h:8+Math.random()*8, vy:2.2+Math.random()*3, vx:-1.4+Math.random()*2.8,
    rot:Math.random()*Math.PI, vr:-.12+Math.random()*.24, c:colors[i%colors.length] });
  var t0 = performance.now();
  (function frame(t){
    ctx.clearRect(0,0,cv.width,cv.height);
    parts.forEach(function(p){
      p.y += p.vy; p.x += p.vx; p.rot += p.vr;
      ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot);
      ctx.fillStyle = p.c; ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h); ctx.restore();
    });
    if(t - t0 < 3200) requestAnimationFrame(frame);
    else ctx.clearRect(0,0,cv.width,cv.height);
  })(t0);
}

applyTheme(); applySound(); renderHome();
