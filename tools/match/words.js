(function(){
const langs=['en','ru','de','pl','nl','lt','lv','et'],words=Object.fromEntries(langs.map(l=>[l,{}]));
const table=`title|Match a decor to a photo|Подбор декора по фото|Dekore per Foto finden|Dobierz dekor ze zdjęcia|Decor zoeken met een foto|Dekorai pagal nuotrauką|Dekori pēc fotoattēla|Leia dekoor foto järgi
intro|Tap a surface to find HPL decors in similar colours.|Нажмите на поверхность, чтобы найти похожие по цвету декоры HPL.|Tippen Sie auf eine Fläche, um farblich ähnliche HPL-Dekore zu finden.|Dotknij powierzchni, aby znaleźć dekory HPL w podobnym kolorze.|Tik op een oppervlak voor HPL-decors in vergelijkbare kleuren.|Palieskite paviršių ir raskite panašios spalvos HPL dekorus.|Pieskarieties virsmai, lai atrastu līdzīgas krāsas HPL dekorus.|Puuduta pinda, et leida sarnast värvi HPL-dekoore.
upload|Choose a photo|Загрузить фото|Foto auswählen|Wybierz zdjęcie|Foto kiezen|Pasirinkti nuotrauką|Izvēlēties foto|Vali foto
camera|Camera|Камера|Kamera|Aparat|Camera|Kamera|Kamera|Kaamera
privacy|The photo stays on your device.|Фото остаётся на вашем устройстве.|Das Foto bleibt auf Ihrem Gerät.|Zdjęcie pozostaje na Twoim urządzeniu.|De foto blijft op je apparaat.|Nuotrauka lieka jūsų įrenginyje.|Fotoattēls paliek jūsu ierīcē.|Foto jääb sinu seadmesse.
demo|Example|Пример|Beispiel|Przykład|Voorbeeld|Pavyzdys|Piemērs|Näide
myPhoto|Your photo|Ваше фото|Ihr Foto|Twoje zdjęcie|Jouw foto|Jūsų nuotrauka|Jūsu foto|Sinu foto
reset|Back to example|Вернуть пример|Zurück zum Beispiel|Wróć do przykładu|Voorbeeld herstellen|Grįžti į pavyzdį|Atgriezties pie piemēra|Tagasi näite juurde
palette|Colours in this photo|Цвета на фото|Farben im Foto|Kolory na zdjęciu|Kleuren op de foto|Nuotraukos spalvos|Krāsas fotoattēlā|Foto värvid
point|Pick a colour on the photo. Use the arrow keys to move.|Выберите цвет на фото. Для перемещения используйте стрелки.|Farbe im Foto wählen. Mit Pfeiltasten bewegen.|Wybierz kolor na zdjęciu. Przesuwaj strzałkami.|Kies een kleur op de foto. Verplaats met de pijltjes.|Pasirinkite spalvą. Judėkite rodyklėmis.|Izvēlieties krāsu. Pārvietojiet ar bultiņām.|Vali värv fotol. Liiguta nooleklahvidega.
zone|Sampling area|Область замера|Messbereich|Obszar pomiaru|Meetgebied|Mėginio sritis|Parauga laukums|Prooviala
fine|Small area|Малая область|Kleine Fläche|Mały obszar|Klein gebied|Mažas plotas|Mazs laukums|Väike ala
wide|Wide area|Широкая область|Große Fläche|Duży obszar|Groot gebied|Didelis plotas|Liels laukums|Suur ala
selected|Selected colour|Выбранный цвет|Gewählte Farbe|Wybrany kolor|Gekozen kleur|Pasirinkta spalva|Izvēlētā krāsa|Valitud värv
results|Closest colours|Ближайшие оттенки|Ähnliche Farben|Najbliższe kolory|Beste kleurmatches|Artimiausios spalvos|Tuvākie toņi|Lähimad toonid
all|All|Все|Alle|Wszystkie|Alle|Visi|Visi|Kõik
wood|Wood|Дерево|Holz|Drewno|Hout|Mediena|Koks|Puit
stone|Stone|Камень|Stein|Kamień|Steen|Akmuo|Akmens|Kivi
solid|Solids|Однотонные|Unifarben|Jednobarwne|Effen|Vienspalviai|Vienkrāsaini|Ühevärvilised
unclassified|Other|Прочие|Sonstige|Inne|Overig|Kita|Citi|Muu
series|All ranges|Все серии|Alle Serien|Wszystkie serie|Alle series|Visos serijos|Visas sērijas|Kõik sarjad
more|Show more|Показать ещё|Mehr anzeigen|Pokaż więcej|Meer tonen|Rodyti daugiau|Rādīt vēl|Näita rohkem
compare|Compare|Сравнить|Vergleichen|Porównaj|Vergelijken|Palyginti|Salīdzināt|Võrdle
source|Photo detail|Фрагмент фото|Fotoausschnitt|Fragment zdjęcia|Fotodetail|Nuotraukos dalis|Foto fragments|Foto detail
tone|Decor colour|Цвет декора|Dekorfarbe|Kolor dekoru|Decorkleur|Dekoro spalva|Dekora krāsa|Dekoori värv
product|View decor|Открыть декор|Dekor ansehen|Zobacz dekor|Decor bekijken|Žiūrėti dekorą|Skatīt dekoru|Vaata dekoori
catalog|Catalogue|Каталог|Katalog|Katalog|Catalogus|Katalogas|Katalogs|Kataloog
add|Add to selection|В подборку|Zur Auswahl|Dodaj do wyboru|Aan selectie toevoegen|Įtraukti į rinkinį|Pievienot izlasei|Lisa valikusse
remove|Remove|Убрать|Entfernen|Usuń|Verwijderen|Pašalinti|Noņemt|Eemalda
list|Selection|Подборка|Auswahl|Wybór|Selectie|Rinkinys|Izlase|Valik
your|My HPL selection|Моя подборка HPL|Meine HPL-Auswahl|Mój wybór HPL|Mijn HPL-selectie|Mano HPL rinkinys|Mana HPL izlase|Minu HPL-valik
shared|Shared HPL selection|Подборка декоров HPL|Geteilte HPL-Auswahl|Udostępnione dekory HPL|Gedeelde HPL-selectie|Bendrinamas HPL rinkinys|Kopīgotā HPL izlase|Jagatud HPL-valik
empty|Tap the hearts to collect up to 6 decors.|Нажимайте сердечки, чтобы собрать до 6 декоров.|Bis zu 6 Dekore mit dem Herz auswählen.|Klikaj serca, aby wybrać do 6 dekorów.|Kies tot 6 decors met de hartjes.|Širdelėmis pasirinkite iki 6 dekorų.|Ar sirsniņām atlasiet līdz 6 dekoriem.|Vali südametega kuni 6 dekoori.
limit|6 decors selected. Remove one to add another.|Уже выбрано 6 декоров. Уберите один, чтобы добавить новый.|6 Dekore gewählt. Entfernen Sie zuerst eines.|Wybrano 6 dekorów. Usuń jeden, aby dodać kolejny.|6 decors gekozen. Verwijder er eerst een.|Pasirinkti 6 dekorai. Pirma pašalinkite vieną.|Izvēlēti 6 dekori. Vispirms noņemiet vienu.|Valitud on 6 dekoori. Eemalda esmalt üks.
create|Try your own photo|Подобрать по своему фото|Eigenes Foto testen|Wypróbuj własne zdjęcie|Probeer je eigen foto|Išbandyti savo nuotrauką|Izmēģināt savu foto|Proovi oma fotoga
save|Save to favourites|Сохранить в избранное|Als Favoriten speichern|Zapisz w ulubionych|Bewaar als favoriet|Išsaugoti parankiniuose|Saglabāt favorītos|Salvesta lemmikutesse
stored|Saved to website favourites.|Добавлено в избранное сайта.|In den Favoriten gespeichert.|Zapisano w ulubionych.|Bewaard in favorieten.|Išsaugota parankiniuose.|Saglabāts favorītos.|Salvestatud lemmikutesse.
samples|Request samples|Запросить образцы|Muster anfordern|Zamów próbki|Stalen aanvragen|Užsakyti pavyzdžius|Pieprasīt paraugus|Telli näidised
confirm|Add the checked decors to your saved list and review all codes in the request form. Nothing is sent automatically.|Отмеченные декоры добавятся к избранному. Проверьте все коды в форме и отправьте запрос самостоятельно.|Markierte Dekore ergänzen Ihre Favoriten. Alle Codes im Formular prüfen und selbst absenden.|Wybrane dekory zostaną dodane do ulubionych. Sprawdź listę w formularzu i wyślij zapytanie.|De aangevinkte decors komen bij je favorieten. Controleer alle codes en verstuur het formulier zelf.|Dekorai bus pridėti prie parankinių. Patikrinkite visus kodus formoje ir išsiųskite užklausą.|Atzīmētie dekori tiks pievienoti favorītiem. Pārbaudiet visus kodus veidlapā un nosūtiet pieprasījumu.|Valitud dekoorid lisatakse lemmikutesse. Kontrolli vormil kõiki koode ja saada päring ise.
continue|Go to form|Перейти к форме|Zum Formular|Przejdź do formularza|Naar het formulier|Į formą|Uz veidlapu|Ava vorm
space|Check favourites. The limit is 60 decors.|Проверьте избранное. Лимит — 60 декоров.|Favoriten prüfen. Maximal 60 Dekore.|Sprawdź ulubione. Limit 60 dekorów.|Controleer favorieten. Maximaal 60 decors.|Patikrinkite parankinius. Iki 60 dekorų.|Pārbaudiet favorītus. Līdz 60 dekoriem.|Kontrolli lemmikuid. Kuni 60 dekoori.
blocked|Storage unavailable. Enter these codes manually.|Хранилище недоступно. Укажите эти коды вручную.|Speicher gesperrt. Codes manuell eingeben.|Brak dostępu do pamięci. Wpisz kody ręcznie.|Opslag niet beschikbaar. Voer codes handmatig in.|Saugykla nepasiekiama. Įveskite kodus ranka.|Krātuve nav pieejama. Ievadiet kodus manuāli.|Salvestus puudub. Sisesta koodid käsitsi.
share|Share|Поделиться|Teilen|Udostępnij|Delen|Bendrinti|Kopīgot|Jaga
link|Copy link|Скопировать ссылку|Link kopieren|Kopiuj link|Kopieer link|Kopijuoti nuorodą|Kopēt saiti|Kopeeri link
copied|Link copied|Ссылка скопирована|Link kopiert|Skopiowano link|Link gekopieerd|Nuoroda nukopijuota|Saite nokopēta|Link kopeeritud
manual|Copy the selected link.|Скопируйте выделенную ссылку.|Markierten Link kopieren.|Skopiuj zaznaczony link.|Kopieer de geselecteerde link.|Nukopijuokite nuorodą.|Kopējiet iezīmēto saiti.|Kopeeri valitud link.
only|Only decor codes are shared. Your photo stays private.|В ссылку попадут только коды декоров. Фотография останется у вас.|Nur Dekorcodes werden geteilt. Das Foto bleibt privat.|Link zawiera tylko kody dekorów. Zdjęcie pozostaje prywatne.|Alleen decorcodes worden gedeeld. De foto blijft privé.|Bendrinami tik dekorų kodai. Nuotrauka lieka jums.|Tiek kopīgoti tikai dekoru kodi. Foto paliek pie jums.|Jagatakse vaid dekooride koode. Foto jääb sulle.
image|Download palette|Скачать палитру|Palette herunterladen|Pobierz paletę|Palet downloaden|Atsisiųsti paletę|Lejupielādēt paleti|Laadi palett alla
boards|Create presentation|Создать презентацию|Präsentation erstellen|Utwórz prezentację|Presentatie maken|Kurti pristatymą|Izveidot prezentāciju|Loo esitlus
project|Download project|Скачать проект|Projekt herunterladen|Pobierz projekt|Project downloaden|Atsisiųsti projektą|Lejupielādēt projektu|Laadi projekt alla
openIn|Open the JSON file in Rushil Design Boards.|Откройте скачанный JSON в Rushil Design Boards.|JSON in Rushil Design Boards öffnen.|Otwórz plik JSON w Rushil Design Boards.|Open de JSON in Rushil Design Boards.|Atverkite JSON su Rushil Design Boards.|Atveriet JSON lietotnē Rushil Design Boards.|Ava JSON tööriistas Rushil Design Boards.
close|Close|Закрыть|Schließen|Zamknij|Sluiten|Uždaryti|Aizvērt|Sulge
notice|We compare screen colours only. Lighting, grain and gloss can change the result. Check a physical sample before ordering.|Сравниваем цвет на экране. Освещение, рисунок и блеск влияют на результат. Перед заказом сверьте цвет с физическим образцом.|Wir vergleichen Bildschirmfarben. Licht, Maserung und Glanz beeinflussen das Ergebnis. Vor Bestellung Muster prüfen.|Porównujemy kolory ekranowe. Światło, usłojenie i połysk wpływają na wynik. Przed zakupem sprawdź próbkę.|We vergelijken schermkleuren. Licht, nerf en glans beïnvloeden de uitkomst. Controleer eerst een staal.|Lyginamos ekrano spalvos. Šviesa, raštas ir blizgesys turi įtakos. Prieš užsakydami patikrinkite pavyzdį.|Salīdzinām ekrāna krāsas. Rezultātu ietekmē gaisma, raksts un spīdums. Pirms pasūtīšanas pārbaudiet paraugu.|Võrdleme ekraanivärve. Valgus, muster ja läige mõjutavad tulemust. Kontrolli enne tellimist näidist.
shot|For best results, choose a flat area in diffuse daylight, away from glare and shadows.|Выберите ровно освещённый участок при дневном свете, без бликов и теней.|Gleichmäßig beleuchtete Fläche bei Tageslicht ohne Reflexe und Schatten wählen.|Wybierz równomiernie oświetlony fragment w świetle dziennym bez cienia i odblasków.|Kies een egaal vlak bij daglicht zonder glans of schaduwen.|Rinkitės tolygiai dienos šviesos apšviestą plotą be atspindžių ir šešėlių.|Izvēlieties vienmērīgi apgaismotu vietu dienasgaismā bez atspīdumiem un ēnām.|Vali päevavalguses ühtlane koht, vältides varje ja peegeldusi.
mixed|Several tones here. Try a more uniform patch.|Здесь несколько оттенков. Попробуйте выбрать более ровный участок.|Mehrere Farbtöne. Gleichmäßigere Stelle wählen.|Kilka odcieni. Wybierz bardziej jednolity fragment.|Meerdere tinten. Kies een egaler vlak.|Keli atspalviai. Pasirinkite vientisesnį plotą.|Vairāki toņi. Izvēlieties viendabīgāku vietu.|Mitu tooni. Vali ühtlasem koht.
distant|No close shade in this group. Here are the nearest alternatives.|В этой группе нет близкого оттенка. Показываем ближайшие варианты.|Kein naher Farbton in der Gruppe. Hier sind Alternativen.|Brak bliskiego odcienia w grupie. Oto najbliższe opcje.|Geen nabije tint in deze groep. Dit zijn de beste alternatieven.|Grupėje nėra artimos spalvos. Rodomi artimiausi variantai.|Šajā grupā nav tuva toņa. Redzami tuvākie varianti.|Sarnast tooni pole. Siin on lähimad valikud.
none|No decors. Try a different filter.|Декоров нет. Измените фильтр.|Keine Treffer. Filter ändern.|Brak wyników. Zmień filtr.|Geen resultaten. Wijzig het filter.|Nėra rezultatų. Pakeiskite filtrą.|Nav rezultātu. Mainiet filtru.|Tulemusi pole. Muuda filtrit.
invalid|Try a JPEG, PNG or WebP under 25 MB and 50 MP.|Попробуйте JPEG, PNG или WebP до 25 МБ и 50 Мп.|JPEG, PNG oder WebP bis 25 MB und 50 MP wählen.|Wybierz JPEG, PNG lub WebP do 25 MB i 50 MP.|Kies JPEG, PNG of WebP tot 25 MB en 50 MP.|Pasirinkite JPEG, PNG arba WebP iki 25 MB ir 50 MP.|Izvēlieties JPEG, PNG vai WebP līdz 25 MB un 50 MP.|Vali JPEG, PNG või WebP kuni 25 MB ja 50 MP.
transparent|Choose a non-transparent area.|Выберите непрозрачный участок.|Undurchsichtige Stelle wählen.|Wybierz nieprzezroczysty obszar.|Kies een ondoorzichtig vlak.|Pasirinkite neskaidrią vietą.|Izvēlieties necaurspīdīgu vietu.|Vali läbipaistmatu ala.
bad|This selection link is incomplete.|Ссылка на подборку повреждена.|Link unvollständig.|Niepełny link.|Onvolledige link.|Nuoroda nepilna.|Saite nav pilnīga.|Link on puudulik.
offline|Offline demo. Links and sample requests work after installation on Rushil.eu.|Локальный просмотр. Отправка ссылок и запрос образцов заработают после установки на Rushil.eu.|Lokale Demo. Links und Musteranfragen funktionieren nach Installation auf Rushil.eu.|Wersja lokalna. Linki i próbki działają po wdrożeniu na Rushil.eu.|Lokale demo. Links en aanvragen werken na installatie op Rushil.eu.|Vietinė peržiūra. Nuorodos ir užklausos veiks įdiegus Rushil.eu.|Vietējais skats. Saites un pieprasījumi darbosies pēc ieviešanas Rushil.eu.|Kohalik eelvaade. Lingid ja päringud toimivad pärast paigaldust Rushil.eu.
missing|Preview unavailable|Миниатюра недоступна|Vorschau fehlt|Brak podglądu|Geen voorbeeld|Peržiūra nepasiekiama|Nav priekšskatījuma|Eelvaade puudub`;
for(const line of table.split('\n')){
 const [id,...v]=line.split('|');if(v.length!==8||words.en[id])throw Error(id);
 langs.forEach((l,i)=>words[l][id]=v[i])
}
window.MatchWords=words
})();
