(()=>{"use strict";
const $=id=>document.getElementById(id);
const scenes=[...document.querySelectorAll(".scene")];
let scene="title", starter=0, step=0, dialogStep=0, boss=100, hp=100, allyHp=80, defending=false, hero={x:49,y:63}, move={};
const waifu=[
 {name:"MARIN",file:"marin-portrait.jpg",hp:80,bio:"Marin non arretra davanti a nessuno. Il suo coraggio accende anche l'Inferno."},
 {name:"REM",file:"rem-portrait.jpg",hp:90,bio:"Rem percepisce il dolore degli altri. Il suo potere protegge chi le sta accanto."},
 {name:"ALYA",file:"alya-portrait.jpg",hp:75,bio:"Alya nasconde un cuore leale dietro un autocontrollo glaciale."}
];
function go(id){scene=id;scenes.forEach(s=>s.classList.toggle("active",s.id===id));$("menuPanel").classList.add("hidden");if(id==="town")$("controls").style.visibility="visible";else $("controls").style.visibility=["battle"].includes(id)?"hidden":"hidden";}
function save(){const data={scene:"town",starter,heroName:$("heroName").value,gender:$("gender").value,skin:$("skin").value,hair:$("hair").value,eyes:$("eyes").value,outfit:$("outfit").value,step};localStorage.setItem("waifuQuestPrologue",JSON.stringify(data));return data}
function load(){try{const d=JSON.parse(localStorage.getItem("waifuQuestPrologue"));if(!d)return false;starter=d.starter||0;step=d.step||0;$("heroName").value=d.heroName||"Akira";$("gender").value=d.gender||"Maschile";$("skin").value=d.skin||"Porcellana";$("hair").value=d.hair||"Nero";$("eyes").value=d.eyes||"Viola";$("outfit").value=d.outfit||"Viaggiatore";updateHero();return true}catch(e){return false}}
function updateHero(){let name=$("heroName").value.trim()||"Eroe";$("heroNameLabel").textContent=name.toUpperCase();$("battleHeroName").textContent=name.toUpperCase();let gender=$("gender").value;$("heroPreview").src=gender==="Femminile"?"creator-portrait.jpg":"hero-portrait.jpg";$("battleHero").src=$("heroPreview").src;$("townHero").querySelector("img").src=$("heroPreview").src}
["heroName","gender","skin","hair","eyes","outfit"].forEach(id=>$(id).addEventListener("input",updateHero));
function showDialog(txt,next){$("dialogText").textContent=txt;$("dialog").classList.remove("hidden");$("dialogNext").onclick=()=>{ $("dialog").classList.add("hidden"); next&&next();};}
function startTown(){go("town");$("objective").textContent="OBIETTIVO · Incontra le tre viaggiatrici";$("townHero").style.left=hero.x+"%";$("townHero").style.top=hero.y+"%";if(step===0)showDialog("Ti risvegli nella Piazza delle Ceneri. Il cielo è cremisi e una campana suona oltre le mura. Tre viaggiatrici sembrano aspettarti.",()=>{step=1;save()});}
function openStarter(){go("starter");selectStarter(starter)}
function selectStarter(i){starter=i;document.querySelectorAll(".waifu-card").forEach((c,j)=>c.classList.toggle("selected",j===i));$("waifuBio").textContent=waifu[i].bio}
function chosen(){step=2;save();go("town");$("objective").textContent="OBIETTIVO · Affronta Satana";showDialog(waifu[starter].name+": «Satana ci tiene legate al suo sigillo. Ci considera la chiave vivente del suo potere. Se vuoi liberarci, dovrai affrontarlo!»",()=>{showDialog("Le porte del santuario si spalancano. Satana ti attende: «Hai osato sottrarmi la mia chiave. Ora pagherai il prezzo!»",()=>startBattle())})}
function startBattle(){boss=100;hp=100;allyHp=waifu[starter].hp;defending=false;$("battleWaifu").src=""+waifu[starter].file;$("battleWaifuName").textContent=waifu[starter].name;$("battleLog").textContent="Satana: «Il patto non può essere spezzato!»";refreshBattle();go("battle")}
function refreshBattle(){$("bossBar").style.width=Math.max(0,boss)+"%";$("heroHp").textContent="HP "+hp+"/100";$("waifuHp").textContent="HP "+allyHp+"/"+waifu[starter].hp}
function battleMove(kind){if(scene!=="battle")return;let msg="",damage=0;if(kind==="attack"){damage=18;msg="Il protagonista scatta in avanti e colpisce Satana!"}if(kind==="skill"){damage=25;msg="Una tecnica luminosa squarcia le fiamme infernali!"}if(kind==="defend"){defending=true;msg="Ti metti in guardia: il prossimo colpo sarà attenuato."}if(kind==="bond"){damage=32;allyHp=Math.max(0,allyHp-4);msg=waifu[starter].name+" intreccia il suo potere al tuo: un'esplosione di luce viola investe Satana!"}
boss=Math.max(0,boss-damage);$("battleLog").textContent=msg;$("flash").classList.remove("hit");void $("flash").offsetWidth;$("flash").classList.add("hit");refreshBattle();
if(boss<=0){setTimeout(()=>{go("ending");step=3;save()},650);return}
setTimeout(()=>{let incoming=defending?5:12;defending=false;hp=Math.max(0,hp-incoming);allyHp=Math.max(0,allyHp-5);$("battleLog").textContent="Satana scatena un'ondata di fiamme! Il gruppo resiste.";refreshBattle();if(hp<=0){hp=55;$("battleLog").textContent=waifu[starter].name+" ti protegge e ti rimette in piedi!";refreshBattle()}},420)}
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>{let target=b.dataset.go;if(target==="how")go("how");else go(target)}));
$("begin").addEventListener("click",()=>{updateHero();step=0;save();startTown()});
$("continue").addEventListener("click",()=>{if(load()){step=1;go("town");showDialog("Bentornato, "+$("heroName").value+". La piazza ti aspetta.",()=>{})}else go("creator")});
document.querySelectorAll("[data-starter]").forEach(b=>b.addEventListener("click",()=>selectStarter(+b.dataset.starter)));
$("choose").addEventListener("click",chosen);
document.querySelectorAll("[data-npc]").forEach(n=>n.addEventListener("click",()=>{if(scene==="town"&&step===1)openStarter()}));
$("action").addEventListener("pointerdown",e=>{e.preventDefault();if(scene!=="town")return;if(step===1)openStarter();else if(step===0)showDialog("La piazza è silenziosa. Tre figure si avvicinano tra i petali.",()=>{step=1;openStarter()})},{passive:false});
document.querySelectorAll("[data-move]").forEach(b=>b.addEventListener("click",()=>battleMove(b.dataset.move)));
$("openMenu").addEventListener("click",()=>{$("menuPanel").classList.remove("hidden");$("menuInfo").textContent="Prologo · "+$("heroName").value+" · "+waifu[starter].name});
$("closeMenu").addEventListener("click",()=>$("menuPanel").classList.add("hidden"));
document.querySelectorAll("[data-menu]").forEach(b=>b.addEventListener("click",()=>{let k=b.dataset.menu;if(k==="save"){$("menuInfo").textContent="Partita salvata su questo dispositivo.";save()}else if(k==="title")go("title");else if(k==="status")$("menuInfo").textContent=$("heroName").value+" · "+$("gender").value+" · HP "+hp+"/100";else $("menuInfo").textContent="Compagna: "+waifu[starter].name+" · HP "+allyHp+"/"+waifu[starter].hp}));
$("sound").addEventListener("click",()=>{$("sound").textContent=$("sound").textContent==="♫"?"♪":"♫"});
function moveHero(){if(scene!=="town"||step>1)return;let dx=(move.right?1:0)-(move.left?1:0),dy=(move.down?1:0)-(move.up?1:0);if(dx||dy){hero.x=Math.max(8,Math.min(90,hero.x+dx*.32));hero.y=Math.max(30,Math.min(83,hero.y+dy*.32));$("townHero").style.left=hero.x+"%";$("townHero").style.top=hero.y+"%"}}
document.querySelectorAll("[data-dir]").forEach(b=>{let d=b.dataset.dir;b.addEventListener("pointerdown",e=>{e.preventDefault();move[d]=true;b.setPointerCapture(e.pointerId)},{passive:false});let stop=e=>{e.preventDefault();move[d]=false};["pointerup","pointercancel","lostpointercapture"].forEach(ev=>b.addEventListener(ev,stop,{passive:false}))});
window.addEventListener("keydown",e=>{let k=e.key.toLowerCase(),map={arrowup:"up",w:"up",arrowdown:"down",s:"down",arrowleft:"left",a:"left",arrowright:"right",d:"right"};if(map[k]){e.preventDefault();move[map[k]]=true}if(k==="enter"&&scene==="town")$("action").click()});
window.addEventListener("keyup",e=>{let k=e.key.toLowerCase(),map={arrowup:"up",w:"up",arrowdown:"down",s:"down",arrowleft:"left",a:"left",arrowright:"right",d:"right"};if(map[k])move[map[k]]=false});
setInterval(moveHero,16);
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
})();