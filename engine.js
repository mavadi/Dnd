function mod(n){return Math.floor((n-10)/2);}
function pb(level){return 2+Math.floor((Math.max(1,level)-1)/4);}
function byId(arr,id){return arr.find(x=>x.id===id);}

const FINESSE = new Set(["dagger","dart","rapier","scimitar","sickle","whip"]);
const SKILLMAP = {}; SKILLS.forEach(s=>SKILLMAP[s[0]]=s);

function collectChoiceSelections(state, scope){
  const store = scope==="race" ? state.raceChoices : state.classChoices;
  const out = [];
  for(const key in store){
    const v = store[key];
    if(v===undefined || v===null) continue;
    if(scope==="class" && key.indexOf("feat")===0 && v.feat) out.push({kind:"feat", id:key, sel:v});
    if(scope==="class" && key.indexOf("boon")===0 && v.boon) out.push({kind:"boon", id:key, sel:v});
    if(Array.isArray(v)) out.push({kind:key, sel:v});
  }
  return out;
}

function computeCharacter(state){
  const cls = byId(CLASSES, state.classId);
  const race = byId(RACES, state.race);
  const bg = byId(BACKGROUNDS, state.background);
  const lvl = Math.min(20, Math.max(1, state.level||1));
  const ab = {str:8,dex:8,con:8,int:8,wis:8,cha:8};
  for(const k in state.abilities) if(typeof state.abilities[k]==="number") ab[k]=state.abilities[k];

  if(bg){
    if(state.bgAb && state.bgAb.three){ bg.abilities.forEach(a=>ab[ABILITIES.find(x=>x[1]===a)[0]]+=1); }
    else if(state.bgAb){
      const m={}; ABILITIES.forEach(x=>m[x[1]]=x[0]);
      if(state.bgAb.plus2) ab[m[state.bgAb.plus2]]+=2;
      if(state.bgAb.plus1 && state.bgAb.plus1!==state.bgAb.plus2) ab[m[state.bgAb.plus1]]+=1;
    }
  }

  const hpBonus = {v:0}, initBonus = {v:0};
  const extraSaves = [];
  let notes = [];
  for(const it of collectChoiceSelections(state,"class")){
    if(it.kind==="feat"){
      const f = byId(FEATS, it.sel.feat);
      if(!f) continue;
      if(f.asi==="21"){ if(it.sel.a) ab[it.sel.a.toLowerCase()]+=2; if(it.sel.b) ab[it.sel.b.toLowerCase()]+=1; }
      else if(f.asi==="11"){ if(it.sel.a) ab[it.sel.a.toLowerCase()]+=1; if(it.sel.b) ab[it.sel.b.toLowerCase()]+=1; }
      else if(f.asi==="1"){ if(it.sel.a) ab[it.sel.a.toLowerCase()]+=1; }
      if(f.id==="resilient" && it.sel.res){ ab[it.sel.res.toLowerCase()]+=1; extraSaves.push(it.sel.res.toLowerCase()); }
      if(f.id==="tough") hpBonus.v += 2*lvl;
      if(f.id==="alert") initBonus.v += 5;
    }
    if(it.kind==="boon" && it.sel.abil){ ab[it.sel.abil.toLowerCase()]+=1; }
  }
  if(cls){
    if(cls.id==="barbarian" && lvl>=20){ ab.str+=4; ab.con+=4; }
    if(cls.id==="monk" && lvl>=20){ ab.dex+=4; ab.wis+=4; }
  }

  const m = {}; ABILITIES.forEach(x=>m[x[0]]=mod(ab[x[0]]));
  const PB = pb(lvl);

  const skillsProf = new Set(), skillsExp = new Set();
  if(bg) bg.skills.forEach(s=>skillsProf.add(s));
  (state.classSkills||[]).forEach(s=>skillsProf.add(s));
  for(const scope of ["race","class"]){
    const defs = scope==="race" ? (race?race.choices:[]) : (cls?cls.choices:[]);
    for(const it of collectChoiceSelections(state,scope)){
      const ch = defs.find(c=>c.id===it.kind);
      if(!ch) continue;
      if(ch.type==="skill") it.sel.forEach(s=>skillsProf.add(s));
      if(ch.type==="expertise") it.sel.forEach(s=>{ if(skillsProf.has(s)) skillsExp.add(s); else skillsProf.add(s); });
    }
  }
  if(cls && cls.id==="rogue" && lvl>=15){ /* Slippery Mind: saves hieronder */ }

  const savesProf = new Set(cls?cls.saves:[]);
  extraSaves.forEach(s=>savesProf.add(s));
  if(cls && cls.id==="rogue" && lvl>=15){ savesProf.add("wis"); savesProf.add("cha"); }

  let hp = 0;
  if(cls){
    hp = cls.hd + m.con + (lvl-1)*(Math.floor(cls.hd/2)+1+m.con);
    if(race && race.id==="dwarf") hp += lvl;
    hp += hpBonus.v;
  }

  let ac = 10 + m.dex;
  const items = state.equipment||[];
  const hasShield = items.some(i=>i.toLowerCase().includes("schild")||i.toLowerCase()==="shield");
  let bestArmor = null, bestAC = ac;
  ARMOR.forEach(a=>{
    if(!items.some(i=>i.toLowerCase()===a[1].toLowerCase())) return;
    const dexAdd = a[4]===null ? m.dex : Math.min(m.dex, a[4]);
    const val = a[3] + dexAdd;
    if(val > bestAC){ bestAC = val; bestArmor = a; }
  });
  const barbUD = cls && cls.id==="barbarian" ? 10+m.dex+m.con : -1;
  const monkUD = cls && cls.id==="monk" ? 10+m.dex+m.wis : -1;
  let fsDefense = false;
  collectChoiceSelections(state,"class").forEach(it=>{
    if(Array.isArray(it.sel)) it.sel.forEach(x=>{ if(x==="Defense") fsDefense=true; });
  });
  if(bestArmor && fsDefense) bestAC += 1;
  ac = Math.max(bestAC, barbUD, monkUD) + (hasShield?2:0);

  let speed = race ? race.speed : 30;
  if(cls && cls.id==="barbarian" && lvl>=5) speed += 10;
  if(cls && cls.id==="ranger" && lvl>=5) speed += 10;
  if(cls && cls.id==="monk" && lvl>=2) speed += (lvl>=14?30: lvl>=10?20: lvl>=6?15:10);

  let casting = null;
  if(cls && cls.casting){
    const cAb = cls.casting.ability;
    casting = {
      ability:cAb, dc:8+PB+m[cAb], attack:PB+m[cAb],
      type:cls.casting.type,
      slots: cls.casting.type==="full" ? FULL_SLOTS[lvl-1] : cls.casting.type==="half" ? HALF_SLOTS[lvl-1] : null,
      pact: cls.casting.type==="pact" ? PACT_SLOTS[lvl-1] : null,
      cantripsKnown: cls.casting.cantrips[lvl-1],
      prepared: cls.casting.type==="full" ? FULL_PREP[lvl-1] : cls.casting.type==="half" ? HALF_PREP[lvl-1] : null
    };
  }

  const attacks = [];
  WEAPONS.forEach(w=>{
    const carried = items.some(i=>i.toLowerCase()===w[1].toLowerCase());
    if(!carried) return;
    let abilityMod;
    if(FINESSE.has(w[0])) abilityMod = Math.max(m.str,m.dex);
    else if(w[3]==="ranged") abilityMod = m.dex;
    else abilityMod = m.str;
    attacks.push({name:w[1], toHit:PB+abilityMod, dmg:w[4]+" "+w[5], props:w[6], cat:w[2]});
  });

  return {ab, m, PB, hp, ac, bestArmor: bestArmor?bestArmor[1]:null, hasShield, speed, init: m.dex+initBonus.v,
          savesProf, skillsProf, skillsExp, casting, attacks, cls, race, bg, lvl};
}
