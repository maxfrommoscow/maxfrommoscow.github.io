(function(){
const lang=['en','ru','de','pl','nl','lt','lv','et'],d={};
lang.forEach(l=>d[l]={});
const rows=`language|English|Русский|Deutsch|Polski|Nederlands|Lietuvių|Latviešu|Eesti
title|Client presentations|Презентации для клиентов|Kundenpräsentationen|Prezentacje dla klientów|Klantpresentaties|Pristatymai klientams|Prezentācijas klientiem|Esitlused klientidele
builder|Create a material board|Подборка декоров|Dekorauswahl erstellen|Stwórz zestaw dekorów|Maak een materiaalbord|Dekorų rinkinys|Dekoru izlase|Dekooride valik
project|Project|Проект|Projekt|Projekt|Project|Projektas|Projekts|Projekt
name|Project name|Название проекта|Projektname|Nazwa projektu|Projectnaam|Projekto pavadinimas|Projekta nosaukums|Projekti nimi
studio|Designer or studio|Дизайнер или студия|Name oder Studio|Projektant lub studio|Ontwerper of studio|Dizaineris ar studija|Dizainers vai studija|Disainer või stuudio
email|Email for replies|Электронная почта для ответов|E-Mail für Antworten|E-mail do odpowiedzi|E-mail voor reacties|El. paštas atsakymams|E-pasts atbildēm|E-post vastuseks
intro|Message to client|Сообщение клиенту|Nachricht an den Kunden|Wiadomość dla klienta|Bericht aan klant|Žinutė klientui|Ziņa klientam|Sõnum kliendile
logo|Add logo|Добавить логотип|Logo hochladen|Dodaj logo|Logo toevoegen|Įkelti logotipą|Pievienot logo|Lisa logo
logoError|Choose PNG, JPEG or WebP up to 5 MB.|Выберите PNG, JPEG или WebP до 5 МБ.|PNG, JPEG oder WebP bis 5 MB wählen.|Wybierz PNG, JPEG lub WebP do 5 MB.|Kies PNG, JPEG of WebP tot 5 MB.|Rinkitės PNG, JPEG arba WebP iki 5 MB.|Izvēlieties PNG, JPEG vai WebP līdz 5 MB.|Vali PNG, JPEG või WebP kuni 5 MB.
new|New|Новая|Neu|Nowa|Nieuw|Naujas|Jauna|Uus
save|Save project|Сохранить проект|Projekt speichern|Zapisz projekt|Project opslaan|Išsaugoti projektą|Saglabāt projektu|Salvesta projekt
open|Open|Открыть|Öffnen|Otwórz|Openen|Atverti|Atvērt|Ava
preview|Client view|Как увидит клиент|Kundenansicht|Widok klienta|Klantweergave|Kliento vaizdas|Klienta skats|Kliendivaade
back|Back to editor|В редактор|Zum Editor|Do edycji|Naar editor|Redaguoti|Rediģēt|Tagasi muutma
share|Share|Поделиться|Teilen|Udostępnij|Delen|Dalytis|Dalīties|Jaga
send|Send to client|Отправить клиенту|An Kunden senden|Wyślij klientowi|Naar klant sturen|Siųsti klientui|Sūtīt klientam|Saada kliendile
catalog|Decor catalog|Каталог декоров|Dekorkatalog|Katalog dekorów|Decorcatalogus|Dekorų katalogas|Dekoru katalogs|Dekoorikataloog
add|Add decors|Добавить декоры|Dekore hinzufügen|Dodaj dekory|Decors toevoegen|Pridėti dekorų|Pievienot dekorus|Lisa dekoore
saved|Saved|Избранное|Favoriten|Zapisane|Bewaard|Išsaugoti|Izlase|Lemmikud
all|All decors|Все декоры|Alle Dekore|Wszystkie dekory|Alle decors|Visi dekorai|Visi dekori|Kõik dekoorid
wood|Wood|Дерево|Holz|Drewno|Hout|Mediena|Koks|Puit
solid|Solid colours|Однотонные|Unifarben|Jednobarwne|Effen|Vienspalviai|Vienkrāsaini|Ühevärvilised
stone|Stone|Камень|Stein|Kamień|Steen|Akmuo|Akmens|Kivi
search|Search by name or code|Поиск по названию или коду|Name oder Code suchen|Szukaj nazwy lub kodu|Zoek op naam of code|Ieškoti pavadinimo ar kodo|Meklēt nosaukumu vai kodu|Otsi nime või koodi
product|All ranges|Все серии|Alle Serien|Wszystkie serie|Alle series|Visos serijos|Visas sērijas|Kõik sarjad
more|Show more|Показать ещё|Mehr anzeigen|Pokaż więcej|Meer tonen|Rodyti daugiau|Rādīt vairāk|Näita rohkem
done|Done|Готово|Fertig|Gotowe|Klaar|Baigta|Gatavs|Valmis
empty|No decors selected|Декоры не выбраны|Keine Dekore gewählt|Nie wybrano dekorów|Geen decors gekozen|Dekorai nepasirinkti|Nav izvēlētu dekoru|Valik on tühi
zero|No matching decors|Нет подходящих декоров|Keine Treffer|Brak wyników|Geen resultaten|Nieko nerasta|Nekas nav atrasts|Vasteid pole
zone|Surface or room|Поверхность или зона|Fläche oder Raum|Powierzchnia lub strefa|Oppervlak of ruimte|Paviršius ar zona|Virsma vai zona|Pind või ruum
comment|Comment|Комментарий|Kommentar|Komentarz|Opmerking|Komentaras|Komentārs|Kommentaar
edit|Edit|Изменить|Bearbeiten|Edytuj|Bewerken|Keisti|Mainīt|Muuda
remove|Remove|Убрать|Entfernen|Usuń|Verwijderen|Pašalinti|Noņemt|Eemalda
up|Move up|Вверх|Nach oben|W górę|Omhoog|Aukštyn|Augšup|Üles
down|Move down|Вниз|Nach unten|W dół|Omlaag|Žemyn|Lejup|Alla
replace|Replace this board? Save a copy first to keep it.|Заменить подборку? Чтобы оставить копию, сначала сохраните проект.|Auswahl ersetzen? Bei Bedarf vorher speichern.|Zastąpić zestaw? Zapisz najpierw kopię.|Bord vervangen? Sla eerst een kopie op.|Pakeisti rinkinį? Pirma išsaugokite kopiją.|Aizstāt izlasi? Vispirms saglabājiet kopiju.|Asendan valiku? Salvesta enne koopia.
palette|Material palette|Палитра материалов|Materialpalette|Paleta materiałów|Materiaalpalet|Medžiagų paletė|Materiālu palete|Materjalipalett
group|Give alternatives the same surface name. The client can choose one per surface.|Назовите одну и ту же зону одинаково для всех её вариантов. Клиент сможет выбрать по одному декору на зону.|Alternativen gleich benennen. Pro Fläche ist eine Wahl möglich.|Nadaj wariantom tej samej strefy wspólną nazwę. Klient wybiera jeden dekor na strefę.|Gebruik dezelfde naam voor alternatieven. De klant kiest één decor per oppervlak.|Alternatyvoms naudokite tą patį zonos pavadinimą. Galima pasirinkti vieną dekorą zonai.|Vienas zonas variantiem dodiet vienādu nosaukumu. Klients izvēlas vienu dekoru katrai zonai.|Kasuta sama pinna variantidel üht nime. Klient valib ühe dekoori pinna kohta.
like|Like|Нравится|Gefällt mir|Lubię|Mooi|Patinka|Patīk|Meeldib
choose|Choose|Выбрать|Auswählen|Wybierz|Kiezen|Pasirinkti|Izvēlēties|Vali
chosen|Selected|Мой выбор|Ausgewählt|Mój wybór|Gekozen|Pasirinkta|Mana izvēle|Valitud
reply|Send feedback|Отправить ответ|Antwort senden|Wyślij odpowiedź|Reactie sturen|Siųsti atsakymą|Sūtīt atbildi|Saada vastus
answer|Client feedback|Ответ клиента|Kundenfeedback|Odpowiedź klienta|Reactie van de klant|Kliento atsakymas|Klienta atbilde|Kliendi vastus
instructions|Like any number of decors. Choose one per surface, add comments and send your reply.|Отметьте понравившиеся декоры. Выберите по одному на каждую зону, добавьте комментарии и отправьте ответ.|Favoriten markieren, je Fläche ein Dekor auswählen, kommentieren und antworten.|Polub dekory, wybierz po jednym na strefę, dodaj uwagi i wyślij odpowiedź.|Markeer favorieten, kies één decor per oppervlak, geef commentaar en stuur uw reactie.|Pažymėkite patikusius, rinkitės vieną dekorą zonai, komentuokite ir siųskite atsakymą.|Atzīmējiet favorītus, izvēlieties vienu dekoru zonai, komentējiet un nosūtiet atbildi.|Märgi lemmikud, vali igale pinnale üks dekoor, lisa kommentaarid ja saada vastus.
replyNote|Overall feedback|Общий комментарий|Gesamtkommentar|Uwagi ogólne|Algemene reactie|Bendras komentaras|Kopējais komentārs|Üldine kommentaar
noReply|Choose, like or add a comment first.|Сначала выберите декор, отметьте понравившиеся или добавьте комментарий.|Bitte zuerst auswählen oder kommentieren.|Najpierw wybierz dekor lub dodaj uwagę.|Kies eerst een decor of geef commentaar.|Pirma pasirinkite arba komentuokite.|Vispirms izvēlieties vai komentējiet.|Vali dekoor või lisa kommentaar.
details|View decor|Открыть декор|Dekor ansehen|Zobacz dekor|Decor bekijken|Žiūrėti dekorą|Skatīt dekoru|Vaata dekoori
samples|Request samples|Запросить образцы|Muster anfordern|Zamów próbki|Stalen aanvragen|Užsakyti pavyzdžius|Pieprasīt paraugus|Telli näidised
sampleInfo|Tick the samples to add to your existing saved list. Review the full list and submit on the next page.|Отметьте образцы для добавления к вашему избранному. Проверьте весь список и отправьте запрос на следующей странице.|Muster zu Favoriten hinzufügen. Gesamtliste auf der nächsten Seite prüfen und absenden.|Dodaj próbki do zapisanych. Sprawdź całą listę i wyślij na kolejnej stronie.|Voeg stalen aan uw favorieten toe. Controleer en verstuur de volledige lijst op de volgende pagina.|Pridėkite pavyzdžius prie išsaugotų. Kitame puslapyje patikrinkite visą sąrašą ir išsiųskite.|Pievienojiet paraugus izlasei. Nākamajā lapā pārbaudiet visu sarakstu un iesniedziet pieprasījumu.|Lisa näidised lemmikutesse. Kontrolli tervet nimekirja ja esita taotlus järgmisel lehel.
space|Your saved list is limited to 60. Remove some items in the catalog first.|В избранном максимум 60 декоров. Сначала уберите лишние в каталоге.|Maximal 60 Favoriten. Bitte zuerst im Katalog reduzieren.|Limit 60 dekorów. Usuń część zapisanych w katalogu.|Maximaal 60 favorieten. Verwijder er eerst enkele.|Daugiausia 60 dekorų. Pirmiausia pašalinkite dalį.|Izlasē drīkst būt 60 dekori. Noņemiet dažus.|Kuni 60 lemmikut. Eemalda enne mõni.
continue|Continue|Продолжить|Weiter|Dalej|Verder|Toliau|Turpināt|Jätka
close|Close|Закрыть|Schließen|Zamknij|Sluiten|Uždaryti|Aizvērt|Sulge
demo|Example|Пример|Beispiel|Przykład|Voorbeeld|Pavyzdys|Piemērs|Näide
sampleTitle|Kitchen in Riga|Кухня в Риге|Küche in Riga|Kuchnia w Rydze|Keuken in Riga|Virtuvė Rygoje|Virtuve Rīgā|Köök Riias
sampleNote|Choose a wood finish for the fronts and a stone pattern for the island.|Подберите оттенок дерева для фасадов и рисунок камня для острова.|Wählen Sie Holz für Fronten und Steinoptik für die Insel.|Wybierz drewno na fronty i wzór kamienia na wyspę.|Kies hout voor de fronten en een steendessin voor het eiland.|Fasadams rinkitės medienos, salai akmens raštą.|Fasādēm izvēlieties koka toni, salai akmens rakstu.|Vali esipaneelidele puit ja saarele kivimuster.
front|Cabinet fronts|Фасады|Möbelfronten|Fronty|Fronten|Fasadai|Fasādes|Esipaneelid
island|Kitchen island|Кухонный остров|Kücheninsel|Wyspa kuchenna|Keukeneiland|Virtuvės sala|Virtuves sala|Köögisaar
counter|Worktop|Столешница|Arbeitsplatte|Blat|Werkblad|Stalviršis|Darba virsma|Tööpind
wall|Wall panels|Стеновые панели|Wandpaneele|Panele ścienne|Wandpanelen|Sienų plokštės|Sienu paneļi|Seinapaneelid
offline|Offline preview · 445 decors. Sample requests on the site.|Локальный просмотр · 445 декоров. Запрос образцов доступен на сайте.|Lokale Demo · 445 Dekore. Musteranfragen online.|Podgląd lokalny · 445 dekorów. Próbki online.|Lokale demo · 445 decors. Vraag stalen online aan.|Vietinė peržiūra · 445 dekorai. Pavyzdžiai svetainėje.|Lokāla demonstrācija · 445 dekori. Paraugi vietnē.|Kohalik näide · 445 dekoori. Näidised veebis.
limit|Up to 12 decors per board|До 12 декоров на презентацию|Bis zu 12 Dekore|Do 12 dekorów|Maximaal 12 decors|Iki 12 dekorų|Līdz 12 dekoriem|Kuni 12 dekoori
invalid|Check the project name, email and selection.|Проверьте название проекта, почту и подборку.|Projektnamen, E-Mail und Auswahl prüfen.|Sprawdź nazwę, e-mail i wybór.|Controleer naam, e-mail en selectie.|Patikrinkite pavadinimą, el. paštą ir pasirinkimą.|Pārbaudiet nosaukumu, e-pastu un izlasi.|Kontrolli nime, e-posti ja valikut.
bad|Invalid or incomplete link or file|Ссылка или файл повреждены или неполны|Ungültiger Link oder Datei|Błędny link lub plik|Ongeldige link of bestand|Netinkama nuoroda arba failas|Nederīga saite vai fails|Vigane link või fail
missing|Image unavailable. Check the decor code and connection.|Изображение недоступно. Проверьте код декора и подключение.|Bild fehlt. Code und Verbindung prüfen.|Brak obrazu. Sprawdź kod i połączenie.|Afbeelding ontbreekt. Controleer code en verbinding.|Vaizdo nėra. Patikrinkite kodą ir ryšį.|Attēls nav pieejams. Pārbaudiet kodu un savienojumu.|Pilt puudub. Kontrolli koodi ja ühendust.
link|Client link|Ссылка для клиента|Kundenlink|Link dla klienta|Klantlink|Nuoroda klientui|Saite klientam|Kliendilink
copy|Copy link|Скопировать ссылку|Link kopieren|Kopiuj link|Link kopiëren|Kopijuoti nuorodą|Kopēt saiti|Kopeeri link
copied|Copied|Скопировано|Kopiert|Skopiowano|Gekopieerd|Nukopijuota|Nokopēts|Kopeeritud
manual|Copy the selected text|Скопируйте выделенный текст|Markierten Text kopieren|Skopiuj zaznaczony tekst|Kopieer geselecteerde tekst|Nukopijuokite tekstą|Kopējiet atlasīto tekstu|Kopeeri valitud tekst
copyText|Copy reply|Скопировать ответ|Antwort kopieren|Kopiuj odpowiedź|Reactie kopiëren|Kopijuoti atsakymą|Kopēt atbildi|Kopeeri vastus
mail|Open email|Открыть почту|E-Mail öffnen|Otwórz pocztę|E-mail openen|Atverti paštą|Atvērt e-pastu|Ava e-post
private|Anyone with this link can see a copy, including the contact details. Later changes require a new link. Avoid confidential data.|Любой, у кого есть ссылка, увидит копию вместе с контактами. Для изменений нужна новая ссылка. Не добавляйте конфиденциальные данные.|Alle mit dem Link sehen eine Kopie samt Kontaktdaten. Änderungen benötigen einen neuen Link. Keine vertraulichen Daten eintragen.|Każdy z linkiem zobaczy kopię i dane kontaktowe. Zmiany wymagają nowego linku. Bez danych poufnych.|Iedereen met de link ziet een kopie en de contactgegevens. Wijzigingen vragen een nieuwe link. Vermijd vertrouwelijke gegevens.|Turintys nuorodą matys kopiją ir kontaktus. Pakeitimams reikia naujos nuorodos. Venkite konfidencialių duomenų.|Ikviens ar saiti redzēs kopiju un kontaktus. Izmaiņām vajag jaunu saiti. Neiekļaujiet konfidenciālus datus.|Lingiga saab vaadata koopiat ja kontaktandmeid. Muudatused nõuavad uut linki. Väldi konfidentsiaalseid andmeid.
replyHint|Send the link or text to your designer. Nothing is sent automatically. Anyone with the link can see your comments.|Перешлите дизайнеру ссылку или текст. Автоматической отправки нет. Комментарии видны всем, у кого есть ссылка.|Link oder Text selbst senden. Kein automatischer Versand. Kommentare sind per Link sichtbar.|Wyślij link lub tekst projektantowi. Nie ma wysyłki automatycznej. Komentarze widać przez link.|Stuur de link of tekst zelf naar de ontwerper. De link toont ook uw reactie.|Nusiųskite nuorodą ar tekstą dizaineriui. Automatiškai nesiunčiama. Komentarai matomi su nuoroda.|Nosūtiet saiti vai tekstu dizaineram. Automātiskas sūtīšanas nav. Saitē redzami komentāri.|Saada link või tekst disainerile ise. Kommentaarid on lingiga nähtavad.
long|Long link. Send by email as plain text or use the PDF if your messenger cuts links.|Длинная ссылка. Отправьте её текстом по почте или выберите PDF, если мессенджер обрезает ссылки.|Langer Link. Per E-Mail als Text senden oder PDF verwenden.|Długi link. Wyślij tekstem w e-mailu lub użyj PDF.|Lange link. Gebruik e-mail of PDF.|Ilga nuoroda. Siųskite el. paštu arba naudokite PDF.|Gara saite. Sūtiet e-pastā vai izmantojiet PDF.|Pikk link. Kasuta e-posti või PDF-i.
withLogo|Include logo in link|Логотип в ссылке|Logo im Link|Logo w linku|Logo in link|Logotipas nuorodoje|Logo saitē|Logo lingis
offlineLink|Links work after publication on Rushil.eu. Use client view to test locally.|Ссылки заработают после публикации на Rushil.eu. Для проверки используйте клиентский режим.|Links nach Veröffentlichung auf Rushil.eu nutzbar. Lokal die Kundenansicht verwenden.|Linki zadziałają po publikacji na Rushil.eu. Użyj widoku klienta.|Links werken na publicatie op Rushil.eu. Gebruik de klantweergave.|Nuorodos veiks paskelbus Rushil.eu. Išbandykite kliento vaizdą.|Saites darbosies pēc publicēšanas Rushil.eu. Izmēģiniet klienta skatu.|Lingid töötavad pärast avaldamist. Testi kliendivaates.
disclaimer|Screen colours are indicative. Confirm the finish, application and availability with a physical sample and your supplier.|Цвет на экране ориентировочный. Сверьте его с образцом. Отделку, применение и наличие уточните у поставщика.|Bildschirmfarben sind unverbindlich. Originalmuster, Oberfläche, Anwendung und Verfügbarkeit beim Lieferanten prüfen.|Kolory są poglądowe. Sprawdź próbkę, wykończenie, zastosowanie i dostępność u dostawcy.|Schermkleuren zijn indicatief. Controleer het staal, de afwerking, toepassing en beschikbaarheid bij de leverancier.|Ekrano spalvos orientacinės. Patikrinkite pavyzdį, apdailą, naudojimą ir prieinamumą su tiekėju.|Krāsas ekrānā ir aptuvenas. Pārbaudiet paraugu, apdari, lietojumu un pieejamību pie piegādātāja.|Ekraani värvid on ligikaudsed. Kontrolli näidist, viimistlust, sobivust ja saadavust tarnijaga.
make|Create your own board|Создать свою подборку|Eigene Auswahl erstellen|Utwórz własną prezentację|Maak uw eigen bord|Sukurti savo rinkinį|Izveidot savu izlasi|Loo oma valik
demoLabel|Try a sample board|Открыть пример|Beispiel öffnen|Otwórz przykład|Voorbeeld openen|Atverti pavyzdį|Atvērt piemēru|Ava näide
reset|Clear feedback|Сбросить ответ|Antwort löschen|Wyczyść odpowiedź|Antwoord wissen|Išvalyti atsakymą|Dzēst atbildi|Kustuta vastus
answerLink|Response link|Ссылка с ответом|Antwortlink|Link z odpowiedzią|Reactielink|Atsakymo nuoroda|Atbildes saite|Vastuse link
ready|Download|Скачать|Herunterladen|Pobierz|Download|Atsisiųsti|Lejupielādēt|Laadi alla
change|Replace|Заменить|Ersetzen|Zamień|Vervangen|Pakeisti|Aizstāt|Asenda
select|Select decors|Выбрать декоры|Dekore wählen|Wybierz dekory|Kies decors|Pasirinkti dekorus|Izvēlēties dekorus|Vali dekoorid
replyPDF|Include feedback|Включить ответ|Antwort einfügen|Dodaj odpowiedź|Reactie toevoegen|Įtraukti atsakymą|Iekļaut atbildi|Lisa vastus
pair|View together|Смотреть вместе|Zusammen ansehen|Zobacz razem|Samen bekijken|Žiūrėti kartu|Skatīt kopā|Vaata koos
other|Other|Прочие|Sonstige|Inne|Overig|Kita|Citi|Muu
storage|Add these codes manually on the sample request page|Добавьте эти коды вручную на странице запроса образцов|Codes auf der Musterseite manuell hinzufügen|Dodaj te kody ręcznie na stronie próbek|Voeg deze codes handmatig toe op de staalpagina|Įveskite šiuos kodus pavyzdžių puslapyje|Pievienojiet kodus manuāli paraugu lapā|Lisa need koodid näidiste lehel käsitsi
first|We imported the first 12 saved decors. To swap them, open Saved.|Взяли первые 12 декоров. Чтобы заменить их, откройте «Избранное».|Die ersten 12 Dekore wurden übernommen. Unter Favoriten ändern.|Dodano pierwsze 12 dekorów. Zmień je w zapisanych.|De eerste 12 decors zijn toegevoegd. Wijzig ze bij Bewaard.|Įkelta 12 pirmųjų dekorų. Pakeiskite juos išsaugotų sąraše.|Pievienoti pirmie 12 dekori. Mainiet tos izlasē.|Lisatud on esimesed 12 dekoori. Muutke neid lemmikutes.
online|Open online|Открыть онлайн|Online öffnen|Otwórz online|Online openen|Atverti internete|Atvērt tiešsaistē|Ava veebis
includeLink|Add a link to this presentation in the PDF|Добавить в PDF ссылку на эту презентацию|Link zur Präsentation in das PDF einfügen|Dodaj link do tej prezentacji w PDF|Voeg de presentatielink toe aan de pdf|Į PDF įtraukti nuorodą į pristatymą|Iekļaut PDF saiti uz prezentāciju|Lisa PDF-i esitluse link
png|Palette image|Изображение палитры|Palettenbild|Obraz palety|Afbeelding van palet|Paletės vaizdas|Paletes attēls|Paleti pilt`;
for(const row of rows.split('\n')){
 const [k,...values]=row.split('|');if(values.length!==8||d.en[k])throw Error(k);
 values.forEach((v,i)=>d[lang[i]][k]=v)
}
window.BoardWords=d
})();
