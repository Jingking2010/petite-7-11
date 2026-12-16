
{
const K="https://www.kasper.com/products/", A="https://alexevenings.com/products/", P="https://www.prettylittlething.com/product/";
// LAST_SCAN: time of the most recent full scan (Europe/Zurich). Each piece may carry checked:"ISO time" from its own check.
const LAST_SCAN="2026-12-16T13:05:00+01:00";
const deals=[
 // KASPER — petite suiting (USD)
 {name:"Petite One Button Blazer, Compression Suiting (Bottle Teal)",brand:"Kasper",category:"Outerwear",sizes:["2P"],sale:41.99,orig:140,cur:"USD",style:"Workwear",wash:"Dry clean",material:"67% Viscose, 29% Nylon, 4% Elastane",url:K+"petite-size-one-button-blazer-compression-suiting-bottle-teal"},
 {name:"Petite One Button Blazer, Compression Suiting (Regal Plum)",brand:"Kasper",category:"Outerwear",sizes:["6P"],sale:41.99,orig:140,cur:"USD",style:"Workwear",wash:"Dry clean",material:"67% Viscose, 29% Nylon, 4% Elastane",url:K+"petite-size-one-button-blazer-compression-suiting-regal-plum"},
 {name:"Petite One Button Blazer, Knit Jacquard",brand:"Kasper",category:"Outerwear",sizes:["2P","4P","6P"],sale:38.99,orig:130,cur:"USD",style:"Workwear",wash:"Dry clean",material:"Polyester 94.5%, Elastane 5.5%",url:K+"petite-size-one-button-blazer-knit-jacquard-black-vanilla-ice"},
 {name:"Petite Two Button Blazer, Stretch Crepe",brand:"Kasper",category:"Outerwear",sizes:["2P","4P"],sale:38.99,orig:130,cur:"USD",style:"Workwear",wash:"Dry clean",material:"97% Polyester, 3% Spandex",url:K+"petite-size-two-button-blazer-stretch-crepe-bottle-teal"},
 {name:"Petite Two Button Blazer, Floral Printed Scuba",brand:"Kasper",category:"Outerwear",sizes:["2P","6P"],sale:44.69,orig:149,cur:"USD",style:"Smart Casual",wash:"Dry clean",material:"98% Polyester, 2% Elastane",url:K+"petite-size-two-button-blazer-floral-printed-scuba-black-tearose-floral-multi"},
 {name:"Petite Lapel Collar Open Front Jacket, Knit Houndstooth",brand:"Kasper",category:"Outerwear",sizes:["PS"],sale:41.99,orig:140,cur:"USD",style:"Smart Casual",wash:"Dry clean",material:"97% Polyester, 3% Elastane",url:K+"petite-size-lapel-collar-open-front-jacket-knit-houndstooth-black-houndstooth-multi"},
 {name:"Petite Open Front Embroidered Jacket",brand:"Kasper",category:"Outerwear",sizes:["2P","4P","6P"],sale:44.69,orig:149,cur:"USD",style:"Smart Casual",wash:"Dry clean",material:"100% Polyester",url:K+"petite-size-open-front-embroidered-jacket-straw-melange-white"},
 {name:"Petite Open Front Jacket, Linen",brand:"Kasper",category:"Outerwear",sizes:["PS"],sale:44.69,orig:149,cur:"USD",style:"Smart Casual",wash:"Dry clean",material:"55% Linen, 45% Viscose",url:K+"petite-size-open-front-jacket-linen-toasted-wheat"},
 {name:"Petite Split Sleeve Jacket, Printed Scuba",brand:"Kasper",category:"Outerwear",sizes:["4P","6P"],sale:44.69,orig:149,cur:"USD",style:"Smart Casual",wash:"Dry clean",material:"93% Polyester, 7% Elastane",url:K+"petite-size-split-sleeve-jacket-printed-scuba-black-garden-multi"},
 {name:"Petite Tulip Sleeve Sheath Mixed Media Dress",brand:"Kasper",category:"Dresses",sizes:["2P","4P"],sale:35.69,orig:119,cur:"USD",style:"Workwear",wash:"Dry clean",material:"Polyester body; skirt 50% Viscose, 49% Polyester",url:K+"petite-size-tulip-sleeve-sheath-mixed-media-dress-vanilla-ice-black"},
 {name:"Petite Printed Balloon Sleeve Tiered Dress",brand:"Kasper",category:"Dresses",sizes:["4P","6P"],sale:38.99,orig:130,cur:"USD",style:"Smart Casual",wash:"Dry clean",material:"100% Polyester",url:K+"petite-size-printed-balloon-sleeve-tiered-dress-bottle-teal-multi"},
 {name:"Petite Crew Neck Tie Waist Flare Dress, Everyday Knit",brand:"Kasper",category:"Dresses",sizes:["4P"],sale:29.69,orig:99,cur:"USD",style:"Smart Casual",wash:"Dry clean",material:"95% Polyester, 5% Elastane",url:K+"petite-size-crew-neck-tie-waist-flare-dress-everyday-knit-black-tearose-sea-glass-floral-multi"},
 {name:"Petite Ava Wide Leg Pants, Pinstripe",brand:"Kasper",category:"Trousers",sizes:["2P"],sale:29.69,orig:99,cur:"USD",style:"Workwear",wash:"Dry clean",material:"65% Lyocell, 18% Linen, 17% Viscose",url:K+"petite-size-ava-wide-leg-pants-pinstripe-vanilla-ice-toasted-wheat"},
 {name:"Petite Ava Straight Leg Pant, Stretch Crepe",brand:"Kasper",category:"Trousers",sizes:["2P"],sale:23.99,orig:80,cur:"USD",style:"Workwear",wash:"Machine wash",material:"97% Polyester, 3% Elastane",url:K+"petite-size-ava-straight-leg-pant-stretch-crepe-bottle-teal"},
 {name:"Petite Ava Wide Leg Pant, Stretch Crepe (Black)",brand:"Kasper",category:"Trousers",sizes:["2P"],sale:26.99,orig:90,cur:"USD",style:"Workwear",wash:"Machine wash",material:"97% Polyester, 3% Elastane",url:K+"petite-size-ava-wide-leg-pant-stretch-crepe-black"},
 {name:"Petite Audrey Pull-On Straight Ankle Pants, Embroidered",brand:"Kasper",category:"Trousers",sizes:["PS"],sale:29.69,orig:99,cur:"USD",style:"Smart Casual",wash:"Dry clean",material:"100% Polyester",url:K+"petite-size-audrey-pull-on-straight-ankle-pants-embroidered-straw-melange-white"},
 {name:"Petite Pleat Front Skirt, Stretch Crepe",brand:"Kasper",category:"Skirts",sizes:["6P"],sale:23.99,orig:80,cur:"USD",style:"Workwear",wash:"Machine wash",material:"97% Polyester, 3% Elastane",url:K+"petite-size-pleat-front-skirt-stretch-crepe-black-2026"},
 {name:"Petite Ruffle Tie Neck Blouse",brand:"Kasper",category:"Tops",sizes:["PS"],sale:23.99,orig:80,cur:"USD",style:"Workwear",wash:"Machine wash",material:"100% Polyester",url:K+"petite-size-ruffle-tie-neck-blouse-vanilla-ice"},
 {name:"Petite Button Front Blouse, Printed Satin",brand:"Kasper",category:"Tops",sizes:["PS"],sale:23.99,orig:80,cur:"USD",style:"Smart Casual",wash:"Machine wash",material:"98% Polyester, 2% Elastane",url:K+"petite-size-button-front-blouse-printed-satin-vanilla-ice-black"},
 {name:"Petite Ruffle Neck Flounce Sleeve Blouse",brand:"Kasper",category:"Tops",sizes:["PS"],sale:26.69,orig:89,cur:"USD",style:"Smart Casual",wash:"Machine wash",material:"99% Polyester, 1% Other",url:K+"petite-size-ruffle-neck-flounce-sleeve-blouse-vanilla-ice-floral-multi"},

 // ALEX EVENINGS — petite eveningwear (USD)
 {name:"Petite Eleanor Sweetheart Neck Dress (Sky Blue)",brand:"Alex Evenings",category:"Dresses",sizes:["6P"],sale:59.99,orig:299,cur:"USD",style:"Occasionwear",wash:"See label",material:"Soutache detailing (fibre not stated)",url:A+"petite-eleanor-sweetheart-neck-dress"},
 {name:"Petite Rosaline Midi Burnout Organza A-Line Dress",brand:"Alex Evenings",category:"Dresses",sizes:["6P"],sale:49.99,orig:239,cur:"USD",style:"Formal",wash:"See label",material:"Burnout organza (fibre not stated)",url:A+"midi-burnout-organza-a-line-dress-with-button-front-detail-collared-neckline-illusion-sleeves-and-tie-belt"},
 {name:"Petite Phoebe Floral Sequin Gown",brand:"Alex Evenings",category:"Dresses",sizes:["6P"],sale:59.99,orig:289,cur:"USD",style:"Black Tie",wash:"See label",material:"Sequin (fibre not stated)",url:A+"petite-phoebe-floral-sequin-gown"},
 {name:"Petite Sequin Surplice-Neckline Gown (Navy)",brand:"Alex Evenings",category:"Dresses",sizes:["4P"],sale:59.99,orig:269,cur:"USD",style:"Black Tie",wash:"See label",material:"Sequin (fibre not stated)",url:A+"long-surplice-neck-sequin-drerss-with-ruched-waist-and-gathered-detail-elbow-sleeves-1"},
 {name:"Petite Long Corded Lace V-Neck Gown (Mocha)",brand:"Alex Evenings",category:"Dresses",sizes:["6P"],sale:59.99,orig:279,cur:"USD",style:"Black Tie",wash:"See label",material:"Corded lace (fibre not stated)",url:A+"long-corded-lace-v-neck-dress-with-illusion-strap-and-back-detail-1"},
 {name:"Petite Off-the-Shoulder Floral Jacquard Ballgown",brand:"Alex Evenings",category:"Dresses",sizes:["6P"],sale:59.99,orig:289,cur:"USD",style:"Black Tie",wash:"See label",material:"Jacquard (fibre not stated)",url:A+"long-off-the-shoulder-jacquard-dress-2"},
 {name:"Petite Long Jacquard Gown with Collar (Ice Blue)",brand:"Alex Evenings",category:"Dresses",sizes:["6P"],sale:69.99,orig:299,cur:"USD",style:"Black Tie",wash:"See label",material:"Burnout jacquard (fibre not stated)",url:A+"long-burnout-jacquard-gown-with-collar-neckline-elbow-sleeves-and-tie-waist-1"},
 {name:"Petite Margot Jacquard Crew-Neck Gown (Wine)",brand:"Alex Evenings",category:"Dresses",sizes:["6P"],sale:69.99,orig:249,cur:"USD",style:"Black Tie",wash:"See label",material:"Jacquard (fibre not stated)",url:A+"long-sleeveless-jacquard-dress-with-full-skirt-1"},
 {name:"Petite Tea Length Embroidered Mock Dress, Illusion Sleeves",brand:"Alex Evenings",category:"Dresses",sizes:["6P"],sale:49.99,orig:199,cur:"USD",style:"Formal",wash:"See label",material:"Embroidered mesh (fibre not stated)",url:A+"tea-length-embroidered-mock-dress-with-illusion-sleeves-scallop-detail-and-full-skirt-1"},
 {name:"Petite Ashley Stretch Crepe Elbow Sleeve Dress (Ice Sage)",brand:"Alex Evenings",category:"Dresses",sizes:["6P"],sale:69.99,orig:249,cur:"USD",style:"Formal",wash:"See label",material:"Stretch crepe (fibre not stated)",url:A+"petite-ashley-stretch-crepe-elbow-sleeve-dress"},

 // PRETTYLITTLETHING — petite range (GBP); stock per size not shown on listing
 {name:"Petite Pinstripe Funnel Neck Open Front Woven Blazer",brand:"PrettyLittleThing",category:"Outerwear",sizes:["UK 4","UK 6","UK 8"],sale:10.50,orig:42,cur:"GBP",style:"Smart Casual",wash:"See label",material:"Woven pinstripe (not stated)",url:P+"petite-pinstripe-funnel-neck-open-front-woven-blazer_plt98518?colour=stone"},
 {name:"Petite Blue Check Funnel Neck Windbreaker",brand:"PrettyLittleThing",category:"Outerwear",sizes:["UK 4","UK 6","UK 8"],sale:8.75,orig:35,cur:"GBP",style:"Casual",wash:"See label",material:"Not stated",url:P+"petite-blue-check-funnel-neck-windbreaker_plt102872?colour=multi"},
 {name:"Petite Wrap Waist Ruched Chiffon Flowy Maxi Dress",brand:"PrettyLittleThing",category:"Dresses",sizes:["UK 4","UK 6","UK 8"],sale:9.50,orig:38,cur:"GBP",style:"Occasionwear",wash:"See label",material:"Chiffon (fibre not stated)",url:P+"petite-wrap-waist-ruched-chiffon-flowy-maxi-dress_plt00215?colour=black"},
 {name:"Petite Bandeau Drape Detail Maxi Column Dress",brand:"PrettyLittleThing",category:"Dresses",sizes:["UK 4","UK 6","UK 8"],sale:9.50,orig:38,cur:"GBP",style:"Formal",wash:"See label",material:"Not stated",url:P+"petite-bandeau-drape-detail-maxi-collum-dress_plt06932?colour=taupe"},
 {name:"Petite Cream Floral Bust Tie Front Chiffon Godet Maxi Dress",brand:"PrettyLittleThing",category:"Dresses",sizes:["UK 4","UK 6","UK 8"],sale:11.25,orig:45,cur:"GBP",style:"Occasionwear",wash:"See label",material:"Chiffon (fibre not stated)",url:P+"petite-cream-floral-bust-tie-front-chiffon-godet-maxi-dress_plt17231?colour=butter+yellow"},
 {name:"Petite Printed High Neck Ruffle Scarf Dress",brand:"PrettyLittleThing",category:"Dresses",sizes:["UK 4","UK 6","UK 8"],sale:8.00,orig:32,cur:"GBP",style:"Smart Casual",wash:"See label",material:"Not stated",url:P+"petite-printed-high-neck-ruffle-scarf-dress_plt00918?colour=brown"},
 {name:"Petite Sequin Bust Cut Out Knitted Maxi Dress",brand:"PrettyLittleThing",category:"Dresses",sizes:["UK 4","UK 6","UK 8"],sale:8.00,orig:32,cur:"GBP",style:"Occasionwear",wash:"See label",material:"Knit with sequin (not stated)",url:P+"petite-sequin-bust-cut-out-knitted-maxi-dress_plt21111?colour=cream"},
 {name:"Petite Linen Look Wide Leg Trousers Co-ord",brand:"PrettyLittleThing",category:"Trousers",sizes:["UK 4","UK 6","UK 8"],sale:7.50,orig:30,cur:"GBP",style:"Casual",wash:"See label",material:"Linen-look (fibre not stated)",url:P+"petite-linen-look-wide-leg-trousers-co-ord_plt15158?colour=natural+stone"},
 {name:"Petite Linen Look Pleat Detail Trousers Co-ord",brand:"PrettyLittleThing",category:"Trousers",sizes:["UK 4","UK 6","UK 8"],sale:8.00,orig:32,cur:"GBP",style:"Smart Casual",wash:"See label",material:"Linen-look (fibre not stated)",url:P+"petite-linen-look-linen-pleat-detail-trousers-co-ord_plt22338?colour=beige"},
 {name:"Petite Metallic Denim Jeans",brand:"PrettyLittleThing",category:"Trousers",sizes:["UK 4","UK 6","UK 8"],sale:8.50,orig:34,cur:"GBP",style:"Casual",wash:"See label",material:"Metallic denim (not stated)",url:P+"petite-metallic-denim-jeans_plt13521?colour=silver"},
 {name:"Petite Floral Applique Knitted Button Up Shirt",brand:"PrettyLittleThing",category:"Knitwear",sizes:["UK 4","UK 6","UK 8"],sale:7.00,orig:28,cur:"GBP",style:"Casual",wash:"See label",material:"Knit (fibre not stated)",url:P+"petite-floral-applique-knitted-button-up-shirt_plt20973?colour=cream"},

 // PHASE EIGHT — UK premium petite range (GBP); stock per size not shown
 {name:"Petite Felicity Printed Floral Slip Dress",brand:"Phase Eight",category:"Dresses",sizes:["UK 6","UK 8"],sale:33.15,orig:129,cur:"GBP",style:"Occasionwear",wash:"Machine wash",material:"98% Polyester, 2% Elastane (delicate cycle)",url:"https://www.phase-eight.com/product/petite-felicity-printed-floral-slip-dress-10012970050.html"},
 {name:"Petite Janine Shirt Wide Leg Jumpsuit",brand:"Phase Eight",category:"Jumpsuits",sizes:["UK 6","UK 8"],sale:35.70,orig:139,cur:"GBP",style:"Smart Casual",wash:"Machine wash",material:"Fibre not named (100%); recycled polyester lining",url:"https://www.phase-eight.com/product/petite-janine-shirt-wide-leg-jumpsuit-10001490287.html"},
 {name:"Petite Dolly Jacquard Mini Tunic Dress",brand:"Phase Eight",category:"Dresses",sizes:["UK 6","UK 8"],sale:28.05,orig:110,cur:"GBP",style:"Occasionwear",wash:"Machine wash",material:"100% Viscose; polyester lining (delicate cycle)",url:"https://www.phase-eight.com/product/petite-dolly-jacquard-mini-tunic-dress-10003020230.html"},

 // J.CREW FACTORY — petite fit (USD); size stock not checked
 {name:"Petite Wool-Blend Lady Day Coat (Black)",brand:"J.Crew Factory",category:"Outerwear",sizes:["Petite 00–6 (check stock)"],sale:98,orig:398,cur:"USD",style:"Smart Casual",wash:"Dry clean",material:"49% Polyester, 45% Wool, 6% Other; polyester lining",url:"https://factory.jcrew.com/m/womens/categories/clothing/jackets/coats/MF618?display=standard&fit=Petite&colorProductCode=AT107&colorCode=BK0001"},
 {name:"Petite Belted Wrap Coat",brand:"J.Crew Factory",category:"Outerwear",sizes:["Petite 00–6 (check stock)"],sale:98,orig:398,cur:"USD",style:"Smart Casual",wash:"See label",material:"Not stated on listing",url:"https://factory.jcrew.com/p/womens/categories/clothing/jackets/coats/CY743?display=all&fit=Petite&colorProductCode=CY743&color_name=black"},
 {name:"Petite City Coat with Button Neck (Grey)",brand:"J.Crew Factory",category:"Outerwear",sizes:["Petite 00–6 (check stock)"],sale:98,orig:358,cur:"USD",style:"Workwear",wash:"See label",material:"Not stated on listing",url:"https://factory.jcrew.com/p/womens/categories/clothing/jackets/coats/BU261?display=all&fit=Petite&colorProductCode=BU261&color_name=grey"},
 {name:"Petite Luxe Interlock Flare Pant",brand:"J.Crew Factory",category:"Trousers",sizes:["Petite (check stock)"],sale:34.50,orig:118,cur:"USD",style:"Casual",wash:"See label",material:"Interlock knit (fibre not stated)",url:"https://factory.jcrew.com/p/womens/categories/clothing/sweatshirts-and-sweatpants/sweatpants/petite-luxe-interlock-flare-pant/CY731?display=standard&fit=Petite&color_name=black&colorProductCode=CY731"},

 // ADDED 16 DEC 2026 — regular-cut XXS–S (cut:"regular"); YOOX prices are its "Price NOW" for Switzerland
 {name:"Bicolour Ribbed Vanisé Trousers",brand:"8 by YOOX",category:"Trousers",sizes:["XS","S"],sale:27,orig:119,cur:"EUR",style:"Casual",wash:"See label",material:"Not stated on listing",url:"https://www.yoox.com/ch/30133149NN/item",cut:"regular"},
 {name:"Recycled Poly Cut-Out Stirrup Leggings",brand:"8 by YOOX",category:"Trousers",sizes:["XS","S"],sale:28,orig:99,cur:"EUR",style:"Casual",wash:"See label",material:"Recycled polyester",url:"https://www.yoox.com/ch/30126454MA/item",cut:"regular"},
 {name:"Long-Sleeve Front-Split Midi Dress",brand:"8 by YOOX",category:"Dresses",sizes:["IT 38"],sale:36,orig:139,cur:"EUR",style:"Smart Casual",wash:"See label",material:"Not stated on listing",url:"https://www.yoox.com/ch/15366630CC/item",cut:"regular"},
 {name:"Puffer Jacket",brand:"Spiewak",category:"Outerwear",sizes:["S"],sale:54,orig:282,cur:"EUR",style:"Casual",wash:"See label",material:"Not stated on listing",url:"https://www.yoox.com/ch/16461981PB/item",cut:"regular"},
 {name:"Jeans",brand:"Acne Studios",category:"Trousers",sizes:["W24","W25","W26"],sale:31,orig:109,cur:"EUR",style:"Casual",wash:"See label",material:"Denim",url:"https://www.yoox.com/ch/42839265FW/item",cut:"regular"},
 {name:"Mini Dress",brand:"La DoubleJ",category:"Dresses",sizes:["XS"],sale:104,orig:690,cur:"EUR",style:"Occasionwear",wash:"See label",material:"Not stated on listing",url:"https://www.yoox.com/ch/15396339OA/item",cut:"regular"},
 {name:"Mini Dress",brand:"Armani Exchange",category:"Dresses",sizes:["IT 38"],sale:57,orig:200,cur:"EUR",style:"Smart Casual",wash:"See label",material:"Not stated on listing",url:"https://www.yoox.com/ch/15500223CD/item",cut:"regular"},
 {name:"Midi Dress",brand:"Marc Cain",category:"Dresses",sizes:["N1"],sale:69,orig:299,cur:"EUR",style:"Workwear",wash:"See label",material:"Not stated on listing",url:"https://www.yoox.com/ch/15499748CD/item",cut:"regular"},
 {name:"Modal Sweetheart-Neck Low-Back Unitard (White)",brand:"Oh Polly",category:"Jumpsuits",sizes:["XXS"],sale:10,orig:42,cur:"GBP",style:"Casual",wash:"See label",material:"Modal jersey",url:"https://www.ohpolly.com/products/vera-sweetheart-neckline-low-back-romper-white",cut:"regular"},
 {name:"Slinky Jersey Cut-Out Ruffle-Trim Mini Dress (Buttercream)",brand:"Oh Polly",category:"Dresses",sizes:["UK 4","UK 6","UK 8"],sale:12,orig:45,cur:"GBP",style:"Occasionwear",wash:"See label",material:"Slinky jersey",url:"https://www.ohpolly.com/products/zivanka-slinky-jersey-cut-out-ruffle-mini-dress-buttercream",cut:"regular"},
 {name:"Cozy Knit Crew Neck (Bark)",brand:"Good American",category:"Knitwear",sizes:["S"],sale:48.99,orig:168,cur:"USD",style:"Casual",wash:"See label",material:"Knit (fibre not stated)",url:"https://www.goodamerican.com/products/cozy-knit-crew-neck-bark003",cut:"regular"},
 {name:"Shirt",brand:"ba&sh",category:"Tops",sizes:["0","1"],sale:57,orig:185,cur:"EUR",style:"Smart Casual",wash:"See label",material:"Not stated on listing",url:"https://www.yoox.com/ch/10759162SN/item",cut:"regular",near:true},

 // NEAR-MISSES (shown only when toggled)
 {name:"Petite Barrel-Leg Jeans in Brown",brand:"Reiss",category:"Trousers",sizes:["Petite (check)"],sale:48,orig:150,cur:"GBP",style:"Casual",wash:"See label",material:"Denim (not stated)",url:"https://www.reiss.com/style/sv039696/v69477#v69477",near:true},
 {name:"Petite Lyocell Topstitched Wide-Leg Trousers in White",brand:"Reiss",category:"Trousers",sizes:["Petite (check)"],sale:58,orig:150,cur:"GBP",style:"Smart Casual",wash:"See label",material:"Lyocell",url:"https://www.reiss.com/style/sv144576/g70997#g70997",near:true},
 {name:"Petite Pleated Collar Elasticated Hem Windbreaker Jacket",brand:"PrettyLittleThing",category:"Outerwear",sizes:["UK 4","UK 6","UK 8"],sale:14.00,orig:40,cur:"GBP",style:"Casual",wash:"See label",material:"Not stated",url:P+"petite-pleated-collar-elasticated-hem-windbreaker-jacket_plt102253?colour=cream",near:true},
 // ZALANDO UK (GBP) and BOOZTLET (EUR), checked 16 Dec 2026 from size-filtered sale listings
 {name:"Tailored Short Coat (Green)",brand:"House of Holland",category:"Outerwear",sizes:["XS"],sale:85.9,orig:495,cur:"GBP",style:"Smart Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-tailored-short-coat-green-hos21g00s-m11.html?size=XS",cut:"regular"},
 {name:"Denim Crop Top (Pink)",brand:"House of Holland",category:"Tops",sizes:["XS"],sale:29.9,orig:165,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-top-pink-hos21d01l-j11.html?size=XS",cut:"regular"},
 {name:"Tie Dye Zebra Print Hoodie (Multi)",brand:"House of Holland",category:"Tops",sizes:["XS"],sale:37.2,orig:176,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-hoodie-multi-hos21j00p-t11.html?size=XS",cut:"regular"},
 {name:"Heart Print Jumpsuit (Multi-coloured)",brand:"House of Holland",category:"Jumpsuits",sizes:["XS"],sale:45.9,orig:187,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-jumpsuit-multi-coloured-hos21t000-t11.html?size=XS",cut:"regular"},
 {name:"'Hey There' Longline Hoodie (Black)",brand:"House of Holland",category:"Tops",sizes:["XS"],sale:37.9,orig:154,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-hoodie-black-hos21j00o-q11.html?size=XS",cut:"regular"},
 {name:"Star Print Skater Denim Dress (Blue)",brand:"House of Holland",category:"Dresses",sizes:["XS"],sale:37.9,orig:154,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-denim-dress-blue-hos21c021-k11.html?size=XS",cut:"regular"},
 {name:"Diamond Knit Polo Shirt (Dark Navy)",brand:"Quiksilver",category:"Tops",sizes:["XS"],sale:21.0,orig:70,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/quiksilver-diamond-polo-shirt-dark-navy-qu121004z-k11.html?size=XS",cut:"regular"},
 {name:"Logo Print Cut-out Shift Dress (Multi-coloured)",brand:"House of Holland",category:"Dresses",sizes:["XS"],sale:38.9,orig:154,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-jersey-dress-multi-coloured-hos21c01r-t11.html?size=XS",cut:"regular"},
 {name:"Shorts (Orange)",brand:"House of Holland",category:"Trousers",sizes:["XS"],sale:27.9,orig:110,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-shorts-orange-hos21s003-h11.html?size=XS",cut:"regular"},
 {name:"Tie Dye Zebra Print Joggers (Multi)",brand:"House of Holland",category:"Trousers",sizes:["XS"],sale:32.9,orig:127,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-tracksuit-multi-hos21a00r-t11.html?size=XS",cut:"regular"},
 {name:"Bandeau Top (Pink)",brand:"House of Holland",category:"Tops",sizes:["XS"],sale:43.2,orig:165,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-bandeau-top-pink-hos21e007-j11.html?size=XS",cut:"regular"},
 {name:"Heart Print A-line Skirt (Multi-coloured)",brand:"House of Holland",category:"Skirts",sizes:["XS"],sale:31.9,orig:121,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-a-line-skirt-multi-coloured-hos21b00h-j11.html?size=XS",cut:"regular"},
 {name:"Star Print Gathered-front Long-sleeve Top",brand:"House of Holland",category:"Tops",sizes:["XS"],sale:27.9,orig:105,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-long-sleeved-top-multi-coloured-hos21d013-t11.html?size=XS",cut:"regular"},
 {name:"Animal Print T-shirt (Multi)",brand:"House of Holland",category:"Tops",sizes:["XS"],sale:27.9,orig:103,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-print-t-shirt-multi-hos21d01i-t11.html?size=XS",cut:"regular"},
 {name:"Heart Print Cut-out Shift Dress (Multi-coloured)",brand:"House of Holland",category:"Dresses",sizes:["XS"],sale:43.2,orig:154,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-shift-dress-multi-coloured-hos21c01d-t11.html?size=XS",cut:"regular"},
 {name:"Printed Trousers (Yellow)",brand:"House of Holland",category:"Trousers",sizes:["XS"],sale:37.9,orig:132,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-tracksuit-bottoms-yellow-hos21a00f-e11.html?size=XS",cut:"regular"},
 {name:"Corset Crop Print T-shirt (Black)",brand:"House of Holland",category:"Tops",sizes:["XS"],sale:25.9,orig:88,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-print-t-shirt-black-hos21d01e-q11.html?size=XS",cut:"regular"},
 {name:"Knot-front Print Shift Dress (Multi-coloured)",brand:"House of Holland",category:"Dresses",sizes:["XS"],sale:51.9,orig:176,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-jersey-dress-multi-coloured-hos21c01l-t11.html?size=XS",cut:"regular"},
 {name:"Cut-out Detail Print Shift Dress (Multi-coloured)",brand:"House of Holland",category:"Dresses",sizes:["XS"],sale:51.9,orig:176,cur:"GBP",style:"Casual",wash:"See product page",material:"See product page",url:"https://www.zalando.co.uk/house-of-holland-jersey-dress-multi-coloured-hos21c01f-t11.html?size=XS",cut:"regular"},
 {name:"SLFLINA Sleeveless Ankle Slim Dress (Dark Sapphire)",brand:"Selected Femme",category:"Dresses",sizes:["EU 34","EU 36"],sale:36.00,orig:119.99,cur:"EUR",style:"Smart Casual",wash:"See product page",material:"See product page",url:"https://www.booztlet.com/eu/en/selected-femme/slflina-sl-ankle-slim-dress_33015958/231727728",cut:"regular"},
];

// ===== BRAND DIRECTORY =====
// t: lux = luxury, pre = premium, high = high street, ret = multi-brand retailer. p: has a petite line.
// ch: terms for delivery to Switzerland, checked 15–16 Dec 2026 (src = where they were read). null = not checked yet.
const BR=[
 // NORDICS
 {n:"Acne Studios",c:"SE",r:"nordic",t:"lux",u:"https://www.acnestudios.com/",ch:{sh:"Free",fr:"Always free",du:"Included (ships duty paid to Switzerland)",re:"Free returns",src:"https://www.acnestudios.com/cn/en/faq"}},
 {n:"Totême",c:"SE",r:"nordic",t:"lux",u:"https://int.toteme.com/",ch:{sh:"Depends on delivery method chosen",fr:"—",du:"Included in prices",re:"Online returns via the site; full-price items also returnable in a Totême store within 14 days",src:"https://int.toteme.com/pages/faq"}},
 {n:"By Malene Birger",c:"DK",r:"nordic",t:"pre",u:"https://www.bymalenebirger.com/",ch:null},
 {n:"Ganni",c:"DK",r:"nordic",t:"pre",u:"https://www.ganni.com/",ch:{sh:"DHL Express CHF 15, 2–3 business days",fr:"CHF 390",du:"Not confirmed",re:"Not confirmed for Switzerland",src:"https://www.ganni.com/en-ch/help-and-information/delivery.html"}},
 {n:"Filippa K",c:"SE",r:"nordic",t:"pre",u:"https://www.filippa-k.com/",ch:null},
 {n:"Samsøe Samsøe",c:"DK",r:"nordic",t:"pre",u:"https://www.samsoe.com/",ch:null},
 {n:"Holzweiler",c:"NO",r:"nordic",t:"pre",u:"https://holzweiler.com/",ch:null},
 {n:"Tiger of Sweden",c:"SE",r:"nordic",t:"pre",u:"https://www.tigerofsweden.com/",ch:{sh:"Not confirmed",fr:"—",du:"Not confirmed",re:"Not free: CHF 19.99 handling fee deducted from refund",src:"https://help.tigerofsweden.com/hc/articles/13446955678236-Refund-policy?country=SE"}},
 {n:"Marimekko",c:"FI",r:"nordic",t:"pre",u:"https://www.marimekko.com/",ch:{sh:"UPS Standard €5.90 · UPS Express Saver €9.90",fr:"—",du:"Import fees not refunded on returns from Switzerland",re:"30 days; free once with Marimekko's method; shipping refunded if the whole order is returned",src:"https://www.marimekko.com/ch_en/cs/customer-service/returns"}},
 {n:"Arket",c:"SE",r:"nordic",t:"high",u:"https://www.arket.com/en-ch/",ch:{sh:"Pick-up point (Quickpac) CHF 6 · home (Swiss Post) CHF 8 · express (UPS) CHF 14",fr:"CHF 70 for members",du:"Local Swiss shop, CHF prices",re:"CHF 5 via Swiss Post; CHF 6 charged if a parcel isn't collected",src:"https://www.arket.com/en-ch/customer-service/delivery"}},
 {n:"COS",c:"SE",r:"nordic",t:"high",u:"https://www.cos.com/en-ch",ch:{sh:"Standard 4–5 working days; cost at checkout",fr:"CHF 100 for members",du:"Local Swiss shop, CHF prices",re:"CHF 3.50 fee with the prepaid label; online orders can't be returned in store",src:"https://cos.com/en-ch/customer-service/refunds"}},
 {n:"& Other Stories",c:"SE",r:"nordic",t:"high",u:"https://www.stories.com/en_ch/",ch:{sh:"Home CHF 5 · pick-up point CHF 6 · express CHF 14",fr:"CHF 150",du:"Local Swiss shop, CHF prices",re:"30 days; CHF 4 per order",src:"https://www.stories.com/en-ch/customer-service/delivery"}},
 {n:"H&M",c:"SE",r:"nordic",t:"high",u:"https://www2.hm.com/de_ch/",ch:{sh:"Local Swiss online shop; cost at checkout",fr:"Not confirmed",du:"Local Swiss shop, CHF prices",re:"Online returns carry a fee in Switzerland (reported since 2023); amount not confirmed",src:"https://ohn.haendlerbund.de/logistik/paketdienste/4146-h-m-weitet-retourengebuehr-aus"}},
 {n:"Lindex",c:"SE",r:"nordic",t:"high",u:"https://www.lindex.com/",ch:null},
 {n:"Vero Moda",c:"DK",r:"nordic",t:"high",p:1,u:"https://www.veromoda.com/",ch:null},
 {n:"ONLY",c:"DK",r:"nordic",t:"high",p:1,u:"https://www.only.com/",ch:null},

 // SOUTHERN EUROPE
 {n:"Gucci",c:"IT",r:"south",t:"lux",u:"https://www.gucci.com/ch/",ch:{sh:"Own site not checked; via Mytheresa: CHF 20, free over CHF 600",fr:"CHF 600 (Mytheresa)",du:"Included (Mytheresa)",re:"Mytheresa: free within 30 days",src:"https://www.mytheresa.com/en-ch/customer-care/shipping"}},
 {n:"Prada",c:"IT",r:"south",t:"lux",u:"https://www.prada.com/ch/en.html",ch:{sh:"Not confirmed",fr:"—",du:"Not confirmed",re:"Free within 14 days; online orders can also go back to a Prada store",src:"https://www.prada.com/ch/en/info/faqs/returns"}},
 {n:"Miu Miu",c:"IT",r:"south",t:"lux",u:"https://www.miumiu.com/",ch:null},
 {n:"Valentino",c:"IT",r:"south",t:"lux",u:"https://www.valentino.com/",ch:null},
 {n:"Versace",c:"IT",r:"south",t:"lux",u:"https://www.versace.com/",ch:null},
 {n:"Dolce & Gabbana",c:"IT",r:"south",t:"lux",u:"https://www.dolcegabbana.com/",ch:null},
 {n:"Fendi",c:"IT",r:"south",t:"lux",u:"https://www.fendi.com/",ch:null},
 {n:"Bottega Veneta",c:"IT",r:"south",t:"lux",u:"https://www.bottegaveneta.com/",ch:null},
 {n:"Brunello Cucinelli",c:"IT",r:"south",t:"lux",u:"https://shop.brunellocucinelli.com/",ch:null},
 {n:"Loro Piana",c:"IT",r:"south",t:"lux",u:"https://www.loropiana.com/",ch:null},
 {n:"Ferragamo",c:"IT",r:"south",t:"lux",u:"https://www.ferragamo.com/",ch:null},
 {n:"Moncler",c:"IT",r:"south",t:"lux",u:"https://www.moncler.com/",ch:null},
 {n:"Max Mara",c:"IT",r:"south",t:"lux",u:"https://www.maxmara.com/",ch:null},
 {n:"Loewe",c:"ES",r:"south",t:"lux",u:"https://www.loewe.com/",ch:{sh:"Free (EU-site terms; Switzerland is on its delivery list)",fr:"Always free",du:"Not confirmed",re:"Free within 14 days of delivery (EU-site terms)",src:"https://www.loewe.com/eur/de/terms-and-conditions"}},
 {n:"Weekend Max Mara",c:"IT",r:"south",t:"pre",u:"https://ch.weekendmaxmara.com/",ch:{sh:"Free shipping",fr:"Always free",du:"Not confirmed",re:"Free; 14 days to request, then 14 days for courier pick-up",src:"https://ch.weekendmaxmara.com/info/customer-care/faqs"}},
 {n:"Massimo Dutti",c:"ES",r:"south",t:"pre",u:"https://www.massimodutti.com/ch/",ch:{sh:"Not confirmed",fr:"—",du:"Not confirmed",re:"30 days from shipment; Swiss return cost not confirmed",src:"https://www.massimodutti.com/ch/"}},
 {n:"Ecoalf",c:"ES",r:"south",t:"pre",u:"https://ecoalf.com/en-ch",ch:{sh:"€8, 1–3 working days",fr:"€250",du:"Taxes included",re:"€4; online orders can't be returned in store",src:"https://ecoalf.com/en-ch/pages/envio-y-devoluciones"}},
 {n:"Zara",c:"ES",r:"south",t:"high",u:"https://www.zara.com/ch/",ch:{sh:"Home CHF 3.95 (3–5 days) · CHF 9.95 (2–3 days) · to a Zara store free",fr:"—",du:"Local Swiss shop, CHF prices",re:"30 days from shipping; CHF 3.95 deducted for postal returns; free in store",src:"https://www.zara.com/ch/en/help-center/HowToReturn"}},
 {n:"Mango",c:"ES",r:"south",t:"high",u:"https://shop.mango.com/ch/",ch:{sh:"Not confirmed (Mango Outlet CH: CHF 9, free from CHF 80)",fr:"—",du:"Swiss company (Mango Suisse)",re:"Postal returns at your own cost (registered post to MS Direct, Oftringen); free in store",src:"https://shop.mango.com/ch/de/help/returns/return-by-post"}},
 {n:"Bershka",c:"ES",r:"south",t:"high",u:"https://www.bershka.com/",ch:null},
 {n:"Stradivarius",c:"ES",r:"south",t:"high",u:"https://www.stradivarius.com/",ch:null},
 {n:"Desigual",c:"ES",r:"south",t:"high",u:"https://www.desigual.com/",ch:null},
 {n:"Benetton",c:"IT",r:"south",t:"high",u:"https://www.benetton.com/",ch:null},
 {n:"Salsa Jeans",c:"PT",r:"south",t:"high",u:"https://www.salsajeans.com/",ch:null},

 // WESTERN EUROPE
 {n:"Chanel",c:"FR",r:"west",t:"lux",u:"https://www.chanel.com/",ch:{sh:"Ready-to-wear is sold in Chanel fashion boutiques, not online",fr:"—",du:"—",re:"—",src:"https://www.chanel.com/il-en/faq/fashion/"}},
 {n:"Dior",c:"FR",r:"west",t:"lux",u:"https://www.dior.com/",ch:null},
 {n:"Louis Vuitton",c:"FR",r:"west",t:"lux",u:"https://www.louisvuitton.com/",ch:null},
 {n:"Hermès",c:"FR",r:"west",t:"lux",u:"https://www.hermes.com/",ch:null},
 {n:"Saint Laurent",c:"FR",r:"west",t:"lux",u:"https://www.ysl.com/",ch:{sh:"Own site not checked; via Mytheresa: CHF 20, free over CHF 600",fr:"CHF 600 (Mytheresa)",du:"Included (Mytheresa)",re:"Mytheresa: free within 30 days",src:"https://www.mytheresa.com/en-ch/customer-care/shipping"}},
 {n:"Celine",c:"FR",r:"west",t:"lux",u:"https://www.celine.com/",ch:null},
 {n:"Chloé",c:"FR",r:"west",t:"lux",u:"https://www.chloe.com/",ch:null},
 {n:"Givenchy",c:"FR",r:"west",t:"lux",u:"https://www.givenchy.com/",ch:null},
 {n:"Balmain",c:"FR",r:"west",t:"lux",u:"https://www.balmain.com/",ch:null},
 {n:"Coperni",c:"FR",r:"west",t:"lux",u:"https://coperni.com/",ch:{sh:"CHF 15",fr:"CHF 330",du:"Included",re:"14 days; return shipping not refunded",src:"https://coperni.com/en-gb/pages/delivery-and-returns"}},
 {n:"Burberry",c:"UK",r:"west",t:"lux",u:"https://ch.burberry.com/",ch:{sh:"Not confirmed",fr:"—",du:"Not confirmed",re:"Free returns service; 30 days from shipping, 14 days for sale items (international site)",src:"https://row.burberry.com/customer-service/returns"}},
 {n:"Alexander McQueen",c:"UK",r:"west",t:"lux",u:"https://www.alexandermcqueen.com/",ch:null},
 {n:"Stella McCartney",c:"UK",r:"west",t:"lux",u:"https://www.stellamccartney.com/",ch:null},
 {n:"Victoria Beckham",c:"UK",r:"west",t:"lux",u:"https://www.victoriabeckham.com/",ch:null},
 {n:"Jil Sander",c:"DE",r:"west",t:"lux",u:"https://www.jilsander.com/",ch:null},
 {n:"Akris",c:"CH",r:"west",t:"lux",u:"https://eu.akris.com/",ch:{sh:"Not confirmed",fr:"—",du:"Akris clears customs and pays duties, returns included",re:"Free; shipping charges not refunded",src:"https://eu.akris.com/pages/international-deliveries"}},
 {n:"Bally",c:"CH",r:"west",t:"lux",u:"https://www.bally.com/",ch:null},
 {n:"Sandro",c:"FR",r:"west",t:"pre",u:"https://ch.sandro-paris.com/",ch:{sh:"Free standard delivery, 3–4 working days",fr:"Always free",du:"Swiss site, CHF prices",re:"Free in Sandro boutiques in Switzerland within 30 days",src:"https://ch.sandro-paris.com/en/p/polo-jumper/3607172109080.html"}},
 {n:"Maje",c:"FR",r:"west",t:"pre",u:"https://ch.maje.com/",ch:null},
 {n:"ba&sh",c:"FR",r:"west",t:"pre",u:"https://ba-sh.com/",ch:null},
 {n:"Sézane",c:"FR",r:"west",t:"pre",u:"https://www.sezane.com/",ch:null},
 {n:"Hugo Boss",c:"DE",r:"west",t:"pre",u:"https://www.hugoboss.com/ch/",ch:{sh:"Swiss Post Standard CHF 4.95 (ships from Germany)",fr:"CHF 99",du:"Swiss shop, CHF prices",re:"Free; drop off at Swiss Post",src:"https://www.hugoboss.com/ch/en/customer-service/delivery/shipping-delivery-/shipping_delivery.html"}},
 {n:"Reiss",c:"UK",r:"west",t:"pre",p:1,u:"https://www.reiss.com/",ch:{sh:"Not confirmed",fr:"—",du:"May be charged on arrival; you pay",re:"You pay return postage where no returns portal covers your country",src:"https://help.reiss.com/hc/en-001/articles/4409794637073-Delivery-Information"}},
 {n:"Karen Millen",c:"UK",r:"west",t:"pre",p:1,u:"https://www.karenmillen.com/",ch:null},
 {n:"Phase Eight",c:"UK",r:"west",t:"pre",p:1,u:"https://www.phase-eight.com/",ch:null},
 {n:"Hobbs",c:"UK",r:"west",t:"pre",p:1,u:"https://www.hobbs.com/",ch:null},
 {n:"Whistles",c:"UK",r:"west",t:"pre",u:"https://www.whistles.com/",ch:null},
 {n:"Ted Baker",c:"UK",r:"west",t:"pre",u:"https://www.tedbaker.com/",ch:null},
 {n:"Boden",c:"UK",r:"west",t:"pre",p:1,u:"https://www.boden.com/",ch:{sh:"Sold via Global-e (seller of record); cost at checkout",fr:"—",du:"Not confirmed",re:"EU site: 90 days, 14 days for sale items",src:"https://eu.boden.com/en-eu/pages/returns-refunds"}},
 {n:"Armedangels",c:"DE",r:"west",t:"pre",u:"https://www.armedangels.com/",ch:{sh:"CHF 5.45, Swiss Post, 3–8 business days",fr:"CHF 39 for members",du:"Handled for you (CHF prices incl. Swiss VAT)",re:"30 days; CHF 4.95 per order",src:"https://support.armedangels.com/hc/en-us/articles/25631638912156-How-do-I-place-orders-from-Switzerland"}},
 {n:"Marc O'Polo",c:"DE",r:"west",t:"pre",u:"https://www.marc-o-polo.com/",ch:null},
 {n:"Scotch & Soda",c:"NL",r:"west",t:"pre",u:"https://www.scotch-soda.com/",ch:null},
 {n:"Marks & Spencer",c:"UK",r:"west",t:"high",p:1,u:"https://www.marksandspencer.com/ch/",ch:{sh:"CHF 15, 5–8 working days",fr:"CHF 160",du:"Included (delivered duty paid)",re:"28 days; courier return CHF 15 deducted, or post at your own cost",src:"https://www.marksandspencer.com/ch/faq/faq-shopping/faq-Shopping-Delivery.html"}},
 {n:"Next",c:"UK",r:"west",t:"high",p:1,u:"https://www.next.co.uk/",ch:null},
 {n:"Monsoon",c:"UK",r:"west",t:"high",u:"https://www.monsoon.co.uk/",ch:null},
 {n:"PrettyLittleThing",c:"UK",r:"west",t:"high",p:1,u:"https://www.prettylittlething.com/",ch:null},
 {n:"Boohoo",c:"UK",r:"west",t:"high",p:1,u:"https://www.boohoo.com/",ch:null},
 {n:"Promod",c:"FR",r:"west",t:"high",u:"https://www.promod.com/",ch:null},
 {n:"Esprit",c:"DE",r:"west",t:"high",u:"https://www.esprit.com/",ch:null},
 {n:"s.Oliver",c:"DE",r:"west",t:"high",u:"https://www.soliver.com/",ch:null},
 {n:"Gerry Weber",c:"DE",r:"west",t:"high",u:"https://www.gerryweber.com/",ch:null},
 {n:"C&A",c:"DE",r:"west",t:"high",u:"https://www.c-and-a.com/ch/de/shop",ch:{sh:"CHF 5.90; free to a C&A store",fr:"CHF 49",du:"Swiss shop, CHF prices",re:"Return label enclosed in the parcel (cost not stated)",src:"https://www.c-and-a.com/ch/de/shop/service/lieferung"}},
 {n:"Net-a-Porter",c:"UK",r:"west",t:"ret",u:"https://www.net-a-porter.com/en-ch/",ch:{sh:"Cost at checkout",fr:"—",du:"Included (delivered duty paid)",re:"28 days; duties refunded, shipping not refunded",src:"https://www.net-a-porter.com/fr-ch/content/help/exchanges-and-returns"}},
 {n:"Mytheresa",c:"DE",r:"west",t:"ret",u:"https://www.mytheresa.com/en-ch/",ch:{sh:"Premium CHF 20 · express CHF 25",fr:"CHF 600",du:"Included",re:"Free within 30 days",src:"https://www.mytheresa.com/en-ch/customer-care/shipping"}},
 {n:"ASOS",c:"UK",r:"west",t:"ret",p:1,u:"https://www.asos.com/",ch:{sh:"Standard A$14.09 (as quoted on ASOS Australia for CH)",fr:"A$76.85",du:"Not confirmed",re:"Free via Swiss Post",src:"https://www.asos.com/payments-and-deliveries/returns/?country=ch"}},
 {n:"Zalando",c:"DE",r:"west",t:"ret",p:1,u:"https://www.zalando.ch/",ch:null},

 // EASTERN EUROPE
 {n:"Magda Butrym",c:"PL",r:"east",t:"lux",u:"https://magdabutrym.com/",ch:null},
 {n:"Nanushka",c:"HU",r:"east",t:"pre",u:"https://www.nanushka.com/",ch:null},
 {n:"Bevza",c:"UA",r:"east",t:"pre",u:"https://bevza.com/",ch:null},
 {n:"Reserved",c:"PL",r:"east",t:"high",u:"https://www.reserved.com/",ch:null},
 {n:"Mohito",c:"PL",r:"east",t:"high",u:"https://www.mohito.com/",ch:null},
 {n:"House",c:"PL",r:"east",t:"high",u:"https://www.housebrand.com/",ch:null},
 {n:"Sinsay",c:"PL",r:"east",t:"high",u:"https://www.sinsay.com/",ch:null},
 {n:"Medicine",c:"PL",r:"east",t:"high",u:"https://wearmedicine.com/",ch:null},
 {n:"Answear",c:"PL",r:"east",t:"ret",u:"https://answear.com/",ch:null},

 // UNITED STATES
 {n:"Ralph Lauren",c:"US",r:"us",t:"lux",u:"https://www.ralphlauren.ch/",ch:{sh:"Complimentary standard delivery on full-price orders (conditions apply)",fr:"See site",du:"Swiss site",re:"Not checked for CH (EU sites: free UPS prepaid return)",src:"https://www.ralphlauren.ch/en/help/cs-help-page.html"}},
 {n:"The Row",c:"US",r:"us",t:"lux",u:"https://www.therow.com/",ch:null},
 {n:"Oscar de la Renta",c:"US",r:"us",t:"lux",u:"https://www.oscardelarenta.com/",ch:null},
 {n:"Carolina Herrera",c:"US",r:"us",t:"lux",u:"https://www.carolinaherrera.com/",ch:null},
 {n:"Tom Ford",c:"US",r:"us",t:"lux",u:"https://www.tomford.com/",ch:null},
 {n:"Proenza Schouler",c:"US",r:"us",t:"lux",u:"https://www.proenzaschouler.com/",ch:null},
 {n:"Marc Jacobs",c:"US",r:"us",t:"lux",u:"https://www.marcjacobs.com/",ch:null},
 {n:"Skims",c:"US",r:"us",t:"pre",u:"https://skims.com/",ch:{sh:"Express only: CHF 14, 3–4 days",fr:"CHF 170",du:"Included",re:"Prepaid return CHF 14; Final Sale items can't be returned",src:"https://skims.com/en-eg/pages/international"}},
 {n:"Reformation",c:"US",r:"us",t:"pre",p:1,u:"https://www.thereformation.com/",ch:null},
 {n:"Kasper",c:"US",r:"us",t:"pre",p:1,u:"https://www.kasper.com/",ch:null},
 {n:"Alex Evenings",c:"US",r:"us",t:"pre",p:1,u:"https://alexevenings.com/",ch:null},
 {n:"Petite Studio",c:"US",r:"us",t:"pre",p:1,u:"https://petitestudionyc.com/",ch:null},
 {n:"Talbots",c:"US",r:"us",t:"pre",p:1,u:"https://www.talbots.com/",ch:null},
 {n:"White House Black Market",c:"US",r:"us",t:"pre",p:1,u:"https://www.whitehouseblackmarket.com/",ch:null},
 {n:"J.Crew",c:"US",r:"us",t:"high",p:1,u:"https://www.jcrew.com/ch/",ch:{sh:"Flat rate via ESW; shown at checkout",fr:"—",du:"Included in item prices",re:"30 business days; you pay return shipping; duties refunded; final sale excluded",src:"https://www.jcrew.com/es/help/international-orders"}},
 {n:"J.Crew Factory",c:"US",r:"us",t:"high",p:1,u:"https://factory.jcrew.com/",ch:null},
 {n:"Banana Republic",c:"US",r:"us",t:"high",p:1,u:"https://bananarepublic.gap.com/",ch:null},
 {n:"Ann Taylor",c:"US",r:"us",t:"high",p:1,u:"https://www.anntaylor.com/",ch:null},
 {n:"LOFT",c:"US",r:"us",t:"high",p:1,u:"https://www.loft.com/",ch:null},
 {n:"Gap",c:"US",r:"us",t:"high",p:1,u:"https://www.gap.com/",ch:null},
 {n:"Madewell",c:"US",r:"us",t:"high",p:1,u:"https://www.madewell.com/",ch:null},
 {n:"Levi's",c:"US",r:"us",t:"high",u:"https://www.levi.com/",ch:{sh:"Swiss Post standard CHF 6.99, 3–5 business days",fr:"Not confirmed",du:"Not confirmed",re:"Not confirmed",src:"https://www.levi.com/IT/en/info/shipping"}},
 {n:"Everlane",c:"US",r:"us",t:"high",u:"https://www.everlane.com/",ch:null},

 // CANADA
 {n:"Mackage",c:"CA",r:"ca",t:"lux",u:"https://www.mackage.com/",ch:null},
 {n:"Aritzia",c:"CA",r:"ca",t:"pre",u:"https://www.aritzia.com/intl/en/",ch:{sh:"Free standard over $100 (before duties); otherwise by region",fr:"$100",du:"Included or charged at checkout, by country; not refundable",re:"30 days from shipping; return fee by country, deducted from refund",src:"https://www.aritzia.com/intl/en/returns"}},
 {n:"Club Monaco",c:"CA",r:"ca",t:"pre",u:"https://www.clubmonaco.com/",ch:null},
 {n:"Roots",c:"CA",r:"ca",t:"high",u:"https://www.roots.com/",ch:{sh:"Not confirmed",fr:"—",du:"You pay import duties and taxes",re:"Not confirmed",src:"https://help.roots.com/en_us/international-orders-HJd5OoHB9.md"}},
 {n:"RW&CO",c:"CA",r:"ca",t:"high",u:"https://www.rw-co.com/",ch:null},
 {n:"Le Château",c:"CA",r:"ca",t:"high",u:"https://www.lechateau.com/",ch:null},
 {n:"Joe Fresh",c:"CA",r:"ca",t:"high",u:"https://www.joefresh.com/",ch:null},

 // JAPAN
 {n:"Issey Miyake",c:"JP",r:"jp",t:"lux",u:"https://www.isseymiyake.com/",ch:null},
 {n:"Comme des Garçons",c:"JP",r:"jp",t:"lux",u:"https://www.comme-des-garcons.com/",ch:null},
 {n:"Sacai",c:"JP",r:"jp",t:"lux",u:"https://www.sacai.jp/",ch:null},
 {n:"Yohji Yamamoto",c:"JP",r:"jp",t:"lux",u:"https://www.yohjiyamamoto.co.jp/",ch:null},
 {n:"Beams",c:"JP",r:"jp",t:"pre",u:"https://www.beams.co.jp/",ch:null},
 {n:"United Arrows",c:"JP",r:"jp",t:"pre",u:"https://store.united-arrows.co.jp/",ch:null},
 {n:"Snidel",c:"JP",r:"jp",t:"pre",ch:null},
 {n:"Uniqlo",c:"JP",r:"jp",t:"high",u:"https://www.uniqlo.com/",ch:null},
 {n:"GU",c:"JP",r:"jp",t:"high",u:"https://www.gu-global.com/",ch:null},
 {n:"Muji",c:"JP",r:"jp",t:"high",u:"https://www.muji.com/",ch:null},

 // CHINA
 {n:"Shang Xia",c:"CN",r:"cn",t:"lux",ch:null},
 {n:"Uma Wang",c:"CN",r:"cn",t:"lux",ch:null},
 {n:"Shushu/Tong",c:"CN",r:"cn",t:"pre",ch:null},
 {n:"Ms Min",c:"CN",r:"cn",t:"pre",ch:null},
 {n:"Icicle",c:"CN",r:"cn",t:"pre",ch:null},
 {n:"Ellassay",c:"CN",r:"cn",t:"pre",ch:null},
 {n:"Urban Revivo",c:"CN",r:"cn",t:"high",ch:null},
 {n:"Peacebird",c:"CN",r:"cn",t:"high",ch:null},
 {n:"Cider",c:"CN",r:"cn",t:"high",u:"https://www.shopcider.com/",ch:null},
 {n:"Shein",c:"CN",r:"cn",t:"high",p:1,u:"https://www.shein.com/",ch:{sh:"Not confirmed",fr:"—",du:"Not confirmed",re:"Swiss Post return label; CHF 6 deducted from refund",src:"https://m.shein.com/ch/Return-Policy-a-281.html"}}
];
// Terms checked for other delivery countries (only where found).
const OTHER={
 DE:{"Zalando":{sh:"Free standard delivery over €34.90",fr:"€34.90",du:"—",re:"Free; 30 days",src:"https://en.zalando.de/"},
     "Hugo Boss":{sh:"DHL or DPD standard €4.95 · UPS express €9.95",fr:"€99",du:"—",re:"Free",src:"https://www.hugoboss.com/de/kundenservice/lieferung/versand-und-lieferung/shipping_delivery.html"}},
 AT:{"Ralph Lauren":{sh:"Standard €9.95 · express €14.95 · next day €19.95",fr:"€110",du:"—",re:"Not confirmed",src:"https://www.ralphlauren.eu/at/en/help"},
     "Zara":{sh:"Not confirmed",fr:"—",du:"—",re:"€3.95 deducted for postal returns",src:"https://www.zara.com/at/en/help-center/HowToReturn"}},
 FR:{"Uniqlo":{sh:"Not confirmed",fr:"—",du:"—",re:"30 days; €2.95 per return label",src:"https://faq-fr.uniqlo.com/articles/en_US/Knowledge/How-do-I-return-my-order-FR"},
     "Loewe":{sh:"Free, 2–6 business days",fr:"Always free",du:"—",re:"Free within 14 days",src:"https://www.loewe.com/eur/de/terms-and-conditions"},
     "Ganni":{sh:"Colissimo €12 · DHL Express €14",fr:"€300 (Colissimo)",du:"—",re:"Not confirmed",src:"https://www.ganni.com/en-fr/help-and-information/delivery.html"}},
 FI:{"Prada":{sh:"Not confirmed",fr:"—",du:"—",re:"Free within 14 days",src:"https://www.prada.com/fi/en/info/faqs/returns"}},
 UK:{"Boden":{sh:"Standard £3.95, 2–3 working days",fr:"£50",du:"—",re:"Not confirmed",src:"https://www.boden.com/pages/orders-deliveries"},
     "Marks & Spencer":{sh:"Not confirmed",fr:"—",du:"—",re:"28 days",src:"https://www.marksandspencer.com/help-and-support/returns-and-refunds"},
     "Massimo Dutti":{sh:"Not confirmed",fr:"—",du:"—",re:"30 days; home collection £3.95 deducted; free in store",src:"https://www.massimodutti.com/gb/help/returns/return-process"}},
 US:{"Ralph Lauren":{sh:"Free with an RL account",fr:"Always (with account)",du:"—",re:"Free within 30 days of shipping",src:"https://www.ralphlauren.com/return-policy/cs-return-policy.html"},
     "Massimo Dutti":{sh:"Not confirmed",fr:"—",du:"—",re:"Always free; 30 days from shipment",src:"https://www.massimodutti.com/us/help/returns/return-process"}},
};

// ===== MORE BRANDS (added 16 Dec 2026; delivery terms not checked yet) =====
// Compact rows: name|country|region|tier|petite(1/0)
const MORE=`Liberty|UK|west|ret|0
Harvey Nichols|UK|west|ret|0
Fenwick|UK|west|ret|0
House of Fraser|UK|west|ret|0
Flannels|UK|west|ret|0
Browns|UK|west|ret|0
Very|UK|west|ret|1
JD Williams|UK|west|ret|1
Debenhams|UK|west|ret|1
TK Maxx|UK|west|ret|0
Secret Sales|UK|west|ret|0
The Outnet|UK|west|ret|0
Bongénie Grieder|CH|west|ret|0
Stockmann|FI|nordic|ret|0
Sokos|FI|nordic|ret|0
Åhléns|SE|nordic|ret|0
NK Nordiska Kompaniet|SE|nordic|ret|0
Boozt|SE|nordic|ret|0
Nelly|SE|nordic|ret|0
Bubbleroom|SE|nordic|ret|1
Illum|DK|nordic|ret|0
Magasin du Nord|DK|nordic|ret|0
Miinto|DK|nordic|ret|0
Steen & Strøm|NO|nordic|ret|0
KaDeWe|DE|west|ret|0
Oberpollinger|DE|west|ret|0
Ludwig Beck|DE|west|ret|0
Engelhorn|DE|west|ret|0
BestSecret|DE|west|ret|0
Otto|DE|west|ret|0
Bonprix|DE|west|ret|1
Printemps|FR|west|ret|0
Le Bon Marché|FR|west|ret|0
La Redoute|FR|west|ret|1
Veepee|FR|west|ret|0
Showroomprivé|FR|west|ret|0
De Bijenkorf|NL|west|ret|0
Wehkamp|NL|west|ret|0
Inno|BE|west|ret|0
Brown Thomas|IE|west|ret|0
Arnotts|IE|west|ret|0
Rinascente|IT|south|ret|0
Coin|IT|south|ret|0
YOOX|IT|south|ret|0
LuisaViaRoma|IT|south|ret|0
Modivo|PL|east|ret|0
Vitkac|PL|east|ret|0
Bergdorf Goodman|US|us|ret|0
Saks Off 5th|US|us|ret|0
Dillard's|US|us|ret|1
Kohl's|US|us|ret|1
JCPenney|US|us|ret|1
Belk|US|us|ret|1
Moda Operandi|US|us|ret|0
6pm|US|us|ret|0
TJ Maxx|US|us|ret|0
Holt Renfrew|CA|ca|ret|0
Isetan Mitsukoshi|JP|jp|ret|0
Takashimaya|JP|jp|ret|0
Hankyu|JP|jp|ret|0
Daimaru Matsuzakaya|JP|jp|ret|0
Lane Crawford|HK|cn|ret|0
Joyce|HK|cn|ret|0
Shinsegae|KR|kr|ret|0
Lotte Department Store|KR|kr|ret|0
Hyundai Department Store|KR|kr|ret|0
29CM|KR|kr|ret|0
Myer|AU|au|ret|1
David Jones|AU|au|ret|0
Ajio|IN|in|ret|0
Tata CLiQ Luxury|IN|in|ret|0
Liverpool|MX|latam|ret|0
El Palacio de Hierro|MX|latam|ret|0
Falabella|CL|latam|ret|0
Dafiti|BR|latam|ret|0
Rodebjer|SE|nordic|pre|0
Hope|SE|nordic|pre|0
House of Dagmar|SE|nordic|pre|0
Nudie Jeans|SE|nordic|pre|0
Gina Tricot|SE|nordic|high|1
Weekday|SE|nordic|high|0
KappAhl|SE|nordic|high|0
Ellos|SE|nordic|ret|0
Twist & Tango|SE|nordic|pre|0
Odd Molly|SE|nordic|pre|0
Malina|SE|nordic|pre|0
Rotate Birger Christensen|DK|nordic|pre|0
Remain Birger Christensen|DK|nordic|pre|0
Stine Goya|DK|nordic|pre|0
Cecilie Bahnsen|DK|nordic|lux|0
Saks Potts|DK|nordic|pre|0
Baum und Pferdgarten|DK|nordic|pre|0
Mads Nørgaard|DK|nordic|pre|0
Notes du Nord|DK|nordic|pre|0
Second Female|DK|nordic|pre|0
Day Birger et Mikkelsen|DK|nordic|pre|0
Gestuz|DK|nordic|pre|0
Munthe|DK|nordic|pre|0
Herskind|DK|nordic|pre|0
Andiata|DK|nordic|pre|0
InWear|DK|nordic|high|0
Part Two|DK|nordic|high|0
Selected Femme|DK|nordic|high|0
Pieces|DK|nordic|high|1
Object|DK|nordic|high|0
Y.A.S|DK|nordic|high|1
Noisy May|DK|nordic|high|1
JDY|DK|nordic|high|1
Envii|DK|nordic|high|0
Minimum|DK|nordic|high|0
Moss Copenhagen|DK|nordic|high|0
Global Funk|DK|nordic|high|0
Rains|DK|nordic|pre|0
Bik Bok|NO|nordic|high|0
Livid|NO|nordic|pre|0
Fwss|NO|nordic|high|0
Ivana Helsinki|FI|nordic|pre|0
Samuji|FI|nordic|pre|0
Makia|FI|nordic|pre|0
R/H|FI|nordic|pre|0
Nanso|FI|nordic|high|0
Aarre|FI|nordic|pre|0
Pull&Bear|ES|south|high|0
Oysho|ES|south|high|0
Lefties|ES|south|high|0
Sfera|ES|south|high|0
Cortefiel|ES|south|high|0
Springfield|ES|south|high|0
Women'secret|ES|south|high|0
El Corte Inglés|ES|south|ret|0
Bimba y Lola|ES|south|pre|0
Adolfo Domínguez|ES|south|pre|0
Purificación García|ES|south|pre|0
Paloma Wool|ES|south|pre|0
Hoss Intropia|ES|south|pre|0
Calzedonia|IT|south|high|0
Intimissimi|IT|south|high|0
Tezenis|IT|south|high|0
OVS|IT|south|high|0
Motivi|IT|south|high|0
Oltre|IT|south|high|0
Liu Jo|IT|south|pre|0
Pinko|IT|south|pre|0
Twinset|IT|south|pre|0
Patrizia Pepe|IT|south|pre|0
Elisabetta Franchi|IT|south|pre|0
Marella|IT|south|pre|0
Pennyblack|IT|south|pre|0
Max&Co.|IT|south|pre|0
Sportmax|IT|south|lux|0
MSGM|IT|south|lux|0
Etro|IT|south|lux|0
Missoni|IT|south|lux|0
Marni|IT|south|lux|0
Emilio Pucci|IT|south|lux|0
Alberta Ferretti|IT|south|lux|0
Ermanno Scervino|IT|south|lux|0
Blumarine|IT|south|lux|0
Moschino|IT|south|lux|0
Diesel|IT|south|pre|0
Golden Goose|IT|south|lux|0
Fabiana Filippi|IT|south|lux|0
Peserico|IT|south|pre|0
Aspesi|IT|south|pre|0
Herno|IT|south|lux|0
120% Lino|IT|south|pre|0
Aniye By|IT|south|pre|0
Kaos|IT|south|high|0
Momonì|IT|south|pre|0
Tod's|IT|south|lux|0
Lion of Porches|PT|south|high|0
Sacoor Brothers|PT|south|high|0
Zeus+Dione|GR|south|pre|0
Topshop|UK|west|high|1
River Island|UK|west|high|1
New Look|UK|west|high|1
Oasis|UK|west|high|1
Warehouse|UK|west|high|1
Wallis|UK|west|high|1
Dorothy Perkins|UK|west|high|1
Coast|UK|west|pre|1
Jigsaw|UK|west|pre|0
Hush|UK|west|pre|0
ME+EM|UK|west|pre|0
Joseph|UK|west|lux|0
Self-Portrait|UK|west|pre|0
Rixo|UK|west|pre|0
Ghost|UK|west|pre|0
L.K.Bennett|UK|west|pre|0
White Stuff|UK|west|high|0
FatFace|UK|west|high|0
Seasalt Cornwall|UK|west|high|0
Joules|UK|west|high|0
Oliver Bonas|UK|west|high|0
Mulberry|UK|west|lux|0
Vivienne Westwood|UK|west|lux|0
Paul Smith|UK|west|lux|0
Temperley London|UK|west|lux|0
Erdem|UK|west|lux|0
Simone Rocha|UK|west|lux|0
JW Anderson|UK|west|lux|0
Roksanda|UK|west|lux|0
Emilia Wickstead|UK|west|lux|0
Jenny Packham|UK|west|lux|0
Needle & Thread|UK|west|pre|0
Nobody's Child|UK|west|high|1
Never Fully Dressed|UK|west|high|0
Omnes|UK|west|high|0
Kitri|UK|west|pre|0
Cefinn|UK|west|pre|0
Aligne|UK|west|pre|0
Damson Madder|UK|west|high|0
Sister Jane|UK|west|high|0
Nasty Gal|UK|west|high|1
Missguided|UK|west|high|1
In The Style|UK|west|high|1
Oh Polly|UK|west|high|0
House of CB|UK|west|pre|0
Club L London|UK|west|high|0
Quiz|UK|west|high|1
Lipsy|UK|west|high|1
Little Mistress|UK|west|high|0
Isabella Oliver|UK|west|pre|0
Farfetch|UK|west|ret|0
Matches|UK|west|ret|0
Selfridges|UK|west|ret|0
Harrods|UK|west|ret|0
John Lewis|UK|west|ret|1
Primark|IE|west|high|0
Isabel Marant|FR|west|lux|0
A.P.C.|FR|west|pre|0
Rouje|FR|west|pre|0
Claudie Pierlot|FR|west|pre|0
The Kooples|FR|west|pre|0
Zadig & Voltaire|FR|west|pre|0
Comptoir des Cotonniers|FR|west|pre|0
Agnès b.|FR|west|pre|0
Sessùn|FR|west|pre|0
Vanessa Bruno|FR|west|pre|0
Gerard Darel|FR|west|pre|0
Iro|FR|west|pre|0
Musier Paris|FR|west|pre|0
Kookaï|FR|west|high|0
Morgan|FR|west|high|0
Naf Naf|FR|west|high|0
Etam|FR|west|high|0
Petit Bateau|FR|west|high|0
Jacquemus|FR|west|lux|0
Ami Paris|FR|west|lux|0
Lemaire|FR|west|lux|0
Patou|FR|west|lux|0
Courrèges|FR|west|lux|0
Rabanne|FR|west|lux|0
Balenciaga|FR|west|lux|0
Lanvin|FR|west|lux|0
Kenzo|FR|west|lux|0
Nina Ricci|FR|west|lux|0
Schiaparelli|FR|west|lux|0
Mugler|FR|west|lux|0
Marine Serre|FR|west|lux|0
Sonia Rykiel|FR|west|lux|0
24S|FR|west|ret|0
Galeries Lafayette|FR|west|ret|0
Marc Cain|DE|west|pre|0
Closed|DE|west|pre|0
Drykorn|DE|west|pre|0
Windsor|DE|west|pre|0
Escada|DE|west|lux|0
Riani|DE|west|pre|0
Luisa Cerano|DE|west|pre|0
Rich & Royal|DE|west|high|0
Lala Berlin|DE|west|pre|0
Bogner|DE|west|lux|0
Hessnatur|DE|west|pre|0
Comma|DE|west|high|0
Street One|DE|west|high|0
Cecil|DE|west|high|0
Tom Tailor|DE|west|high|0
Opus|DE|west|high|0
Someday|DE|west|high|0
Betty Barclay|DE|west|high|0
More & More|DE|west|high|0
Orsay|DE|west|high|0
About You|DE|west|ret|1
Breuninger|DE|west|ret|0
Peek & Cloppenburg|DE|west|ret|0
Wolford|AT|west|lux|0
Tally Weijl|CH|west|high|0
Yendi|CH|west|high|0
Chicorée|CH|west|high|0
Calida|CH|west|pre|0
Zimmerli|CH|west|lux|0
Fogal|CH|west|lux|0
Globus|CH|west|ret|0
Manor|CH|west|ret|0
G-Star Raw|NL|west|pre|0
Mexx|NL|west|high|0
Vanilia|NL|west|high|0
Expresso|NL|west|high|0
Studio Anneloes|NL|west|high|0
Fabienne Chapot|NL|west|pre|0
Alix The Label|NL|west|pre|0
Josh V|NL|west|pre|0
Viktor&Rolf|NL|west|lux|0
Essentiel Antwerp|BE|west|pre|0
Bellerose|BE|west|pre|0
Dries Van Noten|BE|west|lux|0
Ann Demeulemeester|BE|west|lux|0
Natan|BE|west|lux|0
Xandres|BE|west|pre|0
Caroline Biss|BE|west|pre|0
JBC|BE|west|high|0
Cropp|PL|east|high|0
Top Secret|PL|east|high|0
Tatuum|PL|east|high|0
Simple CP|PL|east|pre|0
Bizuu|PL|east|pre|0
Le Collet|PL|east|pre|0
LaMania|PL|east|pre|0
Ania Kuczyńska|PL|east|pre|0
Gosia Baczyńska|PL|east|lux|0
MISBHV|PL|east|pre|0
Robert Kupisz|PL|east|pre|0
Aeron|HU|east|pre|0
Litkovska|UA|east|pre|0
Frolov|UA|east|pre|0
Ksenia Schnaider|UA|east|pre|0
Sleeper|UA|east|pre|0
The Coat by Katya Silchenko|UA|east|pre|0
Anna October|UA|east|pre|0
Jean Gritsfeldt|UA|east|pre|0
Ivo Nikkolo|EE|east|pre|0
Ioana Ciolacu|RO|east|pre|0
Koton|TR|east|high|0
LC Waikiki|TR|east|high|0
DeFacto|TR|east|high|0
Mavi|TR|east|high|0
Ipekyol|TR|east|pre|0
Machka|TR|east|pre|0
Vakko|TR|east|lux|0
Beymen|TR|east|ret|0
Trendyol|TR|east|ret|0
Michael Kors|US|us|pre|1
Kate Spade|US|us|pre|0
Tory Burch|US|us|lux|0
Calvin Klein|US|us|pre|0
Tommy Hilfiger|US|us|pre|0
DKNY|US|us|pre|0
Anne Klein|US|us|high|1
Theory|US|us|pre|1
Vince|US|us|pre|0
Rag & Bone|US|us|pre|0
Alice + Olivia|US|us|pre|0
Diane von Furstenberg|US|us|pre|0
Veronica Beard|US|us|pre|0
Staud|US|us|pre|0
Ulla Johnson|US|us|pre|0
Simkhai|US|us|pre|0
A.L.C.|US|us|pre|0
Cinq à Sept|US|us|pre|0
Tibi|US|us|pre|0
Khaite|US|us|lux|0
Altuzarra|US|us|lux|0
Gabriela Hearst|US|us|lux|0
Brandon Maxwell|US|us|lux|0
Badgley Mischka|US|us|lux|0
Tadashi Shoji|US|us|pre|1
Adrianna Papell|US|us|high|1
Eliza J|US|us|high|1
Lauren Ralph Lauren|US|us|pre|1
Le Suit|US|us|high|1
Tahari|US|us|high|1
Free People|US|us|high|0
Anthropologie|US|us|high|1
Urban Outfitters|US|us|high|0
Abercrombie & Fitch|US|us|high|1
Hollister|US|us|high|0
American Eagle|US|us|high|0
Old Navy|US|us|high|1
Athleta|US|us|pre|1
Express|US|us|high|0
Chico's|US|us|high|1
J.Jill|US|us|high|1
Eileen Fisher|US|us|pre|1
Lands' End|US|us|high|1
L.L.Bean|US|us|high|1
Lulus|US|us|high|1
Spanx|US|us|pre|1
Mother|US|us|pre|0
Frame|US|us|pre|0
Paige|US|us|pre|1
Agolde|US|us|pre|0
Citizens of Humanity|US|us|pre|0
Levi's|US|us|high|0
Good American|US|us|pre|0
Doen|US|us|pre|0
Christy Dawn|US|us|pre|0
LoveShackFancy|US|us|pre|0
Hill House Home|US|us|pre|0
Cult Gaia|US|us|pre|0
Rails|US|us|pre|0
Sanctuary|US|us|high|1
Vince Camuto|US|us|high|1
Quince|US|us|high|0
Revolve|US|us|ret|0
Shopbop|US|us|ret|0
Nordstrom|US|us|ret|1
Nordstrom Rack|US|us|ret|1
Saks Fifth Avenue|US|us|ret|0
Bloomingdale's|US|us|ret|1
Neiman Marcus|US|us|ret|0
Macy's|US|us|ret|1
Lululemon|CA|ca|pre|0
Arc'teryx|CA|ca|pre|0
Canada Goose|CA|ca|lux|0
Moose Knuckles|CA|ca|lux|0
Smythe|CA|ca|pre|0
Sentaler|CA|ca|lux|0
Hilary MacMillan|CA|ca|pre|0
Judith & Charles|CA|ca|pre|1
Babaton|CA|ca|pre|0
Wilfred|CA|ca|pre|0
Frank And Oak|CA|ca|high|0
Kotn|CA|ca|high|0
Kit and Ace|CA|ca|pre|0
Line the Label|CA|ca|pre|0
Dynamite|CA|ca|high|0
Garage|CA|ca|high|0
Reitmans|CA|ca|high|1
Laura|CA|ca|high|1
Simons|CA|ca|ret|0
Ssense|CA|ca|ret|0
Junya Watanabe|JP|jp|lux|0
Undercover|JP|jp|lux|0
Mame Kurogouchi|JP|jp|lux|0
Toga|JP|jp|lux|0
Hyke|JP|jp|pre|0
Fray I.D|JP|jp|pre|0
Lily Brown|JP|jp|pre|0
Mercuryduo|JP|jp|high|0
Moussy|JP|jp|high|0
Sly|JP|jp|high|0
Earth Music & Ecology|JP|jp|high|0
Lowrys Farm|JP|jp|high|0
Global Work|JP|jp|high|0
Niko and…|JP|jp|high|0
Journal Standard|JP|jp|pre|0
Ships|JP|jp|pre|0
Tomorrowland|JP|jp|pre|0
Nano Universe|JP|jp|pre|0
Urban Research|JP|jp|pre|0
Mila Owen|JP|jp|pre|0
Emmi|JP|jp|pre|0
23区|JP|jp|pre|0
Cecil McBee|JP|jp|high|0
Pierrot|JP|jp|high|0
Kapital|JP|jp|pre|0
Zozotown|JP|jp|ret|0
JNBY|CN|cn|pre|0
Bosideng|CN|cn|pre|0
Metersbonwe|CN|cn|high|0
Semir|CN|cn|high|0
Lily|CN|cn|high|0
Eifini|CN|cn|pre|0
Marisfrolg|CN|cn|pre|0
Ochirly|CN|cn|high|0
Five Plus|CN|cn|high|0
Mo&Co.|CN|cn|pre|0
Edition|CN|cn|pre|0
La Chapelle|CN|cn|high|0
Dazzle|CN|cn|pre|0
Koradior|CN|cn|pre|0
Exception de Mixmind|CN|cn|pre|0
Zuczug|CN|cn|pre|0
Short Sentence|CN|cn|pre|0
Particle Fever|CN|cn|pre|0
Ricostru|CN|cn|pre|0
Feng Chen Wang|CN|cn|lux|0
Susan Fang|CN|cn|lux|0
Rui Zhou|CN|cn|pre|0
Angel Chen|CN|cn|pre|0
Samuel Gui Yang|CN|cn|pre|0
Shanghai Tang|HK|cn|lux|0
Moiselle|HK|cn|pre|0
I.T|HK|cn|ret|0
Shiatzy Chen|TW|cn|lux|0
Zimmermann|AU|au|lux|0
Aje|AU|au|pre|0
Camilla|AU|au|lux|0
Scanlan Theodore|AU|au|pre|0
Sir.|AU|au|pre|0
Alémais|AU|au|pre|0
Bec + Bridge|AU|au|pre|0
Faithfull the Brand|AU|au|pre|0
Réalisation Par|AU|au|pre|0
Rebecca Vallance|AU|au|pre|0
Nicholas|AU|au|pre|0
Dion Lee|AU|au|lux|0
Country Road|AU|au|pre|0
Witchery|AU|au|high|0
Seed Heritage|AU|au|high|0
Sportsgirl|AU|au|high|0
Portmans|AU|au|high|1
Forever New|AU|au|high|1
Review|AU|au|pre|1
Cue|AU|au|pre|0
Veronika Maine|AU|au|pre|0
Saba|AU|au|pre|0
Trenery|AU|au|pre|0
Princess Polly|AU|au|high|1
Showpo|AU|au|high|0
Meshki|AU|au|high|0
Hello Molly|AU|au|high|0
Beginning Boutique|AU|au|high|0
White Fox Boutique|AU|au|high|0
Kookai Australia|AU|au|high|0
Bardot|AU|au|high|0
Decjuba|AU|au|high|1
Sussan|AU|au|high|0
Rockmans|AU|au|high|0
Jacqui E|AU|au|high|0
Cotton On|AU|au|high|0
Assembly Label|AU|au|pre|0
Spell|AU|au|pre|0
Arnhem|AU|au|pre|0
Auguste The Label|AU|au|pre|0
Dissh|AU|au|high|0
Sheike|AU|au|high|0
Peppermayo|AU|au|high|0
Tigerlily|AU|au|pre|0
The Iconic|AU|au|ret|0
Karen Walker|NZ|au|pre|0
Kate Sylvester|NZ|au|pre|0
Zambesi|NZ|au|lux|0
Twenty-Seven Names|NZ|au|pre|0
Juliette Hogan|NZ|au|pre|0
Wynn Hamlyn|NZ|au|pre|0
Maggie Marilyn|NZ|au|pre|0
Kowtow|NZ|au|pre|0
Glassons|NZ|au|high|0
Ader Error|KR|kr|pre|0
Andersson Bell|KR|kr|pre|0
Low Classic|KR|kr|pre|0
Recto|KR|kr|pre|0
Wooyoungmi|KR|kr|lux|0
Minjukim|KR|kr|pre|0
Kimhēkim|KR|kr|pre|0
Rokh|KR|kr|lux|0
Mardi Mercredi|KR|kr|high|0
Thisisneverthat|KR|kr|high|0
8seconds|KR|kr|high|0
Spao|KR|kr|high|0
Mixxo|KR|kr|high|0
Stylenanda|KR|kr|high|0
Chuu|KR|kr|high|0
Nain|KR|kr|high|0
System|KR|kr|pre|0
Time|KR|kr|pre|0
Mine|KR|kr|pre|0
SJSJ|KR|kr|pre|0
Lucky Chouette|KR|kr|pre|0
Musinsa|KR|kr|ret|0
W Concept|KR|kr|ret|0
YesStyle|HK|kr|ret|1
Love Bonito|SG|sea|high|1
Beyond the Vines|SG|sea|pre|0
In Good Company|SG|sea|pre|0
The Editor's Market|SG|sea|high|0
Our Second Nature|SG|sea|high|0
Ong Shunmugam|SG|sea|pre|0
Pomelo|TH|sea|high|0
Sretsis|TH|sea|pre|0
Disaya|TH|sea|pre|0
Greyhound Original|TH|sea|pre|0
Kloset|TH|sea|pre|0
Vatanika|TH|sea|lux|0
Cotton Ink|ID|sea|high|0
Biyan|ID|sea|lux|0
Bench|PH|sea|high|0
FashionValet|MY|sea|ret|0
Zalora|SG|sea|ret|1
Sabyasachi|IN|in|lux|0
Manish Malhotra|IN|in|lux|0
Tarun Tahiliani|IN|in|lux|0
Anamika Khanna|IN|in|lux|0
Rahul Mishra|IN|in|lux|0
Gaurav Gupta|IN|in|lux|0
Anita Dongre|IN|in|pre|0
Ritu Kumar|IN|in|pre|0
Masaba|IN|in|pre|0
Raw Mango|IN|in|pre|0
Péro|IN|in|pre|0
Bodice|IN|in|pre|0
Nicobar|IN|in|pre|0
Good Earth|IN|in|pre|0
FabIndia|IN|in|high|0
W for Woman|IN|in|high|0
Biba|IN|in|high|0
Global Desi|IN|in|high|0
AND|IN|in|high|0
Jaypore|IN|in|high|0
Myntra|IN|in|ret|0
Nykaa Fashion|IN|in|ret|0
Farm Rio|BR|latam|pre|0
Osklen|BR|latam|pre|0
Adriana Degreas|BR|latam|pre|0
PatBO|BR|latam|pre|0
Animale|BR|latam|pre|0
Lenny Niemeyer|BR|latam|pre|0
Johanna Ortiz|CO|latam|lux|0
Silvia Tcherassi|CO|latam|lux|0
Agua by Agua Bendita|CO|latam|pre|0
Carla Fernández|MX|latam|pre|0
Pineda Covalin|MX|latam|pre|0
Rapsodia|AR|latam|high|0
Jazmín Chebar|AR|latam|pre|0
Kuna|PE|latam|pre|0
Elie Saab|LB|mea|lux|0
Zuhair Murad|LB|mea|lux|0
Georges Hobeika|LB|mea|lux|0
Rami Kadi|LB|mea|lux|0
Azzi & Osta|LB|mea|lux|0
Reem Acra|LB|mea|lux|0
Lisa Folawiyo|NG|mea|pre|0
Orange Culture|NG|mea|pre|0
Maki Oh|NG|mea|pre|0
Andrea Iyamah|NG|mea|pre|0
Thebe Magugu|ZA|mea|lux|0
MaXhosa Africa|ZA|mea|pre|0
Rich Mnisi|ZA|mea|pre|0
Mr Price|ZA|mea|high|0
Woolworths|ZA|mea|high|0
Truworths|ZA|mea|high|0
Comme Il Faut|IL|mea|pre|0
Castro|IL|mea|high|0
Renuar|IL|mea|high|0
Inbal Dror|IL|mea|lux|0
Ounass|AE|mea|ret|0
Namshi|AE|mea|ret|0`.split('\n').map(l=>{const [n,c,r,t,p]=l.split('|');return {n,c,r,t,p:p==='1'?1:0,ch:null};});
{const have=new Set(BR.map(b=>b.n.toLowerCase()));MORE.forEach(b=>{if(!have.has(b.n.toLowerCase())){have.add(b.n.toLowerCase());BR.push(b);}});}
const CN2={CL:"Chile",AU:"Australia",NZ:"New Zealand",KR:"South Korea",SG:"Singapore",TH:"Thailand",ID:"Indonesia",PH:"Philippines",MY:"Malaysia",IN:"India",BR:"Brazil",CO:"Colombia",MX:"Mexico",AR:"Argentina",PE:"Peru",LB:"Lebanon",NG:"Nigeria",ZA:"South Africa",IL:"Israel",TR:"Turkey",AE:"United Arab Emirates",BE:"Belgium",IE:"Ireland",HK:"Hong Kong",TW:"Taiwan",GR:"Greece",RO:"Romania",EE:"Estonia",CH:"Switzerland"};

// Terms read on 16 Dec 2026 from the stores' own sites
{const g=BR.find(b=>b.n==="Globus");if(g)g.ch={sh:"Free over CHF 150 (cost below that not confirmed)",fr:"CHF 150",du:"Swiss shop, CHF prices",re:"Free returns, or return in a Globus store",src:"https://www.globus.ch/"};
OTHER.UK=OTHER.UK||{};OTHER.UK["Liberty"]={sh:"Free UK delivery over £100",fr:"£100",du:"—",re:"Free; 30 days",src:"https://www.libertylondon.com/uk/information/delivery-and-returns.html"};}

// ===== GARMENT ILLUSTRATIONS (shaded, coloured and cut by each listing's own description) =====
let ARTN=0;
const COLW=[["bottle teal","#1f5c5a"],["regal plum","#5b2a4c"],["ice blue","#c9dce6"],["sky blue","#9fc4e3"],["ice sage","#c3d1c0"],["buttercream","#f2e3ad"],["navy","#22304d"],["mocha","#7b5c4a"],["wine","#6c2333"],["black","#1f1d1d"],["white","#f5f2ec"],["cream","#efe5d1"],["ivory","#f1eadb"],["grey","#8f9195"],["gray","#8f9195"],["brown","#7a5236"],["bark","#6f5746"],["blue","#5f80b3"],["teal","#2b6b68"],["sage","#b7c6b1"],["plum","#5b2a4c"],["pink","#e3a9b5"],["red","#a8303a"],["green","#5d7a55"],["camel","#b88b5a"],["beige","#d8c6a8"],["linen","#d9ccb2"],["metallic","#a7b0ba"],["denim","#5a7397"]];
const CATCOL={Dresses:"#c79f93",Outerwear:"#8b7e70",Trousers:"#3d3c3e",Tops:"#ebe3d7",Knitwear:"#b7a48d",Skirts:"#3d3c3e",Jumpsuits:"#2f3a4a"};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const toh=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(h,t,p)=>{const a=hx(h),b=hx(t);return toh(a.map((v,i)=>v+(b[i]-v)*p));};
const lum=h=>{const [r,g,b]=hx(h);return (0.299*r+0.587*g+0.114*b)/255;};
function colourOf(d){const n=d.name.toLowerCase();for(const [w,c] of COLW)if(new RegExp("(^|[^a-z])"+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"([^a-z]|$)").test(n))return c;return CATCOL[d.category]||"#b9ab9b";}
function patternOf(n){n=n.toLowerCase();
 if(/sequin/.test(n))return'sequin';if(/pinstripe|stripe/.test(n))return'stripe';if(/check/.test(n))return'check';if(/houndstooth/.test(n))return'hound';
 if(/floral|printed|print|embroider|applique/.test(n))return'floral';if(/jacquard/.test(n))return'jacq';if(/lace|burnout|organza/.test(n))return'lace';if(/ribbed|knit/.test(n))return'rib';return'';}
function patDef(id,p,base){const a=mix(base,lum(base)<.45?'#ffffff':'#000000',.35),b=lum(base)<.45?'#f0c9a8':'#b24f43',c=lum(base)<.45?'#9fc0b5':'#4f7a6f';
 return {sequin:`<pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#fff" opacity=".55"/><circle cx="4.5" cy="4.5" r=".9" fill="${a}" opacity=".7"/></pattern>`,
 stripe:`<pattern id="${id}" width="5" height="10" patternUnits="userSpaceOnUse"><path d="M2.5 0V10" stroke="${a}" stroke-width=".6" opacity=".8"/></pattern>`,
 check:`<pattern id="${id}" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 6H12M6 0V12" stroke="${a}" stroke-width="2.2" opacity=".45"/></pattern>`,
 hound:`<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0h4v4H0zM4 4h4v4H4z" fill="${a}" opacity=".45"/></pattern>`,
 floral:`<pattern id="${id}" width="22" height="22" patternUnits="userSpaceOnUse"><g opacity=".75"><circle cx="5" cy="6" r="2.6" fill="${b}"/><circle cx="5" cy="6" r="1" fill="#f6e7c8"/><circle cx="16" cy="15" r="2.2" fill="${c}"/><circle cx="16" cy="15" r=".8" fill="#f6e7c8"/><path d="M8 9q3 2 5 0M12 18q-3 2-5 0" stroke="${c}" stroke-width=".7" fill="none"/></g></pattern>`,
 jacq:`<pattern id="${id}" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M7 1L13 7L7 13L1 7Z" fill="none" stroke="${a}" stroke-width=".7" opacity=".6"/><circle cx="7" cy="7" r="1.3" fill="${a}" opacity=".5"/></pattern>`,
 lace:`<pattern id="${id}" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2.4" fill="none" stroke="${a}" stroke-width=".6" opacity=".7"/><circle cx="0" cy="0" r="1.2" fill="none" stroke="${a}" stroke-width=".5" opacity=".6"/></pattern>`,
 rib:`<pattern id="${id}" width="3.5" height="10" patternUnits="userSpaceOnUse"><path d="M1.75 0V10" stroke="${a}" stroke-width=".55" opacity=".45"/></pattern>`}[p]||'';}
const MIR=s=>`<g transform="matrix(-1 0 0 1 160 0)">${s}</g>`;
function sleeve(kind){ // left sleeve paths; mirrored for right
 return {long:'M62 23 Q51 28 48 52 L42 126 Q47 130 54 127 L59 62 Z',elbow:'M62 23 Q51 28 48 52 L45 86 Q51 90 57 87 L59 60 Z',cap:'M62 23 Q52 27 50 42 L59 46 Z',
  balloon:'M62 23 Q48 28 44 56 Q36 92 44 116 Q50 122 56 118 L54 112 Q58 80 59 60 Z',tulip:'M62 23 Q48 30 46 48 Q52 54 60 50 Z',flounce:'M62 23 Q52 30 50 60 Q42 96 38 112 Q50 120 62 112 Q58 90 60 62 Z'}[kind]||'';}
function dressShape(o){const W=o.waist||88,H=o.hem,hw=o.hw;
 const neck={v:'Q72 28 80 46 Q88 28 96 22',crew:'Q80 34 96 22',mock:'Q80 30 96 22',sweet:'L66 34 Q72 29 80 37 Q88 29 94 34 L96 22',square:'L67 36 L93 36 L96 22',surplice:'Q76 34 88 52 Q92 32 96 22'}[o.neck||'crew'];
 if(o.neck==='off')return `M54 38 Q80 46 106 38 Q106 64 ${96} ${W} Q${80+hw*.55} ${(W+H)/2} ${80+hw} ${H} Q80 ${H+8} ${80-hw} ${H} Q${80-hw*.55} ${(W+H)/2} 64 ${W} Q54 64 54 38 Z`;
 if(o.neck==='bandeau')return `M60 40 Q80 44 100 40 Q102 64 ${96} ${W} Q${80+hw*.55} ${(W+H)/2} ${80+hw} ${H} Q80 ${H+8} ${80-hw} ${H} Q${80-hw*.55} ${(W+H)/2} 64 ${W} Q58 64 60 40 Z`;
 return `M64 22 ${neck} Q104 30 102 48 Q100 70 96 ${W} Q${80+hw*.55} ${(W+H)/2} ${80+hw} ${H} Q80 ${H+8} ${80-hw} ${H} Q${80-hw*.55} ${(W+H)/2} 64 ${W} Q60 70 58 48 Q56 30 64 22 Z`;}
function dressFolds(o){const W=o.waist||88,H=o.hem,hw=o.hw;return `M64 ${W} Q80 ${W+4} 96 ${W} M80 ${W+6} Q79 ${(W+H)/2} 76 ${H} M70 ${W+4} Q62 ${(W+H)/2} ${80-hw*.6} ${H} M90 ${W+4} Q99 ${(W+H)/2} ${80+hw*.6} ${H}`;}
function plan(d){const n=d.name.toLowerCase(),c=d.category;
 if(c==='Dresses'){
  const o={neck:'crew',hem:172,hw:40,sl:''};
  if(/gown|maxi/.test(n)){o.hem=212;o.hw=/ballgown/.test(n)?64:/column|bandeau/.test(n)?30:48;}
  if(/mini|tunic/.test(n)){o.hem=132;o.hw=30;} if(/tea length/.test(n)){o.hem=188;o.hw=48;}
  if(/slip/.test(n)){o.neck='v';o.hw=36;o.strap=1;}
  if(/sweetheart/.test(n))o.neck='sweet'; if(/v-neck|front-split/.test(n))o.neck='v'; if(/surplice/.test(n))o.neck='surplice';
  if(/off-the-shoulder/.test(n))o.neck='off'; if(/bandeau/.test(n))o.neck='bandeau'; if(/mock|high neck|collar/.test(n))o.neck='mock';
  if(/long-sleeve|illusion|collar|high neck/.test(n))o.sl='long'; if(/elbow/.test(n))o.sl='elbow'; if(/balloon/.test(n))o.sl='balloon';
  if(/tulip/.test(n))o.sl='tulip'; if(/crew-neck gown|margot/.test(n))o.sl='cap'; if(/sheath/.test(n)){o.hw=24;o.hem=160;}
  if(d.brand==='Marc Cain'||d.brand==='Armani Exchange')o.sl='cap';
  if(/cut-out|cut out/.test(n))o.cut=1; if(/tiered/.test(n))o.tier=1; if(/tie waist|wrap waist|bust tie/.test(n))o.tie=1;
  return {kind:'dress',o};}
 if(c==='Outerwear'){if(/puffer/.test(n))return{kind:'puffer'};if(/windbreaker/.test(n))return{kind:'wind'};if(/coat/.test(n))return{kind:'coat',belt:/belted|wrap/.test(n),db:/lady day/.test(n)};
  return {kind:'blazer',open:/open front|split sleeve|funnel/.test(n),two:/two button/.test(n)};}
 if(c==='Trousers'){if(/jeans/.test(n))return{kind:'trouser',leg:/barrel/.test(n)?'barrel':'straight',jeans:1};if(/legging/.test(n))return{kind:'trouser',leg:'slim',stirrup:1};
  return {kind:'trouser',leg:/flare/.test(n)?'flare':/wide/.test(n)?'wide':/ankle/.test(n)?'slim':'straight',pleat:/pleat/.test(n)};}
 if(c==='Skirts')return{kind:'skirt'};
 if(c==='Knitwear')return /button up|cardigan/.test(n)?{kind:'cardigan'}:{kind:'knit'};
 if(c==='Jumpsuits')return /unitard|romper/.test(n)?{kind:'romper'}:{kind:'jumpsuit'};
 return {kind:'blouse',tie:/tie neck/.test(n),ruffle:/ruffle|flounce/.test(n),flounce:/flounce/.test(n)};}
function build(p){ // returns {sil:[paths], det:'detail paths', btn:[[x,y]]}
 const k=p.kind;
 if(k==='dress'){const o=p.o,sil=[dressShape(o)];let det=dressFolds(o);
  if(o.sl){const s=sleeve(o.sl);sil.unshift(s,'MIR:'+s);}
  if(o.strap)det+=' M66 22 L67 12 M94 22 L93 12';
  if(o.tier)det+=` M${80-o.hw*.45} 120 Q80 126 ${80+o.hw*.45} 120 M${80-o.hw*.7} 148 Q80 154 ${80+o.hw*.7} 148`;
  if(o.tie)det+=' M80 90 q-9 -7 -14 0 q5 6 14 0 q9 -7 14 0 q-5 6 -14 0 M80 90 l-6 18 M80 90 l7 17';
  if(o.cut)det+=' M72 64 q8 8 16 0 q-8 -6 -16 0';
  return {sil,det};}
 if(k==='blazer'||k==='coat'){const hem=k==='coat'?198:142,sil=['M58 24 Q46 30 44 56 L38 '+(hem-4)+' L50 '+(hem-2)+' L56 70 Z','MIR:M58 24 Q46 30 44 56 L38 '+(hem-4)+' L50 '+(hem-2)+' L56 70 Z',
  `M58 24 L70 19 Q80 22 90 19 L102 24 Q112 30 110 52 L${k==='coat'?116:112} ${hem} Q80 ${hem+6} ${k==='coat'?44:48} ${hem} L50 52 Q48 30 58 24 Z`];
  let det=`M70 19 L63 38 L69 42 L65 48 L78 ${p.open?150:84} M90 19 L97 38 L91 42 L95 48 L82 ${p.open?150:84}`;
  if(!p.open)det+=` M80 84 L81 ${hem+4}`; det+=` M54 ${hem-38} h18 M88 ${hem-38} h18 M40 ${hem-14} l12 2 M120 ${hem-14} l-12 2 M66 60 Q64 100 66 ${hem-6} M94 60 Q96 100 94 ${hem-6}`;
  const btn=p.open?[]:k==='coat'&&p.db?[[72,98],[88,98],[72,122],[88,122]]:p.two?[[81,96],[81,116]]:[[81,98]];
  if(p.belt)det+=` M48 112 Q80 118 112 112 M48 120 Q80 126 112 120 M80 118 l-8 30 M80 118 l6 32`;
  return {sil,det,btn};}
 if(k==='puffer'||k==='wind'){const sil=['M58 28 Q44 34 42 62 Q36 100 40 136 Q47 141 54 137 L58 72 Z','MIR:M58 28 Q44 34 42 62 Q36 100 40 136 Q47 141 54 137 L58 72 Z',
  'M58 28 L64 14 H96 L102 28 Q114 36 112 62 L114 146 Q80 154 46 146 L48 62 Q46 36 58 28 Z'];
  let det='M80 14 V150 M64 28 H96';
  if(k==='puffer')det+=' M48 52 Q80 58 112 52 M48 74 Q80 80 112 74 M48 96 Q80 102 113 96 M47 118 Q80 124 113 118 M41 80 Q48 82 56 80 M40 106 Q47 108 55 106 M119 80 Q112 82 104 80 M120 106 Q113 108 105 106';
  else det+=' M47 138 Q80 144 113 138 M76 140 l-2 12 M84 140 l2 12 M52 70 l12 26 M108 70 l-12 26';
  return {sil,det};}
 if(k==='trouser'){const L={wide:'M50 32 L110 32 L124 210 L88 210 L80 82 L72 210 L36 210 Z',straight:'M50 32 L110 32 L114 210 L86 210 L80 82 L74 210 L46 210 Z',
  flare:'M50 32 L110 32 L106 140 Q112 182 126 210 L88 210 Q86 172 83 140 L80 82 L77 140 Q74 172 72 210 L34 210 Q48 182 54 140 Z',
  barrel:'M50 32 L110 32 Q126 122 108 210 L88 210 Q92 140 80 84 Q68 140 72 210 L52 210 Q34 122 50 32 Z',slim:'M52 32 L108 32 L102 206 L88 206 L80 82 L72 206 L58 206 Z'}[p.leg];
  const sil=['M50 20 H110 V32 H50 Z',L];let det='M80 32 Q82 52 80 66 M53 34 Q60 48 55 58 M107 34 Q100 48 105 58 M66 36 L64 206 M94 36 L96 206';
  if(p.pleat)det+=' M62 32 L60 56 M98 32 L100 56';
  if(p.jeans)det+=' M58 20 V32 M80 20 V32 M102 20 V32 M98 36 h8 v7 h-8 Z';
  if(p.stirrup)det+=' M60 206 Q66 214 72 206 M88 206 Q94 214 100 206';
  return {sil,det,btn:[[80,26]],stitch:p.jeans?'#c98a3c':''};}
 if(k==='skirt')return {sil:['M54 26 H106 V36 H54 Z','M54 36 L106 36 L120 172 Q80 180 40 172 Z'],det:'M62 36 L52 174 M71 36 L66 176 M80 36 V178 M89 36 L94 176 M98 36 L108 174',btn:[[100,31]]};
 if(k==='knit'||k==='cardigan'){const sil=['M58 24 Q44 30 42 58 L36 126 L50 130 L56 66 Z','MIR:M58 24 Q44 30 42 58 L36 126 L50 130 L56 66 Z','M58 24 Q80 32 102 24 Q114 30 112 58 L110 146 Q80 152 50 146 L48 58 Q46 30 58 24 Z'];
  let det='M66 25 Q80 36 94 25 M66 29 Q80 40 94 29 M50 136 Q80 142 110 136 M37 118 L50 121 M123 118 L110 121';
  const btn=[];if(k==='cardigan'){det+=' M80 34 V150';[52,72,92,112,132].forEach(y=>btn.push([84,y]));}
  return {sil,det,btn};}
 if(k==='jumpsuit')return {sil:[sleeve('cap'),'MIR:'+sleeve('cap'),'M64 22 L72 20 L80 36 L88 20 L96 22 Q104 30 102 50 L98 92 L112 210 L86 210 L80 120 L74 210 L48 210 L62 92 L58 50 Q56 30 64 22 Z'],
  det:'M72 20 L76 30 L80 36 M88 20 L84 30 L80 36 M80 36 V92 M62 92 Q80 98 98 92 M62 98 Q80 104 98 98 M68 120 L64 208 M92 120 L96 208',btn:[[80,52],[80,70]]};
 if(k==='romper')return {sil:['M64 30 L66 40 Q72 34 80 42 Q88 34 94 40 L96 30 Q104 40 102 60 L100 96 Q104 116 110 134 L84 136 L80 120 L76 136 L50 134 Q56 116 60 96 L58 60 Q56 40 64 30 Z'],det:'M64 30 L66 14 M96 30 L94 14 M60 96 Q80 100 100 96'};
 // blouse
 const sil=[p.flounce?sleeve('flounce'):'M60 24 Q48 30 44 54 L38 128 L50 131 L56 66 Z',p.flounce?'MIR:'+sleeve('flounce'):'MIR:M60 24 Q48 30 44 54 L38 128 L50 131 L56 66 Z','M60 24 Q80 30 100 24 Q112 30 112 54 L108 142 Q80 148 52 142 L48 54 Q48 30 60 24 Z'];
 let det='M80 30 V144',btn=[[82,52],[82,72],[82,92],[82,112]];
 if(p.tie){det+=' M70 26 Q80 40 90 26 M80 38 q-10 -6 -16 2 q6 6 16 -2 q10 -6 16 2 q-6 6 -16 -2 M80 38 l-8 26 M80 38 l7 28';btn=btn.slice(1);}
 else if(p.ruffle)det+=' M68 26 q4 6 8 0 q4 6 8 0 q4 6 8 0 M80 30 q-4 8 0 14 q4 8 0 14 q-4 8 0 14';
 else det+=' M66 24 L72 36 L80 30 L88 36 L94 24';
 return {sil,det,btn};}
function art(d){const id='g'+(++ARTN),base=colourOf(d),pat=patternOf(d.name),dark=lum(base)<.4;
 const lite=mix(base,'#ffffff',.22),shade=mix(base,'#000000',.24),edge=dark?mix(base,'#ffffff',.28):mix(base,'#000000',.45),det=dark?mix(base,'#ffffff',.4):mix(base,'#000000',.38);
 const B=build(plan(d)),paths=B.sil.map(s=>s.startsWith('MIR:')?MIR(`<path d="${s.slice(4)}"/>`):`<path d="${s}"/>`).join('');
 const btn=(B.btn||[]).map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.3" fill="${mix(base,dark?'#ffffff':'#000000',.5)}"/><circle cx="${x-.7}" cy="${y-.7}" r=".7" fill="#fff" opacity=".5"/>`).join('');
 return `<svg viewBox="0 0 160 228" role="img" aria-label="${esc(d.name)}"><defs><linearGradient id="${id}s" x1="0" x2="1"><stop offset="0" stop-color="${lite}"/><stop offset=".45" stop-color="${base}"/><stop offset="1" stop-color="${shade}"/></linearGradient>
 <linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>${pat?patDef(id+'p',pat,base):''}</defs>
 
 <g fill="url(#${id}s)" stroke="${edge}" stroke-width="1.1" stroke-linejoin="round">${paths}</g>
 <g fill="url(#${id}v)">${paths}</g>
 ${pat?`<g fill="url(#${id}p)">${paths}</g>`:''}
 <path d="${B.det}" fill="none" stroke="${B.stitch||det}" stroke-width=".9" stroke-linecap="round" opacity=".55" ${B.stitch?'stroke-dasharray="2 1.6"':''}/>${btn}</svg>`;}
const $=id=>document.getElementById(id);

// ===== LOCALE =====
// Units per 1 CHF, approximate mid-December 2026 rates.
const RATE={CHF:1,EUR:1.08,USD:1.18,GBP:0.92};
const SYM={CHF:"CHF ",EUR:"€",USD:"$",GBP:"£"};
const COUNTRIES={CH:"CHF",DE:"EUR",AT:"EUR",FR:"EUR",IT:"EUR",FI:"EUR",UK:"GBP",US:"USD"};
const T={
en:{name:"English",deliverTo:"Deliver to",currency:"Currency",language:"Language",eyebrow:"Curated petite markdowns",lede:"Seventy per cent off or more · under 110 · sizes XXS to S",pieces:"Pieces",brandsStat:"Brands",avgOff:"Avg. off",from:"From",tabDeals:"Deals",tabBrands:"Brand directory",search:"Search coats, silk, black tie…",filters:"Filters",allStyles:"All styles",all:"All",size:"Size",category:"Category",wash:"Wash method",brand:"Brand",region:"Region",shopCur:"Shop currency",sort:"Sort",sDisc:"Biggest discount",sAsc:"Price: low to high",sDesc:"Price: high to low",sBrand:"Brand A–Z",near:"Include near-misses (60–69%)",clear:"Clear all",allPieces:"All pieces",piece:"piece",piecesN:"pieces",empty:"Nothing matches just now — try loosening a filter.",save:"Save",fabric:"Fabric",care:"Care",shopAt:"Shop at",nearTag:"Near-miss",approx:"approx.",charged:"charged as",
footDeals:"Sizes show the retailer's own labels (PS = petite small; 2P/4P/6P = US petite 2/4/6; UK 4–8 ≈ XXS–S). Material and wash method come from each retailer's listing; \"See label\" means the retailer doesn't state it; \"See product page\" means we read the piece from the shop's size-filtered sale list and haven't copied those details yet. Prices checked 15–16 December 2026; the 70% and under-110 rules apply in the shop's own currency.",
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
T.en.tagline='Small sizes, big markdowns, small prices: everything under 110, in GBP, EUR, CHF or USD.';T.de.tagline='Kleine Grössen, grosse Rabatte, kleine Preise: alles unter 110, in GBP, EUR, CHF oder USD.';T.fr.tagline='Petites tailles, grandes démarques, petits prix : tout à moins de 110, en GBP, EUR, CHF ou USD.';T.it.tagline='Taglie piccole, grandi ribassi, prezzi piccoli: tutto sotto 110, in GBP, EUR, CHF o USD.';T.zh.tagline='小尺码，大折扣，小价格：全部低于 110 英镑、欧元、瑞郎或美元。';T.en.tgP='XX-/X-/Small';T.en.tg7='70% plus off';T.en.tg11='Everything under 110 in local currency';T.de.tgP='XX-/X-/Small';T.de.tg7='70 % und mehr Rabatt';T.de.tg11='Alles unter 110 in Landeswährung';T.fr.tgP='XX-/X-/Small';T.fr.tg7='70 % de remise et plus';T.fr.tg11='Tout à moins de 110 en monnaie locale';T.it.tgP='XX-/X-/Small';T.it.tg7='Sconto del 70% e oltre';T.it.tg11='Tutto sotto 110 in valuta locale';T.zh.tgP='XXS / XS / S 码';T.zh.tg7='减价 70% 以上';T.zh.tg11='全部低于 110（当地货币）';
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
deals.forEach(d=>{if(!d.checked&&!d.scan)d.scan=/zalando\.co\.uk|booztlet/.test(d.url)?"b":"a";});
deals.forEach(d=>{const [r,sh]=hostInfo(d.url);d.region=regionOf[d.brand]||r||"Other";d.shop=sh||d.brand;});
const sizeMap={"0P":"XXS","2P":"XS","4P":"S","6P":"S","PS":"S","PXS":"XS","UK 4":"XXS","UK 6":"XS","UK 8":"S","XXS":"XXS","XS":"XS","S":"S","IT 38":"XS","W24":"XXS","W25":"XS","W26":"S","N1":"XS","0":"XS","1":"S","EU 34":"XS","EU 36":"S"};
deals.forEach(d=>{d.std=[...new Set(d.sizes.map(s=>sizeMap[s]).filter(Boolean))];if(!d.std.length&&/Petite/.test(d.sizes.join()))d.std=["XXS","XS","S"];d.chf=d.sale/RATE[d.cur];});
const styleColour={"Casual":["#3f7f7a","#e3f1ef"],"Smart Casual":["#5b2a5e","#f1e6f3"],"Workwear":["#2b4a8b","#e8eefa"],"Formal":["#7a4b1f","#f6ece0"],"Occasionwear":["#c8566b","#fbe8eb"],"Black Tie":["#1d1424","#ebe7ee"]};
const F={size:"all",style:"all",category:"all",wash:"all",brand:"all",cur:"all",region:"all"};
let q="",sortBy="discount",near=false,incReg=true;
const uniq=k=>[...new Set(deals.filter(d=>!d.near).map(d=>d[k]))].sort();
const CHIPDEF=[];
function chips(id,key,vals,lab){CHIPDEF.push([id,key,vals,lab]);
  const el=document.getElementById(id);
  el.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;F[key]=b.dataset.v;drawChips();render();});}
function drawChips(){CHIPDEF.forEach(([id,key,vals,lab])=>{
  document.getElementById(id).innerHTML=['all',...vals].map(v=>`<button class="chip${F[key]===v?' on':''}" data-v="${esc(v)}">${v==='all'?(key==='style'?tr('allStyles'):tr('all')):esc(lab?lab(v):v)}</button>`).join('');});}
chips('quickStyle','style',['Casual','Smart Casual','Workwear','Formal','Occasionwear','Black Tie'],v=>trm('styles',v));
chips('sizeFilters','size',['XXS','XS','S']);
chips('catFilters','category',uniq('category'),v=>trm('cats',v));
chips('washFilters','wash',['Machine wash','Hand wash','Dry clean','See label'],v=>trm('washes',v));
chips('brandFilters','brand',uniq('brand'));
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
  let list=deals.filter(d=>{
    if(d.near&&!near)return false;
    if(d.cut==='regular'&&!incReg)return false;
    if(F.size!=='all'&&!d.std.includes(F.size))return false;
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
  $("grid").innerHTML=list.map(d=>{const pc=PANEL[d.style]||"#ff86b0";
    const cv=d.cur!==PR.cur;
    return `<article class="card">
      <div class="pic" style="--c:${pc}">${art(d)}<span class="stk${d.near?' near':''}">−${d.discount}%</span><span class="cut">${d.cut==='regular'?tr('regularCut'):tr('petiteCut')}</span></div>
      <div class="body">
        <div><span class="brand">${esc(d.brand)}</span><span class="region">${esc(d.region)}</span></div>
        <div class="name">${esc(d.name)}</div>
        <div class="price"><span class="now">${cv?'≈':''}${shown(d.cur,d.sale)}</span><span class="was">${shown(d.cur,d.orig)}</span><span class="save">${tr('save')} ${cv?tr('approx')+' ':''}${shown(d.cur,d.orig-d.sale)}</span>${cv?`<span class="orig">${tr('charged')} ${money(d.cur,d.sale)}</span>`:''}</div>
        ${freshHTML(d)}
        <div class="tags"><span class="tag">${esc(trm('styles',d.style))}</span><span class="tag">${esc(trm('cats',d.category))}</span>${d.sizes.map(z=>`<span class="tag size">${esc(z)}</span>`).join('')}${d.near?`<span class="tag">${tr('nearTag')}</span>`:''}</div>
        <div class="facts"><div><i>${tr('fabric')}</i><span>${esc(d.material)}</span></div><div><i>${tr('care')}</i><span>${esc(trm('washes',d.wash))}</span></div></div>
        <a class="cta" href="${esc(d.url)}" target="_blank" rel="noopener"><span>${tr('shopAt')} ${esc(d.shop)}</span><span>→</span></a>
      </div></article>`;}).join('');
}
function renderLive(){if(!$("liveRow"))return;$("liveRow").innerHTML=LIVE.map(l=>`<a class="live" href="${esc(l.u)}" target="_blank" rel="noopener"><b>${esc(l.n)} ↗</b><small>${esc(l.d)}</small></a>`).join('');}
$("toggle").onclick=()=>$("panel").classList.toggle('open');
$("search").addEventListener('input',e=>{q=e.target.value.toLowerCase().trim();render();});

$("sortBy").addEventListener('change',e=>{sortBy=e.target.value;render();});
$("incReg").addEventListener('change',e=>{incReg=e.target.checked;render();});
$("nearMiss").addEventListener('change',e=>{near=e.target.checked;render();});
$("reset").onclick=()=>{Object.keys(F).forEach(k=>F[k]='all');near=false;$("nearMiss").checked=false;drawChips();render();};

// ===== DIRECTORY =====
const DF={region:"all",tier:"all",pet:false,checked:false,q:""};
const REG=["nordic","south","west","east","us","ca","jp","cn","au","kr","sea","in","latam","mea"],TIERS=["lux","pre","high","ret"];
const RCOL={nordic:'#9db4ff',south:'#ffb38a',west:'#ff86b0',east:'#c9b6ff',us:'#ffd43b',ca:'#ff8a8a',jp:'#fffaf6',cn:'#ff4f8b',au:'#7fd8be',kr:'#b5e3ff',sea:'#c7f08b',in:'#ffa94d',latam:'#ffd6e7',mea:'#e6c27a'};
const TIER_ORDER={lux:0,pre:1,high:2,ret:3};
function termsFor(b){if(PR.country==="CH")return b.ch;return (OTHER[PR.country]||{})[b.n]||null;}
function dirChips(){
  $("regionChips").innerHTML=['all',...REG].map(r=>`<button class="chip${DF.region===r?' on':''}" data-r="${r}">${esc(trm('regions',r))}</button>`).join('');
  $("tierChips").innerHTML=['all',...TIERS].map(t=>`<button class="chip${DF.tier===t?' on':''}" data-t2="${t}">${esc(trm('tiers',t))}</button>`).join('');}
$("regionChips").addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;DF.region=b.dataset.r;dirChips();renderDir();});
$("tierChips").addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;DF.tier=b.dataset.t2;dirChips();renderDir();});
$("petOnly").addEventListener('change',e=>{DF.pet=e.target.checked;renderDir();});
$("checkedOnly").addEventListener('change',e=>{DF.checked=e.target.checked;renderDir();});
$("dsearch").addEventListener('input',e=>{DF.q=e.target.value.toLowerCase().trim();renderDir();});
function worldSum(){$("worldSum").innerHTML=REG.map(r=>`<button style="background:${RCOL[r]}" data-r="${r}"><b>${BR.filter(b=>b.r===r).length}</b><small>${esc(trm('regions',r))}</small></button>`).join('');}
$("worldSum").addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;DF.region=b.dataset.r;dirChips();renderDir();$("dirList").scrollIntoView({behavior:'smooth'});});
function ticker(){const names=BR.filter(b=>b.t==='lux'||b.t==='pre').map(b=>b.n);const pick=[];for(let i=0;i<40;i++)pick.push(names[(i*37)%names.length]);const h=pick.map(n=>`<span>${esc(n)}</span>`).join('');$("ticker").innerHTML=h+h;}
function renderDir(){
  const cname=trm('countries',PR.country);
  $("dirLede").textContent=tr('dirLede').replace('{c}',cname);
  const list=BR.filter(b=>(DF.region==='all'||b.r===DF.region)&&(DF.tier==='all'||b.t===DF.tier)&&(!DF.pet||b.p)&&(!DF.checked||termsFor(b))&&(!DF.q||(b.n+' '+trm('countries',b.c)).toLowerCase().includes(DF.q)));
  $("dCount").textContent=`${list.length} ${tr('brandsN')}`;
  $("dirList").innerHTML=REG.map(r=>{const L2=list.filter(b=>b.r===r).sort((a,b)=>TIER_ORDER[a.t]-TIER_ORDER[b.t]||a.n.localeCompare(b.n));
    if(!L2.length)return '';
    return `<h3 class="reg-h" style="--rc:${RCOL[r]}">${esc(trm('regions',r))}<small>${L2.length} ${tr('brandsN')}</small></h3><div class="bgrid">${L2.map(card).join('')}</div>`;}).join('')||`<div class="empty">${tr('empty')}</div>`;
  function card(b){const t=termsFor(b);
    const url=b.u||('https://www.google.com/search?q='+encodeURIComponent(b.n+' official site'));
    const rows=t?`<div class="terms"><div><i>${tr('shipping')}</i><span>${esc(t.sh)}</span></div><div><i>${tr('freeOver')}</i><span>${esc(t.fr)}</span></div><div><i>${tr('duties')}</i><span>${esc(t.du)}</span></div><div><i>${tr('returns')}</i><span>${esc(t.re)}</span></div><div class="ok"><i>${tr('checked')}</i><span>16 Dec 2026</span></div></div>`
      :`<div class="terms none">${esc(tr('notChecked').replace('{c}',cname))}</div>`;
    return `<div class="bcard"><div class="bh"><span class="mono" style="background:${RCOL[b.r]}">${esc([...b.n][0])}</span><div><div class="bn">${esc(b.n)}</div><div class="bo">${esc(trm('countries',b.c))}</div></div></div>
      <div class="pills"><span class="pill t-${b.t}">${esc(trm('tiers',b.t))}</span>${b.p?`<span class="pill pet">${tr('petite')}</span>`:''}</div>
      ${rows}<div class="blinks"><a href="${esc(url)}" target="_blank" rel="noopener">${tr('visit')} →</a>${t&&t.src?`<a href="${esc(t.src)}" target="_blank" rel="noopener">${tr('terms')}</a>`:''}</div></div>`;}
}

// ===== TABS =====
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x===b));
  $("view-deals").hidden=b.dataset.view!=='deals';$("view-dir").hidden=b.dataset.view!=='dir';});

// ===== PREFERENCES =====
function fillSelects(){
  $("selCountry").innerHTML=Object.keys(COUNTRIES).map(c=>`<option value="${c}"${c===PR.country?' selected':''}>${esc(trm('countries',c))}</option>`).join('');
  $("selCur").innerHTML=Object.keys(RATE).map(c=>`<option value="${c}"${c===PR.cur?' selected':''}>${c}</option>`).join('');
  $("selLang").innerHTML=Object.keys(T).map(l=>`<option value="${l}"${l===PR.lang?' selected':''}>${T[l].name}</option>`).join('');}
function applyLang(){
  document.documentElement.lang=PR.lang==='zh'?'zh-Hans':PR.lang;
  document.querySelectorAll('[data-t]').forEach(el=>el.textContent=tr(el.dataset.t));
  document.querySelectorAll('[data-tp]').forEach(el=>el.placeholder=tr(el.dataset.tp));
  $("rateNote1").textContent=tr('rates');}
function refresh(){renderLive();renderLook();worldSum();ticker();fillSelects();applyLang();drawChips();dirChips();stats();render();renderDir();savePrefs();}
$("selCountry").addEventListener('change',e=>{PR.country=e.target.value;PR.cur=COUNTRIES[PR.country]||PR.cur;refresh();});
$("selCur").addEventListener('change',e=>{PR.cur=e.target.value;refresh();});
$("selLang").addEventListener('change',e=>{PR.lang=e.target.value;refresh();});
refresh();
if($("dirN"))$("dirN").textContent=BR.length;
}
