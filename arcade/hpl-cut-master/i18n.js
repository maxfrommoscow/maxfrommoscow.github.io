'use strict';
// Interface strings for HPL Cut Master in the eight languages of rushil.eu.
// The game logic (engine.js) keeps its Russian names as internal keys;
// everything a player reads goes through T and the name tables below.
const LANGS=['en','de','pl','lt','lv','et','ru','nl'];
const LANG_NAMES={en:'English',de:'Deutsch',pl:'Polski',lt:'Lietuvių',lv:'Latviešu',et:'Eesti',ru:'Русский',nl:'Nederlands'};
const I18N={
en:{
 title:'HPL Cut Master · Rushil Decor',home:'Back to Rushil.eu',lang:'Language',
 soundOn:'Turn sound on',soundOff:'Turn sound off',rules:'How to play',
 used:'Used',rest:'Largest offcut',time:'Time',mat:'HPL cutting',along:'Along the sheet',kerf:'4 mm saw kerf',
 sheet:'HPL sheet 3660 by 1830 mm',undo:'Undo',undoL:'Undo last action',redo:'Redo',redoL:'Redo action',
 rotate:'Rotate',rotateL:'Rotate part',remove:'Remove part',removeL:'Remove part from the sheet',tip:'Hint',reset:'Start again',
 tray:'Parts in this order',types:'List of parts',improve:'Improve the layout',close:'Close',
 decorLink:'View the decor',plannerLink:'Plan this order in Cut Planner',plannerHint:'The same parts go to the calculator: it lays them out itself and compares sheet formats.',samples:'Request samples',cupLink:'Weekly challenge: the Cut Cup',mm:'mm',m2:'m²',pct:'%',
 byGrain:'Along the grain',canRotate:'Can be rotated',left:'Left',record:'Best',noRecord:'No best result yet',
 rot90:'Rotate 90°',rotLocked:'Rotation limited by the grain direction',
 place:'Place on sheet',ready:'Done',guideStart:'Choose a part and tap the sheet, or place it on the dotted outline.',
 guideSel:'Drag the part or choose a free spot.',guideHint:'The hint shows the next move. Place the part on the outline.',applyHint:'Apply the hint',
 guideTurn:'Rotate the part to make it fit.',findOther:'Find another move',guideNoFit:'This part does not fit here. Move other parts or undo a move.',
 turned:'Part rotated',pickSpot:'Choose a spot on the sheet.',guideLocked:'Grain runs along the sheet. Drag a part to move it.',guideFree:'This part can be rotated. Tap the sheet to place it.',
 great:'Excellent layout!',doneT:'Order complete!',allIn:'All parts are on the sheet.',goalHit:'Offcut target reached.',goalMiss:'Try to keep a larger offcut.',
 offcut:'Offcut',area:'Area',pickOrder:'Choose an order',nextOrder:'Next order',
 noFitHere:'This part does not fit here',grainNote:'The wood grain matters. This part cannot be rotated.',noRoom:'No room to rotate',
 improveNote:'Choose a part on the sheet and move it',doneNote:'Press “Improve the layout” to change parts',notFit:'Does not fit. Try another spot or rotate it.',
 stuckT:'Change the layout?',stuck1:'No way to continue was found for this layout. You can take back the last few parts and see the next suitable move.',stuck2:'Parts to take back:',stuckBtn:'Take back parts and show the move',
 order:'Order {n} / 03',goal:'Place all parts and keep a single offcut of at least <b>{x}</b>.',
 rulesT:'How to play',
 r1:'<b>1. Fit the whole order on one sheet.</b> Choose a part type and tap a free spot. “Place on sheet” puts the part on the dotted outline.',
 r2:'<b>2. Move the parts.</b> Drag them, or tap a part and then its new spot. The 4 mm saw kerf between parts is added automatically. A lock means the grain must run along the sheet.',
 r3:'<b>3. Keep the largest offcut.</b> The layout with the largest free rectangle wins. With equal area, the shorter time wins. The timer starts with your first move.',
 r4:'Stuck? Press “Hint”. Your best result is saved in this browser for each order.',
 rSmall:'All sizes are in mm. Textures are illustrative. The game does not check cutting order, tolerances or edge trimming, so it is not a production cut plan.',ok:'Got it',
 ordersT:'Choose an order',parts:'{n} parts',ordersNote:'Changing the order clears the current layout. Best results are kept.',
 resetT:'Start again?',resetP:'All parts go back to the list. Your best result is kept.',resetBtn:'Clear the sheet',
 jobs:{'Кухонный гарнитур':'Kitchen units','Домашний офис':'Home office','Гардеробная':'Walk-in wardrobe'},
 parts_:{'Столешница':'Worktop','Фасад':'Front','Боковина':'Side panel','Полка':'Shelf','Экран':'Screen','Опора':'Support','Дверца':'Door','Цоколь':'Plinth'}
},
de:{
 title:'HPL Cut Master · Rushil Decor',home:'Zurück zu Rushil.eu',lang:'Sprache',
 soundOn:'Ton einschalten',soundOff:'Ton ausschalten',rules:'Spielregeln',
 used:'Genutzt',rest:'Größter Rest',time:'Zeit',mat:'HPL-Zuschnitt',along:'Längs der Platte',kerf:'Schnittfuge 4 mm',
 sheet:'HPL-Platte 3660 × 1830 mm',undo:'Rückgängig',undoL:'Letzten Schritt rückgängig machen',redo:'Wiederholen',redoL:'Schritt wiederholen',
 rotate:'Drehen',rotateL:'Teil drehen',remove:'Teil entfernen',removeL:'Teil von der Platte entfernen',tip:'Tipp',reset:'Neu beginnen',
 tray:'Teile des Auftrags',types:'Teileliste',improve:'Zuschnitt verbessern',close:'Schließen',
 decorLink:'Dekor ansehen',plannerLink:'Auftrag in Cut Planner berechnen',plannerHint:'Dieselben Teile gehen in den Rechner: Er legt sie selbst aus und vergleicht Plattenformate.',samples:'Muster anfordern',cupLink:'Wochen-Challenge: Cut Cup',mm:'mm',m2:'m²',pct:' %',
 byGrain:'In Maserrichtung',canRotate:'Drehbar',left:'Übrig',record:'Bestwert',noRecord:'Noch kein Bestwert',
 rot90:'Um 90° drehen',rotLocked:'Drehen durch die Maserrichtung eingeschränkt',
 place:'Auf die Platte legen',ready:'Fertig',guideStart:'Wählen Sie ein Teil und tippen Sie auf die Platte oder legen Sie es auf die gestrichelte Kontur.',
 guideSel:'Ziehen Sie das Teil oder wählen Sie einen freien Platz.',guideHint:'Der Tipp zeigt den nächsten Zug. Legen Sie das Teil auf die Kontur.',applyHint:'Tipp übernehmen',
 guideTurn:'Drehen Sie das Teil, damit es passt.',findOther:'Anderen Zug suchen',guideNoFit:'Das Teil passt hier nicht. Verschieben Sie andere Teile oder machen Sie einen Zug rückgängig.',
 turned:'Teil gedreht',pickSpot:'Wählen Sie einen Platz auf der Platte.',guideLocked:'Die Maserung läuft längs der Platte. Zum Verschieben ein Teil ziehen.',guideFree:'Dieses Teil ist drehbar. Tippen Sie auf die Platte, um es abzulegen.',
 great:'Hervorragender Zuschnitt!',doneT:'Auftrag erledigt!',allIn:'Alle Teile liegen auf der Platte.',goalHit:'Restziel erreicht.',goalMiss:'Versuchen Sie, einen größeren Rest zu behalten.',
 offcut:'Rest',area:'Fläche',pickOrder:'Auftrag wählen',nextOrder:'Nächster Auftrag',
 noFitHere:'Das Teil passt hier nicht',grainNote:'Die Holzmaserung zählt. Dieses Teil darf nicht gedreht werden.',noRoom:'Kein Platz zum Drehen',
 improveNote:'Wählen Sie ein Teil auf der Platte und verschieben Sie es',doneNote:'Tippen Sie auf „Zuschnitt verbessern“, um Teile zu ändern',notFit:'Passt nicht. Versuchen Sie einen anderen Platz oder drehen Sie.',
 stuckT:'Anordnung ändern?',stuck1:'Für diese Anordnung wurde keine Fortsetzung gefunden. Sie können die letzten Teile zurücknehmen und den nächsten passenden Zug sehen.',stuck2:'Zurückzunehmende Teile:',stuckBtn:'Teile zurücknehmen und Zug zeigen',
 order:'Auftrag {n} / 03',goal:'Legen Sie alle Teile und behalten Sie einen zusammenhängenden Rest von mindestens <b>{x}</b>.',
 rulesT:'Spielregeln',
 r1:'<b>1. Den ganzen Auftrag auf eine Platte bringen.</b> Teiletyp wählen und auf einen freien Platz tippen. „Auf die Platte legen“ setzt das Teil auf die gestrichelte Kontur.',
 r2:'<b>2. Teile verschieben.</b> Ziehen oder erst das Teil und dann den neuen Platz antippen. Die Schnittfuge von 4 mm wird automatisch berücksichtigt. Ein Schloss bedeutet: Maserung längs der Platte.',
 r3:'<b>3. Den größten Rest behalten.</b> Es gewinnt die Anordnung mit dem größten freien Rechteck. Bei gleicher Fläche gewinnt die kürzere Zeit. Die Uhr startet mit dem ersten Zug.',
 r4:'Nicht weiter? Tippen Sie auf „Tipp“. Der Bestwert wird für jeden Auftrag in diesem Browser gespeichert.',
 rSmall:'Alle Maße in mm. Die Texturen sind beispielhaft. Das Spiel prüft weder Schnittfolge noch Toleranzen oder Besäumen und ist kein Fertigungszuschnittplan.',ok:'Verstanden',
 ordersT:'Auftrag wählen',parts:'{n} Teile',ordersNote:'Beim Wechsel des Auftrags wird die aktuelle Anordnung gelöscht. Bestwerte bleiben erhalten.',
 resetT:'Neu beginnen?',resetP:'Alle Teile kommen zurück in die Liste. Der Bestwert bleibt erhalten.',resetBtn:'Platte leeren',
 jobs:{'Кухонный гарнитур':'Küche','Домашний офис':'Homeoffice','Гардеробная':'Ankleide'},
 parts_:{'Столешница':'Arbeitsplatte','Фасад':'Front','Боковина':'Seitenwand','Полка':'Fachboden','Экран':'Blende','Опора':'Stütze','Дверца':'Tür','Цоколь':'Sockel'}
},
pl:{
 title:'HPL Cut Master · Rushil Decor',home:'Powrót do Rushil.eu',lang:'Język',
 soundOn:'Włącz dźwięk',soundOff:'Wyłącz dźwięk',rules:'Jak grać',
 used:'Wykorzystano',rest:'Największy odpad',time:'Czas',mat:'Rozkrój HPL',along:'Wzdłuż płyty',kerf:'Rzaz 4 mm',
 sheet:'Płyta HPL 3660 na 1830 mm',undo:'Cofnij',undoL:'Cofnij ostatni ruch',redo:'Ponów',redoL:'Ponów ruch',
 rotate:'Obróć',rotateL:'Obróć element',remove:'Usuń element',removeL:'Usuń element z płyty',tip:'Podpowiedź',reset:'Zacznij od nowa',
 tray:'Elementy zamówienia',types:'Lista elementów',improve:'Popraw rozkrój',close:'Zamknij',
 decorLink:'Zobacz dekor',plannerLink:'Oblicz to zlecenie w Cut Planner',plannerHint:'Te same formatki trafią do kalkulatora: sam je rozmieści i porówna formaty płyt.',samples:'Zamów próbki',cupLink:'Wyzwanie tygodnia: Cut Cup',mm:'mm',m2:'m²',pct:'%',
 byGrain:'Wzdłuż usłojenia',canRotate:'Można obrócić',left:'Zostało',record:'Rekord',noRecord:'Brak rekordu',
 rot90:'Obróć o 90°',rotLocked:'Obrót ograniczony kierunkiem usłojenia',
 place:'Połóż na płycie',ready:'Gotowe',guideStart:'Wybierz element i dotknij płyty albo połóż go na przerywanym konturze.',
 guideSel:'Przeciągnij element lub wybierz wolne miejsce.',guideHint:'Podpowiedź pokazuje następny ruch. Ustaw element na konturze.',applyHint:'Zastosuj podpowiedź',
 guideTurn:'Obróć element, aby się zmieścił.',findOther:'Znajdź inny ruch',guideNoFit:'Ten element się tu nie mieści. Przesuń inne elementy lub cofnij ruch.',
 turned:'Element obrócony',pickSpot:'Wybierz miejsce na płycie.',guideLocked:'Usłojenie biegnie wzdłuż płyty. Aby przesunąć element, przeciągnij go.',guideFree:'Ten element można obrócić. Dotknij płyty, aby go położyć.',
 great:'Świetny rozkrój!',doneT:'Zamówienie gotowe!',allIn:'Wszystkie elementy są na płycie.',goalHit:'Cel odpadu osiągnięty.',goalMiss:'Spróbuj zachować większy odpad.',
 offcut:'Odpad',area:'Powierzchnia',pickOrder:'Wybierz zamówienie',nextOrder:'Następne zamówienie',
 noFitHere:'Ten element się tu nie mieści',grainNote:'Liczy się rysunek drewna. Tego elementu nie można obrócić.',noRoom:'Brak miejsca na obrót',
 improveNote:'Wybierz element na płycie i przesuń go',doneNote:'Naciśnij „Popraw rozkrój”, aby zmienić elementy',notFit:'Nie mieści się. Spróbuj innego miejsca lub obrotu.',
 stuckT:'Zmienić układ?',stuck1:'Dla tego układu nie znaleziono dalszego ruchu. Możesz cofnąć kilka ostatnich elementów i zobaczyć następny pasujący ruch.',stuck2:'Elementów do cofnięcia:',stuckBtn:'Cofnij elementy i pokaż ruch',
 order:'Zamówienie {n} / 03',goal:'Ułóż wszystkie elementy i zachowaj jeden odpad o powierzchni co najmniej <b>{x}</b>.',
 rulesT:'Jak grać',
 r1:'<b>1. Zmieść całe zamówienie na jednej płycie.</b> Wybierz typ elementu i dotknij wolnego miejsca. Przycisk „Połóż na płycie” stawia element na przerywanym konturze.',
 r2:'<b>2. Przesuwaj elementy.</b> Przeciągaj je albo dotknij elementu, a potem nowego miejsca. Rzaz 4 mm między elementami jest uwzględniany automatycznie. Kłódka oznacza, że usłojenie musi biec wzdłuż płyty.',
 r3:'<b>3. Zachowaj największy odpad.</b> Wygrywa układ z największym wolnym prostokątem. Przy równej powierzchni wygrywa krótszy czas. Zegar rusza z pierwszym ruchem.',
 r4:'Utknąłeś? Naciśnij „Podpowiedź”. Rekord zapisuje się w tej przeglądarce dla każdego zamówienia.',
 rSmall:'Wszystkie wymiary w mm. Tekstury są poglądowe. Gra nie sprawdza kolejności cięć, tolerancji ani obrzynania krawędzi, więc nie jest planem rozkroju produkcyjnego.',ok:'Rozumiem',
 ordersT:'Wybierz zamówienie',parts:'{n} elementów',ordersNote:'Zmiana zamówienia wyczyści obecny układ. Rekordy zostaną zachowane.',
 resetT:'Zacząć od nowa?',resetP:'Wszystkie elementy wrócą na listę. Rekord zostanie zachowany.',resetBtn:'Wyczyść płytę',
 jobs:{'Кухонный гарнитур':'Kuchnia','Домашний офис':'Domowe biuro','Гардеробная':'Garderoba'},
 parts_:{'Столешница':'Blat','Фасад':'Front','Боковина':'Bok','Полка':'Półka','Экран':'Blenda','Опора':'Wspornik','Дверца':'Drzwiczki','Цоколь':'Cokół'}
},
lt:{
 title:'HPL Cut Master · Rushil Decor',home:'Grįžti į Rushil.eu',lang:'Kalba',
 soundOn:'Įjungti garsą',soundOff:'Išjungti garsą',rules:'Kaip žaisti',
 used:'Panaudota',rest:'Didžiausia atraiža',time:'Laikas',mat:'HPL pjaustymas',along:'Išilgai plokštės',kerf:'Pjūvis 4 mm',
 sheet:'HPL plokštė 3660 × 1830 mm',undo:'Atšaukti',undoL:'Atšaukti paskutinį veiksmą',redo:'Pakartoti',redoL:'Pakartoti veiksmą',
 rotate:'Pasukti',rotateL:'Pasukti detalę',remove:'Pašalinti detalę',removeL:'Pašalinti detalę nuo plokštės',tip:'Patarimas',reset:'Pradėti iš naujo',
 tray:'Užsakymo detalės',types:'Detalių sąrašas',improve:'Pagerinti išdėstymą',close:'Uždaryti',
 decorLink:'Peržiūrėti dekorą',plannerLink:'Skaičiuoti šį užsakymą su Cut Planner',plannerHint:'Tos pačios detalės perkeliamos į skaičiuoklę: ji pati jas išdėstys ir palygins plokščių formatus.',samples:'Užsakyti pavyzdžius',cupLink:'Savaitės iššūkis: Cut Cup',mm:'mm',m2:'m²',pct:' %',
 byGrain:'Išilgai rašto',canRotate:'Galima pasukti',left:'Liko',record:'Rekordas',noRecord:'Rekordo dar nėra',
 rot90:'Pasukti 90°',rotLocked:'Pasukimą riboja rašto kryptis',
 place:'Dėti ant plokštės',ready:'Baigta',guideStart:'Pasirinkite detalę ir palieskite plokštę arba padėkite ją ant punktyrinio kontūro.',
 guideSel:'Vilkite detalę arba pasirinkite laisvą vietą.',guideHint:'Patarimas rodo kitą ėjimą. Padėkite detalę ant kontūro.',applyHint:'Taikyti patarimą',
 guideTurn:'Pasukite detalę, kad ji tilptų.',findOther:'Rasti kitą ėjimą',guideNoFit:'Ši detalė čia netelpa. Perstumkite kitas detales arba atšaukite ėjimą.',
 turned:'Detalė pasukta',pickSpot:'Pasirinkite vietą plokštėje.',guideLocked:'Raštas eina išilgai plokštės. Norėdami perkelti detalę, vilkite ją.',guideFree:'Šią detalę galima pasukti. Palieskite plokštę, kad ją padėtumėte.',
 great:'Puikus išdėstymas!',doneT:'Užsakymas įvykdytas!',allIn:'Visos detalės plokštėje.',goalHit:'Atraižos tikslas pasiektas.',goalMiss:'Pabandykite išsaugoti didesnę atraižą.',
 offcut:'Atraiža',area:'Plotas',pickOrder:'Pasirinkti užsakymą',nextOrder:'Kitas užsakymas',
 noFitHere:'Ši detalė čia netelpa',grainNote:'Svarbus medienos raštas. Šios detalės sukti negalima.',noRoom:'Nėra vietos pasukti',
 improveNote:'Pasirinkite detalę plokštėje ir perkelkite ją',doneNote:'Paspauskite „Pagerinti išdėstymą“, kad pakeistumėte detales',notFit:'Netelpa. Bandykite kitą vietą arba pasukite.',
 stuckT:'Keisti išdėstymą?',stuck1:'Šiam išdėstymui tęsinio nerasta. Galite grąžinti kelias paskutines detales ir pamatyti kitą tinkamą ėjimą.',stuck2:'Grąžinamų detalių:',stuckBtn:'Grąžinti detales ir rodyti ėjimą',
 order:'Užsakymas {n} / 03',goal:'Sudėkite visas detales ir išsaugokite vientisą ne mažesnę kaip <b>{x}</b> atraižą.',
 rulesT:'Kaip žaisti',
 r1:'<b>1. Sutalpinkite visą užsakymą vienoje plokštėje.</b> Pasirinkite detalės tipą ir palieskite laisvą vietą. Mygtukas „Dėti ant plokštės“ padeda detalę ant punktyrinio kontūro.',
 r2:'<b>2. Stumdykite detales.</b> Vilkite jas arba palieskite detalę, o tada naują vietą. 4 mm pjūvis tarp detalių įskaičiuojamas automatiškai. Spyna reiškia, kad raštas turi eiti išilgai plokštės.',
 r3:'<b>3. Išsaugokite didžiausią atraižą.</b> Laimi išdėstymas su didžiausiu laisvu stačiakampiu. Esant vienodam plotui laimi trumpesnis laikas. Laikmatis įsijungia nuo pirmo ėjimo.',
 r4:'Įstrigote? Spauskite „Patarimas“. Rekordas kiekvienam užsakymui išsaugomas šioje naršyklėje.',
 rSmall:'Visi matmenys mm. Tekstūros iliustracinės. Žaidimas netikrina pjovimo eilės, tolerancijų ir briaunų apipjovimo, todėl tai nėra gamybinis pjaustymo planas.',ok:'Supratau',
 ordersT:'Pasirinkite užsakymą',parts:'{n} detalių',ordersNote:'Pakeitus užsakymą, dabartinis išdėstymas išsivalys. Rekordai išliks.',
 resetT:'Pradėti iš naujo?',resetP:'Visos detalės grįš į sąrašą. Rekordas išliks.',resetBtn:'Išvalyti plokštę',
 jobs:{'Кухонный гарнитур':'Virtuvės baldai','Домашний офис':'Namų biuras','Гардеробная':'Drabužinė'},
 parts_:{'Столешница':'Stalviršis','Фасад':'Fasadas','Боковина':'Šonas','Полка':'Lentyna','Экран':'Ekranas','Опора':'Atrama','Дверца':'Durelės','Цоколь':'Cokolis'}
},
lv:{
 title:'HPL Cut Master · Rushil Decor',home:'Atpakaļ uz Rushil.eu',lang:'Valoda',
 soundOn:'Ieslēgt skaņu',soundOff:'Izslēgt skaņu',rules:'Kā spēlēt',
 used:'Izmantots',rest:'Lielākais atgriezums',time:'Laiks',mat:'HPL griešana',along:'Gar plātni',kerf:'Zāģējums 4 mm',
 sheet:'HPL plātne 3660 × 1830 mm',undo:'Atsaukt',undoL:'Atsaukt pēdējo darbību',redo:'Atkārtot',redoL:'Atkārtot darbību',
 rotate:'Pagriezt',rotateL:'Pagriezt detaļu',remove:'Noņemt detaļu',removeL:'Noņemt detaļu no plātnes',tip:'Padoms',reset:'Sākt no jauna',
 tray:'Pasūtījuma detaļas',types:'Detaļu saraksts',improve:'Uzlabot izkārtojumu',close:'Aizvērt',
 decorLink:'Skatīt dekoru',plannerLink:'Aprēķināt šo pasūtījumu ar Cut Planner',plannerHint:'Tās pašas detaļas tiek pārnestas uz kalkulatoru: tas pats tās izkārtos un salīdzinās lokšņu formātus.',samples:'Pieprasīt paraugus',cupLink:'Nedēļas izaicinājums: Cut Cup',mm:'mm',m2:'m²',pct:' %',
 byGrain:'Gar rakstu',canRotate:'Var pagriezt',left:'Atlikušas',record:'Rekords',noRecord:'Rekorda vēl nav',
 rot90:'Pagriezt par 90°',rotLocked:'Pagriešanu ierobežo raksta virziens',
 place:'Likt uz plātnes',ready:'Gatavs',guideStart:'Izvēlieties detaļu un pieskarieties plātnei vai novietojiet to uz punktētās kontūras.',
 guideSel:'Velciet detaļu vai izvēlieties brīvu vietu.',guideHint:'Padoms rāda nākamo gājienu. Novietojiet detaļu uz kontūras.',applyHint:'Izmantot padomu',
 guideTurn:'Pagrieziet detaļu, lai tā ietilptu.',findOther:'Meklēt citu gājienu',guideNoFit:'Šī detaļa šeit neietilpst. Pārvietojiet citas detaļas vai atsauciet gājienu.',
 turned:'Detaļa pagriezta',pickSpot:'Izvēlieties vietu uz plātnes.',guideLocked:'Raksts iet gar plātni. Lai pārvietotu detaļu, velciet to.',guideFree:'Šo detaļu var pagriezt. Pieskarieties plātnei, lai to novietotu.',
 great:'Lielisks izkārtojums!',doneT:'Pasūtījums izpildīts!',allIn:'Visas detaļas ir uz plātnes.',goalHit:'Atgriezuma mērķis sasniegts.',goalMiss:'Mēģiniet saglabāt lielāku atgriezumu.',
 offcut:'Atgriezums',area:'Laukums',pickOrder:'Izvēlēties pasūtījumu',nextOrder:'Nākamais pasūtījums',
 noFitHere:'Šī detaļa šeit neietilpst',grainNote:'Koka raksts ir svarīgs. Šo detaļu pagriezt nedrīkst.',noRoom:'Nav vietas pagriešanai',
 improveNote:'Izvēlieties detaļu uz plātnes un pārvietojiet to',doneNote:'Nospiediet “Uzlabot izkārtojumu”, lai mainītu detaļas',notFit:'Neietilpst. Mēģiniet citu vietu vai pagrieziet.',
 stuckT:'Mainīt izkārtojumu?',stuck1:'Šim izkārtojumam turpinājums netika atrasts. Varat noņemt dažas pēdējās detaļas un redzēt nākamo piemēroto gājienu.',stuck2:'Noņemamo detaļu skaits:',stuckBtn:'Noņemt detaļas un rādīt gājienu',
 order:'Pasūtījums {n} / 03',goal:'Novietojiet visas detaļas un saglabājiet vienlaidu atgriezumu vismaz <b>{x}</b>.',
 rulesT:'Kā spēlēt',
 r1:'<b>1. Ietilpiniet visu pasūtījumu vienā plātnē.</b> Izvēlieties detaļas veidu un pieskarieties brīvai vietai. Poga “Likt uz plātnes” novieto detaļu uz punktētās kontūras.',
 r2:'<b>2. Pārvietojiet detaļas.</b> Velciet tās vai pieskarieties detaļai un tad jaunajai vietai. 4 mm zāģējums starp detaļām tiek ņemts vērā automātiski. Slēdzene nozīmē, ka rakstam jāiet gar plātni.',
 r3:'<b>3. Saglabājiet lielāko atgriezumu.</b> Uzvar izkārtojums ar lielāko brīvo taisnstūri. Ja laukums vienāds, uzvar īsāks laiks. Taimeris sākas ar pirmo gājienu.',
 r4:'Iestrēgāt? Nospiediet “Padoms”. Rekords katram pasūtījumam tiek saglabāts šajā pārlūkā.',
 rSmall:'Visi izmēri mm. Tekstūras ir ilustratīvas. Spēle nepārbauda griezumu secību, pielaides un malu apgriešanu, tāpēc tas nav ražošanas griešanas plāns.',ok:'Skaidrs',
 ordersT:'Izvēlieties pasūtījumu',parts:'{n} detaļas',ordersNote:'Mainot pasūtījumu, pašreizējais izkārtojums tiks notīrīts. Rekordi saglabāsies.',
 resetT:'Sākt no jauna?',resetP:'Visas detaļas atgriezīsies sarakstā. Rekords saglabāsies.',resetBtn:'Notīrīt plātni',
 jobs:{'Кухонный гарнитур':'Virtuves mēbeles','Домашний офис':'Mājas birojs','Гардеробная':'Garderobe'},
 parts_:{'Столешница':'Darba virsma','Фасад':'Fasāde','Боковина':'Sānu panelis','Полка':'Plaukts','Экран':'Ekrāns','Опора':'Balsts','Дверца':'Durvis','Цоколь':'Cokols'}
},
et:{
 title:'HPL Cut Master · Rushil Decor',home:'Tagasi Rushil.eu lehele',lang:'Keel',
 soundOn:'Lülita heli sisse',soundOff:'Lülita heli välja',rules:'Kuidas mängida',
 used:'Kasutatud',rest:'Suurim jääk',time:'Aeg',mat:'HPL-i lõikamine',along:'Piki plaati',kerf:'Lõikejoon 4 mm',
 sheet:'HPL-plaat 3660 × 1830 mm',undo:'Võta tagasi',undoL:'Võta viimane samm tagasi',redo:'Tee uuesti',redoL:'Tee samm uuesti',
 rotate:'Pööra',rotateL:'Pööra detaili',remove:'Eemalda detail',removeL:'Eemalda detail plaadilt',tip:'Vihje',reset:'Alusta uuesti',
 tray:'Tellimuse detailid',types:'Detailide loend',improve:'Paranda paigutust',close:'Sulge',
 decorLink:'Vaata dekoori',plannerLink:'Arvuta see tellimus Cut Planneris',plannerHint:'Samad detailid lähevad kalkulaatorisse: see paigutab need ise ja võrdleb plaadiformaate.',samples:'Telli näidised',cupLink:'Nädala väljakutse: Cut Cup',mm:'mm',m2:'m²',pct:' %',
 byGrain:'Piki mustrit',canRotate:'Saab pöörata',left:'Alles',record:'Rekord',noRecord:'Rekordit veel pole',
 rot90:'Pööra 90°',rotLocked:'Pööramist piirab mustri suund',
 place:'Pane plaadile',ready:'Valmis',guideStart:'Valige detail ja puudutage plaati või pange see punktiirjoonega kontuurile.',
 guideSel:'Lohistage detaili või valige vaba koht.',guideHint:'Vihje näitab järgmist käiku. Pange detail kontuurile.',applyHint:'Rakenda vihjet',
 guideTurn:'Pöörake detaili, et see mahuks.',findOther:'Otsi teine käik',guideNoFit:'See detail siia ei mahu. Nihutage teisi detaile või võtke käik tagasi.',
 turned:'Detail pööratud',pickSpot:'Valige plaadil koht.',guideLocked:'Muster jookseb piki plaati. Detaili liigutamiseks lohistage seda.',guideFree:'Seda detaili saab pöörata. Paigutamiseks puudutage plaati.',
 great:'Suurepärane paigutus!',doneT:'Tellimus täidetud!',allIn:'Kõik detailid on plaadil.',goalHit:'Jäägi eesmärk saavutatud.',goalMiss:'Proovige jätta suurem jääk.',
 offcut:'Jääk',area:'Pindala',pickOrder:'Vali tellimus',nextOrder:'Järgmine tellimus',
 noFitHere:'See detail siia ei mahu',grainNote:'Puidumuster on oluline. Seda detaili ei tohi pöörata.',noRoom:'Pööramiseks pole ruumi',
 improveNote:'Valige plaadil detail ja liigutage seda',doneNote:'Detailide muutmiseks vajutage „Paranda paigutust“',notFit:'Ei mahu. Proovige teist kohta või pöörake.',
 stuckT:'Muuta paigutust?',stuck1:'Selle paigutuse jätku ei leitud. Võite viimased detailid tagasi võtta ja näha järgmist sobivat käiku.',stuck2:'Tagasi võetavaid detaile:',stuckBtn:'Võta detailid tagasi ja näita käiku',
 order:'Tellimus {n} / 03',goal:'Paigutage kõik detailid ja jätke ühtne jääk vähemalt <b>{x}</b>.',
 rulesT:'Kuidas mängida',
 r1:'<b>1. Mahutage kogu tellimus ühele plaadile.</b> Valige detaili tüüp ja puudutage vaba kohta. Nupp „Pane plaadile“ asetab detaili punktiirjoonega kontuurile.',
 r2:'<b>2. Liigutage detaile.</b> Lohistage neid või puudutage detaili ja siis uut kohta. 4 mm lõikejoon detailide vahel arvestatakse automaatselt. Lukk tähendab, et muster peab jooksma piki plaati.',
 r3:'<b>3. Jätke suurim jääk.</b> Võidab paigutus, mille vaba ristkülik on suurim. Võrdse pindala korral võidab lühem aeg. Taimer käivitub esimese käiguga.',
 r4:'Jäite kinni? Vajutage „Vihje“. Rekord salvestatakse iga tellimuse kohta selles brauseris.',
 rSmall:'Kõik mõõdud on mm. Tekstuurid on illustratiivsed. Mäng ei kontrolli lõigete järjekorda, tolerantse ega servade äralõikamist, seega pole see tootmise lõikeplaan.',ok:'Selge',
 ordersT:'Valige tellimus',parts:'{n} detaili',ordersNote:'Tellimuse vahetamisel praegune paigutus kustub. Rekordid jäävad alles.',
 resetT:'Alustada uuesti?',resetP:'Kõik detailid lähevad tagasi loendisse. Rekord jääb alles.',resetBtn:'Tühjenda plaat',
 jobs:{'Кухонный гарнитур':'Köögimööbel','Домашний офис':'Kodukontor','Гардеробная':'Garderoob'},
 parts_:{'Столешница':'Tööpind','Фасад':'Esipaneel','Боковина':'Külgsein','Полка':'Riiul','Экран':'Ekraan','Опора':'Tugi','Дверца':'Uks','Цоколь':'Sokkel'}
},
ru:{
 title:'HPL Cut Master · Rushil Decor',home:'Вернуться на Rushil.eu',lang:'Язык',
 soundOn:'Включить звук',soundOff:'Выключить звук',rules:'Как играть',
 used:'Использовано',rest:'Цельный остаток',time:'Время',mat:'Раскрой HPL',along:'Вдоль листа',kerf:'Пропил 4 мм',
 sheet:'Лист HPL 3660 на 1830 мм',undo:'Отменить',undoL:'Отменить действие',redo:'Повторить',redoL:'Повторить действие',
 rotate:'Повернуть',rotateL:'Повернуть деталь',remove:'Убрать деталь',removeL:'Убрать деталь с листа',tip:'Подсказка',reset:'Начать заново',
 tray:'Детали заказа',types:'Список деталей',improve:'Улучшить раскрой',close:'Закрыть',
 decorLink:'Посмотреть декор',plannerLink:'Рассчитать этот заказ в Cut Planner',plannerHint:'Те же детали переносятся в калькулятор: он сам разложит их и сравнит форматы листа.',samples:'Запросить образцы',cupLink:'Чемпионат недели по раскрою',mm:'мм',m2:'м²',pct:' %',
 byGrain:'Вдоль рисунка',canRotate:'Можно повернуть',left:'Осталось',record:'Рекорд',noRecord:'Рекорд пока не установлен',
 rot90:'Повернуть на 90°',rotLocked:'Поворот ограничен направлением рисунка',
 place:'Положить на лист',ready:'Готово',guideStart:'Выберите деталь и коснитесь листа или положите её по пунктиру.',
 guideSel:'Перетащите деталь или выберите свободное место.',guideHint:'Подсказка показывает следующий ход. Установите деталь по контуру.',applyHint:'Применить подсказку',
 guideTurn:'Чтобы деталь поместилась, поверните её.',findOther:'Найти другой ход',guideNoFit:'Здесь деталь не помещается. Сдвиньте другие детали или отмените ход.',
 turned:'Деталь повёрнута',pickSpot:'Выберите место на листе.',guideLocked:'Рисунок вдоль листа. Чтобы передвинуть деталь, перетащите её.',guideFree:'Эту деталь можно повернуть. Нажмите на лист для размещения.',
 great:'Отличный раскрой!',doneT:'Заказ выполнен!',allIn:'Все детали на месте.',goalHit:'Цель по остатку достигнута.',goalMiss:'Попробуйте сохранить больший остаток.',
 offcut:'Остаток',area:'Площадь',pickOrder:'Выбрать заказ',nextOrder:'Следующий заказ',
 noFitHere:'Эта деталь сюда не помещается',grainNote:'Важен рисунок древесины. Поворот этой детали запрещён.',noRoom:'Нет места для поворота',
 improveNote:'Выберите деталь на листе и передвиньте её',doneNote:'Нажмите «Улучшить раскрой», чтобы изменить детали',notFit:'Не помещается. Попробуйте другое место или поворот.',
 stuckT:'Изменить раскладку?',stuck1:'Для текущего варианта продолжение не найдено. Можно убрать несколько последних деталей и показать следующий подходящий ход.',stuck2:'Деталей к возврату:',stuckBtn:'Вернуть детали и показать ход',
 order:'Заказ {n} / 03',goal:'Разместите все детали и сохраните цельный остаток от <b>{x}</b>.',
 rulesT:'Как играть',
 r1:'<b>1. Соберите заказ на одном листе.</b> Выберите тип детали и коснитесь свободного места. Кнопка «Положить на лист» ставит деталь по пунктиру.',
 r2:'<b>2. Двигайте детали.</b> Перетаскивайте их или коснитесь детали и затем нового места. Пропил 4 мм между деталями учитывается автоматически. Замок означает, что рисунок должен идти вдоль листа.',
 r3:'<b>3. Сохраните цельный остаток.</b> Побеждает раскладка с самым большим свободным прямоугольником. При одинаковой площади выигрывает меньшее время. Таймер запускается с первого хода.',
 r4:'Застряли? Нажмите «Подсказка». Рекорд сохраняется в этом браузере для каждого заказа.',
 rSmall:'Все размеры даны в мм. Текстуры условные. В игре не проверяются порядок резов, допуски и обрезка кромок, поэтому раскладка не заменяет производственную карту раскроя.',ok:'Понятно',
 ordersT:'Выберите заказ',parts:'{n} деталей',ordersNote:'При смене заказа текущая раскладка сбросится. Рекорды сохранятся.',
 resetT:'Начать заново?',resetP:'Все детали вернутся в список. Лучший результат сохранится.',resetBtn:'Очистить лист',
 jobs:{'Кухонный гарнитур':'Кухонный гарнитур','Домашний офис':'Домашний офис','Гардеробная':'Гардеробная'},
 parts_:{'Столешница':'Столешница','Фасад':'Фасад','Боковина':'Боковина','Полка':'Полка','Экран':'Экран','Опора':'Опора','Дверца':'Дверца','Цоколь':'Цоколь'}
},
nl:{
 title:'HPL Cut Master · Rushil Decor',home:'Terug naar Rushil.eu',lang:'Taal',
 soundOn:'Geluid aan',soundOff:'Geluid uit',rules:'Zo speel je',
 used:'Gebruikt',rest:'Grootste reststuk',time:'Tijd',mat:'HPL zagen',along:'In de lengte van de plaat',kerf:'Zaagsnede 4 mm',
 sheet:'HPL-plaat 3660 bij 1830 mm',undo:'Ongedaan maken',undoL:'Laatste stap ongedaan maken',redo:'Opnieuw',redoL:'Stap opnieuw uitvoeren',
 rotate:'Draaien',rotateL:'Onderdeel draaien',remove:'Onderdeel weghalen',removeL:'Onderdeel van de plaat halen',tip:'Hint',reset:'Opnieuw beginnen',
 tray:'Onderdelen van de order',types:'Lijst met onderdelen',improve:'Indeling verbeteren',close:'Sluiten',
 decorLink:'Decor bekijken',plannerLink:'Bereken deze order in Cut Planner',plannerHint:'Dezelfde delen gaan naar de calculator: die deelt ze zelf in en vergelijkt plaatformaten.',samples:'Monsters aanvragen',cupLink:'Weekuitdaging: Cut Cup',mm:'mm',m2:'m²',pct:'%',
 byGrain:'Met de nerf mee',canRotate:'Kan worden gedraaid',left:'Over',record:'Record',noRecord:'Nog geen record',
 rot90:'90° draaien',rotLocked:'Draaien beperkt door de nerfrichting',
 place:'Op de plaat leggen',ready:'Klaar',guideStart:'Kies een onderdeel en tik op de plaat, of leg het op de stippellijn.',
 guideSel:'Sleep het onderdeel of kies een vrije plek.',guideHint:'De hint toont de volgende zet. Leg het onderdeel op de contour.',applyHint:'Hint toepassen',
 guideTurn:'Draai het onderdeel zodat het past.',findOther:'Andere zet zoeken',guideNoFit:'Dit onderdeel past hier niet. Verschuif andere onderdelen of maak een zet ongedaan.',
 turned:'Onderdeel gedraaid',pickSpot:'Kies een plek op de plaat.',guideLocked:'De nerf loopt in de lengte van de plaat. Sleep een onderdeel om het te verplaatsen.',guideFree:'Dit onderdeel kan worden gedraaid. Tik op de plaat om het te plaatsen.',
 great:'Uitstekende indeling!',doneT:'Order klaar!',allIn:'Alle onderdelen liggen op de plaat.',goalHit:'Doel voor het reststuk gehaald.',goalMiss:'Probeer een groter reststuk over te houden.',
 offcut:'Reststuk',area:'Oppervlak',pickOrder:'Order kiezen',nextOrder:'Volgende order',
 noFitHere:'Dit onderdeel past hier niet',grainNote:'De houtnerf telt. Dit onderdeel mag niet worden gedraaid.',noRoom:'Geen ruimte om te draaien',
 improveNote:'Kies een onderdeel op de plaat en verplaats het',doneNote:'Tik op ‘Indeling verbeteren’ om onderdelen te wijzigen',notFit:'Past niet. Probeer een andere plek of draai het.',
 stuckT:'Indeling wijzigen?',stuck1:'Voor deze indeling is geen vervolg gevonden. Je kunt de laatste onderdelen terugnemen en de volgende passende zet zien.',stuck2:'Terug te nemen onderdelen:',stuckBtn:'Onderdelen terugnemen en zet tonen',
 order:'Order {n} / 03',goal:'Plaats alle onderdelen en houd één reststuk van minstens <b>{x}</b> over.',
 rulesT:'Zo speel je',
 r1:'<b>1. Krijg de hele order op één plaat.</b> Kies een type onderdeel en tik op een vrije plek. ‘Op de plaat leggen’ zet het onderdeel op de stippellijn.',
 r2:'<b>2. Verschuif de onderdelen.</b> Sleep ze, of tik op een onderdeel en daarna op de nieuwe plek. De zaagsnede van 4 mm tussen onderdelen wordt automatisch meegerekend. Een slot betekent dat de nerf in de lengte van de plaat moet lopen.',
 r3:'<b>3. Houd het grootste reststuk over.</b> De indeling met de grootste vrije rechthoek wint. Bij gelijk oppervlak wint de kortste tijd. De klok start bij je eerste zet.',
 r4:'Vast? Tik op ‘Hint’. Je record wordt per order in deze browser bewaard.',
 rSmall:'Alle maten in mm. De texturen zijn illustratief. Het spel controleert geen zaagvolgorde, toleranties of kantafkorting, dus het is geen productiezaaglijst.',ok:'Begrepen',
 ordersT:'Kies een order',parts:'{n} onderdelen',ordersNote:'Bij een andere order wordt de huidige indeling gewist. Records blijven bewaard.',
 resetT:'Opnieuw beginnen?',resetP:'Alle onderdelen gaan terug naar de lijst. Je record blijft bewaard.',resetBtn:'Plaat leegmaken',
 jobs:{'Кухонный гарнитур':'Keuken','Домашний офис':'Thuiskantoor','Гардеробная':'Inloopkast'},
 parts_:{'Столешница':'Werkblad','Фасад':'Front','Боковина':'Zijwand','Полка':'Legplank','Экран':'Paneel','Опора':'Steun','Дверца':'Deur','Цоколь':'Plint'}
}
};
// Language follows the site. In order: ?lang= on the link that opened the game,
// the language the visitor last read rushil.eu in (each site page stores it as
// "rushil-lang"), the site page they came from, then the browser; English if
// none of them is a site language. Choosing a language here switches the site too.
const LANG=(()=>{
  const ok=l=>LANGS.includes(l)?l:null;
  let l=null;
  try{l=ok(new URLSearchParams(location.search).get('lang'))}catch{}
  if(!l){try{l=ok(localStorage.getItem('rushil-lang'))}catch{}}
  if(!l){try{const r=new URL(document.referrer);if(r.host===location.host)l=ok(r.pathname.split('/')[1])}catch{}}
  if(!l)for(const n of navigator.languages||[navigator.language||'']){l=ok(String(n).slice(0,2).toLowerCase());if(l)break}
  l=l||'en';
  try{localStorage.setItem('rushil-lang',l);localStorage.removeItem('hplCut-lang')}catch{}
  return l
})();
// Umami (no cookies, counts only on www.rushil.eu). A no-op when the script is
// blocked or not loaded; never lets analytics break the game.
const track=(event,data)=>{try{window.umami?.track(event,{lang:LANG,...data})}catch{}};
const T=I18N[LANG];
const tr=(k,v)=>Object.entries(v||{}).reduce((s,[a,b])=>s.split('{'+a+'}').join(b),T[k]);
const jobName=n=>T.jobs[n]||n;
const partName=n=>T.parts_[n]||n;
const site=p=>'/'+LANG+'/'+p;
document.documentElement.lang=LANG;
document.title=T.title;
document.querySelectorAll('[data-t]').forEach(el=>{el.textContent=T[el.dataset.t]});
document.querySelectorAll('[data-t-label]').forEach(el=>{el.setAttribute('aria-label',T[el.dataset.tLabel])});
document.querySelectorAll('[data-t-title]').forEach(el=>{el.title=T[el.dataset.tTitle]});
document.querySelectorAll('[data-num]').forEach(el=>{el.textContent=new Intl.NumberFormat(LANG).format(Number(el.dataset.num))+' '+T.mm});
(()=>{
  const home=document.getElementById('home');home.href=site('');
  document.getElementById('rushil-samples').href=site('request-samples/');
  const sel=document.getElementById('lang');
  sel.innerHTML=LANGS.map(l=>'<option value="'+l+'"'+(l===LANG?' selected':'')+'>'+l.toUpperCase()+'</option>').join('');
  Array.from(sel.options).forEach(o=>{o.title=LANG_NAMES[o.value]});
  sel.onchange=()=>{try{localStorage.setItem('rushil-lang',sel.value)}catch{}const u=new URL(location.href);u.searchParams.set('lang',sel.value);location.replace(u.href)};
})();
