// Reproducible, editable PPTX deck. Original design inspired by CC0 40C3 colors;
// independent research project, not official Congress or Assembly branding.
const pptxgen = require("pptxgenjs");
const QRCode = require("qrcode");
const fs = require("fs");
const path = require("path");
const OUT = path.resolve(__dirname, "dist");
const FEEDBACK_URL = "https://working-notes.org/fediverse/#paths";
fs.mkdirSync(OUT, {recursive:true});
const C={bg:"031202",ink:"DFEED5",green:"75B54B",cyan:"13AEA3",pink:"EB5D9D",orange:"F28931",panel:"0D2912",line:"365537"};
const source = {
de:[
  {title:"Fediverse für Millionen.",accent:"Ohne neue Zentralisierung von Macht.",body:"Offene Protokolle sind der Anfang. Verantwortung verteilt sich nicht von selbst.",tag:"MODEL CITIZENS / MODEL COMMONS"},
  {title:"Es hängt zu viel an zu wenigen.",body:"Updates. Moderation. Sicherheit. Beschwerden. Verwaltung. Und dann noch ein Wochenende.",tag:"DIE ARBEIT"},
  {title:"Verschiedene Probleme brauchen verschiedene Arbeit.",body:"Manches braucht besseren Code.\nAnderes braucht Zeit, Geld, Governance oder gemeinsame Regeln.",tag:"VERSCHIEDENE PROBLEME / VERSCHIEDENE ANTWORTEN"},
  {title:"Es gibt schon ziemlich viel.",body:"CHATONS · IFTAS · Social.coop · CoSocial\nMay First · Newsmast · FediHosting\nSave Social · European.Social",tag:"BITTE NICHT ALLES DOPPELT BAUEN"},
  {title:"Die schwierige Frage heißt Macht.",body:"Wer hat Root? Wer setzt die Regeln?\nWer finanziert die Arbeit? Und wer darf wieder gehen?",tag:"DEMOKRATIE IST MEHR ALS EIN ABSTIMMUNGSKNOPF"},
  {title:"Kleine Tests statt großer Satzung.",body:"01  Wissen & Restore-Übungen teilen\n02  Bezahlte Betriebsunterstützung testen\n03  Moderationshilfe mit lokaler Entscheidungshoheit",tag:"FREIWILLIG / REVERSIBEL / KRITISCH PRÜFBAR"},
  {title:"Was fehlt euch wirklich?",body:"Was kostet Zeit, Geld und Nerven?\nWelche vorhandenen Tools übersehen wir?\nWas darf niemals zentralisiert werden?",tag:"DAS IST KEINE REPRÄSENTATIVE UMFRAGE"},
  {title:"Model Citizens → Model Commons?",body:"Wir sammeln Anforderungen und Ideen.\nBringt Erfahrung, gute Tools und Gegenargumente mit.",tag:"WORK IN PROGRESS · DISKUSSION ERWÜNSCHT",link:"github.com/MarcusGraetsch/fediverse-commons-lab"},
  {title:"Wie bleiben wir in Kontakt?",body:"@koinonikos@mastodon.social\n@berlinfediday@berlin.social\n#fediverse #40c3\nBerlin FediDay 2027: berlinfedi.day",tag:"NACH DEM WORKSHOP · FOLGT UNS IM FEDIVERSE",link:"events.ccc.de · working-notes.org/fediverse",contact:true}
],
en:[
  {title:"A Fediverse for Millions.",accent:"No New Centers of Control.",body:"Open protocols are the beginning. They don't distribute responsibility on their own.",tag:"MODEL CITIZENS / MODEL COMMONS"},
  {title:"Too much depends on too few.",body:"Updates. Moderation. Security. Complaints. Paperwork. And another weekend on call.",tag:"THE WORK"},
  {title:"Different problems need different work.",body:"Some need better code.\nOthers need people, funding, governance or rules.",tag:"DIFFERENT PROBLEMS / DIFFERENT ANSWERS"},
  {title:"A lot already exists.",body:"CHATONS · IFTAS · Social.coop · CoSocial\nMay First · Newsmast · FediHosting\nSave Social · European.Social",tag:"SUPPORT EXISTING WORK BEFORE DUPLICATING IT"},
  {title:"The difficult question is power.",body:"Who holds the admin keys? Who sets the rules?\nWho pays for the work? Who can leave?",tag:"DEMOCRACY NEEDS MORE THAN A VOTE BUTTON"},
  {title:"Small tests, not a grand constitution.",body:"01  Shared playbooks and restore drills\n02  Paid operations support\n03  Moderation help with local final authority",tag:"VOLUNTARY / REVERSIBLE / CRITICALLY TESTED"},
  {title:"What do you actually need?",body:"What eats your time, money and energy?\nWhich existing tools have we missed?\nWhat must never be centralized?",tag:"THIS IS NOT A REPRESENTATIVE SURVEY"},
  {title:"Model Citizens → Model Commons?",body:"We are mapping needs and possible directions.\nBring your experience, tools and objections.",tag:"WORK IN PROGRESS · DISCUSSION WELCOME",link:"github.com/MarcusGraetsch/fediverse-commons-lab"},
  {title:"How do we stay in touch?",body:"@koinonikos@mastodon.social\n@berlinfediday@berlin.social\n#fediverse #40c3\nBerlin FediDay 2027: berlinfedi.day",tag:"AFTER THE WORKSHOP · FOLLOW THE FEDIVERSE",link:"events.ccc.de · working-notes.org/fediverse",contact:true}
]};
async function create(lang,short){
 const pptx=new pptxgen();pptx.layout="LAYOUT_WIDE";pptx.author="Fediverse Commons Lab";pptx.subject="Independent open-ended 40C3 research discussion";pptx.title="Model Citizens / Model Commons";pptx.lang=lang==="de"?"de-DE":"en-US";pptx.theme={headFontFace:"Arial",bodyFontFace:"Arial",lang:pptx.lang};
 const slides=short?[source[lang][0],source[lang][2],source[lang][6],source[lang][7]]:source[lang];
 const totalSlides=slides.length+2;
 const charts=lang==="de"?[
  {file:"iftas-moderation-coverage.svg",title:"Was die IFTAS-Daten zeigen",note:"Freiwillige Stichprobe · kein Zensus des Fediverse · Quelle: IFTAS Social Web Operations / Needs Assessment 2026"},
  {file:"iftas-roles-2026.svg",title:"Mehrere Aufgaben liegen bei denselben Personen",note:"Freiwillige Stichprobe · kein Maß für jede Instanz · Quelle: IFTAS Social Web Operations / Needs Assessment 2026"}
 ]:[
  {file:"iftas-moderation-coverage.svg",title:"What the IFTAS data shows",note:"Voluntary sample · not a census of the Fediverse · Source: IFTAS Social Web Operations / Needs Assessment 2026"},
  {file:"iftas-roles-2026.svg",title:"Several jobs sit with the same people",note:"Voluntary sample · not a measure of every instance · Source: IFTAS Social Web Operations / Needs Assessment 2026"}
 ];
 async function addChartSlides(){
  for(const chart of charts){
   const slide=pptx.addSlide();slide.background={color:C.bg};
   slide.addShape(pptx.ShapeType.rect,{x:0,y:0,w:13.33,h:.11,line:{color:C.green},fill:{color:C.green}});
   slide.addText("06 / EVIDENCE WITH LIMITS",{x:.68,y:.48,w:11.2,h:.36,fontSize:13,fontFace:"Arial",bold:true,color:C.cyan,margin:0,tracking:1});
   slide.addText(chart.title,{x:.69,y:.95,w:11.4,h:.55,fontFace:"Arial",fontSize:28,bold:true,color:C.ink,margin:0});
   slide.addImage({path:path.resolve(__dirname,"../../../web/src/img/fediverse",chart.file),x:.68,y:1.62,w:11.95,h:5.0});
   slide.addText(chart.note,{x:.70,y:6.78,w:11.6,h:.28,fontFace:"Arial",fontSize:11,color:"AAC3A4",margin:0});
   slide.addText("FEDIVERSE COMMONS LAB / WIP / NOT OFFICIAL 40C3 MATERIAL",{x:.70,y:7.13,w:10.8,h:.17,fontSize:9,color:"86A38A",margin:0});
  }
 }
 for(const [i,s] of slides.entries()){
  const slide=pptx.addSlide();slide.background={color:C.bg};
  // Original modular geometry; not CCC official art.
  slide.addShape(pptx.ShapeType.rect,{x:0,y:0,w:13.33,h:.11,line:{color:C.green},fill:{color:C.green}});
  slide.addShape(pptx.ShapeType.rect,{x:8.2,y:.92,w:4.65,h:4.65,rotate:45,line:{color:C.line,width:2},fill:{color:C.bg,transparency:100}});
  slide.addShape(pptx.ShapeType.rect,{x:9.55,y:2.24,w:2.1,h:2.1,rotate:45,line:{color:C.cyan,width:2},fill:{color:C.panel,transparency:15}});
  slide.addShape(pptx.ShapeType.rect,{x:10.15,y:2.82,w:.9,h:.9,rotate:45,line:{color:C.pink,width:2},fill:{color:C.bg}});
  slide.addText(s.tag.toUpperCase(),{x:.68,y:.48,w:11.2,h:.36,fontSize:13,fontFace:"Arial",bold:true,breakLine:false,color:C.cyan,margin:0,tracking:1});
  slide.addText(s.title,{x:.69,y:1.55,w:11.35,h:1.45,fontFace:"Arial",fontSize:s.title.length>35?35:44,bold:true,color:C.ink,margin:0,breakLine:false});
  if(s.accent)slide.addText(s.accent,{x:.70,y:2.95,w:10.65,h:.92,fontFace:"Arial",fontSize:35,bold:true,color:C.green,margin:0});
  slide.addText(s.body,{x:.70,y:s.accent?4.20:3.72,w:11.2,h:1.62,fontFace:"Arial",fontSize:s.body.length>170?22:26,color:C.ink,margin:0,breakLine:false,paraSpaceAfterPt:10});
  if(s.link)slide.addText(s.link,{x:.70,y:6.44,w:10.9,h:.38,fontFace:"Arial",fontSize:16,color:C.green,margin:0});
  if(s.contact){
   const qr=await QRCode.toDataURL(FEEDBACK_URL,{margin:1,width:280,errorCorrectionLevel:"M"});
   slide.addImage({data:qr,x:10.82,y:4.55,w:1.72,h:1.72});
   slide.addText("PERSPEKTIVE / FEEDBACK",{x:10.45,y:6.34,w:2.35,h:.28,fontFace:"Arial",fontSize:9,bold:true,align:"center",color:C.ink,margin:0});
  }
  slide.addText("FEDIVERSE COMMONS LAB / WIP / NOT OFFICIAL 40C3 MATERIAL",{x:.70,y:7.13,w:10.8,h:.17,fontSize:9,color:"86A38A",margin:0});
  slide.addText(String(i+1).padStart(2,"0")+" / "+String(totalSlides).padStart(2,"0"),{x:11.4,y:7.06,w:1.1,h:.23,align:"right",fontSize:10,color:C.orange,margin:0});
  if(i===1)await addChartSlides();
 }
 const name="fediverse_model_commons_"+lang+(short?"_lightning":"_discussion")+".pptx";
 return pptx.writeFile({fileName:path.join(OUT,name)});
}
(async()=>{for(const lang of ["de","en"]){await create(lang,false);await create(lang,true)}console.log("Wrote 4 editable PPTX files to",OUT)})().catch(err=>{console.error(err);process.exit(1)});
