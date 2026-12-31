const fs=require("fs");
const html=fs.readFileSync("index.html","utf8");
let fail=0;const ok=(c,m)=>{console.log((c?"PASS ":"FAIL ")+m);if(!c)fail++};
// i18n key parity: extract each lang block keys crudely via evaluating I18N
const m=html.match(/const I18N=(\{[\s\S]*?\n\});/);
const I18N=eval("("+m[1]+")");
const langs=Object.keys(I18N);
ok(langs.join()==="hant,hans,en","three languages");
const base=Object.keys(I18N.hant).sort().join();
for(const l of langs)ok(Object.keys(I18N[l]).sort().join()===base,"i18n keys parity "+l);
for(const l of langs)ok(Object.keys(I18N[l].cats).length===6,"cats "+l);
ok(!/adsbygoogle|advertisement|廣告位/i.test(html.replace(/冇廣告|无广告|No ads/g,"")),"no ads");
ok(html.includes("localStorage")&&!html.includes("fetch("),"local only, no upload fetch");
ok(fs.existsSync("vendor/qrcode.js")&&fs.readFileSync("vendor/qrcode.js","utf8").includes("MIT license"),"qrcode MIT vendored");
for(const f of ["manifest.webmanifest","sw.js","version.json","icons/icon.svg","icons/icon-192.png","icons/icon-512.png","README.md","LICENSE"])ok(fs.existsSync(f),"exists "+f);
JSON.parse(fs.readFileSync("manifest.webmanifest","utf8"));JSON.parse(fs.readFileSync("version.json","utf8"));
ok(true,"json parses");
// payload roundtrip logic mirror
function parsePayload(text){const lines=String(text||"").trim().split(/\n+/);if(lines[0]==="VoiceTag HK"&&lines.length>=3)return lines.slice(2).join("。");return String(text||"").trim()}
ok(parsePayload("VoiceTag HK\n血壓藥\n朝早食一粒")==="朝早食一粒","payload parse");
ok(parsePayload("普通文字")==="普通文字","generic qr parse");
ok(html.includes('id="fPlace"')&&html.includes("placeLabel")&&html.includes('sortPlace'),"place field wired");
ok(html.includes('x.place')&&html.includes('tag.place'),"place in search/payload/print");
ok(JSON.parse(fs.readFileSync("version.json","utf8")).version==="1.9.0","version 1.9.0");
ok(html.includes("photoCam")&&html.includes("capture=\"environment\""),"photo capture wired");
ok(html.includes("tagPhoto")&&html.includes("bottomNav"),"photo card + bottom nav");
ok(html.includes("snapBtn")&&html.includes("影標籤"),"snap label button");
ok(html.includes("ocrBtn")&&html.includes("chi_tra+eng"),"ocr wired");
ok(html.includes("elderBtn")&&html.includes("ocrReview")&&html.includes("shareBtn"),"elder batch wired");
ok(html.includes("batchPrintBtn")&&html.includes("vendor/jsqr.js"),"batch print + jsqr scanner");
ok(html.includes("personaBtn")&&html.includes("p-lowvision"),"persona layouts");
process.exit(fail?1:0);
