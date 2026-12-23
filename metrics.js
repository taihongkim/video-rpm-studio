/* Pure calculations and portable CSV helpers; usable in browsers and Node. */
(function(root){'use strict';
const columns=['title','platform','date','duration','views','qualified','earnings','watch','completion'];
const number=(x)=>x===null||x===undefined||String(x).trim()===''?null:Number(x);
function validate(input){const title=String(input.title??'').trim();if(!title||title.length>160)throw Error('Enter a title (1–160 characters).');if(!['TikTok','Facebook'].includes(input.platform))throw Error('Choose TikTok or Facebook.');const date=String(input.date??'');if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)throw Error('Enter a valid date.');const obj={title,platform:input.platform,date};for(const key of ['duration','views','qualified','earnings','watch','completion']){const n=number(input[key]),required=['duration','views','earnings'].includes(key);if(n===null){if(required)throw Error(`${key} is required.`);obj[key]=null;continue;}if(!Number.isFinite(n)||n<0||(['duration','views','qualified'].includes(key)&&!Number.isSafeInteger(n))||(key==='duration'&&n===0)||(key==='completion'&&n>100))throw Error(`Invalid ${key}.`);obj[key]=n;}if(obj.qualified!==null&&obj.qualified>obj.views)throw Error('Qualified views cannot exceed total views.');return obj;}
const rpm=(earnings,views)=>views>0?earnings/views*1000:null;
const retention=(v)=>v.watch===null||v.watch===undefined?null:v.watch/v.duration*100;
function summary(videos){const total=videos.reduce((a,v)=>{a.earnings+=v.earnings;a.views+=v.views;if(v.qualified!==null){a.qualified+=v.qualified;a.disclosedViews+=v.views;a.qualifiedEarnings+=v.earnings;a.disclosedCount++;}return a;},{earnings:0,views:0,qualified:0,qualifiedEarnings:0,disclosedViews:0,disclosedCount:0});return {...total,rpm:rpm(total.qualifiedEarnings,total.qualified),effective:rpm(total.earnings,total.views),qualifiedShare:total.disclosedViews>0?total.qualified/total.disclosedViews*100:null};}
function compareTitles(videos){
  const byTitle=new Map();
  for(const v of videos){const key=v.title.trim().replace(/\s+/g,' ').toLocaleLowerCase('en-US');if(!byTitle.has(key))byTitle.set(key,{title:v.title,TikTok:[],Facebook:[]});byTitle.get(key)[v.platform].push(v);}
  return [...byTitle.values()].filter(g=>g.TikTok.length&&g.Facebook.length).map(g=>{
    const tiktok=summary(g.TikTok),facebook=summary(g.Facebook);
    const delta=tiktok.rpm===null||facebook.rpm===null?null:tiktok.rpm-facebook.rpm;
    const winner=delta===null?null:Math.abs(delta)<0.005?'Tie':delta>0?'TikTok':'Facebook';
    return {title:g.title,tiktok,facebook,delta,winner,records:g.TikTok.length+g.Facebook.length};
  }).sort((a,b)=>(b.tiktok.earnings+b.facebook.earnings)-(a.tiktok.earnings+a.facebook.earnings));
}
function sorted(rows,sort){const value=v=>sort==='rpm'?rpm(v.earnings,v.qualified):sort==='retention'?retention(v):v[sort];return [...rows].sort((a,b)=>{const x=value(a),y=value(b);if(x===null)return y===null?0:1;if(y===null)return -1;return typeof x==='string'?y.localeCompare(x):y-x;});}
function parseCSV(text){const rows=[];let row=[],field='',quoted=false;const source=text.replace(/^\uFEFF/,'');for(let i=0;i<source.length;i++){const c=source[i];if(quoted){if(c==='"'){if(source[i+1]==='"'){field+='"';i++;}else quoted=false;}else field+=c;}else if(c==='"'&&field===''){quoted=true;}else if(c===','){row.push(field);field='';}else if(c==='\r'||c==='\n'){if(c==='\r'&&source[i+1]==='\n')i++;row.push(field);if(row.some(x=>x!=='') )rows.push(row);row=[];field='';}else field+=c;}if(quoted)throw Error('CSV has an unclosed quotation mark.');row.push(field);if(row.some(x=>x!==''))rows.push(row);return rows;}
function importCSV(text){const [head,...rows]=parseCSV(text);if(!head||columns.some(c=>!head.includes(c)))throw Error('CSV headers must match the exported template.');return rows.map((row,i)=>{try{return validate(Object.fromEntries(columns.map(c=>[c,row[head.indexOf(c)]??''])));}catch(e){throw Error(`CSV row ${i+2}: ${e.message}`);}});}
function exportCSV(videos){const quote=x=>'"'+String(x??'').replace(/"/g,'""')+'"';return [columns.join(','),...videos.map(v=>columns.map(k=>quote(k==='title'&&/^[\t\r\n ]*[=+\-@]/.test(v[k])?"'"+v[k]:v[k])).join(','))].join('\r\n');}
const api={columns,validate,rpm,retention,summary,compareTitles,sorted,parseCSV,importCSV,exportCSV};if(typeof module==='object')module.exports=api;else root.Metrics=api;
})(typeof globalThis!=='undefined'?globalThis:this);
