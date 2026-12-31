const $=id=>document.getElementById(id);

// ===== LOCALE =====
// Units per 1 CHF, approximate mid-December 2026 rates.
const RATE={CHF:1,EUR:1.08,USD:1.18,GBP:0.92,CNY:7.97}; // CNY: from CNY/CHF 0.1255 (28 Nov 2026)
const SYM={CHF:"CHF ",EUR:"€",USD:"$",GBP:"£",CNY:"¥"};
const COUNTRIES={CH:"CHF",DE:"EUR",AT:"EUR",FR:"EUR",IT:"EUR",FI:"EUR",UK:"GBP",US:"USD",CN:"CNY"};
const T={
en:{name:"English",deliverTo:"Deliver to",currency:"Currency",language:"Language",eyebrow:"Curated petite markdowns",lede:"Seventy per cent off or more · under 110 · sizes XXS to S",pieces:"Pieces",brandsStat:"Brands",avgOff:"Avg. off",from:"From",tabDeals:"Deals",tabBrands:"Brand directory",search:"Search coats, silk, black tie…",filters:"Filters",allStyles:"All styles",all:"All",size:"Size",category:"Category",wash:"Wash method",brand:"Brand",region:"Region",shopCur:"Shop currency",sort:"Sort",sDisc:"Biggest discount",sAsc:"Price: low to high",sDesc:"Price: high to low",sBrand:"Brand A–Z",near:"Include near-misses (60–69%)",clear:"Clear all",allPieces:"All pieces",piece:"piece",piecesN:"pieces",empty:"Nothing matches just now — try loosening a filter.",save:"Save",fabric:"Fabric",care:"Care",shopAt:"Shop at",nearTag:"Near-miss",approx:"approx.",charged:"charged as",
footDeals:"Sizes show the retailer's own labels (PS = petite small; 2P/4P/6P = US petite 2/4/6; UK 4–8 ≈ XXS–S). Material and wash method come from each retailer's listing; \"See label\" means the retailer doesn't state it; \"See product page\" means we read the piece from the shop's size-filtered sale list and haven't copied those details yet. Prices checked 15–16 December 2026; the 70% and under-110 rules apply in the shop's own currency (for shops pricing in RMB or HKD, under the equivalent of CHF 110, about ¥877).",
rates:"Converted prices use approximate mid-December 2026 rates (1 CHF ≈ 1.08 EUR ≈ 1.18 USD ≈ 0.92 GBP); you pay in the shop's currency.",
searchBrands:"Search brands…",dirTitle:"Brand directory",petiteOnly:"Petite line only",checkedOnly:"Terms checked only",brandsN:"brands",
dirLede:"Women's fashion brands by region, from luxury houses to high street. Delivery and return terms are shown for {c}, as each brand or retailer publishes them; check at checkout, as terms change.",
footDir:"Terms checked against each brand's own pages on 16 December 2026; \"Not confirmed\" fields could not be verified. \"Not checked\" means we haven't confirmed it yet. \"Petite\" marks brands with a dedicated petite line. Retailer terms are quoted in English.",
shipping:"Shipping",freeOver:"Free over",duties:"Duties",returns:"Returns",notChecked:"Delivery and return terms to {c} not checked yet — see the brand's site.",visit:"Visit site",terms:"Terms source",petite:"Petite",
tiers:{all:"All tiers",lux:"Luxury",pre:"Premium",high:"High street",ret:"Retailer"},
regions:{all:"All regions",nordic:"Scandinavia & Nordics",south:"Southern Europe",west:"Western Europe",east:"Eastern Europe",us:"United States",ca:"Canada",jp:"Japan",cn:"China"},
countries:{CH:"Switzerland",DE:"Germany",AT:"Austria",FR:"France",IT:"Italy",FI:"Finland",UK:"United Kingdom",US:"United States",SE:"Sweden",DK:"Denmark",NO:"Norway",ES:"Spain",PT:"Portugal",NL:"Netherlands",PL:"Poland",HU:"Hungary",UA:"Ukraine",CA:"Canada",JP:"Japan",CN:"China"},
styles:{"Casual":"Casual","Smart Casual":"Smart Casual","Workwear":"Workwear","Formal":"Formal","Occasionwear":"Occasionwear","Black Tie":"Black Tie"},
cats:{Dresses:"Dresses",Jumpsuits:"Jumpsuits",Knitwear:"Knitwear",Outerwear:"Outerwear",Skirts:"Skirts",Tops:"Tops",Trousers:"Trousers"},
washes:{"Machine wash":"Machine wash","Hand wash":"Hand wash","Dry clean":"Dry clean","See label":"See label"}},

de:{name:"Deutsch",deliverTo:"Lieferland",currency:"Währung",language:"Sprache",eyebrow:"Ausgewählte Petite-Reduzierungen",lede:"Mindestens 70 % reduziert · unter 110 · Grössen XXS bis S",pieces:"Teile",brandsStat:"Marken",avgOff:"Ø Rabatt",from:"Ab",tabDeals:"Angebote",tabBrands:"Markenverzeichnis",search:"Mäntel, Seide, Black Tie suchen…",filters:"Filter",allStyles:"Alle Stile",all:"Alle",size:"Grösse",category:"Kategorie",wash:"Pflege",brand:"Marke",region:"Region",shopCur:"Shop-Währung",sort:"Sortieren",sDisc:"Höchster Rabatt",sAsc:"Preis aufsteigend",sDesc:"Preis absteigend",sBrand:"Marke A–Z",near:"Knapp verpasst einbeziehen (60–69 %)",clear:"Alle löschen",allPieces:"Alle Teile",piece:"Teil",piecesN:"Teile",empty:"Gerade passt nichts – lockern Sie einen Filter.",save:"Sie sparen",fabric:"Material",care:"Pflege",shopAt:"Kaufen bei",nearTag:"Knapp verpasst",approx:"ca.",charged:"berechnet als",
footDeals:"Grössen nach Angabe des Händlers (PS = Petite S; 2P/4P/6P = US Petite 2/4/6; UK 4–8 ≈ XXS–S). Material und Pflege laut Händler; „See label“ heisst: nicht angegeben. Preise geprüft am 15.–16. Dezember 2026; die 70-%- und Unter-110-Regel gilt in der Shop-Währung.",
rates:"Umrechnung zu ungefähren Kursen von Mitte Dezember 2026 (1 CHF ≈ 1,08 EUR ≈ 1,18 USD ≈ 0,92 GBP); bezahlt wird in der Shop-Währung.",
searchBrands:"Marken suchen…",dirTitle:"Markenverzeichnis",petiteOnly:"Nur Petite-Linien",checkedOnly:"Nur geprüfte Bedingungen",brandsN:"Marken",
dirLede:"Damenmodemarken nach Region, von Luxushäusern bis zur Highstreet. Liefer- und Rückgabebedingungen für {c}, wie von Marke oder Händler veröffentlicht; bitte an der Kasse prüfen.",
footDir:"Bedingungen geprüft am 15.–16. Dezember 2026. „Nicht geprüft“ heisst: noch nicht bestätigt. „Petite“ markiert Marken mit eigener Petite-Linie. Händlerbedingungen sind auf Englisch zitiert.",
shipping:"Versand",freeOver:"Gratis ab",duties:"Zoll",returns:"Rückgabe",notChecked:"Liefer- und Rückgabebedingungen für {c} noch nicht geprüft – siehe Website der Marke.",visit:"Zur Website",terms:"Quelle",petite:"Petite",
tiers:{all:"Alle Stufen",lux:"Luxus",pre:"Premium",high:"Highstreet",ret:"Händler"},
regions:{all:"Alle Regionen",nordic:"Skandinavien & Nordics",south:"Südeuropa",west:"Westeuropa",east:"Osteuropa",us:"USA",ca:"Kanada",jp:"Japan",cn:"China"},
countries:{CH:"Schweiz",DE:"Deutschland",AT:"Österreich",FR:"Frankreich",IT:"Italien",FI:"Finnland",UK:"Vereinigtes Königreich",US:"USA",SE:"Schweden",DK:"Dänemark",NO:"Norwegen",ES:"Spanien",PT:"Portugal",NL:"Niederlande",PL:"Polen",HU:"Ungarn",UA:"Ukraine",CA:"Kanada",JP:"Japan",CN:"China"},
styles:{"Casual":"Casual","Smart Casual":"Smart Casual","Workwear":"Business","Formal":"Formell","Occasionwear":"Anlass","Black Tie":"Black Tie"},
cats:{Dresses:"Kleider",Jumpsuits:"Jumpsuits",Knitwear:"Strick",Outerwear:"Jacken & Mäntel",Skirts:"Röcke",Tops:"Oberteile",Trousers:"Hosen"},
washes:{"Machine wash":"Maschinenwäsche","Hand wash":"Handwäsche","Dry clean":"Chemische Reinigung","See label":"Siehe Etikett"}},

fr:{name:"Français",deliverTo:"Livrer en",currency:"Devise",language:"Langue",eyebrow:"Petites tailles soldées, triées",lede:"Au moins 70 % de remise · moins de 110 · tailles XXS à S",pieces:"Pièces",brandsStat:"Marques",avgOff:"Remise moy.",from:"Dès",tabDeals:"Bonnes affaires",tabBrands:"Annuaire des marques",search:"Manteaux, soie, black tie…",filters:"Filtres",allStyles:"Tous les styles",all:"Tout",size:"Taille",category:"Catégorie",wash:"Entretien",brand:"Marque",region:"Région",shopCur:"Devise du site",sort:"Trier",sDisc:"Plus forte remise",sAsc:"Prix croissant",sDesc:"Prix décroissant",sBrand:"Marque A–Z",near:"Inclure les presque (60–69 %)",clear:"Tout effacer",allPieces:"Toutes les pièces",piece:"pièce",piecesN:"pièces",empty:"Rien pour l'instant — assouplissez un filtre.",save:"Économie",fabric:"Matière",care:"Entretien",shopAt:"Acheter chez",nearTag:"Presque",approx:"env.",charged:"facturé",
footDeals:"Tailles selon l'étiquette du site (PS = petite S ; 2P/4P/6P = US petite 2/4/6 ; UK 4–8 ≈ XXS–S). Matière et entretien selon le site ; « See label » = non indiqué. Prix vérifiés les 15–16 décembre 2026 ; les règles 70 % et moins de 110 s'appliquent dans la devise du site.",
rates:"Conversion aux taux approximatifs de mi-décembre 2026 (1 CHF ≈ 1,08 EUR ≈ 1,18 USD ≈ 0,92 GBP) ; le paiement se fait dans la devise du site.",
searchBrands:"Chercher une marque…",dirTitle:"Annuaire des marques",petiteOnly:"Lignes petite seulement",checkedOnly:"Conditions vérifiées seulement",brandsN:"marques",
dirLede:"Marques de mode féminine par région, du luxe au prêt-à-porter grand public. Conditions de livraison et de retour pour {c}, telles que publiées ; vérifiez au paiement.",
footDir:"Conditions vérifiées les 15–16 décembre 2026. « Non vérifié » = pas encore confirmé. « Petite » = ligne petite dédiée. Les conditions des sites sont citées en anglais.",
shipping:"Livraison",freeOver:"Offerte dès",duties:"Droits",returns:"Retours",notChecked:"Conditions pour {c} pas encore vérifiées — voir le site de la marque.",visit:"Voir le site",terms:"Source",petite:"Petite",
tiers:{all:"Tous niveaux",lux:"Luxe",pre:"Premium",high:"Grand public",ret:"Revendeur"},
regions:{all:"Toutes les régions",nordic:"Scandinavie & pays nordiques",south:"Europe du Sud",west:"Europe de l'Ouest",east:"Europe de l'Est",us:"États-Unis",ca:"Canada",jp:"Japon",cn:"Chine"},
countries:{CH:"Suisse",DE:"Allemagne",AT:"Autriche",FR:"France",IT:"Italie",FI:"Finlande",UK:"Royaume-Uni",US:"États-Unis",SE:"Suède",DK:"Danemark",NO:"Norvège",ES:"Espagne",PT:"Portugal",NL:"Pays-Bas",PL:"Pologne",HU:"Hongrie",UA:"Ukraine",CA:"Canada",JP:"Japon",CN:"Chine"},
styles:{"Casual":"Décontracté","Smart Casual":"Chic décontracté","Workwear":"Bureau","Formal":"Habillé","Occasionwear":"Cérémonie","Black Tie":"Black Tie"},
cats:{Dresses:"Robes",Jumpsuits:"Combinaisons",Knitwear:"Maille",Outerwear:"Manteaux & vestes",Skirts:"Jupes",Tops:"Hauts",Trousers:"Pantalons"},
washes:{"Machine wash":"Lavable en machine","Hand wash":"Lavage à la main","Dry clean":"Nettoyage à sec","See label":"Voir l'étiquette"}},

it:{name:"Italiano",deliverTo:"Consegna in",currency:"Valuta",language:"Lingua",eyebrow:"Saldi petite selezionati",lede:"Almeno 70% di sconto · sotto 110 · taglie XXS–S",pieces:"Capi",brandsStat:"Marchi",avgOff:"Sconto medio",from:"Da",tabDeals:"Offerte",tabBrands:"Elenco marchi",search:"Cerca cappotti, seta, black tie…",filters:"Filtri",allStyles:"Tutti gli stili",all:"Tutti",size:"Taglia",category:"Categoria",wash:"Lavaggio",brand:"Marchio",region:"Regione",shopCur:"Valuta del negozio",sort:"Ordina",sDisc:"Sconto maggiore",sAsc:"Prezzo crescente",sDesc:"Prezzo decrescente",sBrand:"Marchio A–Z",near:"Includi quasi (60–69%)",clear:"Azzera",allPieces:"Tutti i capi",piece:"capo",piecesN:"capi",empty:"Nessun risultato — allenta un filtro.",save:"Risparmi",fabric:"Tessuto",care:"Cura",shopAt:"Acquista da",nearTag:"Quasi",approx:"ca.",charged:"addebitato",
footDeals:"Taglie secondo l'etichetta del negozio (PS = petite S; 2P/4P/6P = US petite 2/4/6; UK 4–8 ≈ XXS–S). Tessuto e lavaggio dal negozio; \"See label\" = non indicato. Prezzi verificati il 15–16 dicembre 2026; le regole 70% e sotto 110 valgono nella valuta del negozio.",
rates:"Conversione a tassi approssimativi di metà dicembre 2026 (1 CHF ≈ 1,08 EUR ≈ 1,18 USD ≈ 0,92 GBP); si paga nella valuta del negozio.",
searchBrands:"Cerca marchi…",dirTitle:"Elenco marchi",petiteOnly:"Solo linee petite",checkedOnly:"Solo condizioni verificate",brandsN:"marchi",
dirLede:"Marchi di moda donna per regione, dal lusso al fast fashion. Condizioni di consegna e reso per {c}, come pubblicate; verificale al checkout.",
footDir:"Condizioni verificate il 15–16 dicembre 2026. \"Non verificato\" = non ancora confermato. \"Petite\" = linea petite dedicata. Le condizioni dei negozi sono citate in inglese.",
shipping:"Spedizione",freeOver:"Gratis da",duties:"Dazi",returns:"Resi",notChecked:"Condizioni per {c} non ancora verificate — vedi il sito del marchio.",visit:"Vai al sito",terms:"Fonte",petite:"Petite",
tiers:{all:"Tutti i livelli",lux:"Lusso",pre:"Premium",high:"Grande distribuzione",ret:"Rivenditore"},
regions:{all:"Tutte le regioni",nordic:"Scandinavia e Paesi nordici",south:"Europa meridionale",west:"Europa occidentale",east:"Europa orientale",us:"Stati Uniti",ca:"Canada",jp:"Giappone",cn:"Cina"},
countries:{CH:"Svizzera",DE:"Germania",AT:"Austria",FR:"Francia",IT:"Italia",FI:"Finlandia",UK:"Regno Unito",US:"Stati Uniti",SE:"Svezia",DK:"Danimarca",NO:"Norvegia",ES:"Spagna",PT:"Portogallo",NL:"Paesi Bassi",PL:"Polonia",HU:"Ungheria",UA:"Ucraina",CA:"Canada",JP:"Giappone",CN:"Cina"},
styles:{"Casual":"Casual","Smart Casual":"Smart casual","Workwear":"Ufficio","Formal":"Formale","Occasionwear":"Cerimonia","Black Tie":"Black tie"},
cats:{Dresses:"Abiti",Jumpsuits:"Tute",Knitwear:"Maglieria",Outerwear:"Capispalla",Skirts:"Gonne",Tops:"Top",Trousers:"Pantaloni"},
washes:{"Machine wash":"Lavatrice","Hand wash":"Lavaggio a mano","Dry clean":"Lavaggio a secco","See label":"Vedi etichetta"}},

zh:{name:"中文",deliverTo:"配送至",currency:"货币",language:"语言",eyebrow:"精选小码折扣",lede:"三折及以下 · 低于 110 · 尺码 XXS 至 S",pieces:"件商品",brandsStat:"品牌",avgOff:"平均折扣",from:"最低",tabDeals:"折扣好物",tabBrands:"品牌名录",search:"搜索大衣、真丝、礼服…",filters:"筛选",allStyles:"全部风格",all:"全部",size:"尺码",category:"类别",wash:"洗涤方式",brand:"品牌",region:"地区",shopCur:"店铺货币",sort:"排序",sDisc:"折扣最大",sAsc:"价格从低到高",sDesc:"价格从高到低",sBrand:"品牌 A–Z",near:"包含接近的折扣（60–69%）",clear:"全部清除",allPieces:"全部商品",piece:"件",piecesN:"件",empty:"暂无匹配——请放宽筛选条件。",save:"节省",fabric:"面料",care:"护理",shopAt:"前往购买：",nearTag:"接近",approx:"约",charged:"按原币结算",
footDeals:"尺码为零售商标注（PS = 小码 S；2P/4P/6P = 美国小码 2/4/6；UK 4–8 ≈ XXS–S）。面料与洗涤信息来自零售商；“See label”表示未注明。价格于 2026 年 12 月 15–16 日核对；70% 折扣和低于 110 的规则按店铺原币计算。",
rates:"换算采用 2026 年 12 月中旬的近似汇率（1 CHF ≈ 1.08 EUR ≈ 1.18 USD ≈ 0.92 GBP）；实际按店铺货币付款。",
searchBrands:"搜索品牌…",dirTitle:"品牌名录",petiteOnly:"仅显示有小码系列的品牌",checkedOnly:"仅显示已核实条款",brandsN:"个品牌",
dirLede:"按地区列出的女装品牌，从奢侈品牌到大众品牌。以下为配送至{c}的运费与退货条款，以品牌或零售商公布为准；结账时请再次确认。",
footDir:"条款于 2026 年 12 月 15–16 日核对。“Not checked”表示尚未核实。“小码”标记有专门小码系列的品牌。零售商条款保留英文原文。",
shipping:"运费",freeOver:"包邮门槛",duties:"关税",returns:"退货",notChecked:"配送至{c}的条款尚未核实——请查看品牌官网。",visit:"访问官网",terms:"条款来源",petite:"小码",
tiers:{all:"全部档次",lux:"奢侈",pre:"轻奢",high:"大众",ret:"零售平台"},
regions:{all:"全部地区",nordic:"斯堪的纳维亚与北欧",south:"南欧",west:"西欧",east:"东欧",us:"美国",ca:"加拿大",jp:"日本",cn:"中国"},
countries:{CH:"瑞士",DE:"德国",AT:"奥地利",FR:"法国",IT:"意大利",FI:"芬兰",UK:"英国",US:"美国",SE:"瑞典",DK:"丹麦",NO:"挪威",ES:"西班牙",PT:"葡萄牙",NL:"荷兰",PL:"波兰",HU:"匈牙利",UA:"乌克兰",CA:"加拿大",JP:"日本",CN:"中国"},
styles:{"Casual":"休闲","Smart Casual":"精致休闲","Workwear":"通勤","Formal":"正式","Occasionwear":"宴会","Black Tie":"晚礼服"},
cats:{Dresses:"连衣裙",Jumpsuits:"连体裤",Knitwear:"针织",Outerwear:"外套",Skirts:"半身裙",Tops:"上衣",Trousers:"裤装"},
washes:{"Machine wash":"可机洗","Hand wash":"手洗","Dry clean":"干洗","See label":"见标签"}}
};

const T2={
en:{regularCut:"Regular cut",petiteCut:"Petite",inclRegular:"Include regular-cut XXS–S",liveTitle:"Live searches",liveNote:"Opens each shop's own sale view, filtered to small sizes — always current. Sort there by discount or price."},
de:{regularCut:"Normale Passform",petiteCut:"Petite",inclRegular:"Normale Passform XXS–S einbeziehen",liveTitle:"Live-Suchen",liveNote:"Öffnet die Sale-Ansicht des Shops, gefiltert auf kleine Grössen – immer aktuell. Dort nach Rabatt oder Preis sortieren."},
fr:{regularCut:"Coupe standard",petiteCut:"Petite",inclRegular:"Inclure la coupe standard XXS–S",liveTitle:"Recherches en direct",liveNote:"Ouvre les soldes de chaque site, filtrés sur les petites tailles — toujours à jour. Triez-y par remise ou prix."},
it:{regularCut:"Vestibilità standard",petiteCut:"Petite",inclRegular:"Includi vestibilità standard XXS–S",liveTitle:"Ricerche live",liveNote:"Apre i saldi di ogni negozio, filtrati sulle taglie piccole — sempre aggiornati. Ordina lì per sconto o prezzo."},
zh:{regularCut:"常规版型",petiteCut:"小码",inclRegular:"包含常规版型 XXS–S",liveTitle:"实时搜索",liveNote:"直接打开各店铺的折扣页面，已筛选小尺码——始终为最新。可在页面内按折扣或价格排序。"}};
Object.keys(T2).forEach(l=>Object.assign(T[l],T2[l]));
const LIVE=[
 {n:"YOOX",d:"Designer outlet · XXS, XS, S",u:"https://www.yoox.com/ch/women/shoponline/clothing_mc?size%5B0%5D=International%20%3E%201&size%5B1%5D=International%20%3E%202&size%5B2%5D=International%20%3E%203"},
 {n:"Nordstrom Rack",d:"Petite clearance · US only, needs a forwarder",u:"https://www.nordstromrack.com/shop/Women/Clothing/Petite"},
 {n:"Banana Republic Factory",d:"50–70% off + extra 25% (stacked) · check delivery",u:"https://bananarepublicfactory.gapfactory.com/"},
 {n:"Oh Polly",d:"Sale · UK 4–8",u:"https://www.ohpolly.com/collections/sale"},
 {n:"Good American",d:"Sale",u:"https://www.goodamerican.com/collections/sale"},
 {n:"Petite Studio",d:"Petite sale",u:"https://www.petitestudionyc.com/collections/sale"}];

const T3={
en:{heroTitle:"{n} pieces at <em>seventy per cent off</em> or more, under 110, in XXS to S",lede:"Hand-checked markdowns from petite and small-size ranges, live searches across the biggest outlets, and a directory of brands with their delivery and return terms."},
de:{heroTitle:"{n} Teile mit <em>siebzig Prozent Rabatt</em> oder mehr, unter 110, in XXS bis S",lede:"Von Hand geprüfte Reduzierungen aus Petite- und kleinen Grössen, Live-Suchen bei den grössten Outlets und ein Markenverzeichnis mit Liefer- und Rückgabebedingungen."},
fr:{heroTitle:"{n} pièces à <em>moins soixante-dix pour cent</em> ou plus, sous 110, du XXS au S",lede:"Des démarques vérifiées à la main en tailles petite et petites tailles, des recherches en direct chez les grands outlets et un annuaire des marques avec leurs conditions de livraison et de retour."},
it:{heroTitle:"{n} capi con <em>il settanta per cento</em> di sconto o più, sotto 110, dalla XXS alla S",lede:"Ribassi verificati a mano in taglie petite e piccole, ricerche live nei maggiori outlet e un elenco di marchi con condizioni di consegna e reso."},
zh:{heroTitle:"{n} 件<em>三折及以下</em>的好物，低于 110，尺码 XXS 至 S",lede:"人工核实的小码与小尺码折扣，覆盖大型折扣店的实时搜索，以及附带配送与退货条款的品牌名录。"}};
Object.keys(T3).forEach(l=>Object.assign(T[l],T3[l]));

const T4={
en:{brandsWorld:"Brands worldwide",regions:{au:"Australia & New Zealand",kr:"South Korea",sea:"Southeast Asia",in:"India",latam:"Latin America",mea:"Middle East & Africa"}},
de:{brandsWorld:"Marken weltweit",regions:{au:"Australien & Neuseeland",kr:"Südkorea",sea:"Südostasien",in:"Indien",latam:"Lateinamerika",mea:"Naher Osten & Afrika"}},
fr:{brandsWorld:"Marques dans le monde",regions:{au:"Australie & Nouvelle-Zélande",kr:"Corée du Sud",sea:"Asie du Sud-Est",in:"Inde",latam:"Amérique latine",mea:"Moyen-Orient & Afrique"}},
it:{brandsWorld:"Marchi nel mondo",regions:{au:"Australia e Nuova Zelanda",kr:"Corea del Sud",sea:"Sud-est asiatico",in:"India",latam:"America Latina",mea:"Medio Oriente e Africa"}},
zh:{brandsWorld:"全球品牌",regions:{au:"澳大利亚与新西兰",kr:"韩国",sea:"东南亚",in:"印度",latam:"拉丁美洲",mea:"中东与非洲"}}};
T.en.qualityH='Quality tier';T.en.tagline='Small sizes, big markdowns, small prices: everything under 110, in GBP, EUR, CHF or USD.';T.de.qualityH='Qualitätsstufe';T.de.tagline='Kleine Grössen, grosse Rabatte, kleine Preise: alles unter 110, in GBP, EUR, CHF oder USD.';T.fr.qualityH='Niveau de qualité';T.fr.tagline='Petites tailles, grandes démarques, petits prix : tout à moins de 110, en GBP, EUR, CHF ou USD.';T.it.qualityH='Livello di qualità';T.it.tagline='Taglie piccole, grandi ribassi, prezzi piccoli: tutto sotto 110, in GBP, EUR, CHF o USD.';T.zh.qualityH='品质等级';T.zh.tagline='小尺码，大折扣，小价格：全部低于 110 英镑、欧元、瑞郎或美元。';T.en.tgP='XX-/X-/Small';T.en.tg7='70% plus off';T.en.tg11='Everything under 110 in local currency';T.de.tgP='XX-/X-/Small';T.de.tg7='70 % und mehr Rabatt';T.de.tg11='Alles unter 110 in Landeswährung';T.fr.tgP='XX-/X-/Small';T.fr.tg7='70 % de remise et plus';T.fr.tg11='Tout à moins de 110 en monnaie locale';T.it.tgP='XX-/X-/Small';T.it.tg7='Sconto del 70% e oltre';T.it.tg11='Tutto sotto 110 in valuta locale';T.zh.tgP='XXS / XS / S 码';T.zh.tg7='减价 70% 以上';T.zh.tg11='全部低于 110（当地货币）';
T.en.checked='Checked';T.de.checked='Geprüft';T.fr.checked='Vérifié';T.it.checked='Verificato';T.zh.checked='核实日期';
Object.keys(T4).forEach(l=>{T[l].brandsWorld=T4[l].brandsWorld;Object.assign(T[l].regions,T4[l].regions);});
Object.assign(T.en.countries,CN2);
T.zh.countries=Object.assign({AU:"澳大利亚",NZ:"新西兰",KR:"韩国",SG:"新加坡",TH:"泰国",ID:"印度尼西亚",PH:"菲律宾",MY:"马来西亚",IN:"印度",BR:"巴西",CO:"哥伦比亚",MX:"墨西哥",AR:"阿根廷",PE:"秘鲁",LB:"黎巴嫩",NG:"尼日利亚",ZA:"南非",IL:"以色列",TR:"土耳其",AE:"阿联酋",BE:"比利时",IE:"爱尔兰",HK:"香港",TW:"台湾",GR:"希腊",RO:"罗马尼亚",EE:"爱沙尼亚"},T.zh.countries);
const PANEL={"Casual":"var(--t1)","Smart Casual":"var(--t3)","Workwear":"var(--t4)","Formal":"var(--t2)","Occasionwear":"var(--t3)","Black Tie":"var(--t1)"};
const hashN=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const FLATS={
Dresses:'<path d="M47 34 Q60 39 73 34 L80 58 Q88 100 96 140 Q60 147 24 140 Q32 100 40 58 Z"/><path d="M48 35 L50 10 M72 35 L70 10" fill="none"/><path class="d" d="M42 56 Q60 63 78 56"/><path class="d" d="M60 60 V143" opacity=".5"/>',
Outerwear:'<path d="M24 30 L12 118 L22 120 L31 62 Z M96 30 L108 118 L98 120 L89 62 Z"/><path d="M40 14 L80 14 L96 30 L100 140 L20 140 L24 30 Z"/><path d="M48 14 L60 52 L72 14 M48 14 L40 34 L53 41 M72 14 L80 34 L67 41" fill="none"/><path d="M63 52 V140" fill="none"/><circle cx="53" cy="64" r="1.8"/><circle cx="70" cy="64" r="1.8"/><circle cx="53" cy="84" r="1.8"/><circle cx="70" cy="84" r="1.8"/><path class="d" d="M24 76 H96"/><path d="M30 100 h15 M75 100 h15" fill="none"/>',
Trousers:'<path d="M34 14 H86 L96 142 H66 L60 62 L54 142 H24 Z"/><path d="M34 22 H86" fill="none"/><path class="d" d="M60 22 V50"/><path d="M46 22 L44 52 M74 22 L76 52" fill="none" opacity=".6"/><path d="M37 22 Q42 34 35 42 M83 22 Q78 34 85 42" fill="none"/>',
Tops:'<path d="M38 18 L82 18 L104 44 L96 53 L86 43 L86 132 L34 132 L34 43 L24 53 L16 44 Z"/><path d="M48 18 L60 31 L72 18 M48 18 L51 9 H69 L72 18" fill="none"/><path d="M60 31 V132" fill="none"/><circle cx="64" cy="46" r="1.6"/><circle cx="64" cy="64" r="1.6"/><circle cx="64" cy="82" r="1.6"/><circle cx="64" cy="100" r="1.6"/><circle cx="64" cy="118" r="1.6"/>',
Knitwear:'<path d="M40 16 L80 16 L104 40 L108 118 L96 120 L88 54 L88 128 L32 128 L32 54 L24 120 L12 118 L16 40 Z"/><path d="M46 16 Q60 30 74 16" fill="none"/><path class="d" d="M32 120 H88 M97 112 L107 111 M13 111 L23 112"/><path d="M44 56 V118 M52 56 V118 M60 56 V118 M68 56 V118 M76 56 V118" fill="none" opacity=".18"/>',
Skirts:'<path d="M38 18 H82 L98 140 H22 Z"/><path d="M38 27 H82" fill="none"/><path d="M45 27 L34 140 M52 27 L47 140 M60 27 V140 M68 27 L73 140 M75 27 L86 140" fill="none" opacity=".55"/>',
Jumpsuits:'<path d="M40 14 H80 L84 64 L92 142 H66 L60 92 L54 142 H28 L36 64 Z"/><path d="M40 14 L30 30 L38 36 M80 14 L90 30 L82 36" fill="none"/><path d="M48 14 L60 36 L72 14" fill="none"/><path class="d" d="M36 64 H84"/><path d="M60 36 V64" fill="none" opacity=".6"/>'};
function garment(cat){return `<svg viewBox="0 0 120 150" fill="var(--flat)" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"><style>.d{fill:none;stroke-dasharray:2 2.5}</style>${FLATS[cat]||FLATS.Tops}</svg>`;}
function renderLook(){if(!$("look"))return;const pick=[],seen=new Set();
 deals.filter(d=>!d.near).slice().sort((a,b)=>b.discount-a.discount).forEach(d=>{if(pick.length<3&&!seen.has(d.category)){seen.add(d.category);pick.push(d);}});
 const tones=["var(--t1)","var(--t2)","var(--t3)","var(--t4)"];
 $("look").innerHTML=pick.map((d,i)=>`<a href="${esc(d.url)}" target="_blank" rel="noopener"><div class="tile" style="background:${tones[i]}">${art(d)}</div><div class="cap"><span>${esc(d.brand)} · ${esc(trm('cats',d.category))}</span><b>−${d.discount}%</b></div></a>`).join('');}
const STORE=(()=>{try{return JSON.parse(localStorage.getItem('p711prefs')||'{}')}catch(e){return{}}})();
const PR={country:STORE.country||"CH",cur:STORE.cur||"CHF",lang:STORE.lang||"en"};
const savePrefs=()=>{try{localStorage.setItem('p711prefs',JSON.stringify(PR))}catch(e){}};
const L=()=>T[PR.lang]||T.en;
const tr=(k,o)=>L()[k]!==undefined?L()[k]:T.en[k];
const trm=(grp,k)=>(L()[grp]&&L()[grp][k])||T.en[grp][k]||k;
const conv=(v,from)=>v/RATE[from]*RATE[PR.cur];
const money=(c,v)=>SYM[c]+(Math.round(v*100)%100?v.toFixed(2):v.toFixed(0));
const shown=(c,v)=>c===PR.cur?money(c,v):money(PR.cur,conv(v,c));
const esc=s=>String(s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));

// ===== DEALS =====
deals.forEach(d=>d.discount=Math.round((1-d.sale/d.orig)*100));
const regionOf={"Kasper":"US","Alex Evenings":"US","J.Crew Factory":"US","PrettyLittleThing":"UK","Phase Eight":"UK","Reiss":"UK"};
const hostInfo=u=>/zalando\.co\.uk/.test(u)?["UK","Zalando"]:/booztlet/.test(u)?["EU","Booztlet"]:/yoox\.com/.test(u)?["EU","YOOX"]:/ohpolly/.test(u)?["UK","Oh Polly"]:/goodamerican/.test(u)?["US","Good American"]:[null,null];
const SCANS={a:{from:"2026-12-15",to:"2026-12-16"},b:{from:"2026-12-16T13:05:00+01:00",to:"2026-12-16T13:05:00+01:00",time:true}};
const LAST_SCAN=deals.reduce((m,d)=>d.checked&&new Date(d.checked)>new Date(m)?d.checked:m,"2026-12-16T13:05:00+01:00");
deals.forEach(d=>{if(!d.scan)d.scan=/zalando\.co\.uk|booztlet/.test(d.url)?"b":"a";});
deals.forEach(d=>{const [r,sh]=hostInfo(d.url);d.region=regionOf[d.brand]||r||"Other";d.shop=sh||d.brand;});
const sizeMap={"0P":"XXS","2P":"XS","4P":"S","6P":"S","PS":"S","PXS":"XS","UK 4":"XXS","UK 6":"XS","UK 8":"S","XXS":"XXS","XS":"XS","S":"S","IT 38":"XS","IT 40":"S","W24":"XXS","W25":"XS","W26":"S","N1":"XS","0":"XS","1":"S","EU 32":"XXS","EU 34":"XS","EU 36":"S"};
const TIERX={"house of holland":"pre","kasper":"high","alex evenings":"high","prettylittlething":"high","phase eight":"high","quiksilver":"high","8 by yoox":"high","spiewak":"high","selected femme":"high","oh polly":"high","good american":"pre","armani exchange":"high","marc cain":"pre","j.crew factory":"high","reiss":"pre","la doublej":"lux","acne studios":"lux"};
const BRT=Object.fromEntries(BR.map(b=>[b.n.toLowerCase(),b.t]));
deals.forEach(d=>{const k=d.brand.toLowerCase();d.tier=TIERX[k]||(BRT[k]&&BRT[k]!=="ret"?BRT[k]:"high");});
deals.forEach(d=>{d.std=[...new Set(d.sizes.map(s=>sizeMap[s]).filter(Boolean))];if(!d.std.length&&/Petite/.test(d.sizes.join()))d.std=["XXS","XS","S"];d.chf=d.sale/RATE[d.cur];});
const styleColour={"Casual":["#3f7f7a","#e3f1ef"],"Smart Casual":["#5b2a5e","#f1e6f3"],"Workwear":["#2b4a8b","#e8eefa"],"Formal":["#7a4b1f","#f6ece0"],"Occasionwear":["#c8566b","#fbe8eb"],"Black Tie":["#1d1424","#ebe7ee"]};
const F={tier:"all",size:"all",style:"all",category:"all",wash:"all",brand:"all",cur:"all",region:"all"};
let q="",sortBy="discount",near=false,incReg=true;
const uniq=k=>[...new Set(deals.filter(d=>!d.near).map(d=>d[k]))].sort();
const CHIPDEF=[];
function chips(id,key,vals,lab){CHIPDEF.push([id,key,vals,lab]);
  const el=document.getElementById(id);
  el.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;F[key]=b.dataset.v;SHOWN=60;drawChips();render();});}
function drawChips(){CHIPDEF.forEach(([id,key,vals,lab])=>{
  document.getElementById(id).innerHTML=['all',...vals].map(v=>`<button class="chip${F[key]===v?' on':''}" data-v="${esc(v)}">${v==='all'?(key==='style'?tr('allStyles'):tr('all')):esc(lab?lab(v):v)}</button>`).join('');});}
chips('quickStyle','style',['Casual','Smart Casual','Workwear','Formal','Occasionwear','Black Tie'],v=>trm('styles',v));
chips('sizeFilters','size',['XXS','XS','S']);
chips('catFilters','category',uniq('category'),v=>trm('cats',v));
chips('washFilters','wash',['Machine wash','Hand wash','Dry clean','See label'],v=>trm('washes',v));
chips('tierFilters','tier',['dp','lux','pre','high'],v=>v==='dp'?({en:'Luxury & premium',de:'Luxus & Premium',fr:'Luxe & premium',it:'Lusso & premium',zh:'奢侈与高端'})[PR.lang]||'Luxury & premium':trm('tiers',v));

document.addEventListener('click',e=>{const b=e.target.closest('#shipFilters .chip');if(b){PR.country=b.dataset.v;PR.cur=COUNTRIES[PR.country]||PR.cur;showNoShip=false;refresh();return;}
  if(e.target.closest('#moreBtn')){SHOWN+=60;render();return;}
  if(e.target.closest('#showNo')){showNoShip=true;render();}else if(e.target.closest('#hideNo')){showNoShip=false;render();}});
chips('regionFilters','region',uniq('region'));
chips('currencyFilters','cur',uniq('cur'));

function stats(){const live=deals.filter(d=>!d.near);
  $("sItems").textContent=live.length;$("sBrands").textContent=new Set(live.map(d=>d.brand)).size;
  $("sAvg").textContent=Math.round(live.reduce((a,d)=>a+d.discount,0)/live.length)+'%';
    $("sWorld").textContent=BR.length;
  const lo=live.slice().sort((a,b)=>a.chf-b.chf)[0];$("sFrom").textContent=shown(lo.cur,lo.sale);}

const LOC={en:"en-GB",de:"de-CH",fr:"fr-CH",it:"it-CH",zh:"zh-CN"};
const FR={en:{checked:"Price checked",lastScan:"Last scan",left:"only {n} left",stale:"price may have changed"},de:{checked:"Preis geprüft",lastScan:"Letzter Scan",left:"nur noch {n}",stale:"Preis kann sich geändert haben"},fr:{checked:"Prix vérifié",lastScan:"Dernier scan",left:"plus que {n}",stale:"le prix a pu changer"},it:{checked:"Prezzo verificato",lastScan:"Ultima scansione",left:"solo {n} rimasti",stale:"il prezzo potrebbe essere cambiato"},zh:{checked:"价格核实于",lastScan:"最近扫描",left:"仅剩 {n} 件",stale:"价格可能已变动"}};
const fr_=k=>(FR[PR.lang]||FR.en)[k];
const CNTXT={en:{note:"Delivering to China: Zalando UK doesn't deliver outside the UK. For most other shops here, delivery to China isn't confirmed yet, so check at checkout or use a parcel forwarder. Import tax may be charged on arrival.",no:"No delivery to China"},
de:{note:"Lieferung nach China: Zalando UK liefert nicht ausserhalb Grossbritanniens. Bei den meisten anderen Shops ist die Lieferung nach China noch nicht bestätigt; beim Bezahlen prüfen oder einen Paketweiterleiter nutzen. Bei der Ankunft können Einfuhrsteuern anfallen.",no:"Keine Lieferung nach China"},
fr:{note:"Livraison en Chine : Zalando UK ne livre pas hors du Royaume-Uni. Pour la plupart des autres boutiques, la livraison en Chine n'est pas encore confirmée ; vérifiez au paiement ou utilisez un service de réexpédition. Des taxes d'importation peuvent s'appliquer à l'arrivée.",no:"Pas de livraison en Chine"},
it:{note:"Spedizione in Cina: Zalando UK non spedisce fuori dal Regno Unito. Per la maggior parte degli altri negozi la spedizione in Cina non è ancora confermata: verifica al pagamento o usa un servizio di inoltro pacchi. All'arrivo possono essere applicate imposte di importazione.",no:"Nessuna spedizione in Cina"},
zh:{note:"寄往中国：Zalando 英国站不向英国以外地区发货。其他大多数商店是否寄往中国尚未确认，请在结账时查看，或使用转运服务。到货时可能需缴纳进口税。",no:"不寄往中国"}};
const PH={de:{"See product page":"Siehe Produktseite","Not stated on listing":"Nicht angegeben"},fr:{"See product page":"Voir la fiche produit","Not stated on listing":"Non indiqué"},it:{"See product page":"Vedi pagina prodotto","Not stated on listing":"Non indicato"},zh:{"See product page":"见商品页面","Not stated on listing":"未标注"}};
const ph=s=>((PH[PR.lang]||{})[s])||s;
const cn_=k=>(CNTXT[PR.lang]||CNTXT.en)[k];
const NO_SHIP={CN:["Zalando"]};
// What is known about where each shop (as linked) delivers. yes = confirmed; only = delivers only to the listed countries.
// Delivery by shop, read from each shop's own delivery page or ship-to selector (16 Dec 2026).
// y = delivers; n = does not; only = delivers solely to the y countries. Anything else = not confirmed.
const ALL9=["CH","DE","AT","FR","IT","FI","UK","US","CN"];
const DELIV={
"Kasper":{y:["US"],only:1,src:"https://www.kasper.com/pages/shipping-information"},
"Alex Evenings":{y:["US"],only:1,src:"https://alexevenings.com/policies/shipping-policy"},
"J.Crew Factory":{y:["US"],only:1,src:"https://factory.jcrew.com/help/international-orders"},
"PrettyLittleThing":{y:["UK"],only:1,src:"https://www.prettylittlething.com/delivery-information"},
"Zalando":{y:["UK"],only:1,src:"https://www.zalando.co.uk/"},
"Phase Eight":{y:ALL9,src:"https://www.phase-eight.com/"},
"Oh Polly":{y:ALL9,src:"https://help.ohpolly.com/hc/en-gb/articles/360018706078-Do-you-ship-worldwide"},
"Reiss":{y:["CH","DE","AT","FR","IT","FI","UK","US"],n:["CN"],src:"https://www.reiss.com/countryselect"},
"Good American":{y:["US"],src:"https://www.goodamerican.com/pages/international-info"},
"YOOX":{y:["CH","DE","AT","FR","IT","FI","UK","US"],n:["CN"],src:"https://www.yoox.com/hk/Footer/Countries"},
"Booztlet":{y:["CH","DE","AT","FI"],n:["FR","IT","UK","US","CN"],src:"https://www.booztlet.com/"},
"MARÀVIC":{y:ALL9,src:"https://maravic-collection.com/policies/shipping-policy"},
"PARIS/64":{y:ALL9,src:"https://paris64.com/en-eu"},
"BIMANI":{y:["CH","DE","AT","FR","IT","UK","US","CN"],src:"https://bimani.com/en-int/pages/condiciones-de-envio-1"},
"Coosy":{y:["DE","AT","FR","IT","FI","US"],n:["CH","UK","CN"],src:"https://www.coosy.es/policies/shipping-policy"},
"Byan":{y:ALL9,src:"https://byan.es/pages/pagina-faq"},
"The IQ Collection":{y:["CH","DE","AT","FR","IT","FI","US","CN"],n:["UK"],src:"https://theiqcollection.com/en-us/policies/terms-of-service"}
};
function delivState(name,c){const s=DELIV[name];if(!s)return"unk";if(s.y.includes(c))return"yes";if((s.n||[]).includes(c)||s.only)return"no";return"unk";}
function shipState(d,c){return delivState(d.shop,c);}
const SHT={en:{no:"Doesn't deliver to {c}",head:"Delivers to",yes:"Delivers to {c}",unk:"Delivery to {c} not confirmed",hidden:"{n} pieces hidden because the shop doesn't deliver to {c}.",show:"Show anyway",hide:"Hide them again"},
de:{no:"Liefert nicht nach {c}",head:"Liefert nach",yes:"Liefert nach {c}",unk:"Lieferung nach {c} nicht bestätigt",hidden:"{n} Teile ausgeblendet, weil der Shop nicht nach {c} liefert.",show:"Trotzdem zeigen",hide:"Wieder ausblenden"},
fr:{no:"Pas de livraison vers {c}",head:"Livraison vers",yes:"Livraison vers {c} : oui",unk:"Livraison vers {c} non confirmée",hidden:"{n} articles masqués : la boutique ne livre pas vers {c}.",show:"Afficher quand même",hide:"Masquer à nouveau"},
it:{no:"Non spedisce in {c}",head:"Spedisce in",yes:"Spedisce in {c}",unk:"Spedizione in {c} non confermata",hidden:"{n} capi nascosti perché il negozio non spedisce in {c}.",show:"Mostra comunque",hide:"Nascondi di nuovo"},
zh:{no:"不配送至{c}",head:"配送至",yes:"可配送至{c}",unk:"是否配送至{c}未确认",hidden:"已隐藏 {n} 件：该商店不配送至{c}。",show:"仍然显示",hide:"重新隐藏"}};
const sh_=(k,o={})=>((SHT[PR.lang]||SHT.en)[k]||"").replace("{c}",o.c||"").replace("{n}",o.n||"");
let showNoShip=false,SHOWN=60;
function shipTag(d){const c=trm('countries',PR.country),s=shipState(d,PR.country);
  return s==="yes"?`<span class="tag ship ok">✓ ${esc(sh_('yes',{c}))}</span>`:s==="unk"?`<span class="tag ship unk">${esc(sh_('unk',{c}))}</span>`:`<span class="tag noship">✕ ${esc(sh_('no',{c}))}</span>`;}
function dayDiff(iso){const a=new Date(iso),n=new Date();const d0=Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()),d1=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate());return Math.round((d1-d0)/864e5);}
function freshHTML(d){const s=d.checked?{from:d.checked,to:d.checked,time:true}:(SCANS[d.scan]||SCANS.a),loc=LOC[PR.lang]||"en-GB";
  const fD=x=>new Date(x).toLocaleDateString(loc,{day:"numeric",month:"short",timeZone:"Europe/Zurich"});
  const sameM=s.from.slice(0,7)===s.to.slice(0,7),dOnly=x=>new Date(x).toLocaleDateString(loc,{day:"numeric",timeZone:"Europe/Zurich"});
  let lab=s.from.slice(0,10)===s.to.slice(0,10)?fD(s.from):(sameM&&PR.lang!=="zh"?dOnly(s.from).replace(/\.$/,"")+"–"+fD(s.to):fD(s.from)+"–"+fD(s.to));
  if(s.time)lab+=", "+new Date(s.from).toLocaleTimeString(loc,{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Zurich"});
  const age=dayDiff(s.from);let ago="";try{ago=new Intl.RelativeTimeFormat(loc,{numeric:"auto"}).format(-age,"day");}catch(e){}
  const cls=age<=1?"ok":age<=3?"mid":"old";
  return `<div class="fresh ${cls}"${cls==="old"?` title="${esc(fr_('stale'))}"`:''}><i></i>${esc(fr_('checked'))} ${esc(lab)}${ago?` · ${esc(ago)}`:''}${d.left?` · <b>${esc(fr_('left').replace('{n}',d.left))}</b>`:''}</div>`;}
function lastScanText(){const loc=LOC[PR.lang]||"en-GB";const t=new Date(LAST_SCAN);return fr_('lastScan')+": "+t.toLocaleDateString(loc,{day:"numeric",month:"short",year:"numeric",timeZone:"Europe/Zurich"})+", "+t.toLocaleTimeString(loc,{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Zurich"})+" CET";}
function render(){if($("lastScan"))$("lastScan").textContent=lastScanText();
  let hiddenNo=0;
  let list=deals.filter(d=>{
    if(!showNoShip&&shipState(d,PR.country)==="no"){hiddenNo++;return false;}
    if(d.near&&!near)return false;
    if(d.cut==='regular'&&!incReg)return false;
    if(F.size!=='all'&&!d.std.includes(F.size))return false;
    if(F.tier!=='all'&&(F.tier==='dp'?!['lux','pre'].includes(d.tier):d.tier!==F.tier))return false;
    if(F.style!=='all'&&d.style!==F.style)return false;
    if(F.category!=='all'&&d.category!==F.category)return false;
    if(F.wash!=='all'&&d.wash!==F.wash)return false;
    if(F.brand!=='all'&&d.brand!==F.brand)return false;
    if(F.cur!=='all'&&d.cur!==F.cur)return false;
    if(F.region!=='all'&&d.region!==F.region)return false;
    if(q&&!(d.name+' '+d.brand+' '+d.material+' '+d.style+' '+d.category+' '+trm('styles',d.style)+' '+trm('cats',d.category)).toLowerCase().includes(q))return false;
    return true;});
  const S={discount:(a,b)=>b.discount-a.discount,priceAsc:(a,b)=>a.chf-b.chf,priceDesc:(a,b)=>b.chf-a.chf,brand:(a,b)=>a.brand.localeCompare(b.brand)};
  list.sort(S[sortBy]);
  const active=Object.entries(F).filter(([k,v])=>v!=='all'&&k!=='style').length+(near?1:0);
  $("fcount").hidden=!active;$("fcount").textContent=active;
  $("resTitle").textContent=F.style==='all'?tr('allPieces'):trm('styles',F.style);
  $("resCount").textContent=`${list.length} ${list.length===1?tr('piece'):tr('piecesN')}`;
  if(!list.length){$("grid").innerHTML=`<div class="empty">${tr('empty')}</div>`;return;}
  const noShip=NO_SHIP[PR.country]||[];
  if($("shipFilters")){$("shipHead").textContent=sh_('head');$("shipFilters").innerHTML=Object.keys(COUNTRIES).map(c=>`<button class="chip${c===PR.country?' on':''}" data-v="${c}">${esc(trm('countries',c))}</button>`).join('');}
  const cName=trm('countries',PR.country);
  const hidNote=hiddenNo&&!showNoShip?`<div class="shipnote">${esc(sh_('hidden',{n:hiddenNo,c:cName}))} <button class="linkbtn" id="showNo">${esc(sh_('show'))}</button></div>`:(showNoShip&&deals.some(d=>shipState(d,PR.country)==="no")?`<div class="shipnote"><button class="linkbtn" id="hideNo">${esc(sh_('hide'))}</button></div>`:"");
  $("grid").innerHTML=hidNote+(PR.country==="CN"?`<div class="cnnote">${esc(cn_('note'))}</div>`:"")+list.slice(0,SHOWN).map(d=>{const pc=PANEL[d.style]||"#ff86b0";
    const cv=d.cur!==PR.cur;
    return `<article class="card">
      <div class="pic" style="--c:${pc}">${art(d)}<span class="stk${d.near?' near':''}">−${d.discount}%</span><span class="cut">${d.cut==='regular'?tr('regularCut'):tr('petiteCut')}</span></div>
      <div class="body">
        <div><span class="brand">${esc(d.brand)}</span><span class="region">${esc(d.region)}</span></div>
        <div class="name">${esc(d.name)}</div>
        <div class="price"><span class="now">${cv?'≈':''}${shown(d.cur,d.sale)}</span><span class="was">${shown(d.cur,d.orig)}</span><span class="save">${tr('save')} ${cv?tr('approx')+' ':''}${shown(d.cur,d.orig-d.sale)}</span>${cv?`<span class="orig">${tr('charged')} ${money(d.cur,d.sale)}</span>`:''}</div>
        ${freshHTML(d)}
        <div class="tags"><span class="tag tier t-${d.tier}">${esc(trm('tiers',d.tier))}</span><span class="tag">${esc(trm('styles',d.style))}</span><span class="tag">${esc(trm('cats',d.category))}</span>${d.sizes.map(z=>`<span class="tag size">${esc(z)}</span>`).join('')}${d.near?`<span class="tag">${tr('nearTag')}</span>`:''}${shipTag(d)}</div>
        <div class="facts"><div><i>${tr('fabric')}</i><span>${esc(ph(d.material))}</span></div><div><i>${tr('care')}</i><span>${esc(ph(trm('washes',d.wash)))}</span></div></div>
        <a class="cta" href="${esc(d.url)}" target="_blank" rel="noopener"><span>${tr('shopAt')} ${esc(d.shop)}</span><span>→</span></a>
      </div></article>`;}).join('')+(list.length>SHOWN?`<div class="more"><button class="morebtn" id="moreBtn">${esc(({en:'Show more',de:'Mehr zeigen',fr:'Voir plus',it:'Mostra altri',zh:'显示更多'})[PR.lang]||'Show more')} (${list.length-SHOWN})</button></div>`:'');
}
function renderLive(){if(!$("liveRow"))return;$("liveRow").innerHTML=LIVE.map(l=>`<a class="live" href="${esc(l.u)}" target="_blank" rel="noopener"><b>${esc(l.n)} ↗</b><small>${esc(l.d)}</small></a>`).join('');}
$("toggle").onclick=()=>$("panel").classList.toggle('open');
$("search").addEventListener('input',e=>{q=e.target.value.toLowerCase().trim();render();});
