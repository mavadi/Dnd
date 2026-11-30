const EQUIP_PACKS = {
  barbarian:[["Optie A",["Greataxe","2 Handaxe","4 Javelin","Explorer's Pack"]],["Optie B (koop zelf)",""]],
  bard:[["Optie A",["Leather Armor","2 Dagger","Entertainer's Pack","Lute"]],["Optie B (koop zelf)",""]],
  cleric:[["Optie A",["Chain Shirt","Shield","Mace","Holy Symbol"]],["Optie B",["Studded Leather","Shortbow","20 Arrows","Holy Symbol","Explorer's Pack"]],["Optie C (koop zelf)",""]],
  druid:[["Optie A",["Leather Armor","Shield","Sickle","Druidic Focus (spruit)"],["Druidic Focus (spruit)"]],["Optie B",["Leather Armor","2 Dagger","Druidic Focus (spruit)","Explorer's Pack"]]],
  fighter:[["Optie A",["Chain Mail","Greatsword","Flail","8 Javelin","Dungeoneer's Pack"]],["Optie B",["Studded Leather","Scimitar","Shortsword","Longbow","20 Arrows","Dungeoneer's Pack"]],["Optie C (koop zelf)",""]],
  monk:[["Optie A",["Spear","5 Dagger","Artisan's Tools"]],["Optie B",["Quarterstaff","Shortbow","20 Arrows","Musical Instrument"]]],
  paladin:[["Optie A",["Chain Mail","Shield","Longsword","Holy Symbol"]],["Optie B",["Chain Mail","Greatsword","5 Javelin","Holy Symbol","Priest's Pack"]],["Optie C (koop zelf)",""]],
  ranger:[["Optie A",["Studded Leather","Scimitar","Shortsword","Longbow","20 Arrows"]],["Optie B",["Leather Armor","2 Dagger","Shortbow","20 Arrows","Explorer's Pack"]],["Optie C (koop zelf)",""]],
  rogue:[["Optie A",["Leather Armor","2 Dagger","Shortbow","20 Arrows","Thieves' Tools","Burglar's Pack"]],["Optie B",["Leather Armor","Shortsword","Shortbow","20 Arrows","Thieves' Tools","Dungeoneer's Pack"]]],
  sorcerer:[["Optie A",["Spear","2 Dagger","Light Crossbow","20 Bolts","Arcane Focus (kristal)"]],["Optie B",["Quarterstaff","Arcane Focus (kristal)","Explorer's Pack"]]],
  warlock:[["Optie A",["Leather Armor","Sickle","2 Dagger","Arcane Focus","Book"]],["Optie B",["Leather Armor","Light Crossbow","20 Bolts","Arcane Focus","Dungeoneer's Pack"]]],
  wizard:[["Optie A",["Quarterstaff","Dagger","Arcane Focus (kristal)","Scholar's Pack","Spellbook"]],["Optie B",["2 Dagger","Light Crossbow","20 Bolts","Arcane Focus","Scholar's Pack","Spellbook"]]]
};

const STEPS = [["start","Start"],["ras","Ras"],["klasse","Klasse & Level"],["achtergrond","Achtergrond"],["abilities","Ability Scores"],["spells","Spells"],["uitrusting","Uitrusting"],["blad","Karakterblad"]];
let curStep = 0;

function defaultState(){
  return {name:"",race:null,raceChoices:{},classId:null,level:1,subclass:null,classChoices:{},classSkills:[],
    background:null,bgAb:{plus2:null,plus1:null,three:false},method:"pointbuy",
    abilities:{str:8,dex:8,con:8,int:8,wis:8,cha:8},spells:{cantrips:[],prepared:[]},
    equipChoice:null,equipExtra:[],equipment:[],gold:0,notes:"",look:{age:"",eyes:"",hair:"",skin:"",align:"Neutral"}};
}
let state = defaultState();
try{ const saved = localStorage.getItem("dnd24char"); if(saved) state = Object.assign(defaultState(), JSON.parse(saved)); }catch(e){}

function saveState(){
  const bg = byId(BACKGROUNDS, state.background);
  const eq = [];
  if(bg) eq.push(...bg.equipment);
  if(state.equipChoice && state.classId && EQUIP_PACKS[state.classId]){
    const pack = EQUIP_PACKS[state.classId].find(p=>p[0]===state.equipChoice);
    if(pack && Array.isArray(pack[1])) eq.push(...pack[1]);
  }
  eq.push(...state.equipExtra);
  state.equipment = eq;
  const cls = byId(CLASSES, state.classId);
  state.gold = (state.equipChoice && state.equipChoice.includes("koop zelf") && cls) ? cls.gold : 0;
  localStorage.setItem("dnd24char", JSON.stringify(state));
}

function cls(){ return byId(CLASSES, state.classId); }
function race(){ return byId(RACES, state.race); }
function bg(){ return byId(BACKGROUNDS, state.background); }
function scopeStore(scope){ return scope==="race" ? state.raceChoices : state.classChoices; }

function activeChoices(scope){
  const list = [];
  if(scope==="race"){
    const r = race();
    if(r) r.choices.forEach(c=>{ if(c.lvl<=(state.level||1)) list.push(c); });
  } else {
    const c = cls(); if(!c) return list;
    c.choices.forEach(ch=>{ if(ch.lvl<=state.level) list.push(ch); });
    if(state.level>=3 && c.subclasses){
      list.push({id:"subclass", label:"Subclass", type:"subclass", n:1, lvl:3, desc:"Kies je subclass (vanaf level 3).", options:c.subclasses.map(s=>[s.name,s.desc])});
    }
    (c.featLevels||[]).forEach(L=>{
      if(L<=state.level){
        if(L===19) list.push({id:"boon19", label:"Epic Boon", type:"epicBoon", n:1, lvl:19, desc:"Kies een Epic Boon + 1 ability-punt."});
        else list.push({id:"feat"+L, label:"Feat (level "+L+")", type:"feat", n:1, lvl:L, desc:"Kies een feat of verbeter je ability scores."});
      }
    });
    if(c.id==="warlock"){
      [[11,6],[13,7],[15,8],[17,9]].forEach(([L,sl])=>{
        if(state.level>=L) list.push({id:"arcanum"+sl, label:"Mystic Arcanum ("+sl+"e)", type:"spell", n:1, lvl:L, list:"k", spellLevel:sl, desc:"Kies een "+sl+"e-level spell (1×/dag)."});
      });
    }
    if(c.id==="fighter"){
      if(state.level>=10) list.push({id:"mastery10", label:"Weapon Mastery +1 (lvl 10)", type:"option", n:1, lvl:10, desc:"Kies 1 extra wapen.", options:c.choices[0].options});
      if(state.level>=16) list.push({id:"mastery16", label:"Weapon Mastery +1 (lvl 16)", type:"option", n:1, lvl:16, desc:"Kies 1 extra wapen.", options:c.choices[0].options});
    }
    if(state.subclass && c.subclassChoices && c.subclassChoices[state.subclass]){
      c.subclassChoices[state.subclass].forEach(ch=>{ if(ch.lvl<=state.level) list.push(ch); });
    }
  }
  return list;
}

function isDone(ch, val){
  if(ch.type==="feat") return val && val.feat && (val.feat.indexOf("asi")!==0 || (val.a && (val.feat!=="asi1")));
  if(ch.type==="epicBoon") return val && val.boon && val.abil;
  return Array.isArray(val) && val.length>=ch.n;
}
function pendingCount(scope){
  return activeChoices(scope).filter(ch=>!isDone(ch, scopeStore(scope)[ch.id])).length;
}

function go(i){
  if(i>curStep && blocked(i)) { alert("Vul eerst de verplichte keuzes in de huidige stap."); return; }
  curStep=i; render();
}
function blocked(){
  return false;
}

function pillsFor(ch, scope){
  const val = scopeStore(scope)[ch.id] || [];
  let opts = [];
  if(ch.type==="option"||ch.type==="metamagic") opts = ch.options.map(o=>o[0]);
  else if(ch.type==="skill"){ const from = ch.from==="any"?SKILLS:SKILLS.filter(s=>ch.from.includes(s[0])); opts = from.map(s=>s[0]); }
  else if(ch.type==="expertise"){ const d = computeCharacter(state); opts = [...d.skillsProf]; }
  else if(ch.type==="fightingStyle") opts = FIGHTING_STYLES.map(f=>f.name);
  else if(ch.type==="invocation") opts = INVOCATIONS.map(i=>i[0]);
  else if(ch.type==="subclass") opts = ch.options.map(o=>o[0]);
  else if(ch.type==="cantrip"||ch.type==="spell"||ch.type==="spellAny"){
    const d = computeCharacter(state);
    const letters = ch.list ? ch.list : (d.casting?listLetters(d):[]);
    const maxLvl = ch.spellLevel!==undefined && ch.spellLevel!==null ? ch.spellLevel : (ch.type==="cantrip"?0:maxSpellLevel(d));
    opts = SPELLS.filter(s=>s[1]===maxLvl && s[2].split("").some(x=>letters.includes(x))).map(s=>s[0]);
    if(ch.type==="spellAny"){ opts = SPELLS.filter(s=>s[1]<=Math.max(1,maxSpellLevel(d)) && s[2].split("").some(x=>"bcdkprs w".includes(x)||x!==" ")).map(s=>s[0]); }
  }
  return opts.map(o=>{
    const sel = val.includes(o);
    const lbl = ch.type==="skill"?SKILLMAP[o][1]:o;
    return '<span class="pill click'+(sel?" sel":"")+'" onclick="pickPill(\''+scope+'\',\''+ch.id+'\',\''+esc(o)+'\')" title="'+esc(o)+'">'+esc(lbl)+'</span>';
  }).join(" ");
}
function listLetters(d){ const m={bard:"b",cleric:"c",druid:"d",warlock:"k",paladin:"p",ranger:"r",sorcerer:"s",wizard:"w"}; return m[d.cls.id]||""; }
function maxSpellLevel(d){
  if(!d.casting) return 0;
  if(d.casting.pact) return d.casting.pact[1];
  for(let i=8;i>=0;i--) if(d.casting.slots[i]>0) return i+1;
  return 0;
}
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/'/g,"&#39;").replace(/"/g,"&quot;"); }

function choiceHTML(scope, ch){
  const store = scopeStore(scope);
  const val = store[ch.id];
  const done = isDone(ch, val);
  let count = Array.isArray(val)?val.length+" / "+ch.n:"";
  let body = "";
  if(ch.type==="feat"){
    const groups = {Algemeen:FEATS.filter(f=>f.type==="general"),Oorsprong:FEATS.filter(f=>f.type==="origin"),"Ability Score":FEATS.filter(f=>f.type==="asi")};
    body = '<select onchange="setFeat(\''+scope+'\',\''+ch.id+'\',this.value)"><option value="">— kies een feat —</option>';
    for(const g in groups){ body+='<optgroup label="'+g+'">'+groups[g].map(f=>'<option value="'+f.id+'"'+(val&&val.feat===f.id?" selected":"")+'>'+esc(f.name)+'</option>').join("")+'</optgroup>'; }
    body += '</select>';
    const f = val?byId(FEATS,val.feat):null;
    if(f){
      body += '<div class="info">'+esc(f.desc)+'</div>';
      if(f.asi==="21"||f.asi==="11"){
        body += '<label>Ability 1</label><select onchange="setFeatSub(\''+scope+'\',\''+ch.id+'\',\'a\',this.value)"><option value="">—</option>'+ABILITIES.map(a=>'<option value="'+a[0]+'"'+(val&&val.a===a[0]?" selected":"")+'>'+a[2]+'</option>').join("")+'</select>';
        body += '<label>Ability 2</label><select onchange="setFeatSub(\''+scope+'\',\''+ch.id+'\',\'b\',this.value)"><option value="">—</option>'+ABILITIES.map(a=>'<option value="'+a[0]+'"'+(val&&val.b===a[0]?" selected":"")+'>'+a[2]+'</option>').join("")+'</select>';
      } else if(f.asi==="1"){
        body += '<label>Ability</label><select onchange="setFeatSub(\''+scope+'\',\''+ch.id+'\',\'a\',this.value)"><option value="">—</option>'+ABILITIES.map(a=>'<option value="'+a[0]+'"'+(val&&val.a===a[0]?" selected":"")+'>'+a[2]+'</option>').join("")+'</select>';
      } else if(f.needsAbility){
        body += '<label>Ability</label><select onchange="setFeatSub(\''+scope+'\',\''+ch.id+'\',\'res\',this.value)"><option value="">—</option>'+ABILITIES.map(a=>'<option value="'+a[0]+'"'+(val&&val.res===a[0]?" selected":"")+'>'+a[2]+'</option>').join("")+'</select>';
      }
    }
  } else if(ch.type==="epicBoon"){
    body = '<select onchange="setFeatSub(\''+scope+'\',\''+ch.id+'\',\'boon\',this.value)"><option value="">— kies een Epic Boon —</option>'+EPIC_BOONS.map(b=>'<option value="'+esc(b[0])+'"'+(val&&val.boon===b[0]?" selected":"")+'>'+esc(b[0])+'</option>').join("")+'</select>';
    body += '<div class="info">'+(val&&val.boon?esc(EPIC_BOONS.find(b=>b[0]===val.boon)[1]):"")+'</div>';
    body += '<label>Ability (+1)</label><select onchange="setFeatSub(\''+scope+'\',\''+ch.id+'\',\'abil\',this.value)"><option value="">—</option>'+ABILITIES.map(a=>'<option value="'+a[0]+'"'+(val&&val.abil===a[0]?" selected":"")+'>'+a[2]+'</option>').join("")+'</select>';
  } else {
    body = pillsFor(ch, scope);
    count = (Array.isArray(val)?val.length:0)+" / "+ch.n;
  }
  return '<div class="choicebox'+(done?" done":"")+'"><div class="ctitle">'+esc(ch.label)+' <span class="badge" style="display:inline-block;margin-left:6px;background:'+(done?"var(--green)":"var(--red)")+';color:#fff;border-radius:10px;font-size:11px;padding:1px 8px;">'+count+'</span></div><div class="cdesc">'+esc(ch.desc)+'</div>'+body+'</div>';
}

function pickPill(scope, chId, value){
  const store = scopeStore(scope);
  const list = activeChoices(scope);
  const ch = list.find(c=>c.id===chId);
  if(!ch) return;
  let val = store[chId];
  if(!Array.isArray(val)) val = [];
  const i = val.indexOf(value);
  if(i>=0) val.splice(i,1);
  else { if(ch.n===1) val = [value]; else if(val.length<ch.n) val.push(value); else { alert("Maximaal "+ch.n+" keuzes."); return; } }
  if(ch.type==="subclass") state.subclass = val[0]||null;
  store[chId]=val;
  saveState(); render();
}
function setFeat(scope, chId, featId){
  const store = scopeStore(scope);
  store[chId] = featId?{feat:featId}:undefined;
  saveState(); render();
}
function setFeatSub(scope, chId, key, v){
  const store = scopeStore(scope);
  if(!store[chId]) store[chId]={};
  store[chId][key]=v||undefined;
  saveState(); render();
}

function setClassSkills(skillId){
  const c = cls(); if(!c) return;
  const i = state.classSkills.indexOf(skillId);
  if(i>=0) state.classSkills.splice(i,1);
  else if(state.classSkills.length<c.skills.n) state.classSkills.push(skillId);
  saveState(); render();
}

function selRace(id){ state.race=id; saveState(); render(); }
function selClass(id){ state.classId=id; state.subclass=null; state.classSkills=[]; state.classChoices={}; saveState(); render(); }
function setLevel(v){ state.level=Math.min(20,Math.max(1,parseInt(v)||1)); saveState(); render(); }
function selBg(id){ state.background=id; state.bgAb={plus2:null,plus1:null,three:false}; saveState(); render(); }
function setBgA(key,val){ state.bgAb[key]=val||null; saveState(); render(); }
function setBgThree(cb){ state.bgAb.three=cb.checked; saveState(); render(); }
function setName(id,v){ if(id==="name") state.name=v; else state.look[id]=v; saveState(); }
function setMethod(m){ state.method=m; saveState(); render(); }
function setAbility(k,v){ state.abilities[k]=Math.min(20,Math.max(1,parseInt(v)||1)); saveState(); renderAbilitiesArea(); }
function adjAbility(k,d){ state.abilities[k]=Math.min(20,Math.max(1,(state.abilities[k]||8)+d)); saveState(); renderAbilitiesArea(); }
function setArray(k,v){ state.abilities[k]=parseInt(v)||8; saveState(); renderAbilitiesArea(); }

const PB_COST={8:0,9:1,10:2,11:3,12:4,13:5,14:7,15:9};
const ARRAY=[15,14,13,12,10,8];

function renderAbilitiesArea(){
  const area = document.getElementById("abilarea");
  if(area) area.innerHTML = abilitiesBody();
}

function abilitiesBody(){
  const d = computeCharacter(state);
  let html = "";
  if(state.method==="pointbuy"){
    let spent=0; ABILITIES.forEach(a=>{ const v=Math.min(15,Math.max(8,state.abilities[a[0]])); spent+=PB_COST[v]; });
    const left = 27-spent;
    html += '<div class="info">Punten over: <b class="'+(left<0?"warn":"ok")+'">'+left+'</b> van 27 (min 8, max 15 vóór bonussen)</div><div class="statgrid">';
    ABILITIES.forEach(a=>{
      const v = state.abilities[a[0]];
      html += '<div class="statbox"><div class="abbr">'+a[1]+'</div><div><button class="btn small ghost" onclick="adjAbility(\''+a[0]+'\',-1)">−</button> <input type="number" value="'+v+'" onchange="setAbility(\''+a[0]+'\',this.value)"> <button class="btn small ghost" onclick="adjAbility(\''+a[0]+'\',1)">+</button></div><div class="mod">'+(d.m[a[0]]>=0?"+":"")+d.m[a[0]]+'</div></div>';
    });
    html += '</div>';
  } else if(state.method==="array"){
    html += '<div class="info">Verdeel de standaard array: 15, 14, 13, 12, 10, 8</div><div class="statgrid">';
    ABILITIES.forEach(a=>{
      html += '<div class="statbox"><div class="abbr">'+a[1]+'</div><div><select onchange="setArray(\''+a[0]+'\',this.value)">'+ARRAY.map(x=>'<option'+(state.abilities[a[0]]===x?" selected":"")+'>'+x+'</option>').join("")+'</select></div><div class="mod">'+(d.m[a[0]]>=0?"+":"")+d.m[a[0]]+'</div></div>';
    });
    html += '</div>';
  } else {
    html += '<div class="statgrid">';
    ABILITIES.forEach(a=>{
      html += '<div class="statbox"><div class="abbr">'+a[1]+'</div><div><input type="number" value="'+state.abilities[a[0]]+'" onchange="setAbility(\''+a[0]+'\',this.value)"></div><div class="mod">'+(d.m[a[0]]>=0?"+":"")+d.m[a[0]]+'</div></div>';
    });
    html += '</div>';
  }
  html += '<h3>Definitieve waarden (met achtergrond- en feat-bonussen)</h3><div class="statgrid">';
  ABILITIES.forEach(a=>{
    html += '<div class="statbox"><div class="abbr">'+a[1]+'</div><div class="mod">'+d.ab[a[0]]+'</div><div>'+(d.m[a[0]]>=0?"+":"")+d.m[a[0]]+'</div></div>';
  });
  html += '</div>';
  return html;
}

function toggleSpell(kind, name){
  const arr = state.spells[kind];
  const i = arr.indexOf(name);
  if(i>=0) arr.splice(i,1); else arr.push(name);
  saveState(); render();
}
let spellFilter = "";
function setSpellFilter(v){ spellFilter=v.toLowerCase(); const el=document.getElementById("spelllist"); if(el) el.innerHTML = spellListBody(); }

function spellListBody(){
  const d = computeCharacter(state);
  if(!d.casting) return "";
  const letters = listLetters(d);
  let html = "";
  const maxL = maxSpellLevel(d);
  for(let L=0; L<=(d.casting.pact?d.casting.pact[1]:maxL); L++){
    if(L>0 && d.casting.type==="half" && d.casting.slots[L-1]===0) continue;
    const pool = SPELLS.filter(s=>s[1]===L && s[2].split("").some(x=>letters.includes(x)) && s[0].toLowerCase().includes(spellFilter));
    if(!pool.length) continue;
    html += '<div class="spelllvl"><h3>'+(L===0?"Cantrips":L+".-level spells")+'</h3>';
    html += pool.map(s=>'<span class="pill click'+(state.spells[L===0?"cantrips":"prepared"].includes(s[0])?" sel":"")+'" onclick="toggleSpell(\''+(L===0?"cantrips":"prepared")+'\',\''+esc(s[0])+'\')" title="'+esc(s[3])+'">'+esc(s[0])+'</span>').join(" ");
    html += '</div>';
  }
  return html;
}

function setEquipChoice(v){ state.equipChoice=v; saveState(); render(); }
function addGear(){
  const sel = document.getElementById("gearselect");
  const val = sel.value;
  if(val && !state.equipExtra.includes(val)) state.equipExtra.push(val);
  saveState(); render();
}
function rmGear(i){ state.equipExtra.splice(i,1); saveState(); render(); }

function exportChar(){
  const blob = new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = (state.name||"karakter")+".json";
  a.click();
}
function importChar(ev){
  const f = ev.target.files[0]; if(!f) return;
  const r = new FileReader();
  r.onload = () => { try{ state = Object.assign(defaultState(), JSON.parse(r.result)); saveState(); curStep=0; render(); }catch(e){ alert("Ongeldig bestand."); } };
  r.readAsText(f);
}
function resetChar(){ if(confirm("Alles wissen?")){ state = defaultState(); saveState(); curStep=0; render(); } }

function renderNav(){
  const nav = document.getElementById("nav");
  nav.innerHTML = STEPS.map((s,i)=>{
    let badge = "";
    if(s[0]==="ras" && state.race) { const p=pendingCount("race"); if(p) badge='<span class="badge">'+p+'</span>'; }
    if(s[0]==="klasse" && state.classId) { const p=pendingCount("class"); if(p) badge='<span class="badge">'+p+'</span>'; }
    return '<button class="'+(i===curStep?"active":"")+'" onclick="go('+i+')">'+(i+1)+". "+s[1]+badge+'</button>';
  }).join("") + '<hr style="border-color:var(--border)"><button onclick="exportChar()">⬇ Export JSON</button><label class="btn small ghost" style="display:block;text-align:center;margin-top:6px;cursor:pointer">⬆ Import JSON<input type="file" accept=".json" style="display:none" onchange="importChar(event)"></label><button class="danger" onclick="resetChar()">🗑 Reset</button>';
}

function card(title, meta, body, selected, onclick){
  return '<div class="card'+(selected?" sel":"")+'" onclick="'+onclick+'"><h4>'+esc(title)+'</h4><div class="meta">'+esc(meta)+'</div><p>'+body+'</p></div>';
}

function renderStart(){
  return '<h2>Start: wie wordt je held?</h2>'+
  '<label>Naam</label><input type="text" value="'+esc(state.name)+'" onchange="setName(\'name\',this.value)" style="width:300px">'+
  '<div class="grid g3" style="margin-top:14px">'+
    '<div><label>Leeftijd</label><input type="text" value="'+esc(state.look.age)+'" onchange="setName(\'age\',this.value)" style="width:100%"></div>'+
    '<div><label>Ogen</label><input type="text" value="'+esc(state.look.eyes)+'" onchange="setName(\'eyes\',this.value)" style="width:100%"></div>'+
    '<div><label>Haar</label><input type="text" value="'+esc(state.look.hair)+'" onchange="setName(\'hair\',this.value)" style="width:100%"></div>'+
    '<div><label>Huid</label><input type="text" value="'+esc(state.look.skin)+'" onchange="setName(\'skin\',this.value)" style="width:100%"></div>'+
    '<div><label>Alignement</label><select onchange="setName(\'align\',this.value)">'+["Lawful Good","Neutral Good","Chaotic Good","Lawful Neutral","Neutral","Chaotic Neutral","Lawful Evil","Neutral Evil","Chaotic Evil"].map(a=>'<option'+(state.look.align===a?" selected":"")+'>'+a+'</option>').join("")+'</select></div>'+
  '</div>'+
  '<div class="info">Volg de stappen links. Alles wordt automatisch berekend volgens de 2024-regels. Je voortgang wordt lokaal opgeslagen.</div>';
}

function renderRace(){
  const r = race();
  let html = '<h2>Kies je ras</h2><div class="grid g2">';
  RACES.forEach(x=>{
    html += '<div class="card'+(state.race===x.id?" sel":"")+'" onclick="selRace(\''+x.id+'\')"><h4>'+esc(x.name)+'</h4><div class="meta">'+x.size+" · "+x.speed+' ft</div><p>'+esc(x.desc)+'</p></div>';
  });
  html += '</div>';
  if(r){
    html += '<h3>Traits van de '+esc(r.name)+'</h3>';
    r.traits.forEach(t=>{ html += '<div class="trait"><b>'+esc(t.name)+':</b> '+esc(t.desc)+'</div>'; });
    r.choices.forEach(ch=>{ if(ch.lvl<=(state.level||1)) html += choiceHTML("race", ch); });
  }
  return html;
}

function renderClass(){
  const c = cls();
  let html = '<h2>Kies je klasse en level</h2><div class="row" style="margin-bottom:12px"><label style="margin:0">Level:</label><input type="number" min="1" max="20" value="'+state.level+'" onchange="setLevel(this.value)" style="width:80px"></div><div class="grid g2">';
  CLASSES.forEach(x=>{
    html += '<div class="card'+(state.classId===x.id?" sel":"")+'" onclick="selClass(\''+x.id+'\')"><h4>'+esc(x.name)+'</h4><div class="meta">d'+x.hd+' HD · Saves: '+x.saves.join(", ").toUpperCase()+'</div><p>'+(x.casting?"Spellcaster ("+x.casting.type+")":"Geen spellcasting")+'</p></div>';
  });
  html += '</div>';
  if(c){
    html += '<h3>Proficiencies & uitrusting</h3><div class="trait"><b>Armor:</b> '+(c.armor.join(", ")||"—")+'</div><div class="trait"><b>Wapens:</b> '+c.weapons.join(", ")+'</div><div class="trait"><b>Tools:</b> '+(c.tools.join(", ")||"—")+'</div><div class="trait"><b>Goud (koop-zelf-optie):</b> '+c.gold+' gp</div>';
    html += '<div class="choicebox"><div class="ctitle">Kies '+c.skills.n+' skills</div><div>'+(c.skills.from==="any"?SKILLS:SKILLS.filter(s=>c.skills.from.includes(s[0]))).map(s=>'<span class="pill click'+(state.classSkills.includes(s[0])?" sel":"")+'" onclick="setClassSkills(\''+s[0]+'\')">'+s[1]+'</span>').join(" ")+'</div><div class="cdesc" style="margin-top:6px">'+state.classSkills.length+' / '+c.skills.n+'</div></div>';
    html += '<h3>Features per level</h3>';
    c.features.forEach(f=>{ if(f.lvl<=state.level) html += '<div class="trait"><b>Lv'+f.lvl+" — "+esc(f.name)+':</b> '+esc(f.desc)+'</div>'; });
    activeChoices("class").forEach(ch=>{ html += choiceHTML("class", ch); });
  }
  return html;
}

function renderBg(){
  const b = bg();
  let html = '<h2>Kies je achtergrond</h2><div class="grid g2">';
  BACKGROUNDS.forEach(x=>{
    html += '<div class="card'+(state.background===x.id?" sel":"")+'" onclick="selBg(\''+x.id+'\')"><h4>'+esc(x.name)+'</h4><div class="meta">'+x.abilities.join(" / ")+'</div><p>'+esc(x.desc)+'</p><p><b>Feat:</b> '+esc(x.feat)+' · <b>Skills:</b> '+x.skills.map(s=>SKILLMAP[s][1]).join(", ")+'</p></div>';
  });
  html += '</div>';
  if(b){
    html += '<h3>Ability score bonussen (2024-regel)</h3><div class="choicebox"><div class="ctitle">Verdeel +2 en +1 over: '+b.abilities.join(", ")+'</div>';
    const m={}; ABILITIES.forEach(x=>m[x[1]]=x[0]);
    html += '<div class="row"><div><label>+2</label><select onchange="setBgA(\'plus2\',this.value)"><option value="">—</option>'+b.abilities.map(a=>'<option value="'+a+'"'+(state.bgAb.plus2===a?" selected":"")+'>'+a+'</option>').join("")+'</select></div>'+
    '<div><label>+1</label><select onchange="setBgA(\'plus1\',this.value)"'+(state.bgAb.three?" disabled":"")+'><option value="">—</option>'+b.abilities.map(a=>'<option value="'+a+'"'+(state.bgAb.plus1===a?" selected":"")+'>'+a+'</option>').join("")+'</select></div>'+
    '<div style="align-self:end"><label><input type="checkbox" '+(state.bgAb.three?"checked":"")+' onchange="setBgThree(this)"> +1/+1/+1 i.p.v. +2/+1</label></div></div></div>';
    html += '<h3>Wat je krijgt</h3><div class="trait"><b>Origin Feat:</b> '+esc(b.feat)+'</div><div class="trait"><b>Skills:</b> '+b.skills.map(s=>SKILLMAP[s][1]).join(", ")+'</div><div class="trait"><b>Tool:</b> '+esc(b.tool)+'</div><div class="trait"><b>Uitrusting:</b> '+b.equipment.map(esc).join(", ")+'</div>';
  }
  return html;
}

function renderAbilities(){
  let html = '<h2>Ability Scores</h2><div class="row" style="margin-bottom:10px">'+
  [["pointbuy","Point Buy (27 punten)"],["array","Standaard Array"],["manual","Handmatig"]].map(x=>'<button class="btn small '+(state.method===x[0]?"":"ghost")+'" onclick="setMethod(\''+x[0]+'\')">'+x[1]+'</button>').join("")+'</div>'+
  '<div id="abilarea">'+abilitiesBody()+'</div>';
  return html;
}

function renderSpells(){
  const d = computeCharacter(state);
  if(!d.casting){
    const c = cls();
    let extra = "";
    if(c && c.subclassChoices && state.subclass && c.subclassChoices[state.subclass]){
      extra = c.subclassChoices[state.subclass].filter(ch=>ch.type==="cantrip"||ch.type==="spell").map(ch=>choiceHTML("class",ch)).join("");
    }
    return '<h2>Spells</h2><div class="info">Deze klasse cast geen spells' + (extra?" — maar je subclass wel:":".") + '</div>' + extra;
  }
  const needC = d.casting.cantripsKnown, needP = d.casting.prepared;
  const haveC = state.spells.cantrips.length, haveP = state.spells.prepared.length;
  let slotInfo = "";
  if(d.casting.pact) slotInfo = "Pact Magic: "+d.casting.pact[0]+" slot(s) van level "+d.casting.pact[1];
  else slotInfo = "Slots: "+d.casting.slots.map((n,i)=>n? (i+1)+"×lv"+(i+1):"").filter(Boolean).join(", ");
  let html = '<h2>Spells</h2>'+
  '<div class="kv"><div><div class="k">Spell DC</div><div class="v">'+d.casting.dc+'</div></div><div><div class="k">Spell attack</div><div class="v">+'+d.casting.attack+'</div></div><div><div class="k">Cast ability</div><div class="v">'+d.casting.ability.toUpperCase()+'</div></div></div>'+
  '<div class="info">'+slotInfo+'</div>'+
  '<div class="info">Cantrips gekozen: <b class="'+(haveC===needC?"ok":"warn")+'">'+haveC+' / '+needC+'</b> &nbsp;·&nbsp; Spells gekozen: <b class="'+(haveP===needP?"ok":"warn")+'">'+haveP+' / '+needP+'</b></div>'+
  '<input class="searchbox" type="text" placeholder="Zoek een spell..." oninput="setSpellFilter(this.value)">'+
  '<div id="spelllist">'+spellListBody()+'</div>';
  const c = cls();
  if(c && c.subclassChoices && state.subclass && c.subclassChoices[state.subclass]){
    html += '<h3>Subclass spells</h3>' + c.subclassChoices[state.subclass].filter(ch=>ch.type==="cantrip"||ch.type==="spell").map(ch=>choiceHTML("class",ch)).join("");
  }
  return html;
}

function renderEquip(){
  const d = computeCharacter(state);
  const c = cls();
  let html = '<h2>Uitrusting</h2>';
  if(c && EQUIP_PACKS[c.id]){
    html += '<h3>Startuitrusting ' + esc(c.name) + '</h3><div class="choicebox"><div class="ctitle">Kies een optie</div>' +
      EQUIP_PACKS[c.id].map(p=>'<div class="trait" style="cursor:pointer;border-left-color:'+(state.equipChoice===p[0]?"var(--green)":"var(--gold)")+'" onclick="setEquipChoice(\''+esc(p[0])+'\')"><b>'+esc(p[0])+(state.equipChoice===p[0]?" ✓":"")+':</b> '+(Array.isArray(p[1])?p[1].map(esc).join(", "):"je koopt zelf met "+c.gold+" gp")+'</div>').join("")+'</div>';
  }
  html += '<h3>Toevoegen uit catalogus</h3><div class="row"><select id="gearselect" style="min-width:280px">';
  const all = [...WEAPONS.map(w=>w[1]), ...ARMOR.map(a=>a[1]), ...GEAR.map(g=>g[0]), ...PACKS.map(p=>p[0])];
  html += all.map(x=>'<option>'+esc(x)+'</option>').join("");
  html += '</select><button class="btn small" onclick="addGear()">+ Toevoegen</button></div>';
  if(state.equipExtra.length){
    html += '<h3>Toegevoegd</h3>' + state.equipExtra.map((x,i)=>'<span class="pill click" onclick="rmGear('+i+')">'+esc(x)+' ✕</span>').join(" ");
  }
  if(d.bg){
    html += '<h3>Uit je achtergrond ('+esc(d.bg.name)+')</h3><div>' + d.bg.equipment.map(x=>'<span class="pill">'+esc(x)+'</span>').join(" ") + '</div>';
  }
  return html;
}

function renderSheet(){
  const d = computeCharacter(state);
  let html = '<h2>Karakterblad — '+esc(state.name||"Naamloos held")+'</h2>';
  html += '<div class="info">'+(d.race?esc(d.race.name):"—")+" · "+(d.cls?esc(d.cls.name):"—")+" · Level "+d.lvl+" · "+(d.bg?esc(d.bg.name):"—")+" · "+esc(state.look.align)+'</div>';
  html += '<div class="kv">'+
    '<div><div class="k">HP max</div><div class="v">'+d.hp+'</div></div>'+
    '<div><div class="k">AC</div><div class="v">'+d.ac+'</div></div>'+
    '<div><div class="k">Initiative</div><div class="v">'+(d.init>=0?"+":"")+d.init+'</div></div>'+
    '<div><div class="k">Speed</div><div class="v">'+d.speed+' ft</div></div>'+
    '<div><div class="k">Prof. Bonus</div><div class="v">+'+d.PB+'</div></div>'+
    '<div><div class="k">Goud</div><div class="v">'+state.gold+' gp</div></div></div>';
  html += '<h3>Ability Scores</h3><table class="sheet"><tr>' + ABILITIES.map(a=>"<th>"+a[1]+"</th>").join("") + '</tr><tr>' + ABILITIES.map(a=>"<td><b>"+d.ab[a[0]]+"</b> ("+(d.m[a[0]]>=0?"+":"")+d.m[a[0]]+")</td>").join("") + '</tr></table>';
  html += '<h3>Saving Throws</h3><div>' + ABILITIES.map(a=>'<span class="pill'+(d.savesProf.has(a[0])?" prof":"")+'">'+a[1]+": "+((d.m[a[0]]+(d.savesProf.has(a[0])?d.PB:0))>=0?"+":"")+(d.m[a[0]]+(d.savesProf.has(a[0])?d.PB:0))+"</span>").join(" ") + '</div>';
  html += '<h3>Skills</h3><div>' + SKILLS.map(s=>{
    const p = d.skillsProf.has(s[0]), e = d.skillsExp.has(s[0]);
    const v = d.m[s[2].toLowerCase()] + (e?2*d.PB:(p?d.PB:0));
    return '<span class="pill'+(e?" exp":p?" prof":"")+'">'+s[1]+" ("+s[2]+"): "+(v>=0?"+":"")+v+"</span>";
  }).join(" ") + '</div>';
  html += '<h3>Uitrusting</h3><div>' + (state.equipment.length?state.equipment.map(esc).join(" · "):"—") + '</div>';
  html += '<h3>Aanvallen</h3>';
  if(d.attacks.length){
    html += '<table class="sheet"><tr><th>Wapen</th><th>Bonus</th><th>Schade</th><th>Eigenschappen</th></tr>' + d.attacks.map(a=>'<tr><td>'+esc(a.name)+'</td><td>+'+a.toHit+'</td><td>'+esc(a.dmg)+'</td><td>'+esc(a.props)+'</td></tr>').join("") + '</table>';
  } else html += '<div class="info">Voeg wapens toe in de Uitrusting-stap.</div>';
  if(d.casting){
    html += '<h3>Spellcasting</h3><div class="info">DC '+d.casting.dc+' · Attack +'+d.casting.attack+' · Ability '+d.casting.ability.toUpperCase()+'</div>';
    if(state.spells.cantrips.length) html += '<div class="spelllvl"><b>Cantrips:</b> '+state.spells.cantrips.map(esc).join(", ")+'</div>';
    if(state.spells.prepared.length){
      const sorted = state.spells.prepared.map(n=>SPELLS.find(s=>s[0]===n)).filter(Boolean).sort((a,b)=>a[1]-b[1]);
      let cur=-1;
      sorted.forEach(s=>{ if(s[1]!==cur){ cur=s[1]; html+='<div class="spelllvl"><b>'+(cur===0?"Cantrips":cur+".-level")+':</b> '; }
        html += esc(s[0])+", "; });
      html = html.replace(/, $/,"</div>");
    }
  }
  html += '<h3>Features & Traits</h3>';
  if(d.race) d.race.traits.forEach(t=>{ html += '<div class="trait"><b>'+esc(t.name)+':</b> '+esc(t.desc)+'</div>'; });
  if(d.cls) d.cls.features.forEach(f=>{ if(f.lvl<=d.lvl) html += '<div class="trait"><b>Lv'+f.lvl+" — "+esc(f.name)+':</b> '+esc(f.desc)+'</div>'; });
  html += '<h3>Gemaakte keuzes</h3>';
  for(const scope of ["race","class"]){
    for(const ch of activeChoices(scope)){
      const val = scopeStore(scope)[ch.id];
      if(!val) continue;
      let txt = "";
      if(Array.isArray(val)) txt = val.map(v=>ch.type==="skill"?SKILLMAP[v][1]:v).join(", ");
      else if(val.feat){ const f=byId(FEATS,val.feat); txt = f?f.name:val.feat; if(val.a) txt+=" ("+val.a.toUpperCase()+(val.b?"/"+val.b.toUpperCase():"")+")"; if(val.res) txt+=" ("+val.res.toUpperCase()+")"; }
      else if(val.boon) txt = val.boon+" ("+val.abil.toUpperCase()+")";
      if(txt) html += '<div class="trait"><b>'+esc(ch.label)+':</b> '+esc(txt)+'</div>';
    }
  }
  if(state.notes) html += '<h3>Notities</h3><p>'+esc(state.notes)+'</p>';
  html += '<div class="footer-actions no-print"><button class="btn" onclick="window.print()">🖨 Print / PDF</button><button class="btn ghost" onclick="exportChar()">⬇ Export JSON</button></div>';
  return html;
}

function render(){
  renderNav();
  const main = document.getElementById("main");
  const y = window.scrollY;
  const fns = [renderStart,renderRace,renderClass,renderBg,renderAbilities,renderSpells,renderEquip,renderSheet];
  main.innerHTML = fns[curStep]();
  window.scrollTo(0,y);
}
render();
