const test=require('node:test');const assert=require('node:assert/strict');const M=require('../metrics');
const base={title:'Video, "title"',platform:'TikTok',date:'2026-01-01',duration:60,views:1000,qualified:500,earnings:5,watch:30,completion:20};
test('qualified RPM and retention',()=>{assert.equal(M.rpm(5,500),10);assert.equal(M.rpm(5,0),null);assert.equal(M.rpm(5,null),null);assert.equal(M.retention(base),50);});
test('weighted aggregate excludes unknown qualified views and associated earnings',()=>{const s=M.summary([base,{...base,views:2000,qualified:1000,earnings:6},{...base,views:1000,qualified:null,earnings:10}]);assert.equal(s.qualified,1500);assert.equal(s.earnings,21);assert.equal(s.rpm,11/1500*1000);assert.equal(s.effective,5.25);assert.equal(s.qualifiedShare,50);});
test('validation rejects impossible metrics',()=>{assert.throws(()=>M.validate({...base,qualified:2000}));assert.throws(()=>M.validate({...base,date:'2026-02-30'}));assert.throws(()=>M.validate({...base,completion:101}));assert.throws(()=>M.validate({...base,duration:0}));assert.equal(M.validate({...base,qualified:''}).qualified,null);});
test('CSV round trip with embedded comma, quotes and newlines',()=>{const v={...base,title:'One, "two"\nthree',qualified:null,watch:null};assert.deepEqual(M.importCSV(M.exportCSV([v])),[v]);});
test('CSV formula text escaped and invalid headers rejected',()=>{assert.match(M.exportCSV([{...base,title:'=1+1'}]),/"'=1\+1"/);assert.throws(()=>M.importCSV('title,platform\na,TikTok'));});
test('ranking places unavailable RPM after known zero RPM',()=>{const missing={...base,qualified:null};const zero={...base,earnings:0};assert.deepEqual(M.sorted([missing,base,zero],'rpm'),[base,zero,missing]);});
test('cross-platform comparisons match normalized titles and sum same-platform records',()=>{
  const a={...base,title:'My  Video',earnings:5},b={...base,title:'my video',platform:'Facebook',earnings:4},c={...base,title:'MY VIDEO',earnings:3};
  const matches=M.compareTitles([a,b,c,{...base,title:'Unmatched'}]);assert.equal(matches.length,1);const m=matches[0];assert.equal(m.records,3);assert.equal(m.tiktok.earnings,8);assert.equal(m.tiktok.rpm,8);assert.equal(m.facebook.rpm,8);assert.equal(m.winner,'Tie');
});
test('comparison reports no winner when either RPM is unavailable',()=>{
  const [m]=M.compareTitles([base,{...base,platform:'Facebook',qualified:null}]);assert.equal(m.winner,null);assert.equal(m.delta,null);
});
test('comparison reports the higher qualified RPM, not higher total earnings',()=>{
  const [m]=M.compareTitles([{...base,earnings:4,qualified:100},{...base,platform:'Facebook',earnings:10,qualified:500}]);assert.equal(m.winner,'TikTok');assert.equal(m.delta,20);
});
test('blank CSV template has every required header and imports as zero records',()=>{
  assert.equal(M.exportCSV([]),M.columns.join(','));assert.deepEqual(M.importCSV(M.exportCSV([])),[]);
});
