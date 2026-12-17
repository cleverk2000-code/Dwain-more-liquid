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
.nav{display:flex;flex:1;min-width:0;gap:4px;overflow:auto;scrollbar-width:none;align-items:center}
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
.status{display:flex;flex-wrap:wrap;gap:7px;min-height:44px;margin:11px 0 17px;align-items:center}
.chip{display:inline-flex;align-items:center;gap:6px;color:#50617b;border-radius:14px;padding:6px 10px;background:#ffffffb0;border:1px solid #fff;font-size:12px;font-weight:650;white-space:nowrap}
.chip .ico{width:15px;height:15px;color:#7189a7}
.chip.on{color:#2d597b;background:#e9f3f9}.chip.on .ico{color:#3e7fa7}
.track{display:flex;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;align-items:flex-start;min-height:340px}
.slide{min-width:0;flex:0 0 100%;scroll-snap-align:start;overflow:hidden;padding:0 1px 11px}
.home-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:13px;align-items:start}
.glass{background:linear-gradient(130deg,#ffffffeb,#ffffff93);border:1px solid #fff;border-radius:26px;box-shadow:var(--shadow)}
.weather{overflow:hidden;background:radial-gradient(ellipse at 87% 5%,#dfeefa,transparent 65%),linear-gradient(150deg,#f4faff,#eff6fb 60%,#f5f7fc);padding:16px 18px 13px;position:relative}
.weather-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.weather h2,.rooms-home h2,.section-title{font-size:16px;letter-spacing:-.038em;font-weight:760}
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
.rooms-home{padding:18px}.rooms-home>p{font-size:12px;color:#657892;margin:3px 0 13px}
.room-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(127px,100%),1fr));gap:7px}
.room-shortcut{padding:9px;border-radius:16px;border:1px solid #eff3f7;background:linear-gradient(140deg,#fff,#f5f8fb);min-height:50px;text-align:left;font-size:12px;font-weight:690;display:flex;align-items:center;gap:7px}
.room-shortcut:hover{background:#e9f3fa}.room-shortcut .ico{width:17px;height:17px;color:#6487a6}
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
.tile[aria-pressed=true] b{background:#4898c8;box-shadow:0 0 0 3px #4898c819}
.empty{padding:24px;color:#60758d;font-size:14px}
.error{min-height:22px;color:#a3444c;font-size:12px}
@container (min-width:720px){.home-grid{grid-template-columns:minmax(0,1.22fr) minmax(0,1fr)}.groups{grid-template-columns:repeat(2,minmax(0,1fr))}.status{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.room-grid{grid-template-columns:repeat(auto-fit,minmax(min(120px,100%),1fr))}}
@container (max-width:410px){.skin{padding:13px}.arrow{display:none}.tab{padding-inline:11px}.weather,.rooms-home{padding-inline:13px}.week-row{gap:4px;grid-template-columns:38px 17px 26px 28px minmax(18px,1fr) 28px}}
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
switch:['전원','plug'],sensor:['센서','sensor'],media_player:['미디어','media'],vacuum:['로봇청소기','vacuum']
};
const WEATHER = {sunny:['맑음','sun'],'clear-night':['맑음','moon'],partlycloudy:['구름 조금','partly'],cloudy:['흐림','cloud'],rainy:['비','rain'],pouring:['많은 비','rain'],lightning:['뇌우','rain'],'lightning-rainy':['천둥과 비','rain'],snowy:['눈','snow'],'snowy-rainy':['눈·비','snow'],hail:['우박','snow'],fog:['안개','cloud'],windy:['강풍','air'],'windy-variant':['바람','air'],exceptional:['특이 기상','cloud']};
const DEFAULT = {title:'우리 집',room_order:[],hidden_areas:[],hidden_entities:[],entity_overrides:{},area_overrides:{},include_unassigned:false,use_dwains_summary:true,forecast_days:7};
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
function buildRooms(h,config,reg){
  const areas=arrayToMap(reg.areas,'area_id');
  const devices=arrayToMap(reg.devices,'id');
  const entityEntries=arrayToMap(reg.entities,'entity_id');
  const source=Object.values(areas).map(a=>{
    const o=config.area_overrides?.[a.area_id]??{};
    return {id:a.area_id,label:o.name||a.name||a.area_id,icon:o.icon||config.legacy_dwains_icons?.[a.area_id]||a.icon||'room',entities:[]};
  }).filter(a=>!array(config.hidden_areas).includes(a.id)&&config.area_overrides?.[a.id]?.hidden!==true);
  if(config.include_unassigned)source.push({id:'_other',label:'미지정',icon:'room',entities:[]});
  const by=Object.fromEntries(source.map(a=>[a.id,a]));
  for(const [id,state] of Object.entries(h.states||{})){
    const domain=slug(id), a=state.attributes||{}, r=entityEntries[id]||{}, o=config.entity_overrides?.[id]??{};
    if(r.disabled_by||r.hidden_by||r.hb||r.entity_category||r.ec!=null||o.hidden===true||array(config.hidden_entities).includes(id))continue;
    if(array(config.include_domains).length&&!config.include_domains.includes(domain))continue;
    if(domain==='media_player'&&/music.assistant/i.test(r.platform||r.pl||id))continue;
    const label=o.name||r.name||a.friendly_name||r.en||id;
    const group=Object.hasOwn(GROUPS,o.group)?o.group:groupFor(domain,a,label+' '+id);
    if(!group)continue;
    const device=devices[r.device_id||r.di]||{};
    const area=r.area_id||r.ai||device.area_id||a.area_id||'_other';
    const target=by[o.area||area];
    if(!target)continue;
    const allow=['light','fan','switch','humidifier'].includes(domain)&&!/(?:엘리베이터|현관|도어락|차고|차단기|시동|가스|난방|보일러|비상|보안|가스밸브|elevator|door|garage|valve|lock|boiler|engine|alarm|breaker)/i.test(label+' '+id);
    const grp=GROUPS[group];
    const glyph=o.icon||config.legacy_dwains_icons?.[id]||(group==='sensor'?({temperature:'temp',humidity:'humid',carbon_dioxide:'air',window:'window',door:'window'}[a.device_class]||'sensor'):grp[1]);
    target.entities.push({id,label,domain,group,icon:glyph,toggle:allow&&o.action!=='more-info',state,deviceClass:a.device_class});
  }
  const rank=(r,list)=>{const i=list.indexOf(r);return i<0?1e6:i};
  for(const a of source)a.entities.sort((x,y)=>rank(x.id,array(config.entity_order))-rank(y.id,array(config.entity_order))||ko(x.label,y.label));
  return source.sort((a,b)=>rank(a.id,array(config.room_order))-rank(b.id,array(config.room_order))||rank(a.label,array(config.room_order))-rank(b.label,array(config.room_order))||ko(a.label,b.label));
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
    this.resize=new ResizeObserver(()=>{this.go(this.mode,false)});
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
      this.queue();
      if(this.cfg.use_dwains_summary!==false&&!this.dwainsRead){
        this.dwainsRead=true;
        try{
          const dd=await h.callWS({type:'dwains_more/configuration/get'});
          if(this.regConnection!==token)return;
          const settings=dd?.homepage_header;
          if(!settings||typeof settings!=='object')return;
          this.dwains={
            numeric:classes(settings.area_sensor_device_classes),
            binary:classes(settings.area_binary_sensor_device_classes),
            ids:list(settings.area_binary_sensor_entities).filter(x=>typeof x==='string'&&/^binary_sensor\.[a-z0-9_]{1,120}$/.test(x)).slice(0,60),
            areaIcons:Object.fromEntries(Object.entries(dd.areas||{}).filter(([,v])=>!v?.hide_icon&&MDI.test(v?.icon||'')).map(([k,v])=>[k,v.icon]))
          };
          this.queue();
        }catch{}
      }
    };
    load();
    if(h.connection?.subscribeEvents){
      const subs=['area_registry_updated','device_registry_updated','entity_registry_updated'].map(type=>Promise.resolve(h.connection.subscribeEvents(load,type)).catch(()=>null));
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
    const have=x=>entries(x).length>0;
    const areas=this.reg.areas??h.areas;
    const devices=this.reg.devices??h.devices;
    const entities=this.reg.entities??h.entities;
    const config=this.cfg.use_dwains_summary!==false&&this.dwains?{...this.cfg,legacy_dwains_icons:{...this.dwains.areaIcons,...this.cfg.legacy_dwains_icons}}:this.cfg;
    const rooms=buildRooms(h,config,{areas,devices,entities});
    const next=[{id:'_home',label:'홈',icon:'home',entities:[]},...rooms];
    const structure=JSON.stringify(next.map(x=>[x.id,x.label,x.icon]));
    const old=this.rooms[this.mode]?.id;
    this.rooms=next;
    if(this.structure!==structure){
      this.structure=structure;
      this.mode=Math.max(0,next.findIndex(x=>x.id===old));
      this.q('.nav').innerHTML=next.map((x,i)=>'<button role="tab" id="tab-'+i+'" aria-controls="slide-'+i+'" class="tab" data-room="'+i+'">'+icon(x.icon)+escapeHtml(x.label)+'</button>').join('');
      this.q('.track').innerHTML=next.map((x,i)=>'<section id="slide-'+i+'" class="slide" role="tabpanel" aria-labelledby="tab-'+i+'"></section>').join('');
      this.q('.track').scrollLeft=this.mode*this.q('.track').clientWidth;
    }
    this.renderHome(id,rooms,have(areas));
    rooms.forEach((a,i)=>this.renderRoom(a,i+1));
    this.refreshSelection();
    this.updateClock();
  }
  renderHome(id,rooms,loaded){
    const slide=this.q('#slide-0');
    if(!slide.querySelector('.weather')){
      slide.innerHTML='<div class="home-grid"><article class="weather glass"><div class="weather-top"><h2>날씨</h2><div class="weather-tabs" aria-label="날씨 보기"><button data-weather="0" aria-pressed="true">오늘</button><button data-weather="1" aria-pressed="false">주간</button></div></div><div class="forecast-track" tabindex="0" aria-label="위아래로 스크롤하여 날씨 보기"><div class="forecast-screen today"></div><div class="forecast-screen week"></div></div></article><article class="rooms-home glass"><h2>공간</h2><p>좌우로 밀거나 방 이름을 누르세요.</p><div class="room-grid"></div></article></div>';
      slide.querySelector('.forecast-track').addEventListener('scroll',()=>{
        const t=slide.querySelector('.forecast-track');
        const p=Math.round(t.scrollTop/Math.max(1,t.clientHeight));
        for(const b of slide.querySelectorAll('[data-weather]'))b.setAttribute('aria-pressed',String(Number(b.dataset.weather)===p));
      },{passive:true});
    }
    const content=rooms.map((a,i)=>'<button class="room-shortcut" data-room="'+(i+1)+'">'+icon(a.icon)+escapeHtml(a.label)+'</button>').join('')||'<p class="placeholder">'+(loaded?'표시할 공간이 없습니다.':'등록된 공간을 확인할 수 없습니다.')+'</p>';
    this.replace(slide.querySelector('.room-grid'),content);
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
      const tiles=es.map(x=>'<button class="tile'+(offline(x.state)?' offline':'')+'" data-entity="'+escapeHtml(x.id)+'" '+(x.toggle&&!offline(x.state)?'aria-pressed="'+(x.state.state==='on')+'"':'')+'><span class="symbol">'+icon(x.icon)+'</span><strong>'+escapeHtml(x.label)+'</strong><small>'+escapeHtml(labelState(this.h,x))+'</small>'+(x.toggle&&!offline(x.state)?'<b aria-hidden="true"></b>':'')+'</button>').join('');
      return '<section class="group glass"><h2 class="section-title">'+icon(glyph)+label+'</h2><div class="tiles">'+tiles+'</div></section>';
    }).join('');
    this.replace(this.q('#slide-'+i),groups?'<div class="groups">'+groups+'</div>':'<p class="empty glass">이 공간에 표시할 기기가 없습니다.</p>');
  }
  replace(el,html){
    if(el._dwainHtml===html)return;
    const active=this.sh.activeElement, key=el.contains(active)?active?.dataset?.entity:null;
    el._dwainHtml=html;el.innerHTML=html;
    if(key)Array.from(el.querySelectorAll('[data-entity]')).find(x=>x.dataset.entity===key)?.focus({preventScroll:true});
  }
  refreshSelection(){
    const room=this.rooms[this.mode];if(!room)return;
    this.q('.track').style.height=Math.max(340,this.q('#slide-'+this.mode)?.offsetHeight||0)+'px';
    const nav=this.q('.nav');
    for(const b of nav.querySelectorAll('.tab')){
      const selected=Number(b.dataset.room)===this.mode;
      b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;
      if(selected){
        const rr=b.getBoundingClientRect(),nr=nav.getBoundingClientRect();
        if(rr.left<nr.left||rr.right>nr.right)nav.scrollBy({left:(rr.left+rr.right-nr.left-nr.right)/2,behavior:this.motion()});
      }
    }
    for(const s of this.sh.querySelectorAll('.slide'))s.inert=s.id!=='slide-'+this.mode;
    this.q('[data-move="-1"]').disabled=this.mode<=0;
    this.q('[data-move="1"]').disabled=this.mode>=this.rooms.length-1;
    const es=room.id==='_home'?this.rooms.flatMap(x=>x.entities):room.entities;
    const real=es.filter(e=>!offline(e.state)), lights=real.filter(e=>e.group==='light'&&e.toggle);
    const air=real.filter(e=>e.group==='air'&&e.toggle), unavailable=es.length-real.length;
    const chip=(type,text,active=false)=>'<span class="chip'+(active?' on':'')+'">'+icon(type)+escapeHtml(text)+'</span>';
    let s=chip(room.id==='_home'?'home':room.icon, room.id==='_home'?Math.max(0,this.rooms.length-1)+'개 공간':room.label);
    if(room.id!=='_home'){

      const dw=this.cfg.use_dwains_summary!==false?this.dwains:null;
      const numeric=dw?.numeric?.length?dw.numeric:['temperature','humidity','carbon_dioxide'];
      for(const dc of [...new Set(numeric)]){
        const e=real.find(r=>r.domain==='sensor'&&r.deviceClass===dc&&finite(r.state.state));
        if(e){const [label,glyph]=SUMMARY_NAMES[dc]||[e.label,'sensor'];s+=chip(glyph,label+' '+labelState(this.h,e));}
      }
      const binary=es.filter(x=>x.domain==='binary_sensor'||x.domain==='cover');
      const dcOf=x=>x.deviceClass;
      const wasAdded=new Set();
      const statusFor=(lst,glyph,label,onText,offText,onStates=['on'],offStates=['off'])=>{
        if(!lst.length)return '';
        lst.forEach(x=>wasAdded.add(x.id));
        if(lst.some(x=>onStates.includes(x.state.state)))return chip(glyph,label+' '+onText,true);
        if(lst.every(x=>offStates.includes(x.state.state)))return chip(glyph,label+' '+offText);
        return chip(glyph,label+' 확인 안 됨');
      };
      s+=statusFor(binary.filter(x=>['window','door','opening'].includes(dcOf(x))),'window','문·창문','열림','닫힘',['on','open','opening'],['off','closed']);
      s+=statusFor(binary.filter(x=>['occupancy','presence'].includes(dcOf(x))),'sensor','재실','있음','없음');
      if(!binary.some(x=>['occupancy','presence'].includes(dcOf(x))))s+=statusFor(binary.filter(x=>dcOf(x)==='motion'),'sensor','움직임','있음','없음');
      const extras=binary.filter(x=>x.domain==='binary_sensor'&&!wasAdded.has(x.id)&&(dw?.binary?.includes(dcOf(x))||dw?.ids?.includes(x.id))).slice(0,5);
      for(const e of extras){
        s+=chip(e.icon,e.label+' '+labelState(this.h,e),e.state.state==='on');
      }
    }
    if(lights.length){const n=lights.filter(x=>x.state.state==='on').length;s+=chip('light',n?'조명 '+n+'개 켜짐':'조명 꺼짐',n>0);}
    const fans=air.filter(x=>x.state.state==='on').length;
    if(fans)s+=chip('fan','공기 기기 '+fans+'개 작동',true);
    if(unavailable)s+=chip('sensor','연결 안 됨 '+unavailable+'개');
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

