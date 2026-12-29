/* Offline-only notes. No network transfer, cookies, persistent browser storage or analytics. */
(function(){
"use strict";
var form=document.getElementById("notes");if(!form)return;
var download=document.getElementById("download");
var select=document.getElementById("language"),status=document.getElementById("feedback");
var t={
 de:{
 "page-title":"Gespräche festhalten. Menschen schützen.","page-intro":"Für spontane Gespräche: nur mit Einverständnis, so wenig Daten wie möglich, ohne Server oder Tracking.","language-label":"Sprache / Language","no-upload":"Alles bleibt in diesem Browserfenster, bis du die Notizen ausdrücklich als JSON exportierst. Nichts wird automatisch gespeichert oder versendet.",
 "consent-title":"Einverständnis","consent-text":"Die befragte Person hat anonymisierten Notizen ausdrücklich zugestimmt. Keine Tonaufnahme und keine Freigabe zur Veröffentlichung identifizierbarer Zitate.","background-title":"Einordnung","role-label":"Perspektive (freiwillig)","questions-title":"Fragen und Beobachtungen",
 "problem-label":"Was ist derzeit das größte Problem?","existing-label":"Was funktioniert bereits? Welche Tools oder Menschen helfen?","missing-label":"Welche Unterstützung fehlt?","organisation-label":"Wobei könnte eine gemeinsame, nicht profitorientierte Organisation helfen?","autonomy-label":"Was darf auf keinen Fall zentralisiert werden?","objection-label":"Welcher Einwand gegen gemeinsame Dienste ist wichtig?","followup-label":"Offene Frage fürs nächste Gespräch (ohne Namen/Kontaktdaten)","safety":"Bitte keine Namen, Handles, E-Mail-Adressen, Wohnanschriften, Zugangsdaten oder identifizierbaren Moderationsfälle eingeben. Die exportierte JSON-Datei sicher ablegen, nicht ins öffentliche GitHub-Repo committen.","download":"Lokal als JSON exportieren","clear":"Alle Felder leeren","research-note":"Dies ist eine Forschungsnotiz, keine öffentliche Umfrage. Nur freigegebene, anonymisierte Zusammenfassungen veröffentlichen.","ask-consent":"Erst Einverständnis einholen und bestätigen.","done":"Datei auf diesem Gerät exportiert. Sichere Aufbewahrung und spätere Löschung selbst organisieren."
 },
 en:{
 "page-title":"Take notes. Protect people.","page-intro":"For spontaneous conversations: ask permission, collect as little as possible, keep everything off the server.","language-label":"Language / Sprache","no-upload":"Everything stays in this browser window until you explicitly export a JSON file. Nothing is automatically stored or transmitted.",
 "consent-title":"Permission","consent-text":"The interviewee explicitly agreed to anonymous notes. No recording and no permission to publish attributable quotes.","background-title":"Context","role-label":"Perspective (optional)","questions-title":"Questions and observations",
 "problem-label":"What's the hardest problem right now?","existing-label":"What already works? Which tools or people help?","missing-label":"What support is still missing?","organisation-label":"What could a shared non-profit organization help with?","autonomy-label":"What must never be centralized?","objection-label":"What's a serious objection to shared services?","followup-label":"Open question for the next discussion (no names or contact details)","safety":"Do not enter names, handles, email addresses, physical addresses, credentials or identifiable moderation cases. Keep the exported JSON secure and out of public GitHub repositories.","download":"Export JSON locally","clear":"Clear all fields","research-note":"This is a research note, not a public survey. Only publish approved, anonymized summaries.","ask-consent":"Ask for permission first and confirm it.","done":"Exported to this device. Arrange secure storage and deletion yourself."
 }};
function language(v){if(v!=="en")v="de";document.documentElement.lang=v;select.value=v;Object.keys(t[v]).forEach(function(id){var el=document.getElementById(id);if(el)el.textContent=t[v][id]});status.textContent="";return v}
select.addEventListener("change",function(){language(select.value)});
var q=new URLSearchParams(location.search).get("lang");language(q||"de");
download.addEventListener("click",function(){
 var loc=select.value;
 if(!form.elements.consent.checked){status.textContent=t[loc]["ask-consent"];form.elements.consent.focus();return}
 var out={schema:"fediverse-commons-interview-v1",language:loc,project:"Fediverse Commons Lab",contact:{name:"MarcusG",mastodon:"@koinonikos@mastodon.social",email:["marcus@c-base.org","marcus@working-notes.org"]},role:form.elements.role.value,questions:{}};
 ["problem","existing","missing","organisation","autonomy","objection","followup"].forEach(function(k){out.questions[k]=form.elements[k].value.trim()});
 var blob=new Blob([JSON.stringify(out,null,2)],{type:"application/json;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download="fediverse-interview-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url)},1000);status.textContent=t[loc]["done"];
});
form.addEventListener("reset",function(){status.textContent="";});
})();
