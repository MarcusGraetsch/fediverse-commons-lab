/* Local, zero-tracking route explorer. No submissions, cookies, storage or external requests. */
(function(){
  "use strict";
  var lang=document.documentElement.lang==="en"?"en":"de",TAGS=" #fediverse #40c3";
  var msg={de:{copied:"Kopiert. Füge den Text in deiner Mastodon-App ein.",failed:"Kopieren ging nicht. Markiere den Text und kopiere ihn von Hand.",bad:"Das sieht nicht nach einer Instanz aus. Wir nehmen mastodon.social.",note:"Kleiner Test fürs Fediverse:"},en:{copied:"Copied. Paste it into your Mastodon app.",failed:"Copying didn’t work. Select the text and copy it by hand.",bad:"That doesn’t look like an instance. Using mastodon.social.",note:"A small experiment for the Fediverse:"}}[lang];
  var texts={
 "de": {
  "operator": {
   "title": "Du hältst die Technik am Laufen",
   "summary": "Dein Server läuft, meistens. Und wenn nicht, klingelt es bei dir.",
   "steps": [
    "Was kostet dich regelmäßig Zeit: Backups, Updates, Ausfälle?",
    "Wer springt ein, wenn du drei Wochen weg bist?",
    "Welche Rechte und Schlüssel bleiben immer bei dir?"
   ],
   "question": "Was könnte eine gemeinsame Organisation dir abnehmen, und was auf keinen Fall?",
   "share": "Ich halte eine Fediverse-Instanz am Laufen. Was könnte eine gemeinsame Organisation uns technisch abnehmen, und was darf nie zentral werden?"
  },
  "moderation": {
   "title": "Du moderierst eine Community",
   "summary": "Moderation ist kein Button, sondern Arbeit. Oft freiwillig, oft unsichtbar.",
   "steps": [
    "Was kostet am meisten Kraft: Spam, Beschwerden, Angriffe, Streit?",
    "Würde bezahlte Vertretung oder Vorsortieren helfen?",
    "Wo endet Unterstützung, und wo beginnt zentrale Macht?"
   ],
   "question": "Welche Hilfe wäre gut, und welche Entscheidung muss vor Ort bleiben?",
   "share": "Ich moderiere im Fediverse. Welche Unterstützung hilft wirklich, und welche Entscheidungen müssen vor Ort bleiben?"
  },
  "community": {
   "title": "Du kümmerst dich um die Community",
   "summary": "Du erklärst zum hundertsten Mal, welchen Server man nehmen soll. Und bleibst freundlich.",
   "steps": [
    "Welche Frage hörst du am häufigsten?",
    "Was hilft neuen Leuten beim Ankommen wirklich?",
    "Wofür fehlen dir Zeit, Räume oder Geld?"
   ],
   "question": "Was würde deiner Community mehr helfen: Geld, Leute oder eine feste Anlaufstelle?",
   "share": "Ich kümmere mich um eine Fediverse-Community. Was hilft neuen Leuten beim Ankommen wirklich, und was fehlt uns dafür?"
  },
  "legal": {
   "title": "Du kümmerst dich um das Recht",
   "summary": "DSGVO, Impressum, Behördenpost. Und die Suchmaschine ist keine Anwältin.",
   "steps": [
    "Welche rechtliche Frage kostet dich am meisten Zeit?",
    "Wer haftet bei euch, wenn etwas schiefgeht?",
    "Hilft euch eine Vorlage, oder braucht es echte Beratung?"
   ],
   "question": "Würde eine gemeinsame Rechtsform dich entlasten, oder nur neue Pflichten schaffen?",
   "share": "Ich kümmere mich bei einer Fediverse-Instanz um Rechtliches. Würde eine gemeinsame Organisation uns entlasten oder nur neue Pflichten schaffen?"
  },
  "money": {
   "title": "Du kümmerst dich um die Finanzen",
   "summary": "90 Euro Spenden, 89,50 Euro Kosten. Der Rest ist dein Stundenlohn.",
   "steps": [
    "Wer bezahlt eure Server, und wie lange noch?",
    "Welche Arbeit taucht in keiner Abrechnung auf?",
    "Wie wird sichtbar, wo Fördergeld ankommt?"
   ],
   "question": "Welche Regel würde Geld im Fediverse grundsätzlich transparent machen?",
   "share": "Ich kümmere mich um die Finanzen einer Fediverse-Instanz. Welche Regeln würden Spenden und Fördergeld für alle nachvollziehbar machen?"
  },
  "maker": {
   "title": "Du baust Tools und Code",
   "summary": "Noch ein neues Dashboard? Vielleicht. Vielleicht hilft es mehr, bestehende Projekte zu pflegen.",
   "steps": [
    "Welches Wartungsproblem kommt immer wieder?",
    "Welches Projekt löst schon einen Teil davon?",
    "Wie bleibt jede Instanz unabhängig, auch mit gemeinsamen Tools?"
   ],
   "question": "Welches bestehende Projekt sollten wir stärken, statt etwas neu zu bauen?",
   "share": "Ich baue Tools fürs Fediverse. Welches bestehende Projekt sollten wir gemeinsam stärken, statt etwas neu zu entwickeln?"
  },
  "public": {
   "title": "Du nutzt es einfach",
   "summary": "Du bist eine von den Millionen. Schön, dass du da bist.",
   "steps": [
    "Was war beim Einstieg schwierig?",
    "Weißt du, wer auf deiner Instanz die Regeln macht?",
    "Wie könntest du mitreden, wenn dir etwas nicht passt?"
   ],
   "question": "Was müsste besser werden, damit du das Fediverse auch deiner Mama empfiehlst?",
   "share": "Ich nutze das Fediverse einfach. Was müsste besser werden, damit wir es auch unseren Müttern empfehlen?"
  }
 },
 "en": {
  "operator": {
   "title": "You keep the tech running",
   "summary": "Your server works, most of the time. When it doesn’t, you get the call.",
   "steps": [
    "What keeps costing you time: backups, updates, outages?",
    "Who covers for you if you’re away for three weeks?",
    "Which rights and keys always stay with you?"
   ],
   "question": "What could a shared organization take off your hands, and what never?",
   "share": "I keep a Fediverse instance running. What could a shared organization take off our hands, and what must never be centralized?"
  },
  "moderation": {
   "title": "You moderate a community",
   "summary": "Moderation isn’t a button, it’s work. Often voluntary, often invisible.",
   "steps": [
    "What drains you most: spam, complaints, attacks, conflict?",
    "Would paid cover or pre-sorting help?",
    "Where does support end and central power begin?"
   ],
   "question": "What help would be good, and which decisions must stay local?",
   "share": "I moderate in the Fediverse. What support really helps, and which decisions must stay local?"
  },
  "community": {
   "title": "You look after the community",
   "summary": "You’re explaining which server to pick for the hundredth time. And you’re still friendly.",
   "steps": [
    "Which question do you hear most?",
    "What really helps newcomers settle in?",
    "Where do you lack time, space or money?"
   ],
   "question": "What would help your community more: money, people or a steady contact point?",
   "share": "I look after a Fediverse community. What really helps newcomers settle in, and what are we missing?"
  },
  "legal": {
   "title": "You handle the legal side",
   "summary": "GDPR, legal notices, official letters. And a search engine is not a lawyer.",
   "steps": [
    "Which legal question costs you the most time?",
    "Who is liable when something goes wrong?",
    "Would a template help, or do you need real advice?"
   ],
   "question": "Would a shared legal entity relieve you, or just create new duties?",
   "share": "I handle legal matters for a Fediverse instance. Would a shared organization relieve us or just create new duties?"
  },
  "money": {
   "title": "You handle the money",
   "summary": "€90 in donations, €89.50 in costs. The rest is your hourly wage.",
   "steps": [
    "Who pays for your servers, and for how long?",
    "Which work never shows up in the accounts?",
    "How can people see where grant money ends up?"
   ],
   "question": "Which rule would make money in the Fediverse transparent by default?",
   "share": "I handle the finances of a Fediverse instance. Which rules would make donations and grants traceable for everyone?"
  },
  "maker": {
   "title": "You build tools and code",
   "summary": "Another dashboard? Maybe. Maintaining existing projects might help more.",
   "steps": [
    "Which maintenance problem keeps coming back?",
    "Which project already solves part of it?",
    "How does each instance stay independent, even with shared tools?"
   ],
   "question": "Which existing project should we strengthen instead of building something new?",
   "share": "I build tools for the Fediverse. Which existing project should we strengthen together instead of building something new?"
  },
  "public": {
   "title": "You just use it",
   "summary": "You’re one of the millions. Good to have you here.",
   "steps": [
    "What was hard about getting started?",
    "Do you know who makes the rules on your instance?",
    "How could you have a say if something bothers you?"
   ],
   "question": "What would have to improve before you’d recommend the Fediverse to your mum?",
   "share": "I just use the Fediverse. What would have to improve before we’d recommend it to our mums?"
  }
 }
}[lang];
  function $(s,r){return (r||document).querySelector(s)}
  var root=$("[data-journey]"); if(!root) return;
  var title=$("[data-journey-title]",root),summary=$("[data-journey-summary]",root),steps=$("[data-journey-steps]",root),question=$("[data-journey-question]",root),area=$("[data-share-text]",root),instance=$("[data-instance]",root),status=$("[data-share-status]",root),masto=$("[data-mastodon-share]",root),github=$("[data-github-share]",root),statusText=status.textContent;
  var note=$("[data-notecard]"),current="operator";
  var buttons=[].slice.call(document.querySelectorAll("button[data-role]"));
  /* Accepts "chaos.social", "https://chaos.social/" or "@me@chaos.social". Typed value stays in the page. */
  function host(){
    var v=instance.value.trim().toLowerCase().replace(/^https?:\/\//,"").split("/")[0].split("@").pop();
    if(!v){status.textContent=statusText;return "mastodon.social"}
    if(/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/.test(v)){status.textContent=statusText;return v}
    status.textContent=msg.bad;return "mastodon.social";
  }
  function noteText(){
    var out=[msg.note];
    [].forEach.call(note.querySelectorAll("input[data-note]"),function(i){out.push(i.getAttribute("data-note")+": "+(i.value.trim()||i.placeholder))});
    return out.join("\n")+"\n"+TAGS.trim();
  }
  function links(){
    var base="https://"+host()+"/share?text=";
    masto.href=base+encodeURIComponent(area.value);
    [].forEach.call(document.querySelectorAll("[data-share]"),function(a){a.href=base+encodeURIComponent(a.getAttribute("data-share"))});
    if(note) $("[data-note-share]",note).href=base+encodeURIComponent(noteText());
    github.href="https://github.com/MarcusGraetsch/fediverse-commons-lab/issues/new?title="+encodeURIComponent((lang==="en"?"Perspective: ":"Perspektive: ")+texts[current].title)+"&body="+encodeURIComponent(area.value);
  }
  function select(key,write){
    if(!Object.prototype.hasOwnProperty.call(texts,key)) key="operator";
    current=key;var p=texts[key];
    title.textContent=p.title;summary.textContent=p.summary;question.textContent=p.question;
    while(steps.firstChild) steps.removeChild(steps.firstChild);
    p.steps.forEach(function(s){var li=document.createElement("li");li.textContent=s;steps.appendChild(li)});
    area.value=p.share+TAGS;
    buttons.forEach(function(b){b.setAttribute("aria-pressed",b.dataset.role===key?"true":"false")});
    links();
    if(write&&window.history){var url=new URL(window.location.href);url.searchParams.set("path",key);window.history.replaceState(null,"",url.pathname+url.search+url.hash)}
  }
  function copy(text,out){
    function ok(){out.textContent=msg.copied} function no(){out.textContent=msg.failed}
    if(navigator.clipboard&&window.isSecureContext) navigator.clipboard.writeText(text).then(ok,no); else no();
  }
  buttons.forEach(function(b){b.addEventListener("click",function(){select(b.dataset.role,true);if(window.matchMedia("(max-width:1000px)").matches){title.focus({preventScroll:true});root.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}})});
  area.addEventListener("input",links);instance.addEventListener("input",links);
  $("[data-copy-share]",root).addEventListener("click",function(){copy(area.value,status)});
  if(note){note.addEventListener("input",links);$("[data-note-copy]",note).addEventListener("click",function(){copy(noteText(),$("[data-note-status]",note))})}
  select(new URLSearchParams(window.location.search).get("path")||"operator",false);
})();
