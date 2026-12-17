const STYLE = `
:host{display:block;color:#233044;font:15px/1.45 var(--primary-font-family,system-ui),sans-serif;--ink:#233044;--muted:#63728a;--blue:#246895;--edge:#e6edf2;--shadow:0 15px 40px -29px #586d91,0 2px 8px #4b648009;container-type:inline-size}
*, *::before,*::after{box-sizing:border-box}
.skin{min-height:calc(100svh - var(--header-height,56px));width:100%;padding:clamp(16px,3.6cqw,42px);background:radial-gradient(ellipse at 92% 1%,#e9f2f9 0%,transparent 32%),radial-gradient(ellipse at 4% 34%,#eff2fc 0%,transparent 44%),linear-gradient(145deg,#f9fafc,#f3f5f8 65%,#f9fafb)}
.wrap{max-width:1220px;margin:0 auto}
.mast{display:flex;justify-content:space-between;align-items:end;gap:12px;margin:0 0 19px}
.brand{margin:0 0 6px;font-size:10px;font-weight:740;letter-spacing:.19em;color:#687993}
.brand i{display:inline-block;width:6px;height:6px;margin:0 5px 1px 0;border-radius:100%;background:#709cba}
h1,h2,h3,p{margin:0}
h1{font-size:clamp(25px,4.8cqw,44px);font-weight:785;line-height:1.15;letter-spacing:-.058em}
.clock{flex:none;text-align:right;color:#42546e}
.now{display:block;color:#2a425c;font-size:clamp(21px,4.3cqw,38px);font-weight:590;letter-spacing:-.06em;line-height:1.05;font-variant-numeric:tabular-nums}
.date{display:block;font-size:clamp(10px,2.55cqw,12px);margin-top:5px;font-weight:560}
.nav-wrap{position:relative;display:flex;gap:5px;padding:5px;border-radius:24px;background:#ffffffad;border:1px solid #ffffffed;box-shadow:var(--shadow);backdrop-filter:blur(14px)}
.nav{display:flex;flex:1;min-width:0;max-height:44px;gap:4px;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;scrollbar-width:none;align-items:center;touch-action:pan-x}
.nav::-webkit-scrollbar,.track::-webkit-scrollbar,.forecast-track::-webkit-scrollbar{display:none}
button{font:inherit;color:inherit;border:0;cursor:pointer;background:none;touch-action:manipulation}
button:focus-visible,.forecast-track:focus-visible{outline:2px solid #4083ad;outline-offset:-3px}
.tab{display:flex;align-items:center;gap:7px;flex:0 0 auto;padding:0 14px;min-height:44px;border-radius:18px;color:#576780;font-size:13px;font-weight:650;white-space:nowrap}
.tab[aria-selected=true]{color:#285777;background:linear-gradient(150deg,#f3f9fd,#e1eef6);box-shadow:inset 0 1px 1px #ffffff,0 2px 7px #5e91ac15}
.tab:hover,.arrow:hover{background-color:#e9f2f7}
.arrow{display:grid;place-items:center;color:#5f6f87;width:40px;border-radius:15px;flex:0 0 40px;font-size:21px}
.arrow:disabled{opacity:.24;cursor:default}
.ico{display:inline-block;width:21px;height:21px;flex:none;vertical-align:middle}
.tab .ico,.tab ha-icon{width:18px;height:18px;--mdc-icon-size:18px}
.status{display:flex;flex-wrap:wrap;gap:0;min-height:42px;margin:11px 0 17px;padding:4px 9px;align-items:center;background:linear-gradient(145deg,#ffffffeb,#ffffff9a);border:1px solid #fff;border-radius:19px;box-shadow:var(--shadow)}.status:empty{display:none}
.chip{display:inline-flex;align-items:center;gap:6px;color:#50617b;padding:7px 10px;font-size:12px;font-weight:650;white-space:nowrap}.chip:not(:last-child){border-right:1px solid #dce5ed}
.chip .ico{width:15px;height:15px;color:#7189a7}
.chip.on{color:#246692}.chip.on .ico{color:#3e7fa7}
.track{display:flex;overflow-x:auto;overflow-y:hidden;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;align-items:flex-start;min-height:340px}
.slide{min-width:0;flex:0 0 100%;scroll-snap-align:start;overflow:hidden;padding:0 1px 11px}
.home-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:13px;align-items:start}
.glass{background:linear-gradient(130deg,#ffffffeb,#ffffff93);border:1px solid #fff;border-radius:26px;box-shadow:var(--shadow)}
.weather{overflow:hidden;background:radial-gradient(ellipse at 87% 5%,#dfeefa,transparent 65%),linear-gradient(150deg,#f4faff,#eff6fb 60%,#f5f7fc);padding:16px 18px 13px;position:relative}
.weather-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.weather h2,.section-title{font-size:16px;letter-spacing:-.038em;font-weight:760}
.weather-tabs{display:flex;flex:none;align-items:center;padding:2px;gap:2px;border-radius:14px;background:#ffffffa8}
.weather-tabs button{padding:0 10px;min-height:36px;font-size:12px;color:#506782;font-weight:650;border-radius:11px}
.weather-tabs button[aria-pressed=true]{background:#dceaf4;color:#245e86;box-shadow:inset 0 1px 1px #ffffffd9}
.forecast-track{height:224px;overflow-y:auto;overscroll-behavior-y:contain;scroll-snap-type:y mandatory;scrollbar-width:none;margin-top:6px;border-radius:13px}
.forecast-screen{height:100%;scroll-snap-align:start;padding:4px 2px;display:flex;flex-direction:column;justify-content:center}
.today-center{display:grid;grid-template-columns:minmax(0,1fr) minmax(65px,.48fr);align-items:center;min-height:136px}
.temp{font-size:clamp(47px,9.8cqw,73px);font-weight:590;line-height:.98;letter-spacing:-.092em;color:#284862}
.condition{font-size:16px;font-weight:650;margin-top:7px;color:#465e78}
.highlow{font-size:12px;margin-top:4px;color:#566d87;font-weight:600}
.hero-icon{display:grid;place-items:center;color:#6a94b6;justify-self:center}
.hero-icon .ico{width:clamp(53px,13cqw,104px);height:auto;filter:drop-shadow(0 7px 9px #6e9bbe35);stroke-width:.92}
.hero-icon.sun .ico{color:#b48f43}
.metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;padding-top:12px;border-top:1px solid #6c9fba26}
.metric{min-width:0;font-size:10px;color:#5f748c}
.metric strong{display:block;font-size:clamp(11px,3.3cqw,15px);letter-spacing:-.04em;color:#2d4660;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.week-row{display:grid;grid-template-columns:42px 22px 31px 32px minmax(20px,1fr) 31px;gap:5px;align-items:center;min-height:29px;font-size:12px;color:#49617c;font-variant-numeric:tabular-nums}
.week-row+.week-row{border-top:1px solid #97b1c31e}
.week-row strong{font-size:12px;color:#334c65;font-weight:660}
.week-row .ico{width:17px;height:17px;color:#5b84a0}
.week-row .rain{font-size:10px;color:#326a91}
.range{position:relative;background:#dce7ee;height:5px;border-radius:10px;}
.range i{position:absolute;height:5px;border-radius:10px;background:linear-gradient(90deg,#76b0d5,#c5cbaa,#e4be6b)}
.high{font-weight:670;text-align:right}.low{text-align:right}.placeholder{font-size:13px;color:#5b7188}
.dwain-insights:empty{display:none}
.section-title{display:flex;align-items:center;gap:8px;margin:0 0 8px;color:#364963}
.section-title .ico{color:#70869f;width:18px;height:18px}
.groups{display:grid;grid-template-columns:minmax(0,1fr);gap:15px;align-items:start}
.group{padding:14px 14px 12px}
.tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.tile{min-width:0;min-height:94px;position:relative;padding:10px;text-align:left;border-radius:17px;border:1px solid #ebf0f5;background:linear-gradient(142deg,#fff,#f5f7fa);display:flex;flex-direction:column;align-items:flex-start;gap:6px;justify-content:center}
.tile[aria-pressed=true]{border-color:#d8e9f4;background:linear-gradient(140deg,#f8fcff,#e9f5fd)}
.tile.offline{background:#f3f5f780;color:#65758a}
.tile .symbol{display:grid;place-items:center;width:30px;height:27px;color:#6e859d;}
.tile[aria-pressed=true] .symbol{color:#3a7eab}
.tile .symbol .ico,.tile .symbol ha-icon{width:22px;height:22px;--mdc-icon-size:22px}
.tile strong{font-size:13px;font-weight:720;letter-spacing:-.025em;word-break:keep-all;overflow-wrap:anywhere}
.tile small{color:#62758b;font-size:11px;line-height:1.2}
.tile b{position:absolute;right:10px;top:12px;width:6px;height:6px;border-radius:50%;background:#cbd5df}
.heat-tile{grid-column:1/-1;gap:9px;padding:11px}
.heat-tile.heating-on{border-color:#f2dfc4;background:linear-gradient(140deg,#fffefa,#fff4e3)}
.heat-tile.heating-on .symbol{color:#92521c}
.heat-heading{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:7px;align-items:center;width:100%}
.heat-heading small{display:block;margin-top:3px}
.heat-readings{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:100%;gap:7px}
.heat-readings>div{padding:6px 10px;border-radius:10px;background:#ffffffa6;display:grid;gap:2px;font-weight:700;font-size:16px;font-variant-numeric:tabular-nums}
.heat-adjust{display:grid;grid-template-columns:minmax(44px,1fr) minmax(44px,1fr) minmax(44px,1fr);width:100%;gap:6px}
.heat-btn,.heat-details{min-height:44px;border:1px solid #dce5ee;border-radius:12px;background:#ffffffb8;font:inherit;color:#30526c;padding:0 10px;white-space:nowrap}
.heat-btn:active,.heat-details:active{background:#e9f2f8}
.heat-btn:disabled{opacity:.42;cursor:default}
.heat-adjust .heat-btn{font-size:20px;font-weight:680}
.heat-details,.heat-heading .heat-btn{font-size:12px;font-weight:700}
.tile[aria-pressed=true] b{background:#4898c8;box-shadow:0 0 0 3px #4898c819}
.empty{padding:24px;color:#60758d;font-size:14px}
.error{min-height:22px;color:#a3444c;font-size:12px}
@container (min-width:720px){.home-grid:has(.dwain-insights:not(:empty)){grid-template-columns:minmax(0,1.22fr) minmax(0,1fr)}.groups{grid-template-columns:repeat(2,minmax(0,1fr))}.status{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}}
@container (max-width:410px){.skin{padding:13px}.arrow{display:none}.tab{padding-inline:11px}.weather{padding-inline:13px}.week-row{gap:4px;grid-template-columns:38px 17px 26px 28px minmax(18px,1fr) 28px}}
@media(orientation:landscape){.status{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}}
@media(orientation:portrait){.status{flex-wrap:wrap;overflow:visible}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important}}
`;


const ICON = {
home:'<path d="m3 11 9-7 9 7m-15-2v10h12V9m-9 10v-6h6v6"/>',
room:'<path d="M5 20V5h12v15M3 20h18m-8-8v2"/>',
light:'<path d="M9 18h6m-5 3h4m-5-5c0-2-3-3-3-7a6 6 0 1 1 12 0c0 4-3 5-3 7zM1 9h2m18 0h2m-20-6 2 2m14 0 2-2"/>',
fan:'<circle cx="12" cy="12" r="2"/><path d="M11 10c-6-4-7-6-3-8 4-1 6 3 5 8m1 1c5-6 8-4 8-1 1 4-4 5-8 3m-3 1c0 8-3 9-6 6-3-3 0-6 5-7"/>',
temp:'<path d="M9 15V5a3 3 0 0 1 6 0v10a5 5 0 1 1-6 0zm3-7v8"/><circle cx="12" cy="18" r="1"/>',
humid:'<path d="M12 3c-3 5-7 9-7 13a7 7 0 0 0 14 0c0-4-4-8-7-13zM8 16c0 2 1 3 3 3"/>',
plug:'<path d="M7 3v5m10-5v5M5 8h14v3a7 7 0 0 1-14 0zm7 10v4"/>',
sensor:'<circle cx="12" cy="12" r="2"/><path d="M7 7a7 7 0 0 0 0 10m10-10a7 7 0 0 1 0 10M4 4a11 11 0 0 0 0 16m16-16a11 11 0 0 1 0 16"/>',
window:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 4v16M5 12h14"/>',
media:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
vacuum:'<circle cx="12" cy="12" r="9"/><path d="M6 10h12m-8 4h4"/>',
air:'<path d="M3 8h13a2.5 2.5 0 1 0-2.5-2.5M3 12h17a2 2 0 1 1-2 2M3 16h8a2 2 0 1 1-2 2"/>',
cloud:'<path d="M6.5 19a4.5 4.5 0 1 1 .4-9A5.6 5.6 0 0 1 18 11a4 4 0 1 1 .5 8z"/>',
partly:'<path d="M4 5l1 1m3-4v2M2 9h2m8-4-1 1M8 11a3.3 3.3 0 1 1 3-5M6.5 20a4 4 0 1 1 .5-8 5 5 0 0 1 10 0 4 4 0 1 1 .5 8z"/>',
sun:'<circle cx="12" cy="12" r="4.5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M20 4l-2 2M4 20l2-2"/>',
moon:'<path d="M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12z"/>',
rain:'<path d="M6 15a3.5 3.5 0 1 1 .5-7 5.5 5.5 0 0 1 10.5 1 3 3 0 1 1 .5 6m-8 1-2 4m6-4-2 4m6-4-2 4"/>',
snow:'<path d="M6 15a3.5 3.5 0 1 1 .5-7 5.5 5.5 0 0 1 10.5 1 3 3 0 1 1 .5 6M8 19h.1m4 2h.1m4-2h.1"/>',
next:'<path d="m10 6 6 6-6 6"/>', prev:'<path d="m14 6-6 6 6 6"/>'
};
const GROUPS = {
light:['조명','light'],climate:['냉난방','temp'],air:['환기·공기','fan'],cover:['창문·커튼','window'],
switch:['전원','plug'],sensor:['센서','sensor'],media_player:['미디어','media'],vacuum:['로봇청소기','vacuum'],other:['기타 기기','sensor']
};
const WEATHER = {sunny:['맑음','sun'],'clear-night':['맑음','moon'],partlycloudy:['구름 조금','partly'],cloudy:['흐림','cloud'],rainy:['비','rain'],pouring:['많은 비','rain'],lightning:['뇌우','rain'],'lightning-rainy':['천둥과 비','rain'],snowy:['눈','snow'],'snowy-rainy':['눈·비','snow'],hail:['우박','snow'],fog:['안개','cloud'],windy:['강풍','air'],'windy-variant':['바람','air'],exceptional:['특이 기상','cloud']};
const DEFAULT = {title:'우리 집',room_order:[],hidden_areas:[],hidden_entities:[],entity_overrides:{},area_overrides:{},include_unassigned:false,use_dwains_summary:true,use_dwains_visibility:true,forecast_days:7};
const MDI=/^mdi:[a-z0-9-]{1,80}$/;
const array=x=>Array.isArray(x)?x:[];
const list=x=>Array.isArray(x)?x:(typeof x==='string'?[x]:[]);
const classes=x=>list(x).filter(v=>typeof v==='string'&&/^[a-z_]{1,40}$/.test(v)).slice(0,12);
const SUMMARY_NAMES={temperature:['온도','temp'],humidity:['습도','humid'],carbon_dioxide:['CO₂','air'],illuminance:['조도','sun'],pm25:['PM2.5','air'],pm10:['PM10','air'],volatile_organic_compounds:['VOC','air'],pressure:['기압','air']};
const entries=x=>Array.isArray(x)?x:Object.values(x??{});
const escapeHtml=x=>String(x??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const icon=name=>MDI.test(name||'')?'<ha-icon aria-hidden="true" icon="'+escapeHtml(name)+'"></ha-icon>':'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+(ICON[name]||ICON.sensor)+'</svg>';
const finite=x=>x!==null&&x!==undefined&&x!==''&&Number.isFinite(Number(x));
const reading=(x,unit='',digits=0)=>finite(x)?Number(x).toLocaleString('ko-KR',{maximumFractionDigits:digits})+unit:'—';
const offline=x=>!x||['unavailable','unknown','none'].includes(x.state);
const isIndoorAqi=(id,a,label)=> {
  const key=[id,a.friendly_name,label].filter(Boolean).join(' ').replace(/[._-]/g,' ');
  return !/\boutdoor\b|\boutside\b|실외|외부|야외/.test(key.toLowerCase()) &&
    (['aqi','air_quality_index'].includes(a.device_class)||
     /\baqi\b|\bair quality index\b|\bindoor air quality\b|공기\s*질\s*지수/i.test(key));
};
function heatControls(st){
  const a=st?.attributes||{}, modes=list(a.hvac_modes);
  if(!modes.includes('heat'))return null;
  const online=!offline(st);
  const on=st.state==='heat'||st.state==='heat_cool'||st.state==='auto';
  const status=!online?'연결 안 됨':st.state==='off'?'꺼짐':st.state==='heat'?
    (a.hvac_action==='heating'?'켜짐 · 가열 중':a.hvac_action==='idle'?'켜짐 · 대기 중':'켜짐'):
    ({auto:'자동',heat_cool:'냉난방 자동',cool:'냉방',fan_only:'송풍',dry:'제습'}[st.state]||st.state);
  const current=finite(a.current_temperature)?Number(a.current_temperature):null;
  const target=finite(a.temperature)?Number(a.temperature):null;
  const step=finite(a.target_temp_step)&&Number(a.target_temp_step)>0?Number(a.target_temp_step):1;
  const min=finite(a.min_temp)?Number(a.min_temp):null, max=finite(a.max_temp)?Number(a.max_temp):null;
  // Some thermostats wake when their setpoint changes. Keep power and target separate.
  const adjust=online&&st.state==='heat'&&target!==null&&(!finite(a.supported_features)||(Number(a.supported_features)&1)===1);
  const next=direction=>{
    if(!adjust)return null;
    const value=Number((target+step*direction).toFixed(4));
    const bound=direction<0?min:max;
    return bound!==null&&(direction<0?value<bound:value>bound)?null:value;
  };
  const mode=online?(on?(modes.includes('off')?'off':null):'heat'):null;
  return {status,current,target,on,mode,down:next(-1),up:next(1)};
}
const slug=x=>String(x||'').split('.')[0];
const ko=(a,b)=>a.localeCompare(b,'ko');
const arrayToMap=(x,field)=>Object.fromEntries(entries(x).filter(r=>r?.[field]).map(r=>[r[field],r]));
const weatherInfo=x=>WEATHER[x]||['날씨 확인 중','cloud'];
const tzDate=(v,zone)=>{try{return new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(v))}catch{return ''}};
function chooseEntity(hass,config){
  if(config.weather_entity)return /^weather\.[a-z0-9_]+$/.test(config.weather_entity)?config.weather_entity:null;
  const ids=Object.keys(hass?.states||{}).filter(x=>x.startsWith('weather.'));
  return ids.find(x=>!offline(hass.states[x]))||ids[0]||null;
}
function groupFor(domain,a,text){
  if(domain==='switch'){
    if(a.device_class==='light'||/조명|전등|무드등|light|lamp|led_strip/i.test(text))return 'light';
    if(/환풍|환기|공기청정|선풍|air_purifier|ventilat|fan/i.test(text))return 'air';
  }
  if(['fan','humidifier','air_purifier'].includes(domain))return 'air';
  if(['sensor','binary_sensor'].includes(domain))return 'sensor';
  return Object.hasOwn(GROUPS,domain)?domain:null;
}
const ENTITY_ID=/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/;
function collectCardEntities(root){
  const ids=new Set();let visited=0;
  const branches=['cards','card','sections','columns','rows','row','elements','chips','groups','items','tiles','buttons','entities'];
  const add=x=>{if(typeof x==='string'&&ENTITY_ID.test(x))ids.add(x);};
  const walk=(v,depth)=>{
    if(!v||typeof v!=='object'||depth>12||++visited>500)return;
    if(Array.isArray(v)){for(const item of v.slice(0,120))walk(item,depth+1);return;}
    add(v.entity);
    add(v.entity_id);
    add(v.input_entity);
    if(Array.isArray(v.entities))for(const item of v.entities.slice(0,120)){
      if(typeof item==='string')add(item);else walk(item,depth+1);
    }
    for(const key of branches)if(Object.hasOwn(v,key))walk(v[key],depth+1);
  };
  walk(root,0);
  return [...ids];
}
function buildRooms(h,config,reg){
  const dw=config.use_dwains_visibility===false?null:reg.dwainsVisibility;
  const areas=arrayToMap(reg.areas,'area_id');
  const devices=arrayToMap(reg.devices,'id');
  const entityEntries=arrayToMap(reg.entities,'entity_id');
  const source=Object.values(areas).map(a=>{
    const o=config.area_overrides?.[a.area_id]??{};
    return {id:a.area_id,label:o.name||a.name||a.area_id,icon:o.icon||config.legacy_dwains_icons?.[a.area_id]||a.icon||'room',entities:[],summary:[]};
  }).filter(a=>!dw?.disabledAreas.has(a.id)&&!array(config.hidden_areas).includes(a.id)&&config.area_overrides?.[a.id]?.hidden!==true);
  if(config.include_unassigned)source.push({id:'_other',label:'미지정',icon:'room',entities:[],summary:[]});
  const by=Object.fromEntries(source.map(a=>[a.id,a]));
  for(const [id,state] of Object.entries(h.states||{})){
    const domain=slug(id), a=state.attributes||{}, r=entityEntries[id]||{}, o=config.entity_overrides?.[id]??{};
    const legacyEntity=dw?.entities.get(id);
    const device=devices[r.device_id||r.di]||{};
    const area=r.area_id||r.ai||device.area_id||a.area_id||'_other';
    const label=o.name||legacyEntity?.name||r.name||a.friendly_name||r.en||id;
    const group=Object.hasOwn(GROUPS,o.group)?o.group:groupFor(domain,a,label+' '+id);
    const deviceClass=domain==='sensor'&&isIndoorAqi(id,a,label)?'liquid_indoor_aqi':a.device_class;
    const explicitHide=o.hidden===true||array(config.hidden_entities).includes(id);
    const isRegistryHidden=r.disabled_by||r.hidden_by||r.hb||(!dw&&(r.entity_category||r.ec!=null));
    const disabled=isRegistryHidden||legacyEntity?.disabled||explicitHide;
    // Dwains includes hidden-in-room sensors in room mini summaries unless
    // disabled or excluded. Keep the miniature status and control list separate.
    if(!disabled&&!legacyEntity?.excluded&&group&&Object.hasOwn(by,o.area||area)){
      const relevant=['light','air','climate','cover'].includes(group)
          || domain==='binary_sensor' || !!deviceClass;
      if(relevant)by[o.area||area].summary.push({id,label,domain,group,state,deviceClass,
        icon:group==='sensor'?'sensor':GROUPS[group][1]});
    }
    if(explicitHide||r.disabled_by)continue;
    if(array(config.include_domains).length&&!config.include_domains.includes(domain))continue;
    if(domain==='media_player'&&/music.assistant/i.test(r.platform||r.pl||id))continue;
    const customRooms=dw?.roomsByCustomEntity.get(id)||[];
    // Dwains applies room-hide and unavailable filters to its generated tiles,
    // not to explicit references rendered by user-authored cards.
    const normalVisible=!disabled&&!legacyEntity?.hidden&&!legacyEntity?.hiddenInArea&&!(dw?.hideUnavailable&&state.state==='unavailable');
    const tileGroup=group||(dw&&(entityEntries[id]||customRooms.length)?'other':null);
    if(!tileGroup)continue;
    const targets=[...new Set([...(normalVisible?[o.area||area]:[]),...customRooms])].map(x=>by[x]).filter(Boolean);
    if(!targets.length)continue;
    const allow=['light','fan','switch','humidifier'].includes(domain)&&!/(?:엘리베이터|현관|도어락|차고|차단기|시동|가스|난방|보일러|비상|보안|가스밸브|elevator|door|garage|valve|lock|boiler|engine|alarm|breaker)/i.test(label+' '+id);
    const grp=GROUPS[tileGroup];
    const glyph=o.icon||config.legacy_dwains_icons?.[id]||(group==='sensor'?({temperature:'temp',humidity:'humid',carbon_dioxide:'air',window:'window',door:'window'}[a.device_class]||'sensor'):grp[1]);
    for(const target of targets){
      const customOnly=target.id!==(o.area||area)||!normalVisible;
      const ordered=dw?.cardRankByArea.get(target.id);
      const directRank=ordered?.get('entity:'+id),customRank=dw?.customRankByArea.get(target.id)?.get(id);
      target.entities.push({id,label,domain,group:tileGroup,icon:glyph,toggle:allow&&(!customOnly||domain==='light'||tileGroup==='light')&&o.action!=='more-info',state,deviceClass,climateInline:o.action!=='more-info',excluded:legacyEntity?.excluded===true,legacyCustom:customOnly,legacySort:directRank??customRank??(1000+(legacyEntity?.sort??99))});
    }
  }
  const rank=(r,list)=>{const i=list.indexOf(r);return i<0?1e6:i};
  for(const a of source)a.entities.sort((x,y)=>rank(x.id,array(config.entity_order))-rank(y.id,array(config.entity_order))||x.legacySort-y.legacySort||ko(x.label,y.label));
  return source.sort((a,b)=>rank(a.id,array(config.room_order))-rank(b.id,array(config.room_order))||rank(a.label,array(config.room_order))-rank(b.label,array(config.room_order))||(dw?.areaSort.get(a.id)??99)-(dw?.areaSort.get(b.id)??99)||ko(a.label,b.label));
}
function labelState(h,e){
  const s=e.state;
  if(offline(s))return '연결 안 됨';
  if(e.toggle)return s.state==='on'?'켜짐':'꺼짐';
  if(s.attributes?.unit_of_measurement&&finite(s.state))return reading(s.state,' '+s.attributes.unit_of_measurement,2);
  if(e.domain==='climate'&&finite(s.attributes?.current_temperature))return ({heat:'난방',cool:'냉방',off:'꺼짐'}[s.state]||s.state)+' · '+reading(s.attributes.current_temperature,'°',1);
  return h.formatEntityState?.(s)||({open:'열림',closed:'닫힘',on:'켜짐',off:'꺼짐',playing:'재생 중',idle:'대기',docked:'충전 중'}[s.state]??s.state);
}


class DwainMoreLiquid extends HTMLElement{
  constructor(){
    super();
    this.attachShadow({mode:'open'});
    this.cfg=DEFAULT;this.reg={};this.rooms=[];this.mode=0;
    this.sh=this.shadowRoot;
    this.sh.innerHTML='<style>'+STYLE+'</style><div class="skin"><main class="wrap"><header class="mast"><div><p class="brand"><i></i>DWAIN MORE · LIQUID</p><h1></h1></div><div class="clock"><time class="now"></time><span class="date"></span></div></header><div class="nav-wrap"><button class="arrow" data-move="-1" aria-label="이전 방">'+icon('prev')+'</button><nav class="nav" role="tablist" aria-label="공간"></nav><button class="arrow" data-move="1" aria-label="다음 방">'+icon('next')+'</button></div><div class="status" aria-label="선택된 공간 상태"></div><div class="track" aria-label="방 화면"></div><div class="error" role="status"></div></main></div>';
    this.q=x=>this.sh.querySelector(x);
    this.q('.track').addEventListener('scroll',()=>{
      if(this.scrollRaf)return;
      this.scrollRaf=requestAnimationFrame(()=>{
        this.scrollRaf=0;
        const t=this.q('.track'), i=Math.round(t.scrollLeft/Math.max(1,t.clientWidth));
        if(i!==this.mode){this.mode=i;this.refreshSelection();}
      });
    },{passive:true});
    this.sh.addEventListener('click',e=>this.clicked(e));
    this.sh.addEventListener('keydown',e=>this.keys(e));
    this.resize=new ResizeObserver(()=>{const w=this.q('.track').clientWidth;if(w!==this.trackWidth){this.trackWidth=w;this.go(this.mode,false);}});
  }
  static getStubConfig(h){return {type:'custom:dwain-more-liquid',weather_entity:chooseEntity(h,{}),title:DEFAULT.title}}
  getCardSize(){return 8}
  setConfig(config){
    this.cfg={...DEFAULT,...config};
    this.q('h1').textContent=this.cfg.title;
    this.structure=null;
    this.queue();
  }
  set hass(h){
    const connectionChanged=this.h?.connection!==h?.connection;
    this.h=h;
    if(connectionChanged){this.regConnection=null;this.forecastKey=null;}
    this.queue();
  }
  connectedCallback(){
    this.q('h1').textContent=this.cfg.title;
    this.updateClock();
    this.timer=setInterval(()=>this.updateClock(),15000);
    this.resize.observe(this.q('.track'));
    this.queue();
  }
  disconnectedCallback(){
    clearInterval(this.timer);
    this.resize.disconnect();
    this.forecastKey=null;
    this.stopForecast?.();
    this.stopForecast=null;
    this.regConnection=null;
    this.stopRegs?.();
    this.stopRegs=null;
  }
  updateClock(){
    if(!this.isConnected)return;
    const zone=this.h?.config?.time_zone, now=new Date();
    try{
      this.q('.now').textContent=new Intl.DateTimeFormat('ko-KR',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:zone}).format(now);
      this.q('.date').textContent=new Intl.DateTimeFormat('ko-KR',{month:'long',day:'numeric',weekday:'long',timeZone:zone}).format(now);
    }catch{}
  }
  queue(){
    if(this.renderRaf)return;
    this.renderRaf=requestAnimationFrame(()=>{this.renderRaf=0;if(this.isConnected&&this.h)this.refresh();});
  }
  async ensureRegistry(){
    const h=this.h, token=h.connection??h.callWS;
    if(!token||token===this.regConnection)return;
    this.regConnection=token;
    this.dwainsRead=false;
    this.dwains=null;
    this.dwainsPending=this.cfg.use_dwains_summary!==false||this.cfg.use_dwains_visibility!==false;
    this.stopRegs?.();
    this.stopRegs=null;
    const load=async()=>{
      if(!h.callWS)return;
      const vals=await Promise.allSettled(['area','device','entity'].map(s=>h.callWS({type:'config/'+s+'_registry/list'})));
      if(this.regConnection!==token)return;
      const val=i=>vals[i].status==='fulfilled'?vals[i].value:null;
      let ents=val(2);
      if(!ents){
        try{const out=await h.callWS({type:'config/entity_registry/list_for_display'});
          ents=array(out?.entities??out).map(x=>({...x,entity_id:x.entity_id??x.ei}));
        }catch{}
      }
      if(this.regConnection!==token)return;
      this.reg={areas:val(0),devices:val(1),entities:ents};
      if((this.cfg.use_dwains_summary!==false||this.cfg.use_dwains_visibility!==false)&&!this.dwainsRead){
        this.dwainsRead=true;
        try{
          const dd=await h.callWS({type:'dwains_more/configuration/get'});
          if(this.regConnection!==token)return;
          if(!dd||typeof dd!=='object')return;
          const settings=dd.homepage_header??{};
          const legacyAreas=Object.entries(dd.areas||{});
          const legacyEntities=Object.entries(dd.entities||{});
          const sort=x=>Number.isFinite(Number(x))&&x?Number(x):99;
          const cardRankByArea=new Map(legacyAreas.map(([k,v])=>[k,new Map(array(v?.room_card_order).filter(x=>typeof x==='string').map((card,i)=>[card,i]))]));
          const customRankByArea=new Map(), roomsByCustomEntity=new Map();
          for(const [area,definitions] of Object.entries(dd.area_cards||{})){
            const order=cardRankByArea.get(area), ranks=new Map();
            for(const [name,definition] of Object.entries(definitions||{})){
              const rank=order?.get('card:'+name)??(definition?.position==='bottom'?5000:900);
              for(const id of collectCardEntities(definition)){
                ranks.set(id,Math.min(ranks.get(id)??Infinity,rank));
                const rooms=roomsByCustomEntity.get(id)||[];
                if(!rooms.includes(area))rooms.push(area);
                roomsByCustomEntity.set(id,rooms);
              }
            }
            customRankByArea.set(area,ranks);
          }
          this.dwains={
            visibility:{
              roomsByCustomEntity,customRankByArea,cardRankByArea,
              disabledAreas:new Set(legacyAreas.filter(([,v])=>v?.disabled).map(([k])=>k)),
              areaSort:new Map(legacyAreas.map(([k,v])=>[k,sort(v?.sort_order)])),
              hideUnavailable:Boolean(settings.hide_unavailable_entities),
              entities:new Map(legacyEntities.map(([k,v])=>[k,{
                name:typeof v?.friendly_name==='string'?v.friendly_name:'',
                hidden:Boolean(v?.hidden),hiddenInArea:v?.hidden_in_area===true,disabled:Boolean(v?.disabled),excluded:Boolean(v?.excluded),
                sort:sort(v?.grouped_sort_order||v?.sort_order)
              }]))
            },
            numeric:classes(settings.area_sensor_device_classes),
            binary:classes(settings.area_binary_sensor_device_classes),
            ids:list(settings.area_binary_sensor_entities).filter(x=>typeof x==='string'&&/^binary_sensor\.[a-z0-9_]{1,120}$/.test(x)).slice(0,60),
            areaIcons:Object.fromEntries(legacyAreas.filter(([,v])=>!v?.hide_icon&&MDI.test(v?.icon||'')).map(([k,v])=>[k,v.icon]))
          };
        }catch{}finally{if(this.regConnection===token){this.dwainsPending=false;this.queue();}}
      }else this.queue();
    };
    load();
    if(h.connection?.subscribeEvents){
      const subs=['area_registry_updated','device_registry_updated','entity_registry_updated'].map(type=>Promise.resolve(h.connection.subscribeEvents(load,type)).catch(()=>null));
      const reload=()=>{this.dwainsRead=false;load();};
      const eventType='dwains_more_config_reload';
      const cfgSub=h.connection.subscribeMessage?Promise.resolve(h.connection.subscribeMessage(reload,{type:'dwains_more/event/subscribe',event_type:eventType})).catch(()=>h.connection.subscribeEvents(reload,eventType)).catch(()=>null):Promise.resolve(h.connection.subscribeEvents(reload,eventType)).catch(()=>null);
      if(this.cfg.use_dwains_visibility!==false||this.cfg.use_dwains_summary!==false)subs.push(cfgSub);
      this.stopRegs=()=>subs.forEach(p=>p.then(fn=>fn?.()));
    }
  }
  startForecast(id){
    const h=this.h, c=h.connection;
    if(this.forecastKey===id)return;
    this.forecastKey=id;
    this.stopForecast?.();
    this.stopForecast=null;
    this.daily=[];
    this.forecastMode='loading';
    if(!id)return;
    if(!c?.subscribeMessage){this.forecastMode='unavailable';return}
    const token={};this.forecastToken=token;
    const p=Promise.resolve(c.subscribeMessage(message=>{
      if(this.forecastToken!==token||this.forecastKey!==id)return;
      this.daily=array(message?.forecast??message?.event?.forecast);
      this.forecastMode='ready';this.queue();
    },{type:'weather/subscribe_forecast',forecast_type:'daily',entity_id:id})).catch(()=>{
      if(this.forecastToken===token&&this.forecastKey===id){this.forecastMode='unavailable';this.queue();}
      return null;
    });
    this.stopForecast=()=>{if(this.forecastToken===token)this.forecastToken=null;p.then(fn=>fn?.()).catch(()=>{});};
  }
  refresh(){
    const h=this.h;
    this.ensureRegistry();
    const id=chooseEntity(h,this.cfg);
    this.startForecast(id);
    const areas=this.reg.areas??h.areas;
    const devices=this.reg.devices??h.devices;
    const entities=this.reg.entities??h.entities;
    const config=this.cfg.use_dwains_summary!==false&&this.dwains?{...this.cfg,legacy_dwains_icons:{...this.dwains.areaIcons,...this.cfg.legacy_dwains_icons}}:this.cfg;
    const rooms=this.dwainsPending&&!this.dwains?[]:buildRooms(h,config,{areas,devices,entities,dwainsVisibility:this.dwains?.visibility});
    const next=[{id:'_home',label:'홈',icon:'home',entities:[]},...rooms];
    const structure=JSON.stringify(next.map(x=>[x.id,x.label,x.icon]));
    const old=this.rooms[this.mode]?.id;
    this.rooms=next;
    if(this.structure!==structure){
      this.structure=structure;
      this.navSelection=null;
      this.mode=Math.max(0,next.findIndex(x=>x.id===old));
      this.q('.nav').innerHTML=next.map((x,i)=>'<button role="tab" id="tab-'+i+'" aria-controls="slide-'+i+'" class="tab" data-room="'+i+'">'+icon(x.icon)+escapeHtml(x.label)+'</button>').join('');
      this.q('.track').innerHTML=next.map((x,i)=>'<section id="slide-'+i+'" class="slide" role="tabpanel" aria-labelledby="tab-'+i+'"></section>').join('');
      this.q('.track').scrollLeft=this.mode*this.q('.track').clientWidth;
    }
    this.renderHome(id);
    if(typeof updateDwainLiquidInsights==='function')updateDwainLiquidInsights(this.q('.dwain-insights'),h,this.cfg);
    rooms.forEach((a,i)=>this.renderRoom(a,i+1));
    this.refreshSelection();
    this.updateClock();
  }
  renderHome(id){
    const slide=this.q('#slide-0');
    if(!slide.querySelector('.weather')){
      slide.innerHTML='<div class="home-grid"><article class="weather glass"><div class="weather-top"><h2>날씨</h2><div class="weather-tabs" aria-label="날씨 보기"><button data-weather="0" aria-pressed="true">오늘</button><button data-weather="1" aria-pressed="false">주간</button></div></div><div class="forecast-track" tabindex="0" aria-label="위아래로 스크롤하여 날씨 보기"><div class="forecast-screen today"></div><div class="forecast-screen week"></div></div></article><div class="dwain-insights"></div></div>';
      slide.querySelector('.forecast-track').addEventListener('scroll',()=>{
        const t=slide.querySelector('.forecast-track');
        const p=Math.round(t.scrollTop/Math.max(1,t.clientHeight));
        for(const b of slide.querySelectorAll('[data-weather]'))b.setAttribute('aria-pressed',String(Number(b.dataset.weather)===p));
      },{passive:true});
    }
    const w=this.h.states[id], a=w?.attributes||{}, zone=this.h.config?.time_zone;
    const current=tzDate(Date.now(),zone);
    const data=(this.daily?.length?this.daily:array(a.forecast)).filter(x=>x?.datetime&&tzDate(x.datetime,zone)>=current).slice(0,Math.max(1,Math.min(7,Number(this.cfg.forecast_days)||7)));
    const today=data.find(x=>tzDate(x.datetime,zone)===current)||{};
    const [label,glyph]=weatherInfo(w?.state);
    const temp=a.temperature_unit||'°';
    const t=x=>reading(x,temp==='°'?'°':temp,1);
    const metric=(name,value)=>'<div class="metric">'+name+'<strong>'+escapeHtml(value)+'</strong></div>';
    this.replace(slide.querySelector('.today'),offline(w)?'<p class="placeholder">'+(id?'현재 날씨를 불러올 수 없습니다.':'연결된 날씨 엔티티가 없습니다.')+'</p>':
      '<div class="today-center"><div><div class="temp">'+escapeHtml(reading(a.temperature,'°',1))+'</div><p class="condition">'+escapeHtml(label)+'</p><p class="highlow">최고 '+escapeHtml(t(today.temperature))+' · 최저 '+escapeHtml(t(today.templow))+'</p></div><div class="hero-icon '+glyph+'">'+icon(glyph)+'</div></div><div class="metrics">'+metric('체감',t(a.apparent_temperature))+metric('습도',reading(a.humidity,'%'))+metric('강수 확률',reading(today.precipitation_probability,'%'))+metric('바람',reading(a.wind_speed,a.wind_speed_unit?' '+a.wind_speed_unit:'',1))+'</div>');
    const readings=data.flatMap(x=>[x.templow,x.temperature]).filter(finite).map(Number);
    const min=readings.length?Math.min(...readings):0,max=readings.length?Math.max(...readings):1,span=Math.max(1,max-min);
    const fmt=new Intl.DateTimeFormat('ko-KR',{weekday:'short',timeZone:zone});
    const markup=data.map(x=>{
      const cond=weatherInfo(x.condition),offset=finite(x.templow)?(Number(x.templow)-min)/span*100:0;
      const width=finite(x.temperature)&&finite(x.templow)?Math.min(100-offset,Math.max(3,(Number(x.temperature)-Number(x.templow))/span*100)):0;
      return '<div class="week-row"><strong>'+escapeHtml(tzDate(x.datetime,zone)===current?'오늘':fmt.format(new Date(x.datetime)))+'</strong><span title="'+escapeHtml(cond[0])+'">'+icon(cond[1])+'</span><span class="rain">'+escapeHtml(reading(x.precipitation_probability,'%'))+'</span><span class="low">'+escapeHtml(reading(x.templow,'°'))+'</span><span class="range" aria-hidden="true"><i style="left:'+offset+'%;width:'+width+'%"></i></span><span class="high">'+escapeHtml(reading(x.temperature,'°'))+'</span></div>';
    }).join('')||'<p class="placeholder">'+(id&&this.forecastMode==='loading'?'주간 예보를 불러오는 중입니다.':'이 날씨 데이터에는 일별 예보가 없습니다.')+'</p>';
    this.replace(slide.querySelector('.week'),markup);
  }
  renderRoom(a,i){
    const groups=Object.entries(GROUPS).map(([k,[label,glyph]])=>{
      const es=a.entities.filter(x=>x.group===k);
      if(!es.length)return '';
      const tiles=es.map(x=>this.renderHeatTile(x)||'<button class="tile'+(offline(x.state)?' offline':'')+'" data-entity="'+escapeHtml(x.id)+'" '+(x.toggle&&!offline(x.state)?'aria-pressed="'+(x.state.state==='on')+'"':'')+'><span class="symbol">'+icon(x.icon)+'</span><strong>'+escapeHtml(x.label)+'</strong><small>'+escapeHtml(labelState(this.h,x))+'</small>'+(x.toggle&&!offline(x.state)?'<b aria-hidden="true"></b>':'')+'</button>').join('');
      return '<section class="group glass"><h2 class="section-title">'+icon(glyph)+label+'</h2><div class="tiles">'+tiles+'</div></section>';
    }).join('');
    this.replace(this.q('#slide-'+i),groups?'<div class="groups">'+groups+'</div>':'<p class="empty glass">이 공간에 표시할 기기가 없습니다.</p>');
  }
  renderHeatTile(e){
    if(e.domain!=='climate'||!e.climateInline)return '';
    const m=heatControls(e.state);
    if(!m)return '';
    const id=escapeHtml(e.id), name=escapeHtml(e.label);
    const rawUnit=e.state.attributes?.temperature_unit||this.h?.config?.unit_system?.temperature||'°';
    const unit=escapeHtml(rawUnit);
    const fmt=n=>n===null?'—':reading(n,'',2)+unit;
    const btn=(action,label,mark,disabled=false,extra='')=>'<button type="button" class="heat-btn" data-entity="'+id+'" data-heat="'+action+'" aria-label="'+name+' '+label+'" '+(disabled?'disabled ':'')+extra+'>'+mark+'</button>';
    return '<article class="tile heat-tile'+(offline(e.state)?' offline':'')+(m.on?' heating-on':'')+'" aria-label="'+name+'">'+
      '<div class="heat-heading"><span class="symbol">'+icon(e.icon)+'</span><div><strong>'+name+'</strong><small>'+escapeHtml(m.status)+'</small></div>'+
      btn('power',m.on?'난방 끄기':'난방 켜기',m.on?'끄기':'켜기',!m.mode)+'</div>'+
      '<div class="heat-readings"><div><small>현재 온도</small><span>'+fmt(m.current)+'</span></div><div><small>설정 온도</small><span>'+fmt(m.target)+'</span></div></div>'+
      '<div class="heat-adjust">'+btn('down','설정 온도 내리기','−',m.down===null)+
      '<button type="button" class="heat-details" data-entity="'+id+'" aria-label="'+name+' 상세">상세</button>'+
      btn('up','설정 온도 올리기','+',m.up===null)+'</div></article>';
  }
  replace(el,html){
    if(el._dwainHtml===html)return;
    const active=this.sh.activeElement, key=el.contains(active)?active?.dataset?.entity:null, action=active?.dataset?.heat;
    el._dwainHtml=html;el.innerHTML=html;
    if(key)Array.from(el.querySelectorAll('[data-entity]')).find(x=>x.dataset.entity===key&&x.dataset.heat===action)?.focus({preventScroll:true});
  }
  refreshSelection(){
    const room=this.rooms[this.mode];if(!room)return;
    this.q('.track').style.height=Math.max(340,this.q('#slide-'+this.mode)?.offsetHeight||0)+'px';
    const nav=this.q('.nav'), centerSelection=this.navSelection!==room.id;
    if(centerSelection)this.navSelection=room.id;
    for(const b of nav.querySelectorAll('.tab')){
      const selected=Number(b.dataset.room)===this.mode;
      b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;
      if(selected&&centerSelection){
        const rr=b.getBoundingClientRect(),nr=nav.getBoundingClientRect();
        if(rr.left<nr.left||rr.right>nr.right)nav.scrollBy({left:(rr.left+rr.right-nr.left-nr.right)/2,behavior:this.motion()});
      }
    }
    for(const s of this.sh.querySelectorAll('.slide'))s.inert=s.id!=='slide-'+this.mode;
    this.q('[data-move="-1"]').disabled=this.mode<=0;
    this.q('[data-move="1"]').disabled=this.mode>=this.rooms.length-1;
    const allowed=room.id==='_home'?this.rooms.flatMap(x=>x.entities).filter(e=>!e.legacyCustom):[...(room.summary??[]),...room.entities];
    const es=[...new Map(allowed.filter(e=>!e.excluded).map(e=>[e.id,e])).values()];
    const real=es.filter(e=>!offline(e.state)), lights=real.filter(e=>e.group==='light'&&['on','off'].includes(e.state.state));
    const air=real.filter(e=>e.group==='air'&&['on','off'].includes(e.state.state));
    const chip=(type,text,active=false)=>'<span class="chip'+(active?' on':'')+'">'+icon(type)+escapeHtml(text)+'</span>';
    let s=room.id==='_home'&&this.rooms.length>1?chip('home',this.rooms.length-1+'개 공간'):'';
    if(room.id!=='_home'){

      const dw=this.cfg.use_dwains_summary!==false?this.dwains:null;
      const numeric=dw?.numeric?.length?dw.numeric:['temperature','humidity','carbon_dioxide'];
      for(const dc of [...new Set(numeric)]){
        const e=real.find(r=>r.domain==='sensor'&&r.deviceClass===dc&&finite(r.state.state));
        if(e){const [label,glyph]=SUMMARY_NAMES[dc]||[e.label,'sensor'];s+=chip(glyph,label+' '+labelState(this.h,e));}
      }
      const aqi=real.find(r=>r.domain==='sensor'&&r.deviceClass==='liquid_indoor_aqi'&&finite(r.state.state)&&Number(r.state.state)>=0);
      if(aqi)s+=chip('air','실내 AQI '+reading(aqi.state.state,'',1));
      const binary=es.filter(x=>x.domain==='binary_sensor'||x.domain==='cover');
      const dcOf=x=>x.deviceClass;
      const wasAdded=new Set();
      const statusFor=(lst,glyph,label,onText,offText,onStates=['on'],offStates=['off'])=>{
        if(!lst.length)return '';
        lst.forEach(x=>wasAdded.add(x.id));
        if(lst.some(x=>onStates.includes(x.state.state)))return chip(glyph,label+' '+onText,true);
        if(lst.every(x=>offStates.includes(x.state.state)))return chip(glyph,label+' '+offText);
        return '';
      };
      s+=statusFor(binary.filter(x=>['window','door','opening'].includes(dcOf(x))),'window','문·창문','열림','닫힘',['on','open','opening'],['off','closed']);
      s+=statusFor(binary.filter(x=>['occupancy','presence'].includes(dcOf(x))),'sensor','재실','있음','없음');
      if(!binary.some(x=>['occupancy','presence'].includes(dcOf(x))))s+=statusFor(binary.filter(x=>dcOf(x)==='motion'),'sensor','움직임','있음','없음');
      const extras=binary.filter(x=>!offline(x.state)&&x.domain==='binary_sensor'&&!wasAdded.has(x.id)&&(dw?.binary?.includes(dcOf(x))||dw?.ids?.includes(x.id))).slice(0,5);
      for(const e of extras){
        s+=chip(e.icon,e.label+' '+labelState(this.h,e),e.state.state==='on');
      }
    }
    if(lights.length){const n=lights.filter(x=>x.state.state==='on').length;s+=chip('light',n?'조명 '+n+'개 켜짐':'조명 꺼짐',n>0);}
    const fans=air.filter(x=>x.state.state==='on').length;
    if(fans)s+=chip('fan','공기 기기 '+fans+'개 작동',true);
    if(!s&&room.id!=='_home'&&room.entities.length)s=chip('sensor','기기 '+room.entities.length+'개');
    this.replace(this.q('.status'),s);
  }
  motion(){return matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}
  go(i,animate=true){
    if(!this.rooms.length)return;
    i=Math.max(0,Math.min(i,this.rooms.length-1));
    const t=this.q('.track');
    if(!animate){this.mode=i;this.refreshSelection();}
    t.scrollTo({left:t.clientWidth*i,behavior:animate?this.motion():'auto'});
  }
  keys(event){
    const t=event.target;
    if(t?.matches?.('.tab')&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){
      event.preventDefault();
      const n=event.key==='Home'?0:event.key==='End'?this.rooms.length-1:Number(t.dataset.room)+(event.key==='ArrowLeft'?-1:1);
      if(n>=0&&n<this.rooms.length){this.go(n);this.q('.tab[data-room="'+n+'"]').focus({preventScroll:true});}
    }
    if(t?.matches?.('.forecast-track')&&['ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(event.key)){
      event.preventDefault();
      t.scrollTo({top:['ArrowUp','PageUp','Home'].includes(event.key)?0:t.clientHeight,behavior:this.motion()});
    }
  }
  async clicked(event){
    const button=event.target.closest?.('button');
    if(!button)return;
    const d=button.dataset;
    if(d.room!==undefined){this.go(Number(d.room));return}
    if(d.move){this.go(this.mode+Number(d.move));return}
    if(d.weather!==undefined){
      const t=this.q('.forecast-track');
      t.scrollTo({top:t.clientHeight*Number(d.weather),behavior:this.motion()});return;
    }
    if(!d.entity)return;
    const e=this.rooms[this.mode]?.entities.find(x=>x.id===d.entity),h=this.h,st=h.states[d.entity];
    if(!e)return;
    if(d.heat){
      const model=e.domain==='climate'&&e.climateInline?heatControls(st):null;
      if(!model)return;
      const temperature=d.heat==='down'?model.down:d.heat==='up'?model.up:null;
      const power=d.heat==='power'&&model.mode;
      if(!power&&temperature===null)return;
      const out=this.q('.error');
      this.busy??=new Set();
      if(this.busy.has(e.id))return;
      this.busy.add(e.id);out.textContent='';
      try{
        await h.callService('climate',power?'set_hvac_mode':'set_temperature',
          power?{entity_id:e.id,hvac_mode:model.mode}:{entity_id:e.id,temperature});
      }catch{out.textContent=e.label+' 난방 제어에 실패했습니다.';}
      finally{this.busy.delete(e.id);}
      return;
    }
    if(!e.toggle||offline(st)){
      this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:d.entity},bubbles:true,composed:true}));return;
    }
    const out=this.q('.error');
    this.busy??=new Set();
    if(this.busy.has(e.id))return;
    this.busy.add(e.id);out.textContent='';
    try{await h.callService(e.domain,st.state==='on'?'turn_off':'turn_on',{entity_id:e.id});}
    catch{out.textContent=e.label+' 제어에 실패했습니다.';}
    finally{this.busy.delete(e.id);}
  }
}
if(!customElements.get('dwain-more-liquid'))customElements.define('dwain-more-liquid',DwainMoreLiquid);
window.customCards=window.customCards||[];
if(!window.customCards.some(x=>x.type==='dwain-more-liquid'))window.customCards.push({type:'dwain-more-liquid',name:'Dwain More Liquid',description:'HA 구역을 탐색하는 밝은 리퀴드 글래스 패널',preview:false});


// Liquid adapter. Uses the *installed* Dwain More as the source of meter
// definitions, tariff estimates and meter reconciliation. Never mounts a second
// dashboard, changes the active route or calls any Home Assistant service.
function updateDwainLiquidInsights(mount, hass, config = {}) {
  if (!mount || !hass?.states) return;
  const name = 'dwain-liquid-insights';
  if (config.show_insights === false) { mount.replaceChildren(); return; }
  if (!customElements.get(name)) registerLiquidInsights(name);
  let view = mount.querySelector(name);
  if (!view) {
    // Leave the slot empty in installations without either sensor family.
    if (!config.co2_entity && !Object.entries(hass.states).some(([id,s]) =>
        id.startsWith('sensor.bestin_energy_') || s?.attributes?.device_class === 'carbon_dioxide' ||
        (id.startsWith('sensor.') && /co2|carbon_dioxide|이산화탄소/i.test(id+' '+s?.attributes?.friendly_name) &&
        String(s?.attributes?.unit_of_measurement).toLowerCase() === 'ppm'))) return;
    view = document.createElement(name);
    mount.replaceChildren(view);
  }
  view.accept(hass,config);
}

function registerLiquidInsights(name) {
  const installed = () => ['ddmore-homepage-card','ddmore-homepage-card-ddfix'].find(tag => {
    const p = customElements.get(tag)?.prototype;
    return p && ['_energyDefs','_energyId','_energyDate','_energyStart','_energySummary','_energyRows',
      '_energyHourlyDays','_energyCosts','_energyRates','_energySaveRate','_co2Sensor'].every(fn=>typeof p[fn]==='function');
  });
  let pendingModule;
  async function findProvider(hass) {
    if (installed()) return installed();
    const path = '/dwains_more/js/dwains-dashboard-loader.js';
    const scripts = Array.from(document.scripts).filter(s=>s.src).map(s=>new URL(s.src))
      .filter(u=>u.origin===location.origin && u.pathname===path);
    const loader = scripts.at(-1);
    if (!(loader || window[Symbol.for('dwains-more.runtime')]?.routeLoaderInstalled ||
          hass.config?.components?.includes('dwains_more'))) return null;
    if (!pendingModule) {
      // HA normally lazy-loads the bundle only on Dwain More routes. Resolve
      // the installed asset revision locally; never accept an arbitrary URL.
      pendingModule = (async()=>{
        const version = loader?.searchParams.get('version') || '';
        const suffix = version ? '?version='+encodeURIComponent(version) : '';
        const res = await fetch(path+suffix,{mode:'same-origin',redirect:'error',cache:'no-cache'});
        if (!res.ok) return null;
        const match = (await res.text()).match(/["']\/dwains_more\/js\/dwains-more-([a-f0-9]{8,64})\.js["']/i);
        if (!match) return null;
        const asset = new URL('/dwains_more/js/dwains-more-'+match[1]+'.js'+suffix,location.origin);
        if (!installed()) await import(asset.href);
        return installed();
      })().catch(()=>null).finally(()=>{pendingModule=null;});
    }
    return pendingModule;
  }

  const esc = v => String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const nonnegative = v => v!==null && v!==undefined && String(v).trim()!=='' && Number.isFinite(+v) && +v>=0 ? +v : null;
  const format = (v,d=0) => nonnegative(v)===null ? '—' : (+v).toLocaleString('ko-KR',{minimumFractionDigits:d,maximumFractionDigits:d});
  const money = v => nonnegative(v)===null ? '—' : format(v)+'원';
  const iso = ms=>new Date(ms).toISOString();
  const ttl = 300000, hour = 3600000;
  const series = new WeakMap();
  function cached(owner,key,load) {
    let entries = series.get(owner);
    if (!entries) { entries = new Map(); series.set(owner,entries); }
    const now=Date.now();
    for (const [id,record] of entries) if (now-record.at>=ttl) entries.delete(id);
    if (!entries.has(key)) {
      const entry = {at:now,task:Promise.resolve().then(load)};
      entries.set(key,entry);
      entry.task.catch(()=>{ if (entries.get(key)===entry) entries.delete(key); });
    }
    return entries.get(key).task;
  }
  const icon = id => '<ha-icon aria-hidden="true" icon="'+esc(id)+'"></ha-icon>';
  const hue = ['#a37012','#bd5962','#b46e34','#387fae'];
  function signal(v) {
    return v===null ? ['#63748b','수신 대기'] : v>=1500 ? ['#b94752','환기 필요'] :
      v>=1000 ? ['#94630a','환기 필요'] : ['#24765e','양호'];
  }

  async function readEnergy(hass, provider, period, start, boundary) {
    const ids = provider._energyDefs().map(([key])=>provider._energyId(key));
    const query = (mode,from,to)=>hass.callWS({
      type:'recorder/statistics_during_period',period:mode,statistic_ids:ids,
      start_time:iso(from),end_time:iso(to),types:['state','change']
    });
    const aggregate = async (from,to) => {
      const stats = await query('hour',from-hour,to);
      return Object.fromEntries(ids.map(id => [id,provider._energyHourlyDays(stats?.[id]??[],from,to)]));
    };
    if (period==='day') return aggregate(start,Date.now());
    const months = await query('month',start,boundary);
    const result = {}, suspect = new Map();
    for (const id of ids) {
      result[id]=[];
      for (const r of months?.[id]??[]) {
        const t=Number(r.start);
        if (!Number.isFinite(t) || t<start || t>=boundary) continue;
        const row={start:t,change:nonnegative(r.change)};
        result[id].push(row);
        if (Number(r.change)<0) {
          if (!suspect.has(t)) suspect.set(t,[]);
          suspect.get(t).push([id,row]);
        }
      }
    }
    // Only ambiguous months require hourly data. Never use abs() on a reset.
    for (const [t, affected] of suspect) {
      const d=new Date(t+9*hour);
      const until=Date.parse(provider._energyStart(d.getUTCFullYear(),d.getUTCMonth()+1));
      const hourly=await aggregate(t,until).catch(()=>null);
      for (const [id,row] of affected) {
        const measured=hourly?.[id];
        if (measured && !measured.incomplete) row.change=nonnegative(measured.total);
      }
    }
    return result;
  }

  async function readAir(hass,id,now) {
    const from=now-24*hour;
    const valid=rows=>rows.filter(([t,v])=>Number.isFinite(t)&&t>=from-300000&&t<=now&&v!==null).sort((a,b)=>a[0]-b[0]);
    let points=[];
    try {
      const response=await hass.callWS({type:'recorder/statistics_during_period',period:'5minute',
        statistic_ids:[id],types:['mean'],start_time:iso(from),end_time:iso(now)});
      points=valid((response?.[id]??[]).map(r=>[Number(r.start),nonnegative(r.mean)]));
    } catch(err) { if (!hass.callApi) throw err; }
    if (points.length<2 && hass.callApi) {
      const params=new URLSearchParams({filter_entity_id:id,end_time:iso(now),minimal_response:'',no_attributes:''});
      const history=await hass.callApi('GET','history/period/'+encodeURIComponent(iso(from))+'?'+params);
      points=valid((history?.[0]??[]).map(r=>[Date.parse(r.last_changed||r.last_updated),nonnegative(r.state)]));
    }
    return {points,now};
  }
  const css = `
  :host{display:block;min-width:0;font-variant-numeric:tabular-nums;color:var(--ink,#233044)}
  *{box-sizing:border-box}
  button,input,select{font:inherit;color:inherit;border:0}
  button,summary{cursor:pointer;touch-action:manipulation}
  button:focus-visible,summary:focus-visible{outline:2px solid #4083ad;outline-offset:-3px}
  button{background:transparent;padding:0}
  .summary{width:100%;display:flex;flex-direction:column;min-height:301px;padding:15px 18px;border-radius:26px;text-align:left;background:radial-gradient(ellipse at 90% 4%,#e5f4f1ad,transparent 56%),linear-gradient(145deg,#fffffff2,#f8fbffca);border:1px solid white;box-shadow:var(--shadow);gap:6px}
  .summary:active{background:#edf6fa}
  .top,.caption,.tabs,.rate-row,.air-head,.bottom{display:flex;align-items:center;gap:6px}
  .caption{font-size:16px;font-weight:760;letter-spacing:-.038em}
  .top{width:100%;justify-content:space-between;min-height:40px}
  .summary .caption{color:#2c4864}
  ha-icon{display:inline-flex;--mdc-icon-size:19px;width:19px;height:19px;flex:none;align-items:center;justify-content:center;vertical-align:middle}
  .reading{font-size:20px;letter-spacing:-.04em;font-weight:720;margin-left:auto;white-space:nowrap}
  .reading small,.unit,small{font-size:11px;color:#65798e;font-weight:520;letter-spacing:0}
  .heading,.meter-row{display:grid;grid-template-columns:1fr minmax(0,.86fr) minmax(0,1fr);align-items:center;text-align:right;gap:6px;width:100%}
  .heading{font-size:11px;font-weight:650;color:#59728a;border-top:1px solid #6f94b226;padding-top:9px}
  .heading b,.meter-row b{display:flex;gap:6px;align-items:center;text-align:left}
  .meter-row{font-size:14px;flex:1;min-height:27px;font-weight:640}
  .meter-row b{font-weight:670;font-size:13px}
  .meter-row+.meter-row{border-top:1px solid #97b1c322}
  .meter-row .day,.meter-row .month{overflow-wrap:anywhere}
  .bottom{justify-content:space-between;color:#57708a;font-size:11px;width:100%}
  .detail{color:#28658b;font-weight:680}
  dialog{color:inherit;padding:0;width:min(850px,96vw);max-width:96vw;max-height:92vh;max-height:92dvh;margin:auto;overscroll-behavior:contain;border:1px solid white;border-radius:25px;background:linear-gradient(140deg,#f5fbff,#f6f7fc);box-shadow:0 15px 65px #23355040;scrollbar-width:thin;container-type:inline-size}
  dialog::backdrop{background:#162b484a;backdrop-filter:blur(6px)}
  header{position:sticky;z-index:3;top:0;display:flex;align-items:center;justify-content:space-between;padding:9px 15px 9px 19px;background:#f7fbffe8;backdrop-filter:blur(16px)}
  header button{width:40px;height:40px;border-radius:50%;font:24px/1 sans-serif;background:#e6eef6;color:#4c6179}
  section{padding:0 14px 16px}
  h2,h3,p{margin:0}
  h2{font-size:17px;letter-spacing:-.045em}
  h3{font-size:15px;letter-spacing:-.04em}
  .co2-graph,.energy-graph{padding:15px;border-radius:20px;border:1px solid white;background:#ffffffc9;box-shadow:var(--shadow);min-width:0}
  .co2-graph{margin:0 0 16px}
  .co2-graph svg{width:100%;max-width:570px;display:block;margin:auto}
  .co2-graph text{font-size:10px;fill:#61758c}
  .air-head,.rate-row{justify-content:space-between}
  .stats,.totals,.graphs,.fields{display:grid;gap:10px}
  .stats{grid-template-columns:repeat(3,1fr);text-align:center}
  .stats strong,.totals strong{display:block;font-size:16px;color:#2b4560;overflow-wrap:anywhere}
  .tabs{background:#e7eef6;border-radius:16px;padding:4px;margin-top:10px}
  .tabs button{flex:1;border-radius:12px;font-size:14px;min-height:40px;font-weight:650;color:#51667d}
  .tabs button[aria-pressed=true]{background:white;box-shadow:0 2px 6px #28436814;color:#205b84}
  .totals,.fields{grid-template-columns:repeat(2,minmax(0,1fr));margin:10px 0}
  .totals i{font-size:12px;color:var(--tone);font-weight:650;font-style:normal}
  .forecast{padding:8px 10px;color:var(--tone);border-radius:11px;background:#f0f5fa;font-size:13px}
  details{margin:6px 0;font-size:12px;color:#506781}
  summary{padding:10px 0}
  input,select{display:block;width:100%;background:white;border:1px solid #d6e2ec;border-radius:9px;padding:8px;margin-top:5px;font-size:16px}
  .warning,.hint{font-size:11px;color:#6a798e;margin-top:6px;word-break:keep-all}
  .warning{color:#944e2a}
  .chart{display:flex;align-items:stretch;gap:7px;height:110px;margin:13px 0 0;font-size:10px;color:#61778f}
  .axis{display:flex;flex-direction:column;justify-content:space-between;text-align:right;padding-bottom:15px}
  .bars{display:flex;position:relative;flex:1;min-width:0;gap:1px}
  .bars:before{content:"";position:absolute;inset:4px 0 18px;border-block:1px solid #e1ebf2;background:linear-gradient(transparent 49%,#e1ebf2 49% 50%,transparent 50%)}
  .bar{position:relative;flex:1;min-width:0;display:flex;align-items:end;justify-content:center;padding:5px 0 18px}
  .bar i{display:block;width:78%;border-radius:5px 5px 1px 1px;background:var(--tone);opacity:.75}
  .bar label{position:absolute;bottom:0;font-size:10px;white-space:nowrap}
  .bar.missing i{background:#a9b6c1;height:2px}
  .loading{color:#667d94;font-size:12px;margin:8px 0}
  .loading:empty{display:none}
  a{color:#24648d}
  @container (min-width:640px){.graphs{grid-template-columns:repeat(2,minmax(0,1fr))}.fields{grid-template-columns:repeat(4,minmax(0,1fr))}}
  @media (max-width:380px){.summary{padding-inline:13px}section{padding-inline:9px}.energy-graph,.co2-graph{padding:12px}}
  `;

  class Insights extends HTMLElement {
    constructor() {
      super();
      this.root=this.attachShadow({mode:'open'});
      this.root.innerHTML='<style>'+css+'</style><button class="summary" type="button" aria-haspopup="dialog" aria-label="이산화탄소와 에너지 사용량 상세"></button>'+
        '<dialog aria-labelledby="liquid-title"><header><h2 id="liquid-title">공기와 에너지</h2><button type="button" aria-label="닫기">×</button></header>'+
        '<section><article class="co2-graph"></article><div class="energy"><div class="rate-row"><h2>에너지 사용량</h2><small>BESTIN · 시간별 통계</small></div>'+
        '<div class="tabs"><button type="button" data-period="day">일별</button><button type="button" data-period="month">월별</button></div>'+
        '<details><summary>단가 설정</summary><div class="fields"></div><p class="hint">Dwain More와 같은 브라우저의 단가를 공유합니다. 전기 요금은 주택용 계약 기준 추정치이며 공용 요금과 할인은 제외합니다. 난방은 표시 단위와 검침 단위를 확인해 주세요.</p></details>'+
        '<p class="loading" role="status"></p><div class="graphs"></div></div><p class="fallback" hidden><a href="/dwains-more/home#dd-energy">Dwain More의 에너지 상세 열기</a></p></section></dialog>';
      this.q=sel=>this.root.querySelector(sel);
      this.modal=this.q('dialog');
      this.mode='day';
      this.q('.summary').onclick=()=>{
        if (!this.modal.open) this.modal.showModal();
        this.tick();
      };
      this.q('header button').onclick=()=>this.modal.close();
      this.modal.onclose=()=>this.q('.summary').focus({preventScroll:true});
      this.modal.onclick=e=>{ if(e.target===this.modal){
        const r=this.modal.getBoundingClientRect();
        if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) this.modal.close();
      }};
      this.q('.tabs').onclick=e=>{
        const mode=e.target.dataset.period;
        if(mode==='month'||mode==='day'){this.mode=mode;this.tick();}
      };
      this.q('.fields').onchange=e=>{
        const k=e.target.dataset.rate;
        if (!this.provider || !['electric','heat','water','hotwater'].includes(k)) return;
        if (!e.target.checkValidity()) {e.target.reportValidity();return;}
        this.provider._energySaveRate(k,{currentTarget:e.target});
        this.paint();
      };
      this.layout=new ResizeObserver(()=>this.getRootNode().host?.refreshSelection?.());
    }
    connectedCallback(){
      this.layout.observe(this);
      this.timer=setInterval(()=>this.tick(),30000);
      this.tick();
    }
    disconnectedCallback(){
      this.layout.disconnect();
      clearInterval(this.timer);
      if(this.modal.open)this.modal.close();
    }
    accept(hass,config) {
      const owner=hass.connection || hass;
      if (owner!==this.owner || this.cfg?.co2_entity!==config.co2_entity) {
        this.owner=owner;
        this.ctx={};this.provider=null;this.retry=0;
        this.triedRegistered=false;this.airId=null;this.co2=null;this.scanAt=0;this.hasMeter=false;this.hasBestin=false;
        this.q('.fields').replaceChildren();
      }
      this.h=hass;
      this.cfg=config;
      this.tick();
    }
    tick(){
      if(!this.h||!this.isConnected)return;
      const now=Date.now(), ctx=this.ctx;
      if(now>=this.scanAt) {
        this.hasBestin=Object.keys(this.h.states).some(id=>id.startsWith('sensor.bestin_energy_'));
        this.scanAt=now+ttl;
        this.airId=this.chooseAir();
      }
      if(!this.provider && !this.loading && (now>=this.retry || (installed() && !this.triedRegistered))) {
        this.loading=true;
        findProvider(this.h).then(tag=>{
          if (this.ctx!==ctx) return;
          if (tag) {
            this.triedRegistered=true;
            const card=document.createElement(tag);
            card._hass=this.h;
            card._energyCache={};
            this.provider=card;
            this.airId=this.chooseAir();
          }
        }).catch(()=>{}).finally(()=>{
          this.loading=false;this.retry=ctx===this.ctx?Date.now()+60000:0;this.tick();
        });
      }
      const p=this.provider;
      if(p) {
        p._hass=this.h;
        this.hasMeter=this.hasBestin && p._energyDefs().some(([key])=>this.h.states[p._energyId(key)]||this.h.states[p._energyId(key,'realtime')]);
        if (this.hasMeter && this.h.callWS) {
          const {y,m}=p._energyDate(), boundary=Date.parse(p._energyStart(y,m));
          this.request('day',boundary,boundary);
          if(this.modal.open && this.mode==='month')this.request('month',Date.parse(p._energyStart(y,m-11)),boundary);
        }
      }
      const id=this.airId;
      if((this.modal.open||!this.hasBestin) && id && (this.co2?.id!==id || now-this.co2.at>=ttl)) {
        const req={id,at:now,reading:this.co2?.id===id?this.co2.reading:null};
        this.co2=req;
        const h=this.h;
        cached(this.owner,'air:'+id,()=>readAir(h,id,now)).then(r=>{req.reading=r;})
          .catch(()=>{req.error=true;}).finally(()=>{if(this.co2===req&&this.isConnected)this.paint();});
      }
      this.paint();
    }
    chooseAir() {
      if(this.cfg.co2_entity) return this.h.states[this.cfg.co2_entity]?.entity_id || null;
      if(this.provider)return this.provider._co2Sensor()?.entity_id || null;
      const candidates=Object.values(this.h.states).filter(s=>s.entity_id?.startsWith('sensor.') &&
        (s.attributes?.device_class==='carbon_dioxide'||(/co2|carbon_dioxide|이산화탄소/i.test(s.entity_id+' '+s.attributes?.friendly_name) &&
         String(s.attributes?.unit_of_measurement).toLowerCase()==='ppm')));
      return candidates.length===1 ? candidates[0].entity_id : null;
    }
    request(period,start,boundary) {
      const p=this.provider,h=this.h,cache=p._energyCache,prev=cache[period];
      if(prev?.start===start && (prev.pending || Date.now()-prev.at<ttl)) return;
      const req=cache[period]={start,at:Date.now(),pending:true,rows:prev?.start===start?prev.rows:null};
      cached(this.owner,period+':'+start,()=>readEnergy(h,p,period,start,boundary)).then(v=>{req.rows=v;})
        .catch(()=>{req.error=true;}).finally(()=>{
          req.pending=false;
          if(this.provider===p&&this.isConnected)this.paint();
        });
    }
    markup(sel,html) {
      const el=this.q(sel);
      if (el.saved!==html) {el.innerHTML=html;el.saved=html;}
    }
    paint() {
      const p=this.provider, day=p?._energyCache?.day;
      const value=nonnegative(this.h.states[this.airId]?.state);
      const [color,status]=signal(value);
      const meters=this.hasMeter?p._energyDefs():[];
      this.dataset.provider=p?'dwains':this.loading?'loading':'fallback';
      this.dataset.energy=day?.error?'error':day?.rows?'ready':day?.pending?'loading':'unavailable';
      const head='<span class="top"><span class="caption">'+icon('mdi:molecule-co2')+' CO₂</span><span class="reading" style="color:'+color+'">'+format(value)+' <small>ppm</small></span>'+icon('mdi:chevron-right')+'</span>';
      let summary=head;
      if(meters.length){
        summary+='<span class="heading"><b>에너지</b><span>오늘</span><span>이번 달</span></span>';
        let incomplete=false;
        meters.forEach(([key,title,glyph,,, ,precision],index)=>{
          const s=p._energySummary(key);
          if(s.partial||s.offline)incomplete=true;
          summary+='<span class="meter-row"><b><span style="color:'+hue[index]+'">'+icon(glyph)+'</span>'+esc(title)+'</b><span class="day">'+format(s.day,precision)+'</span><span class="month">'+format(s.month,precision)+'</span></span>';
        });
        const message=day?.error?'통계 조회 실패':!day?.rows?'통계 읽는 중…':incomplete?'확인분 · 전기 kWh / 그 외 m³':'전기 kWh · 그 외 m³';
        summary+='<span class="bottom"><span>'+message+'</span><span class="detail">상세 보기</span></span>';
      }else if(this.hasBestin){
        summary+='<span class="heading"><b>에너지</b></span>';
        for (const [key,title,unit] of [['electric','전기','W'],['heat','난방','m³/h'],['hotwater','온수','m³/h'],['water','수도','m³/h']]) {
          const current=nonnegative(this.h.states['sensor.bestin_energy_'+key+'_realtime']?.state);
          summary+='<span class="meter-row"><b>'+title+'</b><span>현재</span><span>'+(current===null?'—':current)+' '+unit+'</span></span>';
        }
        summary+='<span class="bottom">'+(this.loading?'통계 연결 중…':'Dwain More 통계에 연결되지 않았습니다.')+'</span>';
      }else{
        summary+='<span class="bottom"><span>최근 24시간</span><b style="color:'+color+'">'+status+'</b></span>'+this.spark(value);
      }
      this.markup('.summary',summary);
      if(!this.modal.open)return;
      this.markup('.co2-graph','<div class="air-head"><div><h3>이산화탄소</h3><small>최근 24시간 · '+status+'</small></div><span class="reading" style="color:'+color+'">'+format(value)+' <small>ppm</small></span></div>'+this.spark(value));
      this.q('.energy').hidden=!meters.length;
      this.q('.fallback').hidden=!!meters.length||!this.hasBestin||this.loading;
      if(!meters.length)return;
      this.root.querySelectorAll('[data-period]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.period===this.mode)));
      const rates=p._energyRates(), fields=this.q('.fields');
      if(!fields.children.length) {
        fields.innerHTML='<label>전기 계약<select data-rate="electric"><option value="high">주택용 고압</option><option value="low">주택용 저압</option></select></label>'+
          ['heat','hotwater','water'].map((key,i)=>'<label>'+['난방 (원/표시 단위)','온수 (원/m³)','수도 (원/m³)'][i]+'<input data-rate="'+key+'" type="number" min="0" max="1000000" step="any"></label>').join('');
        fields.querySelectorAll('[data-rate]').forEach(el=>{el.value=rates[el.dataset.rate]??'';});
      }
      const cache=p._energyCache[this.mode];
      this.q('.loading').textContent=(day?.error||cache?.error)?'일부 통계를 읽지 못했습니다. 저장된 값이 있으면 유지합니다.':(!day?.rows||!cache?.rows)?'통계를 불러오고 있습니다.':'';
      const {y,m,d}=p._energyDate();
      const months=this.mode==='month';
      const slots=Array.from({length:months?12:d},(_,i)=>{
        const dt=new Date(Date.UTC(y,months?m-11+i:m,months?1:i+1));
        return {time:Date.parse(p._energyStart(dt.getUTCFullYear(),dt.getUTCMonth(),dt.getUTCDate())),label:months?(dt.getUTCMonth()+1)+'월':(i+1)+'일'};
      });
      this.markup('.graphs',meters.map(([key,title,glyph,,unit,instant,precision],i)=>{
        const s=p._energySummary(key),cost=p._energyCosts(key,s),current=nonnegative(this.h.states[p._energyId(key,'realtime')]?.state);
        const table=new Map(p._energyRows(key,this.mode).map(r=>[+r.start,nonnegative(r.change)]));
        const values=slots.map(r=>table.get(r.time)??null);
        const one=(text,usage,krw)=>'<div><small>'+text+'</small><strong>'+format(usage,precision)+' <small>'+esc(unit)+'</small></strong><i>'+(krw==null?'—':'약 '+money(krw))+'</i></div>';
        const warning=s.offline?'계량기 연결 끊김 · 마지막 확인분입니다.':s.incomplete?'기록 공백이 있어 확인된 사용량만 표시합니다.':s.repaired?'통계가 끊긴 구간은 계량기 검침값으로 보정했습니다.':'';
        const formula=key==='electric'?'주택용 '+(rates.electric==='high'?'고압':'저압')+' · 오늘은 누진 증가분':money(rates[key])+(key==='heat'?' / 표시 단위 (추정)':' / m³');
        return '<article class="energy-graph" style="--tone:'+hue[i]+'"><div class="rate-row"><h3 class="caption"><span style="color:'+hue[i]+'">'+icon(glyph)+'</span>'+esc(title)+'</h3><small>현재 '+(current===null?'—':current+' '+esc(instant))+'</small></div><div class="totals">'+
          one('오늘 사용량',s.day,cost.day)+one('이번 달 사용량'+(s.partial||s.offline?' (확인분)':''),s.month,cost.month)+'</div>'+
          '<div class="forecast rate-row"><span>월말 예상 요금</span><strong>'+money(cost.forecast)+'</strong></div><p class="hint">'+formula+' · 완료된 날의 평균 기준</p>'+
          this.bars(slots,values,unit,precision,title)+(warning?'<p class="warning">'+warning+'</p>':'')+
          (months && key==='water' && values.some(v=>v>100)?'<p class="warning">과거 수도 사용량이 높은 달이 있습니다. 검침값을 확인해 주세요.</p>':'')+'</article>';
      }).join(''));
    }
    bars(slots,values,unit,d,title) {
      if(!values.some(v=>v!==null))return '<p class="hint">사용량 기록 없음</p>';
      const peak=Math.max(0,...values.filter(v=>v!==null));
      const name=slots.map((s,i)=>s.label+' '+(values[i]===null?'기록 없음':format(values[i],d)+' '+unit));
      const cols=slots.map(({label},i)=>{
        const value=values[i],height=value===null?'':' style="height:'+(peak?100*value/peak:0)+'%"';
        const show=this.mode==='month'||i===0||i===slots.length-1||((i+1)%5===0 && i<slots.length-2);
        return '<div class="bar'+(value===null?' missing':'')+'" title="'+esc(name[i])+'"><i'+height+'></i><label>'+(show?label.replace('일',''):'')+'</label></div>';
      }).join('');
      return '<div class="chart" role="img" aria-label="'+esc(title+' '+name.join(', '))+'"><div class="axis"><span>'+format(peak,d)+'</span><span>'+format(peak/2,d)+'</span><span>0</span></div><div class="bars">'+cols+'</div></div>';
    }
    spark(value) {
      const req=this.co2, points=req?.id===this.airId?req?.reading?.points:null;
      if(!points || points.length<2)return '<span class="loading">'+(!this.airId?'CO₂ 센서를 확인해 주세요.':req?.error?'기록 조회 실패':points?'24시간 기록이 부족합니다.':'기록을 불러오는 중입니다.')+'</span>';
      const start=req.reading.now-24*hour;
      let low=Infinity,high=0,sum=0;
      for(const [,v] of points){low=Math.min(v,low);high=Math.max(v,high);sum+=v;}
      const floor=Math.floor(Math.min(low,400)/200)*200,ceil=Math.ceil(Math.max(high,value??0,1200)/200)*200;
      const path=points.map(([t,v],i)=>(i===0||t-points[i-1][0]>1200000?'M':'L')+(43+295*Math.max(0,(t-start)/(24*hour))).toFixed(2)+' '+(122-110*(v-floor)/(ceil-floor)).toFixed(2)).join('');
      const ticks=Array.from({length:5},(_,i)=>{
        const y=12+i*27.5,x=43+i*73.75;
        const label=new Date(start+i*6*hour).toLocaleTimeString('ko-KR',{timeZone:'Asia/Seoul',hourCycle:'h23',hour:'2-digit',minute:'2-digit'});
        return '<line x1="43" x2="338" y1="'+y+'" y2="'+y+'" stroke="#dce7f0"/><text text-anchor="end" x="37" y="'+(y+3)+'">'+format(ceil-i*(ceil-floor)/4)+'</text><text x="'+x+'" y="141" text-anchor="middle">'+esc(label)+'</text>';
      }).join('');
      return '<svg viewBox="0 0 360 150" width="100%" role="img" aria-label="24시간 이산화탄소 농도 그래프">'+ticks+'<path d="'+path+'" stroke="#4483ae" stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none"/></svg><span class="stats">'+
        [sum/points.length,low,high].map((v,i)=>'<span><small>'+['24시간 평균','최저','최고'][i]+'</small><strong>'+format(v)+' <small>ppm</small></strong></span>').join('')+'</span>';
    }
  }
  customElements.define(name,Insights);
}

