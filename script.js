
const lessons = [
  {title:"Greetings & Introductions",icon:"👋",words:[["Hola","Hello"],["Buenos días","Good morning"],["Buenas tardes","Good afternoon"],["Buenas noches","Good evening / good night"],["¿Cómo te llamas?","What is your name?"],["Me llamo…","My name is…"],["Mucho gusto","Nice to meet you"],["Adiós","Goodbye"]]},
  {title:"The Verb SER",icon:"📘",words:[["Yo soy","I am"],["Tú eres","You are (informal)"],["Él es","He is"],["Ella es","She is"],["Usted es","You are (formal)"],["Nosotros somos","We are"],["Vosotros sois","You all are (Spain)"],["Ellos son","They are"]]},
  {title:"The Verb TENER",icon:"🟣",words:[["Yo tengo","I have"],["Tú tienes","You have"],["Él / ella tiene","He / she has"],["Usted tiene","You have (formal)"],["Nosotros tenemos","We have"],["Vosotros tenéis","You all have (Spain)"],["Ellos tienen","They have"],["Tengo … años","I am … years old"]]},
  {title:"Where Are You From?",icon:"🌎",words:[["¿De dónde eres?","Where are you from? (informal)"],["¿De dónde es usted?","Where are you from? (formal)"],["Soy de…","I am from…"],["Soy de Estados Unidos","I am from the United States"],["¿De dónde son?","Where are they from?"],["Somos de…","We are from…"]]},
  {title:"How Are You?",icon:"😊",words:[["¿Cómo estás?","How are you? (informal)"],["¿Cómo está usted?","How are you? (formal)"],["Estoy bien","I am well"],["Estoy muy bien","I am very well"],["Estoy mal","I am not well"],["Más o menos","So-so"],["¿Y tú?","And you?"],["Gracias","Thank you"]]},
  {title:"Spanish Conversation",icon:"💬",words:[["Hola, ¿cómo estás?","Hi, how are you?"],["Estoy bien, gracias","I am well, thank you"],["¿De dónde eres?","Where are you from?"],["Soy de Maryland","I am from Maryland"],["¿Cuántos años tienes?","How old are you?"],["Tengo quince años","I am fifteen years old"],["Mucho gusto","Nice to meet you"],["Igualmente","Likewise"]]}
];
let state={done:[],points:0,quizCorrect:0,card:0,shown:false};
try { state={...state,...JSON.parse(localStorage.getItem('lingcoDosProgress')||'{}')}; } catch(e) {}
const allwords=lessons.flatMap((l,li)=>l.words.map(w=>({es:w[0],en:w[1],lesson:li})));
function save(){try{localStorage.setItem('lingcoDosProgress',JSON.stringify({done:state.done,points:state.points,quizCorrect:state.quizCorrect}));}catch(e){}updateprogress();}
function go(id){document.querySelectorAll('.section').forEach(s=>s.classList.toggle('active',s.id===id));document.querySelectorAll('[data-page],[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.page===id||b.dataset.tab===id));document.body.classList.toggle('wg-quiz-mode',id==='quiz');if(id==='quiz'){startWgQuiz();startWgMusic();}else stopWgMusic();if(id==='cards')rendercard();if(id==='progress')updateprogress();window.scrollTo({top:0,behavior:'smooth'});}
function lessoncard(l,i){return `<button class="lesson" onclick="openlesson(${i})"><span class="thumb">${l.icon}</span><span><h3>${l.title}</h3><span class="tag">${state.done.includes(i)?'Completed':'Beginner'}</span></span><b>›</b></button>`;}
function buildlessons(){document.getElementById('popular').innerHTML=lessons.slice(0,3).map(lessoncard).join('');document.getElementById('alllessons').innerHTML=lessons.map(lessoncard).join('');}
function openlesson(i){const l=lessons[i],v=document.getElementById('lessonview');v.style.display='block';v.innerHTML=`<div class="sectionhead"><h2>${l.icon} ${l.title}</h2><button class="secondary" onclick="document.getElementById('lessonview').style.display='none'">Close</button></div><p class="muted">Read each word and its meaning. Say the Spanish aloud.</p>${l.words.map(w=>`<div class="phrase"><b>${w[0]}</b><span>${w[1]}</span></div>`).join('')}<div class="btnrow"><button class="primary" onclick="completeLesson(${i})">${state.done.includes(i)?'Lesson completed ✓':'Mark lesson complete'}</button><button class="secondary" onclick="go('cards')">Practice flashcards</button></div>`;v.scrollIntoView({behavior:'smooth',block:'start'});}
function completeLesson(i){if(!state.done.includes(i)){state.done.push(i);state.points+=20;save();buildlessons();}openlesson(i);}
function rendercard(){const w=allwords[state.card%allwords.length];document.getElementById('cardcount').textContent=`Card ${state.card%allwords.length+1} of ${allwords.length}`;document.getElementById('cardword').textContent=w.es;document.getElementById('cardmeaning').textContent=state.shown?w.en:'Tap reveal to see the English meaning.';}
function reveal(){state.shown=true;rendercard();}function nextcard(){state.card=(state.card+1)%allwords.length;state.shown=false;rendercard();}
function updateprogress(){const pct=Math.round(state.done.length/lessons.length*100);['dashbar','pbar'].forEach(id=>document.getElementById(id).style.width=pct+'%');document.getElementById('dashpct').textContent=pct+'% Complete';document.getElementById('ppercent').textContent=pct+'%';document.getElementById('completed').textContent=state.done.length;document.getElementById('points').textContent=state.points;document.getElementById('ppoints').textContent=state.points;document.getElementById('pquiz').textContent=state.quizCorrect;}
function resetprogress(){if(confirm('Reset all Lingco Mas learning progress?')){state.done=[];state.points=0;state.quizCorrect=0;save();buildlessons();}}
const wgSpanishQuestions=[
{html:'What does the greeting <span class="kw-mint">Hola</span> mean?',options:['Hello','Goodbye','Please','Thank you'],correct:0},
{html:'What does <span class="kw-mint">Buenos días</span> mean?',options:['Good morning','Good night','Good afternoon','See you later'],correct:0},
{html:'How do you ask <span class="kw-mint">How are you?</span> informally?',options:['¿Cómo estás?','¿Cómo te llamas?','¿De dónde eres?','¿Cuántos años tienes?'],correct:0},
{html:'How do you say <span class="kw-mint">My name is…</span>?',options:['Me llamo…','Soy de…','Tengo…','Estoy bien'],correct:0},
{html:'What does <span class="kw-mint">Mucho gusto</span> mean?',options:['Nice to meet you','Good night','Where are you from?','I am well'],correct:0},
{html:'Which form of <span class="kw-mint">SER</span> goes with <span class="kw-mint">yo</span>?',options:['soy','eres','es','son'],correct:0},
{html:'Complete: Tú ___ estudiante.',options:['eres','soy','somos','son'],correct:0},
{html:'Complete: Ella ___ de México.',options:['es','soy','eres','somos'],correct:0},
{html:'Which form of <span class="kw-mint">SER</span> means <span class="kw-mint">we are</span>?',options:['somos','son','sois','eres'],correct:0},
{html:'Which form of <span class="kw-mint">SER</span> goes with <span class="kw-mint">ellos</span>?',options:['son','es','soy','somos'],correct:0},
{html:'Which form of <span class="kw-mint">TENER</span> goes with <span class="kw-mint">yo</span>?',options:['tengo','tienes','tiene','tenemos'],correct:0},
{html:'Complete: Tú ___ un libro.',options:['tienes','tengo','tiene','tienen'],correct:0},
{html:'Complete: Nosotros ___ dos hermanos.',options:['tenemos','tengo','tiene','tenéis'],correct:0},
{html:'What does <span class="kw-mint">Tengo quince años</span> mean?',options:['I am fifteen years old','I have fifteen books','I am from Spain','I am doing well'],correct:0},
{html:'How do you ask <span class="kw-mint">Where are you from?</span> informally?',options:['¿De dónde eres?','¿Cómo estás?','¿Cómo te llamas?','¿Dónde está?'],correct:0},
{html:'How do you say <span class="kw-mint">I am from Maryland</span>?',options:['Soy de Maryland','Estoy Maryland','Tengo Maryland','Eres Maryland'],correct:0},
{html:'What does <span class="kw-mint">¿De dónde es usted?</span> mean?',options:['Where are you from? (formal)','How are you?','What is your name?','How old are you?'],correct:0},
{html:'How do you say <span class="kw-mint">I am well, thank you</span>?',options:['Estoy bien, gracias','Soy bien, gracias','Tengo bien, gracias','Eres bien, gracias'],correct:0},
{html:'Choose a good response to <span class="kw-mint">¿Cómo estás?</span>.',options:['Estoy muy bien, gracias','Soy de Estados Unidos','Me llamo…','Tengo quince años'],correct:0},
{html:'Choose the correct greeting response: <span class="kw-mint">Hola, ¿cómo estás?</span>',options:['Estoy bien, gracias. ¿Y tú?','Soy quince años','Tengo de Maryland','Adiós, buenos días'],correct:0},
{html:'Which verb means <span class="kw-mint">to be</span> for identity or origin?',options:['SER','TENER','HABLAR','COMER'],correct:0},
{html:'Which verb means <span class="kw-mint">to have</span>?',options:['TENER','SER','ESTAR','IR'],correct:0},
{html:'Complete: Ellos ___ de Puerto Rico.',options:['son','somos','soy','eres'],correct:0},
{html:'Complete: Mi amigo ___ dieciséis años.',options:['tiene','tengo','tenemos','tienen'],correct:0},
{html:'What does <span class="kw-mint">¿Y tú?</span> mean?',options:['And you?','Where are you from?','Good morning','Nice to meet you'],correct:0},
{html:'What is the formal way to ask <span class="kw-mint">How are you?</span>?',options:['¿Cómo está usted?','¿Cómo estás?','¿De dónde eres?','¿Qué tienes?'],correct:0}
];
let wgDeck=[],wgIdx=0,wgStreak=0,wgBestStreak=0,wgSessionPts=0,wgSessionCorrect=0,wgAnswered=false,wg2x=false,wgBonusUsed=false,wgPlayerName='Clark S',wgPowerups={rocket:true,shield:true,hourglass:true};
function shuffleWgArray(arr){const copy=arr.slice();for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}
function startWgQuiz(){const selected=shuffleWgArray(wgSpanishQuestions).slice(0,Math.min(12,wgSpanishQuestions.length));wgDeck=shuffleWgArray(selected).map(q=>{const paired=q.options.map((txt,idx)=>({txt,ok:idx===q.correct}));const shuffled=shuffleWgArray(paired);return {...q,options:shuffled.map(p=>p.txt),correct:shuffled.findIndex(p=>p.ok)};});wgIdx=0;wgStreak=0;wgBestStreak=0;wgSessionPts=0;wgSessionCorrect=0;wgAnswered=false;wg2x=false;wgBonusUsed=false;wgPowerups={rocket:true,shield:true,hourglass:true};document.getElementById('wg-summary').style.display='none';document.getElementById('wg-arena').style.display='flex';syncWgHud();syncWgPowerups();renderWgQuestion();}
function renderWgQuestion(){wgAnswered=false;wg2x=false;wgBonusUsed=false;document.getElementById('wg-2x-tag').style.display='none';document.getElementById('wg-bonus-btn').disabled=false;document.getElementById('wg-toast').style.display='none';const q=wgDeck[wgIdx];document.getElementById('wg-progress-pill').textContent=`${wgIdx+1} / ${wgDeck.length}`;document.getElementById('wg-q-text').innerHTML=q.html;const hint=document.getElementById('wg-q-hint');hint.style.display='none';const visual=document.getElementById('wg-visual-card');visual.style.display='none';document.getElementById('wg-visual-svg').innerHTML='';const grid=document.getElementById('wg-options-grid');grid.innerHTML='';q.options.forEach((opt,i)=>{const btn=document.createElement('button');btn.type='button';btn.dataset.idx=i;btn.className=`wg-tile wg-tile-${(i%4)+1}`;btn.onclick=()=>selectWgOption(i);btn.innerHTML=`<span class="wg-key-badge">${i+1}</span><span class="wg-tile-label">${opt}</span>`;grid.appendChild(btn);});}
function selectWgOption(chosen){if(wgAnswered)return;wgAnswered=true;const q=wgDeck[wgIdx],tiles=document.querySelectorAll('#wg-options-grid .wg-tile'),correct=chosen===q.correct;tiles.forEach((t,i)=>{t.disabled=true;if(i===q.correct)t.classList.add('correct-reveal');else if(i===chosen&&!correct)t.classList.add('wrong-reveal');else t.classList.add('dimmed');});const toast=document.getElementById('wg-toast');toast.style.display='block';if(correct){wgStreak++;wgSessionCorrect++;wgBestStreak=Math.max(wgBestStreak,wgStreak);const earned=wg2x?20:10;wgSessionPts+=earned;state.quizCorrect++;state.points+=earned;save();toast.textContent=`¡Correcto! +${earned} points`;toast.style.background='#3ee08f';toast.style.color='#0f172a';}else{wgStreak=0;toast.textContent='¡Incorrecto! Correct answer highlighted in green';toast.style.background='#ef4444';toast.style.color='#fff';}syncWgHud();setTimeout(()=>{wgIdx++;if(wgIdx<wgDeck.length)renderWgQuestion();else showWgSummary();},1200);}
function syncWgHud(){document.getElementById('wg-streak-num').textContent=wgStreak;document.getElementById('wg-pts-num').textContent=wgSessionPts;document.getElementById('wg-streak-pill').classList.toggle('hot',wgStreak>0);}
function claimWgBonus(){if(wgBonusUsed||wgAnswered)return;wgBonusUsed=true;document.getElementById('wg-bonus-btn').disabled=true;wgSessionPts+=15;state.points+=15;save();syncWgHud();const toast=document.getElementById('wg-toast');toast.textContent='✨ Bonus Claimed! +15 points';toast.style.background='#fbbf24';toast.style.color='#0f172a';toast.style.display='block';}
function useWgRocket(){if(!wgPowerups.rocket||wgAnswered)return;wgPowerups.rocket=false;wg2x=true;syncWgPowerups();document.getElementById('wg-2x-tag').style.display='inline-block';}
function useWgShield(){if(!wgPowerups.shield||wgAnswered)return;const q=wgDeck[wgIdx],tiles=Array.from(document.querySelectorAll('#wg-options-grid .wg-tile')),wrong=tiles.filter((t,i)=>i!==q.correct&&!t.classList.contains('dimmed'));if(!wrong.length)return;wgPowerups.shield=false;syncWgPowerups();wrong.slice(0,Math.max(1,Math.floor(wrong.length/2))).forEach(t=>{t.classList.add('dimmed');t.disabled=true;});}
function useWgHourglass(){if(!wgPowerups.hourglass||wgAnswered)return;wgPowerups.hourglass=false;syncWgPowerups();wgSessionPts+=25;state.points+=25;save();syncWgHud();const toast=document.getElementById('wg-toast');toast.textContent='⏳ Hourglass Bonus! +25 points';toast.style.background='#38bdf8';toast.style.color='#0f172a';toast.style.display='block';}
function syncWgPowerups(){document.getElementById('wg-pu-rocket').disabled=!wgPowerups.rocket;document.getElementById('wg-pu-shield').disabled=!wgPowerups.shield;document.getElementById('wg-pu-hourglass').disabled=!wgPowerups.hourglass;}
function showWgSummary(){document.getElementById('wg-arena').style.display='none';document.getElementById('wg-summary').style.display='flex';document.getElementById('wg-sum-name').textContent=wgPlayerName;document.getElementById('wg-sum-pts').textContent=wgSessionPts;document.getElementById('wg-sum-acc').textContent=Math.round(wgSessionCorrect/wgDeck.length*100)+'%';document.getElementById('wg-sum-streak').textContent='🔥 '+wgBestStreak;}
function toggleWgFullscreen(){if(!document.fullscreenElement)document.documentElement.requestFullscreen().catch(()=>{});else if(document.exitFullscreen)document.exitFullscreen().catch(()=>{});}
function openWgMenu(){document.getElementById('wg-menu-modal').classList.add('open');}function closeWgMenu(){document.getElementById('wg-menu-modal').classList.remove('open');}
function openWgNameModal(){document.getElementById('wg-name-input').value=wgPlayerName;document.getElementById('wg-name-modal').classList.add('open');document.getElementById('wg-name-input').focus();}function closeWgNameModal(){document.getElementById('wg-name-modal').classList.remove('open');}function saveWgName(){const val=document.getElementById('wg-name-input').value.trim();if(val){wgPlayerName=val;const parts=val.split(/\s+/);document.getElementById('wg-p-first').textContent=parts[0];document.getElementById('wg-p-last').textContent=parts.slice(1).join(' ');}closeWgNameModal();}
function openWgZoom(){const q=wgDeck[wgIdx];if(!q||!q.visual)return;document.getElementById('wg-zoom-content').innerHTML=`<div style="width:260px;height:190px;margin:auto">${q.visual}</div>`;document.getElementById('wg-zoom-modal').classList.add('open');}function closeWgZoom(){document.getElementById('wg-zoom-modal').classList.remove('open');}
let wgMusicMuted=false;
const WG_MAIN_THEME='teacher-main-theme.mp3';
const WG_BINNS_TRACK='binns.mp3';
function getWgAudioEl(){return document.getElementById('quizBgm');}
function syncWgMusicUi(){const audio=getWgAudioEl(),btn=document.getElementById('wg-music-toggle');if(!btn)return;btn.textContent=wgMusicMuted?'Unmute':(audio&&audio.paused?'Play':'Mute');btn.classList.toggle('muted',wgMusicMuted);}
function startWgMusic(){
  const audio=getWgAudioEl();
  if(!audio)return;
  // Each time the Quiz feature is opened, Binns has a 1-in-100000 chance.
  const track=Math.floor(Math.random()*14)===0?WG_BINNS_TRACK:WG_MAIN_THEME;
  audio.pause();
  audio.src=track;
  audio.loop=true;
  audio.muted=wgMusicMuted;
  audio.currentTime=0;
  if(!wgMusicMuted)audio.play().then(syncWgMusicUi).catch(syncWgMusicUi);
  else syncWgMusicUi();
}
function stopWgMusic(){const audio=getWgAudioEl();if(audio){audio.pause();audio.currentTime=0;}syncWgMusicUi();}
function toggleWgMusic(){const audio=getWgAudioEl();if(!audio)return;wgMusicMuted=!wgMusicMuted;audio.muted=wgMusicMuted;if(!wgMusicMuted)audio.play().then(syncWgMusicUi).catch(syncWgMusicUi);else{audio.pause();syncWgMusicUi();}}
document.addEventListener('keydown',e=>{if(!document.body.classList.contains('wg-quiz-mode')||wgAnswered)return;const n=parseInt(e.key,10);if(n>=1&&n<=4){const tile=document.querySelector(`#wg-options-grid .wg-tile[data-idx="${n-1}"]`);if(tile&&!tile.disabled)selectWgOption(n-1);}});
buildlessons();updateprogress();rendercard();

