/* All values below are invented to demonstrate the interface; not benefit/tax calculations. */
(function(root){
const tx=(date,title,sender,amount,bucket,kind,reason)=>({date,title,sender,amount,bucket,kind,reason});
const a=(type,name,detail,value)=>({type,name,detail,value});
const mail=(date,sender,title,body)=>({date,sender,title,body,read:false});
const people=[
{id:'p1',name:'Alexander Weber',born:'19.02.1992',city:'Münster',job:'Maschinenbauingenieur',family:'Ledig',license:['B','BE'],transactions:[
tx('2026-12-01','Monatsgehalt','Muster Maschinenbau GmbH',3850,'free','income','Fiktives Nettogehalt Dezember.'),
tx('2026-11-18','Steuererstattung','Finanzamt (Demo)',682.40,'free','state','Fiktive Erstattung aus dem Vorjahr.'),
tx('2026-10-10','Klimageld','Bundeskasse (Demo)',150,'free','state','Rein fiktive Ausgleichszahlung zur CO₂-Bepreisung.')],
assets:[a('Immobilien','Eigentumswohnung','Münster · 68 m²',245000),a('Mobilien','Kompaktwagen','Baujahr 2021',18500)],mail:[mail('2026-11-18','Finanzamt (Demo)','Bescheid zur Steuererstattung','Im fiktiven Beispiel wurden 682,40 € dem frei verfügbaren Guthaben gutgeschrieben.'),mail('2026-10-10','Bundeskasse (Demo)','Klimageld gutgeschrieben','Die rein simulierte Zahlung von 150 € ist auf dem Deutschland-Konto sichtbar.')]},
{id:'p2',name:'Lea Hoffmann',born:'04.08.2003',city:'Köln',job:'Studentin · Nebenjob',family:'Ledig',license:['B'],transactions:[
tx('2026-12-01','BAföG','Amt für Ausbildungsförderung (Demo)',690,'free','state','Fiktive monatliche Ausbildungsförderung.'),tx('2026-11-30','Nebenjob','Musterbuchhandlung',420,'free','income','Fiktives Einkommen aus einem Nebenjob.'),tx('2026-10-10','Klimageld','Bundeskasse (Demo)',150,'free','state','Rein fiktiver CO₂-Ausgleich.')],assets:[a('Mobilien','Gebrauchter Kleinwagen','Baujahr 2013',3800)],mail:[mail('2026-12-01','Amt für Ausbildungsförderung (Demo)','Ausbildungsförderung','Fiktiver Bewilligungsbescheid zur monatlichen Förderung von 690 €.')]},
{id:'p3',name:'Samira Becker',born:'12.05.1988',city:'Bielefeld',job:'Pflegefachkraft',family:'Verheiratet · 2 Kinder',license:['B'],transactions:[tx('2026-12-01','Monatsgehalt','Musterklinikum',2680,'free','income','Fiktives Nettogehalt.'),tx('2026-12-03','Kindergeld','Familienkasse (Demo)',520,'free','state','Simuliertes Kindergeld für zwei Kinder; Betrag ist beispielhaft.'),tx('2026-09-20','Steuererstattung','Finanzamt (Demo)',410,'free','state','Fiktive Steuererstattung.')],assets:[a('Immobilien','Miteigentum am Reihenhaus','Bielefeld · Anteil 50 %',165000),a('Mobilien','Familienauto','Baujahr 2018',13000)],mail:[mail('2026-12-03','Familienkasse (Demo)','Monatliche Kindergeldzahlung','Für dieses Demo-Profil wurden 520 € gutgeschrieben.')]},
{id:'p4',name:'Thomas Fischer',born:'27.11.1954',city:'Südlohn',job:'Rentner',family:'Verheiratet',license:['B','BE','C1'],transactions:[tx('2026-12-01','Altersrente','Rentenversicherung (Demo)',1835,'free','state','Fiktive monatliche Altersrente.'),tx('2026-11-21','Heizkostenzuschuss','Kreisverwaltung (Demo)',240,'free','state','Fiktiver Zuschuss im Demonstrationsszenario.')],assets:[a('Immobilien','Einfamilienhaus','Südlohn · 125 m²',285000),a('Mobilien','Kleinwagen','Baujahr 2015',6200)],mail:[mail('2026-11-21','Kreisverwaltung (Demo)','Heizkostenzuschuss','Im Demo-Szenario wurden 240 € ausgezahlt.')]},
{id:'p5',name:'Patrick Lange',born:'16.03.1990',city:'Dortmund',job:'Arbeitssuchend',family:'Ledig',license:['B'],transactions:[tx('2026-12-01','Bürgergeld','Jobcenter (Demo)',560,'free','state','Fiktiver monatlicher Bezug.'),tx('2026-12-01','Wohnkostenzuschuss','Jobcenter (Demo)',440,'free','state','Fiktive Unterstützung für Wohnkosten.'),tx('2026-11-28','Bezahlkarten-Zuschuss','Sozialamt (Demo)',120,'card','state','Rein erfundenes zweckgebundenes Guthaben; keine Aussage über geltendes Recht.')],assets:[],mail:[mail('2026-12-01','Jobcenter (Demo)','Leistungen für Dezember','Fiktive Mitteilung über die simulierten Zahlungen.')]},
{id:'p6',name:'Miriam Schneider',born:'09.09.1981',city:'Hamburg',job:'Selbstständige Architektin',family:'Geschieden',license:['B','A'],transactions:[tx('2026-12-02','Honorar','Muster Bauprojekt KG',4800,'free','income','Fiktive Honorarzahlung.'),tx('2026-11-14','Honorar','Muster Planungs GmbH',2100,'free','income','Fiktive Honorarzahlung.'),tx('2026-10-05','Weiterbildungszuschuss','Förderstelle (Demo)',900,'free','state','Fiktive Projektförderung.')],assets:[a('Immobilien','Eigentumswohnung','Hamburg · 92 m²',445000),a('Mobilien','Elektroauto','Baujahr 2024',34500),a('Mobilien','Motorrad','Baujahr 2017',7200)],mail:[mail('2026-10-05','Förderstelle (Demo)','Weiterbildungszuschuss','Die fiktive Förderung von 900 € wurde ausgezahlt.')]},
{id:'p7',name:'Noah Yilmaz',born:'22.06.2007',city:'Essen',job:'Auszubildender',family:'Ledig',license:[],transactions:[tx('2026-12-01','Ausbildungsvergütung','Muster Handwerksbetrieb',920,'free','income','Fiktive Netto-Ausbildungsvergütung.'),tx('2026-12-01','Berufsausbildungsbeihilfe','Agentur für Arbeit (Demo)',180,'free','state','Fiktive Unterstützung für die Ausbildung.'),tx('2026-11-20','Mobilitätszuschuss','Förderstelle (Demo)',45,'card','state','Rein fiktives zweckgebundenes Guthaben.')],assets:[],mail:[mail('2026-12-01','Agentur für Arbeit (Demo)','Berufsausbildungsbeihilfe','Im Demo-Konto sind 180 € für die Ausbildung eingegangen.')]}
];
const clone=x=>JSON.parse(JSON.stringify(x));
const initial=()=>({active:'p1',people:people.map(p=>({...clone(p),consent:{job:true,family:true}}))});
const euro=v=>new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR'}).format(v);
const cents=n=>Math.round(Number(n)*100);
const balance=p=>{const free=p.transactions.filter(t=>t.bucket==='free').reduce((s,t)=>s+cents(t.amount),0);const card=p.transactions.filter(t=>t.bucket==='card').reduce((s,t)=>s+cents(t.amount),0);return {free:free/100,card:card/100,total:(free+card)/100}};
const active=s=>s.people.find(p=>p.id===s.active)||s.people[0];
function select(s,id){if(!s.people.some(p=>p.id===id))return false;s.active=id;return true}
function register(s,item){if(!['Immobilien','Mobilien'].includes(item.type)||typeof item.name!=='string'||!item.name.trim()||!Number.isFinite(item.value)||item.value<0)return false;active(s).assets.push({type:item.type,name:item.name.trim().slice(0,80),detail:String(item.detail||'').trim().slice(0,100),value:item.value});return true}
function setConsent(s,key,value){if(!['job','family'].includes(key))return false;active(s).consent[key]=!!value;return true}
function markRead(s,index){const m=active(s).mail[index];if(!m)return false;m.read=true;return true}
const api={initial,euro,balance,select,active,register,setConsent,markRead};root.Buerger=api;if(typeof module==='object')module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);

/* V0.2: wholly local simulation. The ECB deposit rate is an as-of snapshot. */
(function(root){
'use strict';
const old=root.Buerger;
const RATE=0.0275, BASE='2026-12-27', RATE_FROM='2026-12-23';
const incomeTypes=['Land- und Forstwirtschaft','Gewerbebetrieb','Selbstständige Arbeit','Nichtselbstständige Arbeit','Kapitalvermögen','Vermietung und Verpachtung','Sonstige Einkünfte'];
const categories={
'Immobilien':['Wohnung','Haus','Grundstück','Gewerbeimmobilie','Sonstige Immobilie'],
'Mobilien':['Fahrzeug','Motorrad','Fahrrad','Schmuck & Edelmetalle','Kunst & Sammlungen','Maschinen & Ausstattung','Sonstige Mobilien'],
'Finanzvermögen':['Girokonto','Tagesgeld','Bargeld','Aktien','ETF & Fonds','Anleihen','Krypto','Versicherungs- & Sparguthaben','Sonstiges Finanzvermögen'],
'Beteiligungen':['Unternehmensbeteiligung','Genossenschaftsanteile','Sonstige Beteiligung'],
'Sonstiges Vermögen':['Forderungen','Rechte & Patente','Sonstiger Vermögenswert'],
'Verbindlichkeiten':['Immobiliendarlehen','Autokredit','Sonstiger Kredit','Andere Schulden']
};
const origins=['Kauf','Schenkung','Erbschaft','Eigene Ersparnisse','Eigenleistung','Gründung / Beteiligung','Sonstige Herkunft'];
const clone=x=>JSON.parse(JSON.stringify(x));
const cents=n=>Math.round(Number(n)*100), amt=x=>x/100;
const euro=old.euro, active=old.active, select=old.select, setConsent=old.setConsent, markRead=old.markRead;
const moneyOk=n=>Number.isFinite(n)&&n>=0&&n<=1000000000;
const bounded=(s,n)=>String(s||'').trim().slice(0,n);
const nid=p=>[...p.transactions,...p.assets,...p.mail].length+'-'+Date.now().toString(36);
const dayAdd=(date,days)=>{let d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10)};
const now=p=>p.simDate||BASE;
const entry=(date,title,sender,amount,bucket,kind,reason,extra={})=>({date,title,sender,amount,bucket,kind,reason,...extra});
const out=(date,title,sender,amount,bucket,reason,category)=>entry(date,title,sender,-amount,bucket,'out',reason,{category});
const earn=(date,title,sender,amount,incomeType,reason)=>entry(date,title,sender,amount,'free','income',reason,{incomeType});
const aid=(date,title,sender,amount,reason)=>entry(date,title,sender,amount,'card','state',reason);
const asset=(type,subtype,name,detail,value,origin='Kauf',extra={})=>({type,subtype,name,detail,value,origin,year:'',condition:'Normal',share:100, ...extra});
const msg=(date,sender,title,body,extra={})=>({date,sender,title,body,read:false,direction:'in',...extra});
const paid=(date,sender,title,body,amount)=>msg(date,sender,title,body,{amount,status:'Offen'});
const seedAdd={
p1:{tx:[earn('2026-12-05','ETF-Ausschüttung','Musterdepot',78,'Kapitalvermögen','Fiktive Ausschüttung.'),aid('2026-12-08','Mobilitätsguthaben','Bundeskasse (Demo)',90,'Fiktiver, zweckgebundener Mobilitätszuschuss.'),out('2026-12-09','Bahnfahrkarte','Musterbahn',32,'card','Digitaler Beleg · Fahrt Münster–Köln','Mobilität'),out('2026-12-12','Überweisung','Eigenes Girokonto (Demo)',650,'free','Monatliches Haushaltsbudget','Überweisung'),out('2026-12-14','ÖPNV-Ticket','Musterverkehr',12,'card','Digitaler Beleg · Tagesticket','Mobilität')],
assets:[asset('Finanzvermögen','ETF & Fonds','ETF-Depot','Breit gestreuter Musterfonds',22400,'Eigene Ersparnisse'),asset('Finanzvermögen','Tagesgeld','Tagesgeldkonto','Musterbank · externer Kontostand',10500,'Eigene Ersparnisse'),asset('Verbindlichkeiten','Immobiliendarlehen','Restschuld Eigentumswohnung','Fiktives Darlehen',148000,'',{})],
mail:[paid('2026-12-17','Stadt Münster (Demo)','Grundsteuerbescheid 2027','Rein fiktive Jahresgrundsteuer für die Eigentumswohnung. Keine echte Forderung.',312),paid('2026-12-15','Stadt Münster · Ordnungsamt (Demo)','Verwarnung – Parken','Simulierter Verwarnungsbescheid. Keine echte Zahlungspflicht.',25)]},
p2:{tx:[aid('2026-12-03','Lern- und Mobilitätshilfe','Stadt Köln (Demo)',80,'Fiktives Bildungsguthaben.'),out('2026-12-05','Semesterticket','Musterverkehr',29,'card','Digitaler Beleg · ÖPNV','Mobilität'),out('2026-12-10','Lebensmittel','Mustersupermarkt',22.4,'card','Digitaler Beleg · Lebensmittel','Lebensmittel'),out('2026-12-15','Überweisung','WG-Vermietung (Demo)',450,'free','WG-Miete Dezember','Überweisung')],assets:[asset('Finanzvermögen','Girokonto','Sparkonto','Ersparnisse aus Nebenjob',780,'Eigene Ersparnisse')],mail:[msg('2026-12-05','Hochschulservice (Demo)','Studienbescheinigung','Bescheinigung für das fiktive Wintersemester.'),msg('2026-12-03','Stadt Köln (Demo)','Bildungs- und Mobilitätshilfe','80 € zweckgebundenes Guthaben in der Demo.')]},
p3:{tx:[aid('2026-12-06','Familien-Alltagsguthaben','Familienkasse (Demo)',180,'Fiktive Unterstützung für Lebensmittel und Mobilität.'),out('2026-12-08','Lebensmittel','Mustersupermarkt',74.8,'card','Digitaler Kassenbeleg · Wocheneinkauf','Lebensmittel'),out('2026-12-10','Bahnfahrkarten Familie','Musterbahn',39,'card','Digitaler Beleg · Familienfahrt','Mobilität'),out('2026-12-15','Überweisung','Haushaltskonto (Demo)',1100,'free','Gemeinsame Haushaltskosten','Überweisung')],assets:[asset('Finanzvermögen','Tagesgeld','Familienrücklage','Eigener Anteil',6800,'Eigene Ersparnisse'),asset('Verbindlichkeiten','Immobiliendarlehen','Anteil Baufinanzierung','Fiktive anteilige Restschuld',98500,'')],mail:[paid('2026-12-19','Stadt Bielefeld (Demo)','Grundsteuerbescheid','Fiktiver Anteil am Grundsteuerbescheid.',270),msg('2026-12-06','Familienkasse (Demo)','Alltagsguthaben','180 € als zweckgebundenes Demo-Guthaben.')]},
p4:{tx:[earn('2026-11-18','Obstverkauf','Musterhofladen',95,'Land- und Forstwirtschaft','Fiktiver kleiner landwirtschaftlicher Nebenerwerb.'),earn('2026-12-04','Miete Einliegerzimmer','Musteruntermieter',320,'Vermietung und Verpachtung','Fiktiver Mieteingang.'),aid('2026-12-06','Senioren-Mobilitätsguthaben','Kreisverwaltung (Demo)',65,'Fiktiver Mobilitätszuschuss.'),out('2026-12-10','Busfahrkarte','Musterverkehr',18,'card','Digitaler Beleg · ÖPNV','Mobilität'),out('2026-12-13','Überweisung','Eigenes Girokonto (Demo)',400,'free','Laufende Haushaltskosten','Überweisung')],assets:[asset('Finanzvermögen','Tagesgeld','Sparguthaben','Musterbank',19800,'Eigene Ersparnisse'),asset('Mobilien','Maschinen & Ausstattung','Kleiner Obstgartentraktor','Baujahr 1998',3500,'Kauf',{year:'1998',condition:'Gebraucht'})],mail:[paid('2026-12-20','Gemeinde Südlohn (Demo)','Grundsteuerbescheid 2027','Fiktiver Bescheid zum Einfamilienhaus.',486),msg('2026-12-06','Kreisverwaltung (Demo)','Mobilitätsguthaben','65 € wurden dem fiktiven Kartenkonto gutgeschrieben.')]},
p5:{tx:[out('2026-12-03','Lebensmittel','Mustersupermarkt',48,'card','Digitaler Beleg · Grundbedarf','Lebensmittel'),out('2026-12-05','Bahnfahrkarte','Musterbahn',19,'card','Digitaler Beleg · Fahrt zum Termin','Mobilität'),out('2026-12-07','Überweisung','Vermietung (Demo)',440,'free','Monatsmiete mit ausgewiesenem Verwendungszweck','Überweisung')],assets:[asset('Finanzvermögen','Girokonto','Kleines Bankguthaben','Fiktive Rücklage',135,'Eigene Ersparnisse')],mail:[msg('2026-12-09','Jobcenter (Demo)','Einladung zum Beratungsgespräch','Fiktiver Termin zur Arbeitsvermittlung.'),msg('2026-12-02','Sozialamt (Demo)','Verwendungsübersicht Bezahlkarte','Die Karte zeigt im Demo-Szenario nachvollziehbare Belege.')]},
p6:{tx:[earn('2026-12-08','Verkauf Entwurfsdrucke','Muster-Onlineshop',260,'Gewerbebetrieb','Fiktiver gewerblicher Nebenbetrieb.'),aid('2026-12-09','Weiterbildungs-Mobilität','Förderstelle (Demo)',120,'Fiktive Fahrtkostenerstattung als Kartenguthaben.'),out('2026-12-10','Bahnfahrt Seminar','Musterbahn',68,'card','Digitaler Beleg · Seminarfahrt','Mobilität'),out('2026-12-15','Überweisung','Bürokonto (Demo)',1550,'free','Büromiete und Material','Überweisung')],assets:[asset('Beteiligungen','Unternehmensbeteiligung','Architekturbüro Muster','Fiktive Geschäftsanteile',95000,'Gründung / Beteiligung'),asset('Finanzvermögen','ETF & Fonds','Wertpapierdepot','Langfristige Geldanlage',74500,'Eigene Ersparnisse'),asset('Verbindlichkeiten','Immobiliendarlehen','Wohnungsfinanzierung','Fiktive Restschuld',192000,'')],mail:[paid('2026-12-17','Finanzamt Hamburg (Demo)','Grundsteuerbescheid','Fiktive Jahresgrundsteuer.',390),paid('2026-12-12','Ordnungsamt Hamburg (Demo)','Verwarnung im Straßenverkehr','Simuliertes Parkvergehen.',35),msg('2026-12-08','Förderstelle (Demo)','Fördermittelbescheid','Fiktive Weiterbildungsförderung.')]},
p7:{tx:[out('2026-12-04','Bahnticket','Musterbahn',24,'card','Digitaler Beleg · Fahrt zum Ausbildungsbetrieb','Mobilität'),out('2026-12-06','Lebensmittel','Mustersupermarkt',9,'card','Digitaler Beleg · Proviant','Lebensmittel'),out('2026-12-10','Überweisung','Eigenes Girokonto (Demo)',150,'free','Monatliches Sparbudget','Überweisung')],assets:[asset('Mobilien','Fahrrad','Alltagsrad','Gebraucht',350,'Schenkung'),asset('Finanzvermögen','Girokonto','Sparguthaben','Musterbank',490,'Eigene Ersparnisse')],mail:[msg('2026-12-06','Agentur für Arbeit (Demo)','Mobilitätszuschuss','Verwendung des fiktiven Mobilitätsguthabens ist im Konto nachvollziehbar.'),msg('2026-12-10','Berufsschulservice (Demo)','Ausbildungsbescheinigung','Fiktive Bestätigung für die Ausbildung.')]}}
const wealthOnly={id:'p8',name:'Clara von der Heide',born:'07.04.1976',city:'Bonn',job:'Privatperson · ohne laufendes Einkommen',family:'Ledig',license:['B'],consent:{job:true,family:true},transactions:[entry('2026-12-01','Vorhandenes Guthaben','Übertrag aus eigenem Vermögen (Demo)',1500,'free','capital','Bereits vorhandenes Vermögen; kein Einkommen.'),out('2026-12-10','Überweisung','Eigenes Girokonto (Demo)',1500,'free','Vermögensumschichtung, kein Einkommen','Überweisung')],assets:[asset('Immobilien','Haus','Einfamilienhaus','Bonn · 156 m²',690000,'Erbschaft',{year:'1992',condition:'Gut'}),asset('Finanzvermögen','Bargeld','Rücklagen','Vermögensbestand ohne laufende Erträge',125000,'Erbschaft'),asset('Mobilien','Kunst & Sammlungen','Kunstsammlung','Privatsammlung',85000,'Schenkung'),asset('Finanzvermögen','ETF & Fonds','Wertpapierbestand','Thesaurierender Musterfonds · keine Demo-Ausschüttung',214000,'Erbschaft')],mail:[paid('2026-12-17','Stadt Bonn (Demo)','Grundsteuerbescheid 2027','Fiktive Jahresgrundsteuer des Hauses.',620),msg('2026-12-20','Grundbuchamt Bonn (Demo)','Grundbuchmitteilung','Fiktive Mitteilung zu einem geerbten Haus; kein amtlicher Registerauszug.'),msg('2026-12-22','Finanzamt (Demo)','Information zum Vermögensbestand','Im Demo-Zeitraum wurden keine laufenden Einkünfte registriert.')]}
function inferAsset(a){return {...a,subtype:a.subtype||(a.type==='Immobilien'?(a.name.toLowerCase().includes('wohnung')?'Wohnung':'Haus'):'Fahrzeug'),origin:a.origin||'',year:a.year||'',condition:a.condition||'Normal',share:a.share||100}}
function tagPerson(p){
 p.assets=p.assets.map((a,i)=>({...inferAsset(a),id:a.id||p.id+'-a'+i}));
 p.transactions=p.transactions.map((t,i)=>({...t,id:t.id||p.id+'-t'+i,...(t.kind==='income'&&!t.incomeType?{incomeType:/Honorar/.test(t.title)?'Selbstständige Arbeit':'Nichtselbstständige Arbeit'}:{})}));
 p.mail=p.mail.map((m,i)=>({...m,id:m.id||p.id+'-m'+i,direction:m.direction||'in'}));
 return p;
}
function initial(){
 const s=old.initial();s.version=2;
 for(const p of s.people){const x=seedAdd[p.id];p.transactions.push(...clone(x.tx));if(p.id==='p4')p.transactions.find(t=>t.title==='Altersrente').incomeType='Sonstige Einkünfte';if(p.id==='p1'){Object.assign(p.assets[0],{origin:'Kauf',year:'2014',condition:'Gut'});Object.assign(p.assets[1],{origin:'Kauf',year:'2021',condition:'Gut'});}if(p.id==='p2')Object.assign(p.assets[0],{origin:'Kauf',year:'2013',condition:'Gebraucht'});if(p.id==='p3'){Object.assign(p.assets[0],{origin:'Kauf',share:50,year:'2012',condition:'Gut'});Object.assign(p.assets[1],{origin:'Kauf',year:'2018',condition:'Normal'});}if(p.id==='p4'){Object.assign(p.assets[0],{origin:'Kauf',year:'1986',condition:'Gut'});Object.assign(p.assets[1],{origin:'Kauf',year:'2015',condition:'Gebraucht'});}if(p.id==='p6'){Object.assign(p.assets[0],{origin:'Kauf',year:'2018',condition:'Sehr gut'});Object.assign(p.assets[1],{origin:'Kauf',year:'2024',condition:'Sehr gut'});Object.assign(p.assets[2],{origin:'Kauf',year:'2017',condition:'Gut'});}p.assets.push(...clone(x.assets));p.mail.push(...clone(x.mail));tagPerson(p);const base=balance(p).free;const int=amt(Math.round(cents(base)*RATE*4/365));if(int>0)p.transactions.push({...earn(BASE,'Zinsgutschrift · 4 Tage','Deutschland-Konto (Demo)',int,'Kapitalvermögen','Fiktive Zinsen vom 23. bis 27.12.: freies Guthaben × 2,75 % × 4/365.'),id:p.id+'-interest-seed'});}
 s.people.push(tagPerson(clone(wealthOnly)));
 // Preview and actual ledger: credits based on balance as of 30 simulated days at rate, only for profiles with free money.
 return s;
}
function migrate(v1){
 const s=initial();if(!v1||!Array.isArray(v1.people))return s;
 select(s,v1.active);
 for(const p of s.people){const prev=v1.people.find(x=>x.id===p.id);if(!prev)continue;
 p.consent={job:prev.consent?.job!==false,family:prev.consent?.family!==false};
 for(const a of prev.assets||[]){if(!p.assets.some(x=>x.name===a.name&&x.type===a.type&&x.detail===a.detail&&x.value===a.value))p.assets.push({...inferAsset(a),id:p.id+'-migrated-'+p.assets.length});}
 for(const m of p.mail){const prior=prev.mail?.find(x=>x.date===m.date&&x.title===m.title&&x.sender===m.sender);if(prior)m.read=!!prior.read;}
 }
 return s;
}
function ledger(p){
 const lots={free:[],card:[]},allocations={},uses={},txs=p.transactions.map((t,i)=>({...t,_order:i})).sort((a,b)=>a.date.localeCompare(b.date)||a._order-b._order);
 for(const t of txs){const n=cents(t.amount),q=lots[t.bucket];if(n>0){q.push({id:t.id,left:n,state:t.kind==='state'});uses[t.id]=[]}else if(n<0){
 let left=-n;const ordered=[...q].sort((a,b)=>Number(b.state)-Number(a.state));const line=[];
 for(const lot of ordered){if(left<=0)break;if(lot.left<=0)continue;const n=Math.min(left,lot.left);lot.left-=n;left-=n;line.push({id:lot.id,cents:n,state:lot.state});uses[lot.id].push({id:t.id,cents:n});}
 if(left>0)line.push({id:null,cents:left,state:false});allocations[t.id]=line;
 }}
 const free=p.transactions.filter(t=>t.bucket==='free').reduce((n,t)=>n+cents(t.amount),0);
 const card=p.transactions.filter(t=>t.bucket==='card').reduce((n,t)=>n+cents(t.amount),0);
 const remaining={};for(const q of Object.values(lots))for(const l of q)remaining[l.id]=l.left;
 return {free:amt(free),card:amt(card),total:amt(free+card),allocations,uses,remaining};
}
const balance=p=>{const x=ledger(p);return {free:x.free,card:x.card,total:x.total}};
function transfer(s,{recipient,amount,reason}){const p=active(s);recipient=bounded(recipient,100);reason=bounded(reason,160);if(!recipient||!reason||!moneyOk(amount)||cents(amount)<=0||cents(amount)>cents(balance(p).free))return false;p.transactions.push({...out(now(p),'Überweisung',recipient,amt(cents(amount)),'free',reason,'Überweisung'),id:p.id+'-transfer-'+nid(p)});return true;}
const cardCats=['Lebensmittel','Mobilität','Gesundheit','Bildung','Alltag'];
function cardPay(s,{recipient,amount,reason,category}){const p=active(s);recipient=bounded(recipient,100);reason=bounded(reason,160);if(!recipient||!reason||!cardCats.includes(category)||!moneyOk(amount)||cents(amount)<=0||cents(amount)>cents(balance(p).card))return false;p.transactions.push({...out(now(p),'Bezahlkarten-Zahlung',recipient,amt(cents(amount)),'card',reason,category),id:p.id+'-card-'+nid(p)});return true;}
function income(s,{sender,amount,reason,incomeType}){const p=active(s);sender=bounded(sender,100);reason=bounded(reason,160);if(!sender||!reason||!incomeTypes.includes(incomeType)||!moneyOk(amount)||cents(amount)<=0)return false;p.transactions.push({...earn(now(p),reason,sender,amt(cents(amount)),incomeType,'Manuell erfasster fiktiver Einkommensteuer-Kategorieeintrag.'),id:p.id+'-income-'+nid(p)});return true;}
const interest=p=>amt(Math.round(Math.max(0,cents(balance(p).free))*RATE*30/365));
function creditInterest(s){const p=active(s),value=interest(p);if(value<=0)return false;p.simDate=dayAdd(now(p),30);p.transactions.push({...earn(p.simDate,'Zinsgutschrift · 30 Tage','Deutschland-Konto (Demo)',value,'Kapitalvermögen','Rechnerische Demo-Zinsen: freies Guthaben × 2,75 % × 30/365. Kein täglicher Ist-Verlauf.'),id:p.id+'-interest-'+nid(p)});return true;}
function register(s,a){
 const p=active(s),name=bounded(a.name,80),detail=bounded(a.detail,180);
 if(!categories[a.type]?.includes(a.subtype)||!name||!moneyOk(a.value)||!Number.isFinite(a.share)||a.share<=0||a.share>100|| (a.origin&&!origins.includes(a.origin)))return false;
 p.assets.push({id:p.id+'-a-'+nid(p),type:a.type,subtype:a.subtype,name,detail,value:amt(cents(a.value)),origin:a.origin||'',year:bounded(a.year,4),condition:['Sehr gut','Gut','Normal','Gebraucht','Sanierungsbedürftig'].includes(a.condition)?a.condition:'Normal',share:a.share,acquired:a.acquired?bounded(a.acquired,10):'',purchase:moneyOk(a.purchase)?a.purchase:null});return true;
}
function wealth(p){const registered=p.assets.filter(a=>a.type!=='Verbindlichkeiten').reduce((n,a)=>n+cents(a.value),0),debts=p.assets.filter(a=>a.type==='Verbindlichkeiten').reduce((n,a)=>n+cents(a.value),0),b=balance(p);return {registered:amt(registered),debts:amt(debts),free:b.free,card:b.card,net:amt(registered-debts+cents(b.free))};}
function estimate(a){
 if(a.type==='Verbindlichkeiten'||a.type==='Finanzvermögen'&&['Girokonto','Tagesgeld','Bargeld'].includes(a.subtype))return {value:a.value,low:a.value,high:a.value,reason:'Nominalwert wird nicht geschätzt.'};
 const factors={'Sehr gut':1.06,Gut:1.03,Normal:1,Gebraucht:.96,Sanierungsbedürftig:.87};
 const base=a.estimateBase??a.value,age=Number(a.year)>1800?Math.max(0,2026-Number(a.year)):null;
 // deliberately simple deterministic model, not an actual market appraisal
 const ageFactor=a.type==='Mobilien'&&age!==null?Math.max(.9,1-age*.003):1;
 const factor=(factors[a.condition]||1)*ageFactor;
 const value=amt(Math.round(cents(base)*factor)),uncertainty=a.type==='Immobilien'?.12:a.type==='Finanzvermögen'?.15:.2;
 return {value,low:amt(Math.round(cents(value)*(1-uncertainty))),high:amt(Math.round(cents(value)*(1+uncertainty))),reason:'Simulationsbasis: hinterlegter Wert '+euro(base)+' × Zustandsfaktor '+(factors[a.condition]||1).toFixed(2)+(age!==null&&a.type==='Mobilien'?' × Altersfaktor '+ageFactor.toFixed(2):'')+'. Keine echten Markt- oder KI-Daten.'};
}
function applyEstimates(s,ids){const p=active(s);let n=0;for(const a of p.assets){if(!ids.includes(a.id))continue;const e=estimate(a);a.estimateBase=a.estimateBase??a.value;a.previousValue=a.value;a.value=e.value;a.estimatedOn=now(p);a.estimateNote=e.reason;n++;}return n;}
function contact(s,{authority,subject,body}){const p=active(s);authority=bounded(authority,100);subject=bounded(subject,100);body=bounded(body,1200);if(!authority||!subject||!body)return false;const id=p.id+'-thread-'+nid(p);p.mail.push({...msg(now(p),authority,subject,body,{direction:'out',read:true,thread:id}),id:id+'-out'});p.mail.push({...msg(now(p),authority,'Eingangsbestätigung: '+subject,'Die Demo-Nachricht wurde im simulierten Postfach erfasst. Es wurde keine echte Behörde kontaktiert.',{thread:id}),id:id+'-in'});return true}
const api={initial,migrate,active,select,euro,balance,ledger,transfer,cardPay,income,interest,creditInterest,register,wealth,estimate,applyEstimates,contact,setConsent,markRead,categories,origins,incomeTypes,cardCats,RATE,RATE_FROM,BASE,now};
root.Buerger=api;if(typeof module==='object')module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
