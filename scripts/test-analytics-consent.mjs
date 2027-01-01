import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const code=fs.readFileSync('src/scripts/analytics-consent.js','utf8');
const ID='G-EFYZ31V9QY';
const key='jurvix.analytics-consent.v1';
const disabled='ga-disable-'+ID;
function run(initial, url='https://jurvix.com/search/?q=secret@example.com#private', blocked=false) {
 const events={}; const saved=new Map(initial==null?[]:[[key,initial]]);
 const attached=[]; const cookieWrites=[]; const btn=(choice)=>({hidden:true,dataset:{analyticsChoice:choice},listeners:{},setAttribute(){},focus(){},addEventListener(n,f){this.listeners[n]=f},click(){this.listeners.click()}});
 const allow=btn('granted'),decline=btn('denied'),setting=btn(), heading=btn();
 const banner={hidden:true,querySelectorAll(){return [decline,allow]}};
 const document={title:'Search | Jurvix',referrer:'https://google.com/search?q=personal',getElementById:id=>id==='analytics-consent'?banner:heading,querySelectorAll:()=>[setting],createElement:()=>({}),head:{appendChild:t=>attached.push(t)},get cookie(){return '_ga=xyz; _ga_EFYZ31V9QY=abc; other=keep'},set cookie(s){cookieWrites.push(s)}};
 const window={addEventListener:(n,f)=>events[n]=f};
 const localStorage={getItem:k=>{if(blocked)throw Error('blocked');return saved.get(k)},setItem:(k,v)=>{if(blocked)throw Error('blocked');saved.set(k,v)}};
 vm.runInNewContext(code,{window,document,localStorage,location:new URL(url),URL,Date});
 return {window,banner,allow,decline,setting,attached,saved,cookieWrites,events,commands:()=>Array.from(window.dataLayer??[],v=>Array.from(v))};
}
let s=run(null);
assert.equal(s.attached.length,0); assert.equal(s.window[disabled],true); assert.equal(s.banner.hidden,false); assert.equal(s.commands().length,0);
s.decline.click(); assert.equal(s.saved.get(key),'denied'); assert.equal(s.attached.length,0); assert.equal(s.banner.hidden,true);
assert(s.cookieWrites.every(x=>x.startsWith('_ga')));
s.setting.click(); assert.equal(s.banner.hidden,false); s.allow.click();
assert.equal(s.attached.length,1); assert.equal(s.saved.get(key),'granted'); assert.equal(s.window[disabled],false);
assert.equal(s.attached[0].src,'https://www.googletagmanager.com/gtag/js?id='+ID);
let commands=s.commands(); let cfg=commands.find(a=>a[0]==='config')[2]; let views=commands.filter(a=>a[0]==='event'&&a[1]==='page_view');
assert.equal(cfg.send_page_view,false); assert.equal(cfg.allow_google_signals,false); assert.equal(cfg.allow_ad_personalization_signals,false);
assert.equal(views.length,1); assert.equal(views[0][2].page_location,'https://jurvix.com/search/'); assert.equal(views[0][2].page_referrer,'https://google.com/'); assert(!JSON.stringify(commands).includes('secret@example.com'));
s.setting.click(); s.allow.click(); assert.equal(s.attached.length,1); assert.equal(s.commands().filter(a=>a[0]==='event').length,1);
s.setting.click(); s.decline.click(); assert.equal(s.window[disabled],true); assert.equal(s.saved.get(key),'denied');
assert.equal(run('denied').attached.length,0); assert.equal(run('granted').attached.length,1);
assert.equal(run('granted','http://localhost:4321/').attached.length,0);
s=run(null,undefined,true); assert.equal(s.attached.length,0); s.allow.click(); assert.equal(s.attached.length,1);
s=run('granted'); s.events.storage({key,newValue:'denied'}); assert.equal(s.window[disabled],true);
console.log('PASS: initial opt-in gate, decline, grant, no duplicate page views, revocation, cross-tab revocation, privacy-safe page URLs, non-production disable, blocked storage.');

