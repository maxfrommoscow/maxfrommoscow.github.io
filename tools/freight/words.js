(function(){
const l=['en','ru','de','pl','nl','lv','lt','et'],d=Object.fromEntries(l.map(k=>[k,{}]));
const table=`title|HPL freight calculator|Калькулятор доставки HPL|HPL-Frachtrechner|Kalkulator transportu HPL|HPL-vrachtcalculator|HPL piegādes kalkulators|HPL gabenimo skaičiuoklė|HPL-i veokalkulaator
intro|Compare container sizes and freight per sheet.|Сравните контейнеры и стоимость доставки одного листа.|Container und Fracht je Platte vergleichen.|Porównaj kontenery i koszt przewozu jednej płyty.|Vergelijk containers en vracht per plaat.|Salīdziniet konteinerus un izmaksas par loksni.|Palyginkite konteinerius ir kainą vienam lakštui.|Võrdle konteinereid ja veokulu plaadi kohta.
demo|Example with illustrative rates and packaging|Пример с условными ставками и упаковкой|Beispiel mit fiktiven Raten und Packdaten|Przykładowe stawki i pakowanie|Voorbeeldtarieven en verpakking|Likmju un iepakojuma piemērs|Įkainių ir pakuotės pavyzdys|Näidishinnad ja pakend
own|Clear prices · one layer|Убрать цены и оставить один ярус|Preise löschen · eine Lage|Usuń ceny · jedna warstwa|Wis prijzen · één laag|Dzēst cenas · viens līmenis|Išvalyti kainas · vienas sluoksnis|Kustuta hinnad · üks kiht
example|Example|Пример|Beispiel|Przykład|Voorbeeld|Piemērs|Pavyzdys|Näide
order|Order|Партия|Bestellung|Zamówienie|Bestelling|Pasūtījums|Užsakymas|Tellimus
kind|Material|Материал|Material|Materiał|Materiaal|Materiāls|Medžiaga|Materjal
compact|Compact HPL|Компакт HPL|Kompakt-HPL|Kompakt HPL|Compact HPL|Kompaktais HPL|Kompaktinis HPL|Kompaktne HPL
hpl|Decorative HPL|Декоративный HPL|Dekoratives HPL|Dekoracyjny HPL|Decoratief HPL|Dekoratīvais HPL|Dekoratyvinis HPL|Dekoratiivne HPL
custom|Custom|Свой вариант|Eigene Werte|Własne dane|Aangepast|Citi dati|Kita|Kohandatud
format|Sheet size|Формат листа|Plattenformat|Format płyty|Plaatmaat|Loksnes izmērs|Lakšto dydis|Plaadi mõõt
length|Length|Длина|Länge|Długość|Lengte|Garums|Ilgis|Pikkus
width|Width|Ширина|Breite|Szerokość|Breedte|Platums|Plotis|Laius
height|Height|Высота|Höhe|Wysokość|Hoogte|Augstums|Aukštis|Kõrgus
thickness|Thickness|Толщина|Dicke|Grubość|Dikte|Biezums|Storis|Paksus
qty|Sheets|Листов|Platten|Płyty|Platen|Loksnes|Lakštai|Plaate
density|Density|Плотность|Dichte|Gęstość|Dichtheid|Blīvums|Tankis|Tihedus
unitMass|Actual kg per sheet|Факт. масса листа|Istgewicht je Platte|Waga płyty|Werkelijk plaatgewicht|Loksnes masa|Lakšto masė|Plaadi tegelik mass
mass|Sheet weight|Масса листа|Plattengewicht|Masa płyty|Plaatgewicht|Loksnes svars|Lakšto svoris|Plaadi kaal
area|Total area|Площадь партии|Fläche gesamt|Powierzchnia|Oppervlakte|Kopējā platība|Plotas|Pindala
net|Net weight|Масса нетто|Nettogewicht|Masa netto|Nettogewicht|Neto masa|Neto masė|Netomass
gross|Packed weight|Масса с упаковкой|Gewicht mit Verpackung|Masa z opakowaniem|Gewicht incl. verpakking|Masa ar iepakojumu|Masė su pakuote|Kaal pakendiga
auto|Calculated|По формуле|Berechnet|Obliczona|Berekend|Aprēķins|Apskaičiuota|Arvutus
optional|Optional|Необязательно|Optional|Opcjonalnie|Optioneel|Pēc izvēles|Nebūtina|Valikuline
pack|Pack on pallet|Пачка на палете|Paket auf Palette|Paczka na palecie|Pakket op pallet|Paka uz paletes|Pakuotė ant padėklo|Pakk alusel
packs|Packs|Пачек|Pakete|Paczki|Pakketten|Pakas|Pakuotės|Pakke
pieces|Sheets per pack|Листов в пачке|Platten je Paket|Płyt w paczce|Platen per pakket|Loksnes pakā|Lakštai pakuotėje|Plaate pakis
wrap|Tare per pack|Тара на пачку|Tara je Paket|Tara paczki|Tarra per pakket|Taras masa pakai|Pakuotės tara|Pakendi taara
base|Added height|Добавка к высоте|Zusatzhöhe|Dodatkowa wysokość|Extra hoogte|Papildu augstums|Papildomas aukštis|Lisakõrgus
extraL|Added length|Добавка к длине|Zusatzlänge|Dodatkowa długość|Extra lengte|Papildu garums|Papildomas ilgis|Lisapikkus
extraW|Added width|Добавка к ширине|Zusatzbreite|Dodatkowa szerokość|Extra breedte|Papildu platums|Papildomas plotis|Lisalaius
stack|Max. layers|Макс. ярусов|Max. Lagen|Maks. warstw|Max. lagen|Maks. līmeņi|Maks. sluoksnių|Max kihte
packHint|Enter total extra dimensions including the pallet. Use one layer unless stacking is confirmed.|Добавки указываются целиком на пачку с палетой. Если штабелирование не подтверждено, укажите один ярус.|Gesamtzuschläge inkl. Palette. Ohne Stapelfreigabe eine Lage wählen.|Podaj pełne dodatki z paletą. Bez potwierdzenia piętrzenia wybierz jedną warstwę.|Totale toeslag inclusief pallet. Kies één laag zonder stapeltoestemming.|Norādiet kopējos papildizmērus ar paleti. Bez apstiprinājuma izvēlieties vienu līmeni.|Bendri priedai su padėklu. Be leidimo krauti vieną ant kito rinkitės vieną sluoksnį.|Lisa kogumõõtmed koos alusega. Virnastamise loata vali üks kiht.
limits|Transport limits|Ограничения перевозки|Transportgrenzen|Ograniczenia przewozu|Vervoerslimieten|Transporta ierobežojumi|Vežimo ribos|Veopiirangud
route|Route cargo limit|Лимит груза на маршруте|Nutzlast der Route|Limit ładunku na trasie|Laadlimiet route|Kravas limits maršrutā|Maršruto krovinio riba|Veose piir marsruudil
reserve|Securing allowance|Резерв на крепление|Reserve für Sicherung|Rezerwa na mocowanie|Reserve voor zekering|Stiprinājumu rezerve|Tvirtinimo rezervas|Kinnitusvaru
margin|Total clearance per axis|Общий зазор по каждой оси|Gesamtspiel je Achse|Łączny luz na oś|Totale speling per as|Kopējā atstarpe uz ass|Bendras tarpas ašiai|Koguvaru telje kohta
gap|Gap between stacks|Между штабелями|Abstand der Stapel|Odstęp między stosami|Tussen stapels|Starp grēdām|Tarp rietuvių|Virnade vahe
container|Container|Контейнер|Container|Kontener|Container|Konteiners|Konteineris|Konteiner
specs|Container dimensions|Параметры контейнеров|Containerdaten|Parametry kontenerów|Containergegevens|Konteineru dati|Konteinerių duomenys|Konteinerite andmed
inner|Inside|Внутри|Innen|Wewnątrz|Binnenmaat|Iekšpusē|Viduje|Seest
door|Door opening|Дверной проём|Türöffnung|Otwór drzwi|Deuropening|Durvju aile|Durų anga|Ukseava
payload|Payload|Грузоподъёмность|Nutzlast|Ładowność|Laadvermogen|Kravnesība|Keliamoji galia|Kandevõime
rates|Freight per container|Фрахт за контейнер|Fracht je Container|Fracht za kontener|Vracht per container|Maksa par konteineru|Kaina už konteinerį|Hind konteineri kohta
currency|Currency|Валюта|Währung|Waluta|Valuta|Valūta|Valiuta|Valuuta
price|Goods per m²|Товар за м²|Ware je m²|Towar za m²|Product per m²|Prece par m²|Prekė už m²|Kaup m² kohta
fees|Other costs per order|Прочие расходы на партию|Weitere Kosten je Auftrag|Inne koszty zamówienia|Overige orderkosten|Citas izmaksas pasūtījumam|Kitos užsakymo išlaidos|Muud kulud tellimuse kohta
rateNote|Only entered rates are compared. Changing currency does not convert values.|Сравниваем только введённые ставки. Смена валюты не пересчитывает суммы.|Nur eingetragene Raten. Währungswechsel ohne Umrechnung.|Tylko podane stawki. Zmiana waluty bez przeliczenia.|Alleen ingevulde tarieven. Geen valutaomrekening.|Tikai norādītās likmes. Valūtas maiņa bez konvertācijas.|Tik įvesti tarifai. Valiuta neperskaičiuojama.|Ainult sisestatud hinnad. Valuutat ei teisendata.
best|Lowest entered freight|Минимальный фрахт по вашим ставкам|Günstigste eingegebene Fracht|Najniższy podany fracht|Laagste ingevoerde vracht|Zemākā ievadītā maksa|Mažiausia įvesta kaina|Soodsaim sisestatud veohind
plan|Shipment estimate|Оценка поставки|Versandschätzung|Szacowana dostawa|Verzendraming|Piegādes aplēse|Siuntos įvertis|Tarne hinnang
choice|Selected option|Выбранный вариант|Gewählte Option|Wybrany wariant|Gekozen optie|Izvēlētais variants|Pasirinktas variantas|Valitud variant
mix|Mixed|Комбинация|Kombination|Mieszany|Combinatie|Kombinācija|Derinys|Kombinatsioon
savings|Saving vs. the cheapest single type|Экономия к лучшему варианту одного типа|Ersparnis gegenüber einem Typ|Oszczędność względem jednego typu|Besparing t.o.v. één type|Ietaupījums pret vienu veidu|Sutaupoma prieš vieną tipą|Sääst võrreldes ühe tüübiga
freight|Freight|Фрахт|Fracht|Fracht|Vracht|Frakts|Frachtas|Veotasu
shipping|Delivery|Доставка|Transport|Dostawa|Vervoer|Piegāde|Pristatymas|Tarne
perSheet|Delivery per sheet|Доставка за лист|Transport je Platte|Dostawa za płytę|Vervoer per plaat|Piegāde par loksni|Pristatymas už lakštą|Tarne plaadi kohta
perArea|Delivery per m²|Доставка за м²|Transport je m²|Dostawa za m²|Vervoer per m²|Piegāde par m²|Pristatymas už m²|Tarne m² kohta
combined|Goods + delivery per m²|Товар и доставка за м²|Ware + Transport je m²|Towar i dostawa za m²|Product + vervoer per m²|Prece un piegāde par m²|Prekė ir pristatymas už m²|Kaup ja tarne m² kohta
total|Order with delivery|Партия с доставкой|Auftrag mit Transport|Partia z dostawą|Order met vervoer|Partija ar piegādi|Partija su pristatymu|Tellimus koos tarnega
compare|Compare options|Сравнить варианты|Optionen vergleichen|Porównaj warianty|Opties vergelijken|Salīdzināt variantus|Palyginti variantus|Võrdle valikuid
capacity|Full packs / unit|Пачек на контейнер|Pakete / Container|Paczki na kontener|Pakketten / container|Pakas konteinerā|Pakuotės konteineryje|Pakke konteineris
units|Containers|Контейнеров|Container|Kontenery|Containers|Konteineri|Konteineriai|Konteinereid
load|Per container|На один контейнер|Je Container|Na kontener|Per container|Uz konteineru|Konteineriui|Konteineri kohta
partial|Last pack|Неполная пачка|Letztes Paket|Ostatnia paczka|Laatste pakket|Pēdējā paka|Paskutinė pakuotė|Viimane pakk
layers|Layers|Ярусов|Lagen|Warstwy|Lagen|Līmeņi|Sluoksniai|Kihte
positions|Floor positions|Мест на полу|Stellplätze|Miejsca na podłodze|Vloerposities|Vietas uz grīdas|Vietos ant grindų|Kohti põrandal
weight|Weight|Масса|Gewicht|Masa|Gewicht|Masa|Masė|Mass
volume|Pack positions|Места для пачек|Paketplätze|Miejsca na paczki|Pakketplaatsen|Vietas pakām|Pakuočių vietos|Pakikohad
spaceLimit|Space limit|Лимит по габаритам|Raumgrenze|Limit miejsca|Ruimtelimiet|Vietas limits|Vietos riba|Mahupiir
massLimit|Weight limit|Лимит по массе|Gewichtsgrenze|Limit masy|Gewichtsgrens|Masas limits|Masės riba|Massipiir
both|Weight and space|Масса и габариты|Gewicht und Platz|Masa i miejsce|Gewicht en ruimte|Masa un vieta|Masė ir vieta|Mass ja maht
size|Footprint does not fit|Пачка не проходит по длине или ширине|Grundfläche zu groß|Za duża podstawa|Basis te groot|Pamatne par lielu|Netelpa pagrindas|Alus ei mahu
massFail|Pack too heavy|Превышена допустимая масса|Paket zu schwer|Za ciężka paczka|Pakket te zwaar|Paka par smagu|Per sunki pakuotė|Pakk liiga raske
highFail|Pack too high|Пачка слишком высокая|Paket zu hoch|Za wysoka paczka|Pakket te hoog|Paka par augstu|Per aukšta pakuotė|Pakk liiga kõrge
noPlan|Review pack dimensions and weight limits.|Проверьте габариты пачки и лимиты массы.|Paket und Gewichtsgrenzen prüfen.|Sprawdź paczki i limity masy.|Controleer maten en gewicht.|Pārbaudiet izmērus un masu.|Patikrinkite matmenis ir masę.|Kontrolli mõõtmeid ja massi.
noRates|Enter freight rates to compare costs.|Введите ставки фрахта для сравнения стоимости.|Zum Vergleich Frachtraten eintragen.|Podaj stawki do porównania.|Vul vrachttarieven in.|Ievadiet likmes salīdzināšanai.|Įveskite tarifus palyginimui.|Võrdlemiseks sisesta hinnad.
alert|Planning estimate only. Confirm pack dimensions, stacking, payload and route limits with the supplier and carrier.|Предварительная оценка. Подтвердите упаковку, штабелирование, грузоподъёмность и лимиты маршрута у поставщика и перевозчика.|Schätzung. Verpackung, Stapelung, Nutzlast und Route mit Lieferant und Spedition klären.|Szacunek. Potwierdź pakowanie, piętrzenie, ładowność i trasę z dostawcą i przewoźnikiem.|Raming. Bevestig verpakking, stapeling, laadvermogen en route bij leverancier en vervoerder.|Aplēse. Apstipriniet iepakojumu, kraušanu, kravnesību un maršrutu ar piegādātāju un pārvadātāju.|Įvertis. Su tiekėju ir vežėju patikrinkite pakuotę, krovimą, svorį ir maršrutą.|Hinnang. Kinnita pakend, virnastamine, kandevõime ja marsruudi piirid tarnija ja vedajaga.
method|One flat pack size. Full height reserved for the last pack. Floor strength, balance, axle loads and securing are not checked.|Один формат плоских пачек. Для последней резервируется полная высота. Прочность пола, баланс, осевые нагрузки и крепление не проверяются.|Ein flaches Paketformat. Letztes Paket in voller Höhe. Bodenlast, Balance, Achslast und Sicherung ungeprüft.|Jeden format paczki. Pełna wysokość ostatniej paczki. Bez oceny podłogi, balansu, osi i mocowania.|Eén vlak pakformaat. Volle hoogte voor het laatste pakket. Vloer, balans, aslasten en zekering niet getoetst.|Viena izmēra pakas. Pēdējai atvēlēts pilns augstums. Grīda, līdzsvars, asis un nostiprinājums nav pārbaudīti.|Vienas dydis. Paskutinei pakuotei paliktas visas aukštis. Grindys, balansas, ašys ir tvirtinimas nevertinami.|Üks pakimõõt. Viimasele täiskõrgus. Põrandat, tasakaalu, teljekoormust ja kinnitust ei kontrollita.
quote|Request a quote|Запросить цену|Angebot anfordern|Poproś o wycenę|Offerte aanvragen|Pieprasīt cenu|Gauti pasiūlymą|Küsi pakkumist
ask|Please confirm pricing, packing and freight.|Прошу подтвердить цену, упаковку и фрахт.|Bitte Preis, Verpackung und Fracht bestätigen.|Proszę potwierdzić cenę, pakowanie i fracht.|Graag prijs, verpakking en vracht bevestigen.|Lūdzu apstiprināt cenu, iepakojumu un fraktu.|Prašau patvirtinti kainą, pakuotę ir frachtą.|Palun kinnitage hind, pakend ja vedu.
check|Review the values before sending the enquiry.|Проверьте данные в форме перед отправкой запроса.|Angaben vor der Anfrage prüfen.|Sprawdź dane przed wysłaniem.|Controleer de gegevens voor verzending.|Pirms nosūtīšanas pārbaudiet datus.|Prieš siųsdami patikrinkite duomenis.|Kontrolli andmeid enne saatmist.
share|Share|Поделиться|Teilen|Udostępnij|Delen|Kopīgot|Bendrinti|Jaga
prices|Include prices and rates in the link|Включить цены и ставки в ссылку|Preise und Raten in den Link aufnehmen|Dołącz ceny i stawki do linku|Prijzen en tarieven delen|Saitē iekļaut cenas un likmes|Pridėti kainas ir tarifus|Lisa hinnad ja tariifid
private|Anyone with the link can see the included values.|Данные из ссылки видны всем её получателям.|Alle mit dem Link sehen die enthaltenen Werte.|Każdy z linkiem zobaczy dane.|Iedereen met de link ziet de gegevens.|Datus redz ikviens ar saiti.|Duomenis mato visi gavę nuorodą.|Andmed on nähtavad kõigile lingi saajatele.
copy|Copy|Скопировать|Kopieren|Kopiuj|Kopiëren|Kopēt|Kopijuoti|Kopeeri
copied|Copied|Скопировано|Kopiert|Skopiowano|Gekopieerd|Nokopēts|Nukopijuota|Kopeeritud
manual|Copy the selected text|Скопируйте выделенный текст|Markierten Text kopieren|Skopiuj zaznaczony tekst|Kopieer geselecteerde tekst|Kopējiet iezīmēto tekstu|Kopijuokite tekstą|Kopeeri valitud tekst
offline|Shared links work after installation on Rushil.eu.|Общие ссылки заработают после установки на Rushil.eu.|Links funktionieren nach Installation auf Rushil.eu.|Linki zadziałają po wdrożeniu na Rushil.eu.|Links werken na installatie op Rushil.eu.|Saites darbosies pēc ieviešanas Rushil.eu.|Nuorodos veiks įdiegus Rushil.eu.|Lingid toimivad pärast paigaldust Rushil.eu.
invalid|Check highlighted fields|Проверьте выделенные поля|Markierte Felder prüfen|Sprawdź zaznaczone pola|Controleer gemarkeerde velden|Pārbaudiet laukus|Patikrinkite laukus|Kontrolli märgitud välju
bad|Invalid or incomplete link|Ссылка повреждена или неполна|Ungültiger Link|Nieprawidłowy link|Ongeldige link|Nederīga saite|Netinkama nuoroda|Vigane link
close|Close|Закрыть|Schließen|Zamknij|Sluiten|Aizvērt|Uždaryti|Sulge
sources|Method and sources|Методика и источники|Methode und Quellen|Metoda i źródła|Methode en bronnen|Metode un avoti|Metodas ir šaltiniai|Meetod ja allikad
print|Print|Печать|Drucken|Drukuj|Afdrukken|Drukāt|Spausdinti|Prindi
checkCut|From Cut Planner. Check thickness, weight and packaging.|Из раскроя. Проверьте толщину, массу и упаковку.|Aus Cut Planner. Dicke, Gewicht und Verpackung prüfen.|Z rozkroju. Sprawdź grubość, masę i pakowanie.|Uit Cut Planner. Controleer dikte, gewicht en verpakking.|No piegriešanas. Pārbaudiet biezumu, masu un iepakojumu.|Iš pjovimo plano. Patikrinkite storį, svorį ir pakuotę.|Lõikeplaanist. Kontrolli paksust, massi ja pakendit.`;
for(const line of table.split('\n')){const [key,...v]=line.split('|');if(v.length!==8||d.en[key])throw Error(key);l.forEach((k,i)=>d[k][key]=v[i])}
window.FreightWords=d
})();
