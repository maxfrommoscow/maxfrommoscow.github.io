window.Study=function(L){
const refs=[
 ['VIR VAULT • compact CGS/CGF, p. 5','https://www.rushil.eu/en/products/compact-hpl/'],
 ['Decorative HPL • HGS/VGS, p. 2','https://www.rushil.eu/en/products/decorative-hpl/'],
 ['KLADS • 6 mm','https://www.rushil.eu/en/products/klads/']
];
const t=L('оценка','grade'),cl=L('класс','class'),m=L('масса','mass'),b=L('толщина','thickness');
const tests={
 scratch:[L('Царапины','Scratching'),'EN 438-2 `25',L('Гладкая поверхность. Нельзя напрямую переводить оценку в ньютоны.','Smooth finish. A grade cannot be converted directly into newtons.'),t+' 5',t+' 3',null],
 water:[L('Кипящая вода','Boiling water'),'EN 438-2 `12',L('У VAULT от 5 мм указано изменение массы и толщины. У декоративного HPL — внешний вид без глянца. Это разные показатели.','VAULT ≥5 mm shows mass and thickness change. Decorative HPL gives non-gloss appearance. The metrics differ.'),m+' +0.4%, '+b+' +0.2%',t+' 5'],
 heat:[L('Сухой нагрев','Dry heat'),'EN 438-2 `16',L('Для неглянцевых поверхностей. Температура теста не является допустимой рабочей температурой.','Non-gloss surfaces. The test temperature is not a continuous service temperature.'),'160 °C · '+t+' 5','160 °C · '+t+' 4'],
 stain:[L('Пятна','Stains'),'EN 438-2 `26',L('Вещества группы 3 для HPL. Проверьте перечень реагентов до применения.','Group 3 agents for HPL. Check the reagent list before specifying.'),t+' 5',t+' 4',null],
 light:[L('Свет и погода','Light & weather'),'EN 438-2 `29',L('Для KLADS указано искусственное старение. Время в камере не равно сроку службы.','Artificial weathering for KLADS. Chamber hours do not predict service life.'),null,null,L('3 000 ч, контраст 4–5, вид 5','3,000 h, contrast 4–5, appearance 5')],
 wear:[L('Истирание','Abrasion'),'EN 438-2 `10',L('Значения указаны в оборотах.','Values in revolutions.'),'450 rev','> 400 rev',null]
};
// Prompt | correct | distractors | explanation. Option order is shuffled in the UI.
const common=[
 L('Какой тип по EN 438-3 рассчитан на постформинг?|HGP|HGS|CGS|Буква P означает Postforming.','Which EN 438-3 grade is intended for postforming?|HGP|HGS|CGS|P stands for postforming.'),
 L('Что означает HGS?|Горизонтальный, общего назначения, стандартный|Для наружных стен|Только вертикальный|H — horizontal, G — general purpose, S — standard.','What does HGS mean?|Horizontal, general purpose, standard|Exterior wall only|Vertical only|H is horizontal, G is general purpose and S is standard.'),
 L('Что сравнить перед утверждением цвета?|Реальные образцы при проектном свете|Только HEX|Только название|На восприятие влияют свет, блеск и рельеф.','How should you sign off a colour?|Compare samples under project lighting|HEX alone|Name alone|Lighting, gloss and texture change appearance.'),
 L('Какова площадь листа 3050 × 1300 мм?|3,965 м²|39,65 м²|3,05 м²|Перемножьте 3,05 и 1,30 м.','Area of a 3050 × 1300 mm sheet?|3.965 m²|39.65 m²|3.05 m²|Multiply 3.05 by 1.30 m.'),
 L('В детали ушло 12 м² из 16 м². Какой выход?|75 %|25 %|80 %|Выход равен 12 / 16.','12 m² of parts from 16 m² stock. What yield?|75%|25%|80%|Yield is 12 divided by 16.'),
 L('Что проверить для душевой перегородки?|Допуск материала и узлов для влажных зон|Лишь цвет|Только цену|Проверьте назначение, крепления и условия эксплуатации системы.','What should you verify for a shower partition?|Wet-area suitability of material and details|Colour only|Just the price|Check intended use, fixings and system conditions.')
];
const roles={
 architecture:[L('Архитектор','Architect'),[
 L('Какой тест KLADS описывает воздействие погоды?|Искусственное старение|Кипячение|Истирание|См. EN 438-2 `29 и документ KLADS.','Which KLADS test addresses weather exposure?|Artificial weathering|Boiling water|Abrasion|See EN 438-2 `29 and the KLADS sheet.'),
 L('Два декора одинаковы на экране. Что с фактурой?|Нужны образцы|Она идентична|Она всегда матовая|Снимок не описывает рельеф и блеск.','Two digital swatches look alike. What about texture?|Check samples|Identical|Always matt|A screen image cannot define gloss or texture.'),
 L('Ширина 3008 мм. Два равных поля и шов 8 мм. Ширина поля?|1500 мм|1504 мм|1492 мм|(3008 − 8) / 2.','Width 3008 mm, two equal bays and one 8 mm joint. Bay width?|1500 mm|1504 mm|1492 mm|(3008 − 8) / 2.'),
 L('Что фиксирует спецификация отделки?|Артикул, поверхность, тип и толщина|Только имя коллекции|Фото экрана|По коду декора одному нельзя заказать точное исполнение.','What belongs in a finish specification?|Code, finish, grade and thickness|Collection name only|Screenshot|A decor code alone does not specify the build.')
 ]],
 furniture:[L('Мебельщик','Furniture maker'),[
 L('Поместятся две детали по 600 мм рядом по ширине 1200 мм при пропиле 4 мм?|Нет, нужно 1204 мм|Да, ровно|Нет, нужно 1212 мм|Один разделительный рез занимает 4 мм.','Two 600 mm parts across 1200 mm with a 4 mm kerf. Do they fit?|No, need 1204 mm|Yes, exactly|No, need 1212 mm|One separating cut uses 4 mm.'),
 L('У фасадов задана вертикальная текстура. Что делать при раскрое?|Запретить поворот на 90°|Всегда поворачивать|Игнорировать направление|Зафиксируйте направление относительно листа.','Doors need vertical grain. How to nest?|Lock 90° rotation|Always rotate|Ignore grain|Fix the required direction relative to the sheet.'),
 L('Корпус 600 мм, две боковины по 12 мм. Полка между ними без зазоров?|576 мм|588 мм|600 мм|Вычтите обе толщины.','600 mm unit, two 12 mm sides. Shelf width without clearance?|576 mm|588 mm|600 mm|Subtract both sides.'),
 L('Три столешницы 2 × 0,6 м. Чистая площадь?|3,6 м²|1,2 м²|6 м²|3 × 2 × 0,6.','Three 2 × 0.6 m worktops. Net area?|3.6 m²|1.2 m²|6 m²|3 × 2 × 0.6.')
 ]],
 procurement:[L('Закупщик','Buyer'),[
 L('Доставка 900 € на 300 м². Надбавка за м²?|3 €|30 €|0,3 €|900 / 300.','€900 freight over 300 m². Freight per m²?|€3|€30|€0.30|900 / 300.'),
 L('20 листов по 50 кг, тара 35 кг. Брутто?|1035 кг|1000 кг|965 кг|Брутто включает тару.','20 sheets of 50 kg plus 35 kg packaging. Gross mass?|1035 kg|1000 kg|965 kg|Gross mass includes packaging.'),
 L('Что сравнивать в двух предложениях?|Одинаковую спецификацию и базис доставки|Цену листа любого формата|Число страниц прайса|Проверьте формат, толщину, отделку и состав расходов.','How to compare quotes?|Same spec and delivery basis|Price per arbitrary sheet|Price list length|Check size, thickness, finish and included costs.'),
 L('Купили 100 м² за 1800 €. Получили 80 м² деталей. Цена м² деталей?|22,50 €|18 €|14,40 €|Разделите затраты на выход.','€1800 stock for 100 m², yielding 80 m² of parts. Cost per net m²?|€22.50|€18|€14.40|Divide cost by usable output.')
 ]],
 technology:[L('Технолог','Technologist'),[
 L('Метод EN 438-2 `25 относится к чему?|Царапинам|Сухому нагреву|Истиранию|Проверяется стойкость к царапинам.','What does EN 438-2 `25 cover?|Scratching|Dry heat|Abrasion|It assesses scratch resistance.'),
 L('Можно напрямую сравнить 1,5 Н и оценку 3?|Нет, нужны сопоставимые методы|Да, 3 вдвое выше|Да, это проценты|Различаются единицы и методики.','Can you compare 1.5 N directly to grade 3?|No, methods must match|Yes, 3 is twice as high|Yes, both are percentages|The units and methods differ.'),
 L('Что значит 160 °C в испытании сухим нагревом?|Условие теста|Постоянная рабочая температура|Температура монтажа|Смотрите условия теста и ограничения применения.','What does 160 °C mean in a dry heat test?|A test condition|Continuous use temperature|Installation temperature|Check test conditions and service limits.'),
 L('Масса 1 м² толщиной 10 мм при 1400 кг/м³?|14 кг|140 кг|1,4 кг|1 × 0,01 × 1400.','Mass of 1 m² at 10 mm and 1400 kg/m³?|14 kg|140 kg|1.4 kg|1 × 0.01 × 1400.')
 ]]
};
return {roles,common,refs,tests}
};

