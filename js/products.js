/* Единый источник данных о товарах для главной и каталога. */
window.PRODUCTS = [
    // ── Хлеб ──────────────────────────────────────────────
    { id: "sourdough", name:
         "Хлеб на закваске", 
         category: "Хлеб", price: 220, weight: "450 г", description: "Долгая ферментация, хрустящая корочка и упругий мякиш. Только мука, вода, соль и наша закваска.", image: 
"https://cdn1.ozonusercontent.com/s3/club-storage/images/article_image_1632x1000/313/8b2c09bc-abdc-4889-b4ff-bd8225dcd1ec.jpeg",
          tag: "ХИТ" },
    { id: "rye", name:
         "Ржаной с семечками", 
         category: "Хлеб", price: 240, weight: "500 г", description: "Плотный ароматный хлеб на ржаной закваске с подсолнечными семечками.", image: 
"https://ferma-derevnya.ru/upload/iblock/71f/71fe5cfa93d50476c2a4de0248f26832.jpg",
          tag: "" },
    { id: "baguette", name:
         "Багет французский", 
         category: "Хлеб", price: 150, weight: "250 г", description: "Тонкая хрустящая корочка и воздушный мякиш. Идеален к сыру и супу.", image: 
"https://fb.ru/misc/i/gallery/71928/2330125.jpg",
          tag: "" },
    { id: "borodinsky", name:
         "Бородинский", 
         category: "Хлеб", price: 190, weight: "400 г", description: "Тёмный хлеб с кориандром и патокой по классическому рецепту.", image: 
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuuOtLbmoq_miVBippnUvrUH6FbcVKpst6jQPNPGDkEw&s=10",
          tag: "" },
    { id: "challah", name:
         "Хала праздничная", 
         category: "Хлеб", price: 260, weight: "350 г", description: "Мягкая сдобная коса с яйцом и кунжутом.", image: 
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThLOPP8ParsRnfcx9GiShExmauFay8B5Ka29mZqGV7jA&s=10",
          tag: "" },
    { id: "ciabatta", name:
         "Чиабатта", 
         category: "Хлеб", price: 170, weight: "220 г", description: "Итальянский хлеб с крупными порами и оливковым маслом.", image: 
"https://bystryerecepty.ru/wp-content/uploads/2022/06/blobid1558433104798.jpg",
          tag: "" },
    { id: "grain-bread", name:
         "Зерновой хлеб", 
         category: "Хлеб", price: 230, weight: "450 г", description: "Семь видов зёрен, семена льна и подсолнечника.", image: 
"https://static.1000.menu/img/content-v2/c2/d9/66578/zernovoi-xleb_1658512141_18_max.jpg",
          tag: "" },

    // ── Круассаны ─────────────────────────────────────────
    { id: "croissant", name:
         "Круассан классический", 
         category: "Круассаны", price: 180, weight: "75 г", description: "Слоёный, воздушный, с большим количеством сливочного масла. Особенно хорош тёплым.", image: 
"https://parisvypechka.com/wp-content/uploads/2023/01/img_9703-scaled.jpg",
          tag: "" },
    { id: "pain-choc", name:
         "Пэн-о-шоколя", 
         category: "Круассаны", price: 210, weight: "90 г", description: "Нежное слоёное тесто и два брусочка тёмного шоколада внутри.", image: 
"https://www.bulkabakery.ru/files/products/316_1629969035.jpg",
          tag: "" },
    { id: "croissant-almond", name:
         "Круассан с миндалём", 
         category: "Круассаны", price: 230, weight: "95 г", description: "Слоёный круассан с миндальным кремом и лепестками миндаля.", image: 
"https://cheese-cake.ru/DesertImg/kruassan-otpechennyj-s-mindalem-i-mindalnym-kremom-2-0.jpg",
          tag: "" },
    { id: "croissant-cheese", name:
         "Круассан с сыром", 
         category: "Круассаны", price: 220, weight: "100 г", description: "Слоёное тесто с расплавленным чеддером и зеленью.", image: 
"https://images.viola.ru/szwltiE9REg/rs:fill:1164:617:0/g:ce/aHR0cHM6Ly93d3cudmlvbGEucnUvc3RvcmFnZS9hcHAvdXBsb2Fkcy9wdWJsaWMvNjc0Lzg5NS9mODgvNjc0ODk1Zjg4NTZmYjI4Nzk1NDEwNy5qcGc.png",
          tag: "" },
    { id: "croissant-ham", name:
         "Круассан с ветчиной", 
         category: "Круассаны", price: 240, weight: "110 г", description: "Круассан с ветчиной, сыром и горчичным соусом.", image: 
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2Y8zUH3U9NZV50_32pZuUU5BGAflGIWy1zO9nfNdfVA&s=10",
          tag: "" },
    { id: "croissant-raspberry", name:
         "Круассан с малиной", 
         category: "Круассаны", price: 210, weight: "90 г", description: "Слоёный круассан с малиновым конфитюром и кремом.", image: 
"https://i.pinimg.com/736x/ce/4a/98/ce4a9891c9e961b7bf053b16ab772471.jpg",
          tag: "" },

    // ── Выпечка ───────────────────────────────────────────
    { id: "cinnamon", name:
         "Улитка с корицей", 
         category: "Выпечка", price: 190, weight: "110 г", description: "Мягкая сдобная булочка с корицей, тростниковым сахаром и лёгкой глазурью.", image: 
"https://irecommend.ru/sites/default/files/product-images/2604929/armmQ4TLfEp3oUgoS28VQ.jpeg",
          tag: "" },
    { id: "brioche", name:
         "Бриошь сливочная", 
         category: "Выпечка", price: 170, weight: "100 г", description: "Невесомая сдобная булочка с золотистой корочкой и сливочным ароматом.", image: 
"https://imgproxy.kuper.ru/imgproxy/size-500-500/czM6Ly9zYi1vYnMtcHJvZC1jb250ZW50LWltYWdlczAxL3Byb2R1Y3RzLzE4NTkxMzgzL29yaWdpbmFsLzEvMjAyMi0wOC0yM1QwNCUzQTE5JTNBMzQuMDU5MDAwJTJCMDAlM0EwMC8xODU5MTM4M18xLmpwZw==.jpg",
          tag: "" },
    { id: "poppy-roll", name:
         "Рулет с маком", 
         category: "Выпечка", price: 200, weight: "120 г", description: "Сдобный рулет с маковой начинкой и сахарной глазурью.", image: 
"https://safclub.ru/upload/iblock/046/04679b5e85cc6965b331f40e422defc5.jpg",
          tag: "" },
    { id: "apple-pie", name:
         "Пирог с яблоками", 
         category: "Выпечка", price: 210, weight: "140 г", description: "Песочный пирог с корицей и яблоками.", image: 
"https://img.povar.ru/main-micro/f7/30/b1/e9/pirog_s_yablokami_na_skovorode-785549.JPG",
          tag: "" },
    { id: "cheese-pastry", name:
         "Ватрушка с творогом", 
         category: "Выпечка", price: 160, weight: "100 г", description: "Мягкая сдоба с нежным творожным кремом.", image: 
"https://www.videoculinary.ru/wp-content/uploads/2012/05/vatrushki-s-tvorogom_final.jpg",
          tag: "" },
    { id: "khachapuri", name:
         "Хачапури", 
         category: "Выпечка", price: 230, weight: "180 г", description: "Лодочка из слоёного теста с сыром сулугуни и яйцом.", image: 
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOmQceJlTWLpS6p2mjfecoWckR-yxAtls8WMu_KU88eg&s=10",
          tag: "ХИТ" },
    { id: "samsa", name:
         "Самса с курицей", 
         category: "Выпечка", price: 150, weight: "110 г", description: "Слоёная самса с курицей, луком и зирой.", image: 
"https://kulinarnia.ru/wp-content/uploads/2016/06/samsa-s-kuritsey.jpg",
          tag: "" },
    { id: "pirozhok-meat", name:
         "Пирожок с мясом", 
         category: "Выпечка", price: 130, weight: "90 г", description: "Дрожжевой пирожок с рубленым мясом и луком.", image: 
"https://img.povar.ru/main-micro/34/c7/28/0d/pirojki_s_myasom-85033.JPG",
          tag: "" },
    { id: "pirozhok-cabbage", name:
         "Пирожок с капустой", 
         category: "Выпечка", price: 110, weight: "80 г", description: "Классический пирожок с тушёной капустой.", image: 
"https://receptisalatov.com/content/recipes/1002/main_b_pirojki-s-kapustoy-v-duhovke.jpg",
          tag: "" },
    { id: "sausage-roll", name:
         "Сосиска в тесте", 
         category: "Выпечка", price: 120, weight: "85 г", description: "Дрожжевое тесто и сочная сосиска.", image: 
"https://media.ovkuse.ru/images/recipes/7a672ae9-ade3-42e7-be3f-39b2ee420b45/7a672ae9-ade3-42e7-be3f-39b2ee420b45.jpg",
          tag: "" },
    { id: "pizza-slice", name:
         "Пицца-бочонок", 
         category: "Выпечка", price: 180, weight: "140 г", description: "Мини-пицца с томатным соусом, сыром и колбасой.", image: 
"https://i.pinimg.com/736x/87/a2/71/87a271d61ab125edefb6ea05fad2c6a2.jpg",
          tag: "" },

    // ── Десерты ───────────────────────────────────────────
    { id: "cheesecake", name:
         "Чизкейк ванильный", 
         category: "Десерты", price: 290, weight: "130 г", description: "Сливочная текстура, натуральная ваниль и тонкая песочная основа.", image: 
"https://lefood.menu/wp-content/uploads/w_images/2023/07/recept-78716-1240x827.jpg",
          tag: "" },
    { id: "tart", name:
         "Тарт с ягодами", 
         category: "Десерты", price: 260, weight: "120 г", description: "Хрустящая тарталетка, нежный крем и сезонные ягоды.", image: 
"https://cooklikemary.ru/sites/default/files/img_0325_1.jpg",
          tag: "" },
    { id: "eclair", name:
         "Эклер заварной", 
         category: "Десерты", price: 190, weight: "70 г", description: "Заварное тесто с ванильным кремом и шоколадной глазурью.", image: 
"https://static.vkusnyblog.com/full/uploads/2020/05/eklery-s-zavarnym-kremom.jpg",
          tag: "" },
    { id: "macaron", name:
         "Макарон фисташковый", 
         category: "Десерты", price: 120, weight: "30 г", description: "Хрустящая миндальная скорлупка и крем из фисташки.", image: 
"https://andychef.ru/wp-content/uploads/2026/02/DSC03039-copy-2.jpg",
          tag: "" },
    { id: "brownie", name:
         "Брауни", 
         category: "Десерты", price: 170, weight: "90 г", description: "Плотный шоколадный брауни с грецким орехом.", image: 
"https://www.chefmarket.ru/blog/wp-content/uploads/2021/05/chocolate-cake-brownies-1-2000x1200.jpg",
          tag: "" },
    { id: "cookie", name:
         "Печенье овсяное", 
         category: "Десерты", price: 70, weight: "45 г", description: "Овсяное печенье с изюмом и корицей.", image: 
"https://avatars.dzeninfra.ru/get-zen_doc/5042138/pub_638e11892f682d00114ffb4d_638e11f34fb8ab7b19bd83b2/scale_1200",
          tag: "" },
    { id: "medovik", name:
         "Медовик", 
         category: "Десерты", price: 280, weight: "150 г", description: "Многослойный медовый торт со сметанным кремом.", image: 
"https://fissman.ru/upload/dev2fun.imagecompress/webp/resize_cache/iblock/0ff/4uqp46qxv9jgkj6u13adqpvqn8ku9bcu/800_800_1/medovik.webp",
          tag: "" },
    { id: "panna-cotta", name:
         "Пана-котта", 
         category: "Десерты", price: 240, weight: "120 г", description: "Сливочная пана-котта с ягодным соусом.", image: 
"https://finecooking.ru/images/recipe/panna-kotta/photo/960w.jpg",
          tag: "" },
    { id: "profiterole", name:
         "Профитроль", 
         category: "Десерты", price: 160, weight: "60 г", description: "Заварной шарик с кремом и шоколадом.", image: 
"https://www.russianfood.com/dycontent/images_upl/418/big_417297.jpg",
          tag: "" },

    // ── Торты ─────────────────────────────────────────────
    { id: "cake-napoleon", name:
         "Торт Наполеон", 
         category: "Торты", price: 1200, weight: "800 г", description: "Классический слоёный торт с заварным кремом.", image: 
"https://domashnakunyasdani.com/wp-content/uploads/2026/01/torta-napoleon-domashen-krem.jpg",
          tag: "" },
    { id: "cake-chocolate", name:
         "Шоколадный торт", 
         category: "Торты", price: 1400, weight: "900 г", description: "Влажные шоколадные коржи и ганаш.", image: 
"https://www.vkusnyblog.com/wp-content/uploads/2018/01/shokoladnyi-shokoladnyi-tort.jpg",
          tag: "" },
    { id: "cake-berry", name:
         "Ягодный торт", 
         category: "Торты", price: 1500, weight: "900 г", description: "Бисквит, крем-чиз и свежие ягоды.", image: 
"https://www.povarenok.ru/data/cache/2015jun/23/10/1183490_66217-710x550x.jpg",
          tag: "" },
    { id: "cake-carrot", name:
         "Морковный торт", 
         category: "Торты", price: 1300, weight: "850 г", description: "Морковные коржи с орехами и кремом-чиз.", image: 
"https://cook-s.ru/images/stories/vypechka/morkovnyi_tort/morkovnyi_tort_26.jpg",
          tag: "" },
    { id: "cake-cheesecake", name:
         "Торт-чизкейк", 
         category: "Торты", price: 1600, weight: "1000 г", description: "Большой чизкейк для компании.", image: 
"https://i.pinimg.com/originals/c6/bb/3b/c6bb3b80215afe639017cff642eaee13.jpg",
          tag: "" },

    // ── Супы ──────────────────────────────────────────────
    { id: "soup-borscht", name:
         "Борщ", 
         category: "Супы", price: 260, weight: "350 мл", description: "Наваристый борщ со сметаной и зеленью.", image: 
"https://hochu.ua/static/content/thumbs/1560x936/8/d8/p4lnmb---c5x3x50px50p--28af2a295166c42b34848b2085b0ed88.png",
          tag: "" },
    { id: "soup-kharcho", name:
         "Харчо", 
         category: "Супы", price: 290, weight: "350 мл", description: "Острый грузинский суп с говядиной и рисом.", image: 
"https://yummykitchen.ru/wp-content/uploads/2025/05/c09ac35d-d158-4339-b2c4-843a8ecb0bfa.png",
          tag: "" },
    { id: "soup-mushroom", name:
         "Суп грибной", 
         category: "Супы", price: 250, weight: "350 мл", description: "Сливочный суп с белыми грибами и картофелем.", image: 
"https://static.1000.menu/img/content-v2/78/2a/18882/legkii-gribnoi-sup-s-vermishelu_1603697003_15_max.jpg",
          tag: "" },
    { id: "soup-chicken", name:
         "Куриный суп с лапшой", 
         category: "Супы", price: 230, weight: "350 мл", description: "Домашний бульон с курицей, лапшой и зеленью.", image: 
"https://e0.edimdoma.ru/data/recipes/0013/7496/137496-ed4_wide.jpg?1628764824",
          tag: "" },
    { id: "soup-pea", name:
         "Гороховый суп", 
         category: "Супы", price: 220, weight: "350 мл", description: "Густой суп из жёлтого гороха с копчёностями.", image: 
"https://menunedeli.ru/wp-content/uploads/2023/11/Goroxovuy_sup_recept_klassiceskiy_v_kastrule_17_500x350-1000x667.jpg",
          tag: "" },
    { id: "soup-solyanka", name:
         "Солянка", 
         category: "Супы", price: 280, weight: "350 мл", description: "Сборная мясная солянка с оливками и лимоном.", image: 
"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkT8Ipsk8mcaNrSfcDy8PorFmJTF1Xu7AF0KIKKBFutg&s=10",
          tag: "" },

    // ── Блины ─────────────────────────────────────────────
    { id: "blini-classic", name:
         "Блины классические", 
         category: "Блины", price: 150, weight: "3 шт.", description: "Тонкие блины на молоке со сметаной или мёдом на выбор.", image: 
"https://img.povar.ru/main-micro/93/d7/25/9a/blini_klassicheskie-390621.jpg",
          tag: "" },
    { id: "blini-cottage", name:
         "Блины с творогом", 
         category: "Блины", price: 190, weight: "2 шт.", description: "Блины с нежным творогом и ванилью.", image: 
"https://zira.uz/wp-content/uploads/2020/03/blinchiki-s-tvorogom-6.jpg",
          tag: "" },
    { id: "blini-meat", name:
         "Блины с мясом", 
         category: "Блины", price: 210, weight: "2 шт.", description: "Блины с рубленым мясом и луком.", image: 
"https://vilkin.pro/wp-content/uploads/2023/12/blini-s-myasom-i-risom.jpg",
          tag: "" },
    { id: "blini-berry", name:
         "Блины с ягодами", 
         category: "Блины", price: 200, weight: "2 шт.", description: "Блины с ягодным соусом и сметаной.", image: 
"https://grandgames.net/puzzle/f1200/blini_s_yagodami__2.jpg",
          tag: "" },
    { id: "blini-chocolate", name:
         "Блины с шоколадом", 
         category: "Блины", price: 180, weight: "2 шт.", description: "Блины с растопленным шоколадом и бананом.", image: 
"https://atbakcii.com.ua/wp-content/uploads/2025/04/a_high-resolution_digital_photograph_displays_thre-700x467.webp",
          tag: "" },
    { id: "blini-caviar", name:
         "Блины с икрой", 
         category: "Блины", price: 390, weight: "2 шт.", description: "Блины с красной икрой и сливочным маслом.", image: 
"https://images.gastronom.ru/1AI9fdKy9X-5Ud69Zry6kp7-QZdDXOvgg6eq0VM_eyE/pr:recipe-cover-image/g:ce/rs:auto:0:0:0/L2Ntcy9hbGwtaW1hZ2VzLzM2OWM3MmY1LWQ1NjctNGIwMi1hMjJjLTdlZGE2NGJjMDVjZi5qcGc.webp",
          tag: "" },
    { id: "syrniki", name:
         "Сырники", 
         category: "Блины", price: 200, weight: "3 шт.", description: "Творожные сырники со сметаной и ягодным соусом.", image: 
"https://napensii.ua/wp-content/uploads/syrniki-4.jpg",
          tag: "" },

    // ── Завтраки ──────────────────────────────────────────
    { id: "breakfast-omelette", name:
         "Омлет с зеленью", 
         category: "Завтраки", price: 220, weight: "180 г", description: "Пышный омлет из трёх яиц с зеленью и томатами.", image: 
"https://cdn.lifehacker.ru/wp-content/uploads/2025/03/105_1741186058.jpg",
          tag: "" },
    { id: "breakfast-eggs", name:
         "Яичница с беконом", 
         category: "Завтраки", price: 240, weight: "160 г", description: "Глазунья с хрустящим беконом и тостом.", image: 
"https://avatars.mds.yandex.net/get-vertis-journal/4469561/ee18c7a0-c234-4ca1-a050-158300dde6de.jpeg/1600x1600",
          tag: "" },
    { id: "breakfast-oatmeal", name:
         "Овсяная каша", 
         category: "Завтраки", price: 180, weight: "250 г", description: "Овсянка на молоке с ягодами и мёдом.", image: 
"https://lefood.menu/wp-content/uploads/w_images/2022/08/recept-43063-scaled-1240x827.jpg",
          tag: "" },
    { id: "breakfast-granola", name:
         "Гранола с йогуртом", 
         category: "Завтраки", price: 210, weight: "200 г", description: "Домашняя гранола, греческий йогурт и сезонные фрукты.", image: 
"https://img.povar.ru/main-micro/5e/0b/0d/b9/granola_s_iogurtom-600868.jpeg",
          tag: "" },
    { id: "breakfast-avocado", name:
         "Тост с авокадо", 
         category: "Завтраки", price: 250, weight: "170 г", description: "Хлеб на закваске, авокадо, яйцо пашот и семена.", image: 
"https://zaedok.ru/wp-content/uploads/2025/12/tosty-s-avokado-bystrye-prostye-recepty-toasted-bread-creamy-avocado-mash-chili-flakes-lemon-scent-fresh-style-modern-kitchen-interior-soft-natural-lighting2-1600x900.webp",
          tag: "ХИТ" },
    { id: "breakfast-sandwich", name:
         "Сэндвич с курицей", 
         category: "Завтраки", price: 230, weight: "200 г", description: "Сэндвич на зерновом хлебе с курицей и салатом.", image: 
"https://lefood.menu/wp-content/uploads/w_images/2023/07/recept-76641-1240x827.jpg",
          tag: "" },

    // ── Напитки ───────────────────────────────────────────
    { id: "drink-coffee", name:
         "Кофе американо", 
         category: "Напитки", price: 130, weight: "250 мл", description: "Свежесваренный американо из зерна обжарки дня.", image: 
"https://about-tea.ru/wp-content/uploads/0/1/0/0106d7b343916a3fa1179aaa0ca26a7a.jpeg",
          tag: "" },
    { id: "drink-cappuccino", name:
         "Капучино", 
         category: "Напитки", price: 160, weight: "250 мл", description: "Эспрессо с бархатной молочной пеной.", image: 
"https://blog.coffeeok.com.ua/wp-content/uploads/2023/10/kak-gotovit_vkusnyj_kapuchino__luchshie_reczepty.jpg",
          tag: "" },
    { id: "drink-latte", name:
         "Латте", 
         category: "Напитки", price: 170, weight: "300 мл", description: "Нежный кофе с молоком.", image: 
"https://www.torrefacto.ru/upload/medialibrary/0f6/1i64y29qb2ll1k900xhdjuw09d7gqvd0.jpg",
          tag: "" },
    { id: "drink-tea", name:
         "Чай чёрный", 
         category: "Напитки", price: 100, weight: "300 мл", description: "Листовой чёрный чай с бергамотом.", image: 
"https://ukzdor.ru/wp-content/uploads/2022/09/chernyj-chaj-polza-i-vred-pravila-zavarivaniya-sorta-chernogo-chaya.jpg",
          tag: "" },
    { id: "drink-cocoa", name:
         "Какао", 
         category: "Напитки", price: 140, weight: "250 мл", description: "Горячее какао на молоке с маршмеллоу.", image: 
"https://images.gastronom.ru/8VUKYCKxcz-8GdSFTm1234csrw0XJ6-CkvHSr_Mvq58/pr:product-cover-image/g:ce/rs:auto:0:0:0/L2Ntcy9hbGwtaW1hZ2VzLzdhYzdhZWY5LThmYTgtNDc2Zi05MjE0LWM5OGQ2MjM3ZjkyZS5qcGVn.webp",
          tag: "" },
    { id: "drink-juice", name:
         "Сок апельсиновый", 
         category: "Напитки", price: 120, weight: "250 мл", description: "Свежевыжатый апельсиновый сок.", image: 
"https://lefood.menu/wp-content/uploads/w_images/2023/06/recept-71858-1240x827.jpg",
          tag: "" }
];
window.PRODUCT_CATEGORIES = ["Все товары", "Хлеб", "Круассаны", "Выпечка", "Десерты", "Торты", "Супы", "Блины", "Завтраки", "Напитки"];