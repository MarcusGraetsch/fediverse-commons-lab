from docx import Document
from docx.shared import Inches,Pt,RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT,WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_BREAK
from docx.enum.style import WD_STYLE_TYPE
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from pathlib import Path
D=Document(); sec=D.sections[0];sec.page_height=Inches(11.69);sec.page_width=Inches(8.27);sec.top_margin=Inches(.62);sec.bottom_margin=Inches(.58);sec.left_margin=Inches(.82);sec.right_margin=Inches(.82)
styles=D.styles; base=styles['Normal'];base.font.name='Aptos';base.font.size=Pt(9.25);base.font.color.rgb=RGBColor(28,42,30);base.paragraph_format.space_after=Pt(4);base.paragraph_format.line_spacing=1.04
for n,sz in [('Title',23),('Heading 1',13.2),('Heading 2',11)]:
 st=styles[n];st.font.name='Aptos Display';st.font.size=Pt(sz);st.font.bold=True;st.font.color.rgb=RGBColor(30,93,42);st.paragraph_format.space_before=Pt(8);st.paragraph_format.space_after=Pt(3)
H=D.add_paragraph('40C3  /  FEDIVERSE COMMONS LAB');H.style='Subtitle';H.runs[0].font.color.rgb=RGBColor(52,109,66);H.runs[0].font.bold=True;H.runs[0].font.size=Pt(9)
D.add_heading('Fediverse für Millionen.\nOhne neue Zentralisierung von Macht.',0)
p=D.add_paragraph('Diskussionsbriefing für die Fediverse-Community');p.runs[0].font.size=Pt(12);p.runs[0].italic=True
p=D.add_paragraph('Arbeitsstand: 23. Dezember 2026  ·  unabhängig  ·  keine bereits beschlossene Rechtsform');p.runs[0].font.color.rgb=RGBColor(100,111,100);p.runs[0].font.size=Pt(8.8)
D.add_heading('Worum es geht',1)
D.add_paragraph('Das Fediverse beweist, dass soziale Kommunikation ohne den zentralen Eigentümer einer Plattform möglich ist. Doch ein offenes Protokoll finanziert weder Moderation noch Backups, Security, rechtliche Verfahren, verlässliche Betriebsvertretung oder die oft unsichtbare Arbeit in Communities. Wenn das offene soziale Netz für Millionen attraktiv werden soll, müssen wir technische und gesellschaftliche Fragen zusammen angehen.')
p=D.add_paragraph();p.add_run('Leitfrage: ').bold=True;p.add_run('Welche Probleme lösen wir am besten mit besseren Tools, mehr Mitarbeit in bestehenden Projekten, gemeinsam finanzierten Diensten – oder tatsächlich mit einer neuen Organisation?')
D.add_heading('Was bereits vorliegt',1)
D.add_paragraph('Eine laufende, nicht repräsentative Betreiberkartierung (Atlas V6) und Fallstudien zu CHATONS, Social.coop, CoSocial, MONDRAGON, IFTAS, May First, Newsmast, FediHosting, Save Social und European.Social. Wir unterscheiden dabei Quellenbefunde von Hypothesen und offenen Rechtsfragen. Aus einer öffentlichen Website allein folgt weder rechtliche Betreiberverantwortung noch Interesse an Kooperation.')
D.add_heading('Was noch fehlt',1)
for title,txt in [('Bedarf','Welche Aufgaben belasten Instanzteams messbar – und welche vorhandenen Projekte helfen bereits?'),('Arbeit','Wie können Moderation und Betriebsbereitschaft fair bezahlt werden?'),('Autonomie','Welche Zugriffe, Moderationsentscheidungen und Daten müssen lokal bleiben?'),('Betrieb','Welche minimale, reversible Unterstützung entlastet Instanzen ohne neuen Lock-in?')]:
 p=D.add_paragraph(style='Normal');p.add_run(title+' · ').bold=True;p.add_run(txt)
D.add_heading('Vorschlag für den 40C3',1)
D.add_paragraph('Eine 50-minütige, interaktive Self-organized Session in oder bei der Fediverse-Assembly (Termin und Raum noch offen): 5 Minuten Rahmung, 5 Minuten Thesen, 15 Minuten Problemlandkarte, 15 Minuten existierende Lösungen und Lücken, 7 Minuten Pilotideen, 3 Minuten Einwände. Für spontan Entstehendes liegt eine 25-Minuten-Kurzversion bereit. Keine Abstimmung über eine Gründung; keine namentlichen Zitate ohne Zustimmung.')
D.add_heading('Drei Fragen, die ich dir stellen möchte',1)
for i,t in enumerate(['Welche wichtigen Projekte oder Leute fehlen in unserer Bestandsaufnahme?','Welche Aufgaben müssen wir gemeinsam lösen – und bei welchen wäre Zentralisierung schädlich?','Wäre so ein offener Workshop bei der Assembly hilfreich, oder gibt es bereits ein ähnliches Treffen?'],1):
 p=D.add_paragraph(f'{i}. {t}');p.paragraph_format.left_indent=Inches(.15)
D.add_heading('Nächster sinnvoller Schritt',1)
D.add_paragraph('Nicht sofort eine Genossenschaft gründen oder neue Moderationssoftware entwickeln. Erst bestehende Lösungen prüfen, Interviews führen und zwei oder drei kleine, reversible Experimente mit Freiwilligen definieren. Alles mit Evidenz (A/B/C/D), Gegenpositionen und klaren Grenzen veröffentlichen.')
D.add_heading('Quellen und Kontaktpunkte',1)
for t in ['40C3 Fediverse Assembly — https://events.ccc.de/congress/2026/hub/de/assembly/fediverse/','40C3 Sessions — https://events.ccc.de/congress/2026/infos/hub-events.de/','IFTAS 2026 Operations Report — https://about.iftas.org/2026/10/15/2026-social-web-operations-report/','Save Social — https://savesocial.eu/ · European.Social — https://european.social/']:
 p=D.add_paragraph(t);p.runs[0].font.size=Pt(8);p.paragraph_format.space_after=Pt(2)
sec.footer.paragraphs[0].text='FEDIVERSE COMMONS LAB  ·  40C3 DISCUSSION MATERIAL  ·  NOT AN OFFICIAL CCC EVENT'
sec.footer.paragraphs[0].alignment=WD_ALIGN_PARAGRAPH.RIGHT
sec.footer.paragraphs[0].runs[0].font.size=Pt(7.5)
out=Path('/mnt/data/fediverse_congress_40c3/docs/fediverse_briefing_freund.docx');D.save(out);print(out)
