/**
 * The preview's stand-in for the API.
 *
 * The admin panel is a client for a Laravel API that runs on the shop's own
 * server. This file exists so the panel can be *looked at* without one — a
 * published preview cannot reach a localhost API, and the screens are worth
 * seeing before the server is up.
 *
 * It is compiled in only by `npm run build:admin-demo`. The real build sets no
 * demo flag, the dynamic import below is in a branch Rollup removes, and none
 * of this reaches the panel the shop actually uses. Every number here is
 * invented; the products, their prices and the three sets come from the same
 * bundled catalogue the website falls back to.
 *
 * The shapes match the real endpoints exactly, so the preview exercises the
 * real components rather than a second set written for a demo — if a screen
 * looks right here, it is reading the right fields.
 */

const FIXTURE = {"products": [{"id": "xosrov-ve-sirin", "slug": "xosrov-ve-sirin", "category_id": "yastiq", "category": {"az": "Dekorativ yastıqlar", "ru": "Декоративные подушки", "en": "Decorative Cushions"}, "price_minor": 10000, "sale_price_minor": 10000, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": true, "is_active": true, "in_stock": true, "image": "xosrov-ve-sirin.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 0, "name": {"az": "Xosrov və Şirin", "en": "Khosrow and Shirin", "ru": "Хосров и Ширин"}, "description": {"az": "Nizami Gəncəvinin «Xosrov və Şirin» poemasından ilhamlanan miniatür səhnə. Göy kətan fonda qızılı haşiyə, bağ, gül kolu və iki qəhrəman — incə tikmə ilə.", "en": "A miniature scene inspired by Nizami Ganjavi's poem «Khosrow and Shirin». A gold border, a garden, a rose bush and the two heroes, finely embroidered on blue linen.", "ru": "Миниатюра по мотивам поэмы Низами Гянджеви «Хосров и Ширин»: золотая кайма, сад, розовый куст и два героя — тонкая вышивка на синем льне."}, "unit_label": {"az": "40 × 50 sm", "en": "40 × 50 cm", "ru": "40 × 50 см"}, "color": {"az": "Göy", "en": "Blue", "ru": "Синий"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["xosrov-ve-sirin.jpg"], "brand": null, "gtin": null}, {"id": "gollu", "slug": "gollu", "category_id": "yastiq", "category": {"az": "Dekorativ yastıqlar", "ru": "Декоративные подушки", "en": "Decorative Cushions"}, "price_minor": 7500, "sale_price_minor": 7500, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "gollu.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 1, "name": {"az": "Göllü", "en": "Göllü", "ru": "Гёллю"}, "description": {"az": "Azərbaycan xalçalarının «göl» medalyonu məxmər paneldə. Çiçəkli haşiyə, qızılı kontur və ucunda kiçik qotaz.", "en": "The göl medallion of Azerbaijani carpets on a velvet panel, with a floral border, a gold outline and a small tassel at the tip.", "ru": "Медальон «гёль» азербайджанских ковров на бархатной панели: цветочная кайма, золотой контур и маленькая кисточка."}, "unit_label": {"az": "45 × 50 sm", "en": "45 × 50 cm", "ru": "45 × 50 см"}, "color": {"az": "Qəhvəyi, xardalı", "en": "Brown, mustard", "ru": "Коричневый, горчичный"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["gollu.jpg"], "brand": null, "gtin": null}, {"id": "sirvan-kilim", "slug": "sirvan-kilim", "category_id": "yastiq", "category": {"az": "Dekorativ yastıqlar", "ru": "Декоративные подушки", "en": "Decorative Cushions"}, "price_minor": 6000, "sale_price_minor": 6000, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "sirvan-kilim.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 2, "name": {"az": "Şirvan Kilim", "en": "Shirvan Kilim", "ru": "Ширван Килим"}, "description": {"az": "Şirvan kilimlərinin həndəsi dili: qarmaqlı medalyonlar, romblar və «axar» haşiyə — tünd qırmızı parça üzərində.", "en": "The geometric language of Shirvan kilims: hooked medallions, lozenges and a running border on deep red cloth.", "ru": "Геометрия ширванских килимов: медальоны с крючками, ромбы и бегущая кайма на тёмно-красной ткани."}, "unit_label": {"az": "45 × 45 sm", "en": "45 × 45 cm", "ru": "45 × 45 см"}, "color": {"az": "Qırmızı", "en": "Red", "ru": "Красный"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": true, "images": ["sirvan-kilim.jpg", "sirvan-kilim-2.jpg"], "brand": null, "gtin": null}, {"id": "qarabag-atlari", "slug": "qarabag-atlari", "category_id": "yastiq", "category": {"az": "Dekorativ yastıqlar", "ru": "Декоративные подушки", "en": "Decorative Cushions"}, "price_minor": 5500, "sale_price_minor": 5500, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "qarabag-atlari.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 3, "name": {"az": "Qarabağ atları", "en": "Karabakh Horses", "ru": "Карабахские скакуны"}, "description": {"az": "Romb çərçivədə şahə qalxan Qarabağ atı və künclərdə çapan atlar. Bej fonda terrakota və yaşıl tikmə.", "en": "A rearing Karabakh horse in a lozenge frame, with galloping horses in the corners. Terracotta and green embroidery on beige.", "ru": "Вздыбленный карабахский скакун в ромбе и скачущие кони по углам. Терракотовая и зелёная вышивка на бежевом."}, "unit_label": {"az": "45 × 45 sm", "en": "45 × 45 cm", "ru": "45 × 45 см"}, "color": {"az": "Bej", "en": "Beige", "ru": "Бежевый"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": true, "images": ["qarabag-atlari.jpg"], "brand": null, "gtin": null}, {"id": "nar-agaci", "slug": "nar-agaci", "category_id": "yastiq", "category": {"az": "Dekorativ yastıqlar", "ru": "Декоративные подушки", "en": "Decorative Cushions"}, "price_minor": 7000, "sale_price_minor": 7000, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "nar-agaci.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 4, "name": {"az": "Nar ağacı", "en": "Pomegranate Tree", "ru": "Гранатовое дерево"}, "description": {"az": "Bolluq və bərəkət rəmzi olan nar ağacı — xardalı fonda qırmızı nar və yaşıl yarpaqlar.", "en": "The pomegranate tree, a symbol of plenty: red fruit and green leaves on mustard cloth.", "ru": "Гранатовое дерево — символ изобилия: красные плоды и зелёные листья на горчичной ткани."}, "unit_label": {"az": "45 × 45 sm", "en": "45 × 45 cm", "ru": "45 × 45 см"}, "color": {"az": "Xardalı", "en": "Mustard", "ru": "Горчичный"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": true, "images": ["nar-agaci.jpg"], "brand": null, "gtin": null}, {"id": "rengberenq-zolaqli", "slug": "rengberenq-zolaqli", "category_id": "yastiq", "category": {"az": "Dekorativ yastıqlar", "ru": "Декоративные подушки", "en": "Decorative Cushions"}, "price_minor": 8000, "sale_price_minor": 8000, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "rengberenq-zolaqli.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 5, "name": {"az": "Rəngbərəng zolaqlı", "en": "Multicoloured Stripes", "ru": "Разноцветные полосы"}, "description": {"az": "Palaz ritmində zolaqlar, hər zolaqda öz naxışı və rəngli qotazlar. Qonaq otağına isti aksent.", "en": "Stripes in the rhythm of a palaz rug, each with its own pattern, finished with coloured tassels. A warm accent for the living room.", "ru": "Полосы в ритме паласа, у каждой свой узор, и цветные кисточки. Тёплый акцент для гостиной."}, "unit_label": {"az": "45 × 50 sm", "en": "45 × 50 cm", "ru": "45 × 50 см"}, "color": {"az": "Rəngbərəng", "en": "Multicoloured", "ru": "Разноцветный"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["rengberenq-zolaqli.jpg"], "brand": null, "gtin": null}, {"id": "heyvan-naxislari", "slug": "heyvan-naxislari", "category_id": "yastiq", "category": {"az": "Dekorativ yastıqlar", "ru": "Декоративные подушки", "en": "Decorative Cushions"}, "price_minor": 6500, "sale_price_minor": 6500, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "heyvan-naxislari.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 6, "name": {"az": "Heyvan naxışları", "en": "Animal Motifs", "ru": "Анималистичные мотивы"}, "description": {"az": "Qədim qayaüstü təsvirləri xatırladan quşlar, keçilər və həyat ağacı — narıncı fonda kvadrat panellərdə.", "en": "Birds, goats and the tree of life, recalling ancient rock carvings, in square panels on orange cloth.", "ru": "Птицы, козы и древо жизни, напоминающие древние наскальные рисунки, в квадратных панелях на оранжевой ткани."}, "unit_label": {"az": "45 × 45 sm", "en": "45 × 45 cm", "ru": "45 × 45 см"}, "color": {"az": "Narıncı", "en": "Orange", "ru": "Оранжевый"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": true, "images": ["heyvan-naxislari.jpg"], "brand": null, "gtin": null}, {"id": "uzun-narinci", "slug": "uzun-narinci", "category_id": "yastiq", "category": {"az": "Dekorativ yastıqlar", "ru": "Декоративные подушки", "en": "Decorative Cushions"}, "price_minor": 9000, "sale_price_minor": 9000, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "uzun-narinci.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 7, "name": {"az": "Uzun yastıq, narıncı", "en": "Long Cushion, Orange", "ru": "Длинная подушка, оранжевая"}, "description": {"az": "Panellərdə növbələşən kilim medalyonları, xoruz və keçi təsvirləri. Divan və kreslo üçün uzun format.", "en": "Kilim medallions alternate with roosters and goats in panels. A long format for sofas and armchairs.", "ru": "Медальоны килима чередуются с петухами и козами в панелях. Длинный формат для дивана и кресла."}, "unit_label": {"az": null, "en": null, "ru": null}, "color": {"az": "Narıncı", "en": "Orange", "ru": "Оранжевый"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": true, "images": ["uzun-narinci.jpg", "uzun-narinci-2.jpg"], "brand": null, "gtin": null}, {"id": "mugan", "slug": "mugan", "category_id": "yastiq", "category": {"az": "Dekorativ yastıqlar", "ru": "Декоративные подушки", "en": "Decorative Cushions"}, "price_minor": 7000, "sale_price_minor": 7000, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": false, "image": "mugan.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 8, "name": {"az": "Muğan", "en": "Mughan", "ru": "Муган"}, "description": {"az": "Muğan xalçalarının ornamental haşiyəsi zeytuni fonda — xalça və məxmər yastıqlarla mükəmməl uyğunluq.", "en": "The ornamental border of Mughan carpets on olive cloth, at home beside carpets and velvet cushions.", "ru": "Орнаментальная кайма муганских ковров на оливковой ткани — к коврам и бархатным подушкам."}, "unit_label": {"az": null, "en": null, "ru": null}, "color": {"az": "Zeytuni", "en": "Olive", "ru": "Оливковый"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["mugan.jpg"], "brand": null, "gtin": null}, {"id": "tund-sari-ornament", "slug": "tund-sari-ornament", "category_id": "yastiq", "category": {"az": "Dekorativ yastıqlar", "ru": "Декоративные подушки", "en": "Decorative Cushions"}, "price_minor": 7500, "sale_price_minor": 7500, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "tund-sari-ornament.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 9, "name": {"az": "Tünd sarı ornament", "en": "Dark Yellow Ornament", "ru": "Тёмно-жёлтый орнамент"}, "description": {"az": "Mərkəzi medalyon və zərif haşiyə — iki tonlu parça, künclərdə qotazlar.", "en": "A central medallion and a fine border on two-tone cloth, with tassels at the corners.", "ru": "Центральный медальон и тонкая кайма на двухцветной ткани, кисточки по углам."}, "unit_label": {"az": "45 × 45 sm", "en": "45 × 45 cm", "ru": "45 × 45 см"}, "color": {"az": "Tünd sarı, zeytuni", "en": "Dark yellow, olive", "ru": "Тёмно-жёлтый, оливковый"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["tund-sari-ornament.jpg"], "brand": null, "gtin": null}, {"id": "terrakota-medalyon", "slug": "terrakota-medalyon", "category_id": "yastiq", "category": {"az": "Dekorativ yastıqlar", "ru": "Декоративные подушки", "en": "Decorative Cushions"}, "price_minor": 7000, "sale_price_minor": 7000, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "terrakota-medalyon.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 10, "name": {"az": "Terrakota medalyon", "en": "Terracotta Medallion", "ru": "Терракотовый медальон"}, "description": {"az": "Ağ fonda terrakota rəngli dairəvi medalyon. Bağ və terras mebeli üçün yüngül, sakit aksent.", "en": "A round terracotta medallion on white. A light, quiet accent for garden and terrace furniture.", "ru": "Круглый терракотовый медальон на белом. Лёгкий спокойный акцент для садовой мебели и террасы."}, "unit_label": {"az": null, "en": null, "ru": null}, "color": {"az": "Bej", "en": "Beige", "ru": "Бежевый"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["terrakota-medalyon.jpg"], "brand": null, "gtin": null}, {"id": "gul-celengi", "slug": "gul-celengi", "category_id": "yastiq", "category": {"az": "Dekorativ yastıqlar", "ru": "Декоративные подушки", "en": "Decorative Cushions"}, "price_minor": 7000, "sale_price_minor": 7000, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "gul-celengi.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 11, "name": {"az": "Gül çələngi", "en": "Flower Wreath", "ru": "Цветочный венок"}, "description": {"az": "Qara fonda rəngarəng gül çələngi, mərkəzdə qadın portreti olan medalyon.", "en": "A colourful flower wreath on black, around a medallion with a woman's portrait.", "ru": "Яркий цветочный венок на чёрном вокруг медальона с женским портретом."}, "unit_label": {"az": "45 × 45 sm", "en": "45 × 45 cm", "ru": "45 × 45 см"}, "color": {"az": "Qara", "en": "Black", "ru": "Чёрный"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": true, "images": ["gul-celengi.jpg"], "brand": null, "gtin": null}, {"id": "palm-summer", "slug": "palm-summer", "category_id": "yastiq", "category": {"az": "Dekorativ yastıqlar", "ru": "Декоративные подушки", "en": "Decorative Cushions"}, "price_minor": null, "sale_price_minor": null, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "palm-summer.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 12, "name": {"az": "Palm Summer", "en": "Palm Summer", "ru": "Palm Summer"}, "description": {"az": "Yay kolleksiyası: bej parçada göy palma yarpaqları. Bağ və terras üçün təravətli seçim.", "en": "Summer collection: blue palm fronds on beige cloth. A fresh choice for garden and terrace.", "ru": "Летняя коллекция: синие пальмовые листья на бежевой ткани. Свежий выбор для сада и террасы."}, "unit_label": {"az": null, "en": null, "ru": null}, "color": {"az": "Bej, göy", "en": "Beige, blue", "ru": "Бежевый, синий"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["palm-summer.jpg", "palm-summer-2.jpg"], "brand": null, "gtin": null}, {"id": "palma", "slug": "palma", "category_id": "yastiq", "category": {"az": "Dekorativ yastıqlar", "ru": "Декоративные подушки", "en": "Decorative Cushions"}, "price_minor": null, "sale_price_minor": null, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "palma.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 13, "name": {"az": "Palma", "en": "Palm", "ru": "Пальма"}, "description": {"az": "Boz kətan üzərində tək palma ağacı və tünd göy kant. Palm Summer ilə dəst kimi.", "en": "A single palm tree on grey linen with navy piping. Pairs with Palm Summer.", "ru": "Одна пальма на сером льне с тёмно-синим кантом. В комплекте с Palm Summer."}, "unit_label": {"az": null, "en": null, "ru": null}, "color": {"az": "Boz kətan, tünd göy", "en": "Grey linen, navy", "ru": "Серый лён, тёмно-синий"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["palma.jpg", "palma-2.jpg"], "brand": null, "gtin": null}, {"id": "gul-qabi", "slug": "gul-qabi", "category_id": "sufre", "category": {"az": "Süfrə və rannerlər", "ru": "Скатерти и раннеры", "en": "Tablecloths & Runners"}, "price_minor": 28000, "sale_price_minor": 28000, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "gul-qabi.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 14, "name": {"az": "Gül Qabı", "en": "Flower Vase", "ru": "Цветочная ваза"}, "description": {"az": "Böyük ailə süfrəsi üçün ağ süfrə: rəngli çiçək və ərəbüsk tikməsi. Bayram və qonaq masaları üçün.", "en": "A white tablecloth for the big family table, with colourful floral and arabesque embroidery. For holidays and guests.", "ru": "Белая скатерть для большого семейного стола с цветной вышивкой цветов и арабесок. Для праздников и гостей."}, "unit_label": {"az": "160 × 250 sm", "en": "160 × 250 cm", "ru": "160 × 250 см"}, "color": {"az": "Ağ", "en": "White", "ru": "Белый"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["gul-qabi.jpg"], "brand": null, "gtin": null}, {"id": "sirvan-kilim-ranner", "slug": "sirvan-kilim-ranner", "category_id": "sufre", "category": {"az": "Süfrə və rannerlər", "ru": "Скатерти и раннеры", "en": "Tablecloths & Runners"}, "price_minor": 19000, "sale_price_minor": 19000, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "sirvan-kilim-ranner.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 15, "name": {"az": "Şirvan Kilim ranner", "en": "Shirvan Kilim Runner", "ru": "Раннер Ширван Килим"}, "description": {"az": "Şirvan kilim medalyonları ilə ranner süfrə, uclarında rəngli qotazlar.", "en": "A table runner with Shirvan kilim medallions and coloured tassels at both ends.", "ru": "Раннер с медальонами ширванского килима и цветными кисточками на концах."}, "unit_label": {"az": "45 × 130 sm", "en": "45 × 130 cm", "ru": "45 × 130 см"}, "color": {"az": "Ağ, qırmızı", "en": "White, red", "ru": "Белый, красный"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["sirvan-kilim-ranner.jpg"], "brand": null, "gtin": null}, {"id": "qedim-gence", "slug": "qedim-gence", "category_id": "sufre", "category": {"az": "Süfrə və rannerlər", "ru": "Скатерти и раннеры", "en": "Tablecloths & Runners"}, "price_minor": 45000, "sale_price_minor": 45000, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "qedim-gence.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 16, "name": {"az": "Qədim Gəncə", "en": "Old Ganja", "ru": "Древняя Гянджа"}, "description": {"az": "Qədim Gəncə naxışları ilə uzun ranner süfrə. Böyük açıq hava masaları üçün.", "en": "A long table runner with patterns of old Ganja, for large outdoor tables.", "ru": "Длинный раннер с узорами древней Гянджи для больших столов на открытом воздухе."}, "unit_label": {"az": "En 50 sm", "en": "Width 50 cm", "ru": "Ширина 50 см"}, "color": {"az": "Bej", "en": "Beige", "ru": "Бежевый"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["qedim-gence.jpg"], "brand": null, "gtin": null}, {"id": "firuze-sufre-xalca", "slug": "firuze-sufre-xalca", "category_id": "sufre", "category": {"az": "Süfrə və rannerlər", "ru": "Скатерти и раннеры", "en": "Tablecloths & Runners"}, "price_minor": 25000, "sale_price_minor": 25000, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "firuze-sufre-xalca.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 17, "name": {"az": "Firuzə süfrə-xalça", "en": "Turquoise Table Mat", "ru": "Бирюзовая салфетка-ковёр"}, "description": {"az": "Firuzəyi parçada qızılı ornament və qotazlı kənarlar. Novruz xonçası və bayram masası üçün.", "en": "Gold ornament on turquoise cloth with tasselled edges. For the Novruz khoncha and the holiday table.", "ru": "Золотой орнамент на бирюзовой ткани с кисточками по краю. Для новрузовского хончи и праздничного стола."}, "unit_label": {"az": "Ø 70 sm", "en": "Ø 70 cm", "ru": "Ø 70 см"}, "color": {"az": "Göy", "en": "Blue", "ru": "Синий"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["firuze-sufre-xalca.jpg"], "brand": null, "gtin": null}, {"id": "xari-bulbul", "slug": "xari-bulbul", "category_id": "sufre", "category": {"az": "Süfrə və rannerlər", "ru": "Скатерти и раннеры", "en": "Tablecloths & Runners"}, "price_minor": 14000, "sale_price_minor": 14000, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "xari-bulbul.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 18, "name": {"az": "Xarı Bülbül", "en": "Khari Bulbul", "ru": "Хары бюльбюль"}, "description": {"az": "Qarabağın rəmzi xarı bülbül çiçəyi bej süfrə-xalçada — dairəvi masaların mərkəzi üçün.", "en": "The khari bulbul flower, the symbol of Karabakh, on a beige table mat for the centre of a round table.", "ru": "Цветок хары бюльбюль, символ Карабаха, на бежевой салфетке-ковре для центра круглого стола."}, "unit_label": {"az": "Ø 60 sm", "en": "Ø 60 cm", "ru": "Ø 60 см"}, "color": {"az": "Bej", "en": "Beige", "ru": "Бежевый"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["xari-bulbul.jpg"], "brand": null, "gtin": null}, {"id": "ag-sufre-xalcasi", "slug": "ag-sufre-xalcasi", "category_id": "sufre", "category": {"az": "Süfrə və rannerlər", "ru": "Скатерти и раннеры", "en": "Tablecloths & Runners"}, "price_minor": 12000, "sale_price_minor": 12000, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "ag-sufre-xalcasi.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 19, "name": {"az": "Ağ süfrə xalçası", "en": "White Table Mat", "ru": "Белая салфетка-ковёр"}, "description": {"az": "Oval ağ süfrə xalçası, kənarı boyunca yaşıl çiçəkli çələng tikməsi.", "en": "An oval white table mat with a green floral wreath embroidered around the edge.", "ru": "Овальная белая салфетка-ковёр с вышитым зелёным цветочным венком по краю."}, "unit_label": {"az": null, "en": null, "ru": null}, "color": {"az": "Ağ", "en": "White", "ru": "Белый"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": true, "images": ["ag-sufre-xalcasi.jpg"], "brand": null, "gtin": null}, {"id": "salfet-tund-sari", "slug": "salfet-tund-sari", "category_id": "salfet", "category": {"az": "Salfetlər", "ru": "Салфетки", "en": "Napkins"}, "price_minor": 1500, "sale_price_minor": 1500, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "salfet-tund-sari.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 20, "name": {"az": "Salfet, tünd sarı", "en": "Napkin, Dark Yellow", "ru": "Салфетка, тёмно-жёлтая"}, "description": {"az": "Tikməli parça salfet. Qiymət bir ədəd üçündür — dəstləri süfrələrlə birlikdə sifariş edin.", "en": "An embroidered cloth napkin. The price is for one piece; order sets together with tablecloths.", "ru": "Вышитая тканевая салфетка. Цена за одну штуку; комплекты заказывайте вместе со скатертями."}, "unit_label": {"az": "50 × 50 sm", "en": "50 × 50 cm", "ru": "50 × 50 см"}, "color": {"az": "Tünd sarı", "en": "Dark yellow", "ru": "Тёмно-жёлтый"}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["salfet-tund-sari.jpg"], "brand": null, "gtin": null}, {"id": "usaq-otagi-desti", "slug": "usaq-otagi-desti", "category_id": "usaq", "category": {"az": "Uşaq otağı", "ru": "Детская", "en": "Kids' Room"}, "price_minor": null, "sale_price_minor": null, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "usaq-otagi-desti.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 21, "name": {"az": "Uşaq otağı dəsti", "en": "Kids' Room Set", "ru": "Набор для детской"}, "description": {"az": "Rahatlıq, yumşaqlıq və gözəl detallar bir arada: dovşan tikməli yastıq üzü, ulduzlu mələfələr, xalat və dəsmallar.", "en": "Comfort, softness and lovely details in one: a bunny-embroidered pillowcase, star-print sheets, a robe and towels.", "ru": "Уют, мягкость и красивые детали: наволочка с вышитым зайчиком, простыни со звёздами, халат и полотенца."}, "unit_label": {"az": null, "en": null, "ru": null}, "color": {"az": null, "en": null, "ru": null}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["usaq-otagi-desti.jpg"], "brand": null, "gtin": null}, {"id": "usaq-dekorativ-yastiqlar", "slug": "usaq-dekorativ-yastiqlar", "category_id": "usaq", "category": {"az": "Uşaq otağı", "ru": "Детская", "en": "Kids' Room"}, "price_minor": null, "sale_price_minor": null, "discount_kind": null, "discount_percent": 0, "discount_minor": 0, "discount_show": "percent", "currency": "AZN", "unit_kind": "pc", "unit_qty": 1, "is_weight_based": false, "is_popular": false, "is_active": true, "in_stock": true, "image": "usaq-dekorativ-yastiqlar.jpg", "image_url": null, "thumb_url": null, "has_upload": false, "gallery": [], "sort": 22, "name": {"az": "Uşaq dekorativ yastıqları", "en": "Kids' Decorative Cushions", "ru": "Декоративные подушки для детей"}, "description": {"az": "Ulduz, fil, maşın, dovşan və nağıl qəhrəmanları — uşaq otağı üçün tikməli dekorativ yastıqlar.", "en": "Stars, an elephant, a car, bunnies and fairy-tale heroes: embroidered decorative cushions for the kids' room.", "ru": "Звёзды, слоник, машинка, зайчики и сказочные герои — вышитые декоративные подушки для детской."}, "unit_label": {"az": null, "en": null, "ru": null}, "color": {"az": null, "en": null, "ru": null}, "long_description": {"az": null, "en": null, "ru": null}, "cutout": false, "images": ["usaq-dekorativ-yastiqlar.jpg"], "brand": null, "gtin": null}], "bundles": [{"id": "sufre-desti", "discount_percent": 10, "is_active": false, "sort": 0, "name": {"az": "Bayram süfrəsi dəsti", "en": "Holiday table set", "ru": "Праздничный набор для стола"}, "description": {"az": "Gül Qabı süfrəsi və altı tünd sarı salfet.", "en": "The Flower Vase tablecloth with six dark yellow napkins.", "ru": "Скатерть «Цветочная ваза» и шесть тёмно-жёлтых салфеток."}, "items": [{"product_id": "gul-qabi", "qty": 1, "name": {"az": "Gül Qabı", "en": "Flower Vase", "ru": "Цветочная ваза"}, "image": "gul-qabi.jpg", "image_url": null, "price_minor": 28000, "orderable": true}, {"product_id": "salfet-tund-sari", "qty": 6, "name": {"az": "Salfet, tünd sarı", "en": "Napkin, Dark Yellow", "ru": "Салфетка, тёмно-жёлтая"}, "image": "salfet-tund-sari.jpg", "image_url": null, "price_minor": 1500, "orderable": true}]}]}

/* Mutable, so clicking a switch in the preview behaves like clicking one for
   real: the row changes, the dashboard follows, and the change log grows. */
const db = {
  products: FIXTURE.products.map(p => ({ ...p })),
  bundles: FIXTURE.bundles.map(b => ({ ...b, items: b.items.map(i => ({ ...i })) })),
  extraCategories: [],
  zones: [
    { id: 'baku-city', fee_minor: 0, min_order_minor: 0, is_active: true, sort: 0,
      name: { az: 'Bakı şəhəri', en: 'Baku city', ru: 'Город Баку' } },
    { id: 'baku-around', fee_minor: 0, min_order_minor: 0, is_active: true, sort: 1,
      name: { az: 'Bakı ətrafı', en: 'Around Baku', ru: 'Пригород Баку' } },
  ],
  customers: [
    { id: 'u1', name: 'Leyla Məmmədova', email: 'leyla@example.com', phone: '+994501234567',
      role: 'customer', locale: 'az', blocked_at: null, anonymised_at: null,
      orders_count: 7, created_at: '2026-06-02T10:12:00Z' },
    { id: 'u2', name: 'Rəşad Quliyev', email: 'reshad@example.com', phone: '+994557654321',
      role: 'customer', locale: 'az', blocked_at: null, anonymised_at: null,
      orders_count: 3, created_at: '2026-07-18T16:40:00Z' },
    { id: 'u3', name: 'Anna Petrova', email: 'anna@example.com', phone: '+994702223344',
      role: 'customer', locale: 'ru', blocked_at: null, anonymised_at: null,
      orders_count: 1, created_at: '2026-08-29T09:05:00Z' },
    { id: 'u4', name: 'Kamran (kuryer)', email: 'kamran@example.com', phone: '+994505558899',
      role: 'courier', locale: 'az', blocked_at: null, anonymised_at: null,
      orders_count: 0, created_at: '2026-05-11T08:00:00Z' },
  ],
  orders: [],
  audits: [],
}

/* ── A few days of trade ─────────────────────────────────────────────────── */

const iso = (daysFromNow, hour = 11) => {
  const d = new Date()
  d.setDate(d.getDate() + daysFromNow)
  d.setHours(hour, 0, 0, 0)
  return d.toISOString()
}
const day = n => iso(n).slice(0, 10)

let seq = 4210
const code = () => `NT-${(seq++).toString(36).toUpperCase()}${'KQ'}`

function line (productId, qty) {
  const p = db.products.find(x => x.id === productId)
  return {
    id: `${productId}-l`,
    product_id: productId,
    name: p.name.az,
    unit_kind: p.unit_kind,
    unit_price_minor: p.price_minor,
    qty,
    is_weight_based: p.is_weight_based,
    confirmed_qty: null,
    line_total_minor: Math.round(p.price_minor * qty),
    final_line_total_minor: null,
  }
}

function order (attrs) {
  const items = attrs.items
  const subtotal = items.reduce((s, i) => s + i.line_total_minor, 0)
  const fee = attrs.delivery_fee_minor ?? 0
  return {
    id: attrs.id,
    code: attrs.code ?? code(),
    status: attrs.status,
    currency: 'AZN',
    subtotal_minor: subtotal,
    delivery_fee_minor: fee,
    discount_minor: 0,
    total_minor: subtotal + fee,
    requires_weighing: items.some(i => i.is_weight_based),
    final_total_minor: attrs.final_total_minor ?? null,
    weighed_at: attrs.weighed_at ?? null,
    payable_minor: attrs.final_total_minor ?? subtotal + fee,
    payable_display: `${((attrs.final_total_minor ?? subtotal + fee) / 100).toFixed(2)} AZN`,
    delivery_date: attrs.delivery_date,
    delivery_slot: attrs.delivery_slot ?? '14:00–18:00',
    payment_method: 'cash',
    address_line: attrs.address_line,
    address_notes: attrs.address_notes ?? null,
    contact_name: attrs.contact_name,
    contact_phone: attrs.contact_phone,
    note: attrs.note ?? null,
    can_cancel: ['placed', 'confirmed'].includes(attrs.status),
    placed_at: attrs.placed_at ?? iso(-1, 9),
    delivered_at: attrs.delivered_at ?? null,
    cancelled_at: null,
    cancel_reason: null,
    user_id: attrs.user_id,
    items,
    events: attrs.events ?? [],
  }
}

db.orders = [
  order({
    id: 'o1', code: 'NT-4QK2MK', status: 'placed', user_id: 'u1',
    delivery_date: day(0), delivery_slot: '14:00–18:00',
    contact_name: 'Leyla Məmmədova', contact_phone: '+994501234567',
    address_line: '28 May küçəsi 14, mənzil 7', address_notes: 'İkinci mərtəbə, zəng işləmir',
    note: 'Zəhmət olmasa gəlməzdən əvvəl zəng edin.',
    items: [line('xosrov-ve-sirin', 1), line('gollu', 2)],
    events: [{ id: 1, from_status: null, to_status: 'placed', actor_role: 'customer', note: null, created_at: iso(-1, 9) }],
  }),
  order({
    id: 'o2', code: 'NT-4QK3TR', status: 'preparing', user_id: 'u2',
    delivery_date: day(0), delivery_slot: '10:00–14:00',
    contact_name: 'Rəşad Quliyev', contact_phone: '+994557654321',
    address_line: 'Nizami küçəsi 88', 
    items: [line('gul-qabi', 1), line('salfet-tund-sari', 6)],
    events: [
      { id: 2, from_status: null, to_status: 'placed', actor_role: 'customer', note: null, created_at: iso(-2, 18) },
      { id: 3, from_status: 'placed', to_status: 'confirmed', actor_role: 'admin', note: null, created_at: iso(-1, 9) },
      { id: 4, from_status: 'confirmed', to_status: 'preparing', actor_role: 'admin', note: 'Tikmə səhər hazır oldu', created_at: iso(0, 8) },
    ],
  }),
  order({
    id: 'o3', code: 'NT-4QK5WZ', status: 'out_for_delivery', user_id: 'u3',
    delivery_date: day(0), delivery_slot: '18:00–22:00',
    contact_name: 'Anna Petrova', contact_phone: '+994702223344',
    address_line: 'Xaqani küçəsi 5, mənzil 12',
    items: [line('sirvan-kilim', 2), line('qarabag-atlari', 1)],
    events: [
      { id: 5, from_status: null, to_status: 'placed', actor_role: 'customer', note: null, created_at: iso(-1, 12) },
      { id: 6, from_status: 'placed', to_status: 'confirmed', actor_role: 'admin', note: null, created_at: iso(-1, 13) },
      { id: 7, from_status: 'confirmed', to_status: 'preparing', actor_role: 'admin', note: null, created_at: iso(0, 9) },
      { id: 8, from_status: 'preparing', to_status: 'out_for_delivery', actor_role: 'courier', note: null, created_at: iso(0, 16) },
    ],
  }),
  order({
    id: 'o4', code: 'NT-4QJ8HM', status: 'delivered', user_id: 'u1',
    delivery_date: day(-1), delivery_slot: '14:00–18:00',
    contact_name: 'Leyla Məmmədova', contact_phone: '+994501234567',
    address_line: '28 May küçəsi 14, mənzil 7',
    items: [line('firuze-sufre-xalca', 1)],
    delivered_at: iso(-1, 17, 30),
    placed_at: iso(-3, 11),
    events: [
      { id: 9, from_status: null, to_status: 'placed', actor_role: 'customer', note: null, created_at: iso(-3, 11) },
      { id: 10, from_status: 'placed', to_status: 'confirmed', actor_role: 'admin', note: null, created_at: iso(-3, 12) },
      { id: 11, from_status: 'confirmed', to_status: 'preparing', actor_role: 'admin', note: null, created_at: iso(-1, 9) },
      { id: 12, from_status: 'preparing', to_status: 'out_for_delivery', actor_role: 'courier', note: null, created_at: iso(-1, 15) },
      { id: 13, from_status: 'out_for_delivery', to_status: 'delivered', actor_role: 'courier', note: 'Qapıda təhvil verildi', created_at: iso(-1, 17) },
    ],
  }),
  order({
    id: 'o5', code: 'NT-4QK9PL', status: 'confirmed', user_id: 'u2',
    delivery_date: day(1), delivery_slot: '10:00–14:00',
    contact_name: 'Rəşad Quliyev', contact_phone: '+994557654321',
    address_line: 'Nizami küçəsi 88',
    items: [line('nar-agaci', 1), line('heyvan-naxislari', 1)],
    events: [
      { id: 14, from_status: null, to_status: 'placed', actor_role: 'customer', note: null, created_at: iso(0, 10) },
      { id: 15, from_status: 'placed', to_status: 'confirmed', actor_role: 'admin', note: null, created_at: iso(0, 10) },
    ],
  }),
]

/* Same table the server keeps, same shape. */
const TRANSITIONS = {
  placed: ['confirmed', 'cancelled'],
  confirmed: ['preparing', 'cancelled'],
  preparing: ['out_for_delivery', 'cancelled'],
  out_for_delivery: ['delivered', 'cancelled'],
  delivered: [],
  cancelled: [],
}

let auditId = 100
function audit (action, subjectType, subjectId, changes) {
  db.audits.unshift({
    id: auditId++,
    action,
    subject_type: subjectType,
    subject_id: subjectId,
    changes: changes ?? null,
    actor_id: 'admin',
    actor_role: 'admin',
    ip: '127.0.0.1',
    created_at: new Date().toISOString(),
  })
}

/* ── Derived payloads ────────────────────────────────────────────────────── */

/* A collection as the API returns it, after a create or a patch. */
function collectionShape (c, body) {
  const out = { is_active: true, is_indexed: true, name: {}, products: [], bundles: [], ...c }
  for (const k of ['slug', 'is_active', 'is_indexed', 'products', 'bundles']) if (body[k] !== undefined) out[k] = body[k]
  for (const f of ['name', 'seo_title', 'seo_description', 'h1', 'body']) {
    out[f] = { ...(out[f] ?? {}) }
    for (const [l, v] of Object.entries(body.translations ?? {})) {
      if (v[f] === undefined) continue
      if (v[f]) out[f][l] = v[f]
      else if (f !== 'name') delete out[f][l]
    }
  }
  return out
}

function bundleShape (b) {
  const items = b.items.map(i => {
    const p = db.products.find(x => x.id === i.product_id)
    return { ...i, price_minor: p.price_minor, orderable: p.is_active && p.in_stock }
  })
  const full = items.reduce((s, i) => s + i.price_minor * i.qty, 0)
  const price = Math.round(full * (100 - b.discount_percent) / 100)
  return {
    ...b,
    image_url: b.image_url ?? null,
    thumb_url: b.thumb_url ?? null,
    has_upload: Boolean(b.image_url),
    items,
    full_minor: full,
    price_minor: price,
    saving_minor: full - price,
    shown_on_site: b.is_active && items.length > 0 && items.every(i => i.orderable),
  }
}

const mask = {
  email: e => {
    const [local, domain] = e.split('@')
    return local.slice(0, 2) + '•'.repeat(Math.max(1, local.length - 2)) + '@' + domain
  },
  phone: p => '•'.repeat(Math.max(0, p.length - 4)) + p.slice(-4),
}

const summary = u => ({
  id: u.id, name: u.name,
  email_masked: mask.email(u.email), phone_masked: mask.phone(u.phone),
  role: u.role, blocked_at: u.blocked_at, anonymised_at: u.anonymised_at,
  orders_count: u.orders_count, created_at: u.created_at,
})

function dashboard () {
  const today = day(0)
  const open = db.orders.filter(o => !['delivered', 'cancelled'].includes(o.status))
  const byStatus = {}
  Object.keys(TRANSITIONS).forEach(s => { byStatus[s] = db.orders.filter(o => o.status === s).length })
  const delivered = db.orders.filter(o => o.status === 'delivered')

  return {
    orders: {
      by_status: byStatus,
      open: open.length,
      today: db.orders.filter(o => o.delivery_date === today).length,
      tomorrow: db.orders.filter(o => o.delivery_date === day(1)).length,
      new_today: 1,
      by_source: { web: 2, ios: 2, android: 1, app: 0 },
      awaiting_weights: open.filter(o => o.requires_weighing && !o.weighed_at).length,
    },
    revenue: {
      currency: 'AZN',
      today_minor: 0,
      week_minor: delivered.reduce((s, o) => s + o.payable_minor, 0),
      month_minor: delivered.reduce((s, o) => s + o.payable_minor, 0) + 128_400,
    },
    catalogue: {
      products: db.products.length,
      out_of_stock: db.products.filter(p => !p.in_stock).length,
      inactive: db.products.filter(p => !p.is_active).length,
      bundles_active: db.bundles.filter(b => b.is_active).length,
      bundles_total: db.bundles.length,
    },
    customers: {
      total: db.customers.filter(u => u.role === 'customer').length,
      blocked: db.customers.filter(u => u.blocked_at).length,
    },
    recent_changes: db.audits.slice(0, 10),
  }
}

/* ── The router ──────────────────────────────────────────────────────────── */

const wait = () => new Promise(r => setTimeout(r, 140))

class DemoError extends Error {
  constructor (message, errors) {
    super(message)
    this.status = 422
    this.body = { message, errors }
    this.errors = errors
  }
}

export async function respond (path, method, body) {
  await wait()
  const [route, query] = path.split('?')
  const params = new URLSearchParams(query ?? '')
  const seg = route.split('/').filter(Boolean)

  /* auth */
  if (route === '/auth/panel/request-code') return { status: 'ok', request: 'p'.repeat(40) }
  if (route === '/auth/panel/verify-code') return { two_factor: 'challenge', ticket: 'preview' }
  if (route === '/auth/panel/two-factor') {
    return { token: 'preview', expires_at: iso(30), user: { data: ME } }
  }
  if (route === '/auth/logout') return { status: 'ok' }
  if (route === '/me') return { data: ME }

  /* dashboard */
  if (route === '/admin/dashboard') return dashboard()
  if (route === '/admin/audits/verify') {
    return { intact: true, checked: db.audits.length, unchained: 0, broken_at: null, total: db.audits.length }
  }
  if (route === '/admin/audits') {
    return { data: db.audits, total: db.audits.length, page: 1, last_page: 1 }
  }

  /* products */
  /* Copies, not the stored objects.
     
     The panel keeps what it is given in a reactive ref. Handing out the store's
     own objects means a later mutation in here changes what the component is
     holding without going through the proxy, so Vue never learns of it — and
     the follow-up Object.assign then writes values that are already there and
     triggers nothing either. Removing a photograph left the row still saying
     "yüklənib". A real API returns fresh objects parsed from JSON; this is how
     the preview behaves the same way. */
  if (route === '/admin/products' && method === 'GET') {
    return { data: db.products.map(p => ({ ...p })) }
  }

  if (route === '/admin/products' && method === 'POST') {
    if (db.products.some(p => p.id === body.id)) {
      throw new DemoError('Bu kod artıq istifadə olunur.', { id: ['Bu kod artıq istifadə olunur.'] })
    }
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(body.id) || body.id.length < 3) {
      throw new DemoError('Kod yalnız kiçik hərf, rəqəm və defisdən ibarət ola bilər.',
        { id: ['Kod yalnız kiçik hərf, rəqəm və defisdən ibarət ola bilər.'] })
    }
    const cat = db.products.find(p => p.category_id === body.category_id)?.category
      ?? db.extraCategories.find(c => c.id === body.category_id)?.name ?? {}
    const created = {
      id: body.id,
      category_id: body.category_id,
      category: cat,
      price_minor: body.price_minor,
      currency: 'AZN',
      unit_kind: body.unit_kind,
      unit_qty: body.unit_qty ?? 1,
      is_weight_based: body.unit_kind === 'kg',
      cutout: Boolean(body.cutout),
      color: Object.fromEntries(Object.entries(body.translations ?? {}).map(([k, v]) => [k, v.color ?? null])),
      is_popular: Boolean(body.is_popular),
      is_active: true,
      in_stock: body.in_stock !== false,
      // A product created today has no picture inside anybody's bundle.
      image: null,
      image_url: null,
      thumb_url: null,
      has_upload: false,
      sort: db.products.length,
      name: {
        az: body.translations?.az?.name,
        en: body.translations?.en?.name ?? body.translations?.az?.name,
        ru: body.translations?.ru?.name ?? body.translations?.az?.name,
      },
      description: {},
      unit_label: {
        az: body.translations?.az?.unit_label,
        en: body.translations?.en?.unit_label,
        ru: body.translations?.ru?.unit_label,
      },
    }
    db.products.unshift(created)
    audit('product.create', 'product', created.id, {
      price_minor: { from: null, to: created.price_minor },
      name: { from: null, to: created.name.az },
    })
    return { ...created }
  }

  /* Photographs.
     
     The preview has no server to store a file on, so it keeps the browser's
     own object URL for the picture that was chosen. It looks and behaves like
     the real thing for as long as the tab is open, and nothing leaves the
     machine — which is the honest version of an upload with no backend. */
  if (seg[0] === 'admin' && seg[1] === 'products' && seg[3] === 'photo') {
    const p = db.products.find(x => x.id === seg[2])
    if (!p) throw new DemoError('Məhsul tapılmadı.')

    if (method === 'DELETE') {
      if (p.image_url?.startsWith('blob:')) URL.revokeObjectURL(p.image_url)
      const was = p.image_url
      p.image_url = null
      p.thumb_url = null
      p.has_upload = false
      audit('product.photo.remove', 'product', p.id, { image_file: { from: was, to: null } })
      return { ...p }
    }

    const file = body instanceof FormData ? body.get('photo') : null
    if (!file) throw new DemoError('Şəkil göndərilmədi.', { photo: ['Şəkil göndərilmədi.'] })
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      throw new DemoError('Yalnız JPEG, PNG və ya WebP.', { photo: ['Yalnız JPEG, PNG və ya WebP.'] })
    }

    if (p.image_url?.startsWith('blob:')) URL.revokeObjectURL(p.image_url)
    const url = URL.createObjectURL(file)
    p.image_url = url
    p.thumb_url = url
    p.has_upload = true
    audit('product.photo', 'product', p.id, { image_file: { from: null, to: file.name } })
    return { ...p }
  }

  /* extra photographs, and deleting for good */
  if (seg[0] === 'admin' && seg[1] === 'products' && seg[3] === 'gallery') {
    const p = db.products.find(x => x.id === seg[2])
    p.gallery = p.gallery ?? []
    if (method === 'POST') {
      const file = body instanceof FormData ? body.get('photo') : null
      if (!file || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        throw new DemoError('Yalnız JPEG, PNG və ya WebP.', { photo: ['Yalnız JPEG, PNG və ya WebP.'] })
      }
      if (p.gallery.length >= 8) throw new DemoError('Ən çox 8 əlavə şəkil.', { photo: ['Ən çox 8 əlavə şəkil.'] })
      const url = URL.createObjectURL(file)
      p.gallery.push({ id: Date.now() + p.gallery.length, image_url: url, thumb_url: url })
      audit('product.gallery.add', 'product', p.id, { gallery: { from: p.gallery.length - 1, to: p.gallery.length } })
      return { ...p }
    }
    if (method === 'DELETE') {
      p.gallery = p.gallery.filter(g => String(g.id) !== seg[4])
      audit('product.gallery.remove', 'product', p.id, { file: { from: seg[4], to: null } })
      return { ...p }
    }
  }
  if (seg[0] === 'admin' && seg[1] === 'products' && seg.length === 3 && method === 'DELETE') {
    const p = db.products.find(x => x.id === seg[2])
    db.products = db.products.filter(x => x.id !== seg[2])
    db.bundles.forEach(b => { b.items = b.items.filter(i => i.product_id !== seg[2]); if (!b.items.length) b.is_active = false })
    audit('product.delete', 'product', seg[2], { name: { from: p?.name?.az, to: null } })
    return { status: 'ok' }
  }
  if (seg[0] === 'admin' && seg[1] === 'bundles' && seg.length === 3 && method === 'DELETE') {
    const b = db.bundles.find(x => x.id === seg[2])
    db.bundles = db.bundles.filter(x => x.id !== seg[2])
    audit('bundle.delete', 'bundle', seg[2], { name: { from: b?.name?.az, to: null } })
    return { status: 'ok' }
  }
  if (seg[0] === 'admin' && seg[1] === 'zones' && seg.length === 3 && method === 'DELETE') {
    const z = db.zones.find(x => x.id === seg[2])
    db.zones = db.zones.filter(x => x.id !== seg[2])
    audit('zone.delete', 'zone', seg[2], { name: { from: z?.name?.az, to: null } })
    return { status: 'ok' }
  }

  if (route === '/admin/products/order' && method === 'POST') {
    const inCat = db.products.filter(x => x.category_id === body.category_id)
    const first = db.products.indexOf(inCat[0])
    const ordered = body.ids.map(id => inCat.find(x => x.id === id)).filter(Boolean)
    const rest = inCat.filter(x => !body.ids.includes(x.id))
    const next = [...ordered, ...rest]
    next.forEach((x, i) => { x.sort = i + 1 })
    db.products.splice(first, next.length, ...next)
    return { status: 'ok' }
  }
  if (route === '/admin/products/stock' && method === 'POST') {
    const touched = []
    db.products.forEach(p => {
      if (body.ids.includes(p.id) && p.in_stock !== body.in_stock) {
        p.in_stock = body.in_stock
        touched.push(p.id)
      }
    })
    if (touched.length) {
      audit('product.stock', 'product', null, {
        in_stock: { from: !body.in_stock, to: body.in_stock },
        ids: { from: null, to: touched },
      })
    }
    return { updated: touched }
  }

  if (seg[0] === 'admin' && seg[1] === 'products' && method === 'PATCH') {
    const p = db.products.find(x => x.id === seg[2])
    for (const [k, v] of Object.entries(body.translations ?? {})) {
      for (const f of ['name', 'description', 'unit_label', 'color', 'long_description']) {
        if (v[f]) p[f] = { ...p[f], [k]: v[f] }
        else if (f !== 'name' && v[f] === null && p[f]) { const next = { ...p[f] }; delete next[k]; p[f] = next }
      }
    }
    if (body.category_id) p.category_id = body.category_id
    if (body.unit_kind) { p.unit_kind = body.unit_kind; p.is_weight_based = body.unit_kind === 'kg' }
    if (body.unit_qty !== undefined) p.unit_qty = body.unit_qty
    if (body.cutout !== undefined) p.cutout = body.cutout
    if (body.new_id && body.new_id !== p.id) {
      if (db.products.some(x => x.id === body.new_id)) {
        throw new DemoError('Bu kod artıq istifadə olunur.', { new_id: ['Bu kod artıq istifadə olunur.'] })
      }
      audit('product.update', 'product', body.new_id, { id: { from: p.id, to: body.new_id } })
      p.id = body.new_id
    }
    // The same bounds the server validates against, so the preview refuses
    // what the real panel would refuse.
    if (body.price_minor !== undefined && body.price_minor !== null && (body.price_minor < 1 || body.price_minor > 10_000_000)) {
      throw new DemoError('Qiymət 0.01 və 100000 AZN arasında olmalıdır.',
        { price_minor: ['Qiymət 0.01 və 100000 AZN arasında olmalıdır.'] })
    }
    const changes = {}
    for (const key of ['price_minor', 'in_stock', 'is_active', 'is_popular', 'sort']) {
      if (body[key] !== undefined && body[key] !== p[key]) {
        changes[key] = { from: p[key], to: body[key] }
        p[key] = body[key]
      }
    }
    if (body.price_minor !== undefined) p.sale_price_minor = p.price_minor
    if (Object.keys(changes).length) audit('product.update', 'product', p.id, changes)
    return { ...p }
  }

  /* bundles */
  if (route === '/admin/bundles' && method === 'GET') {
    return { data: db.bundles.map(bundleShape) }
  }

  /* A set's own photograph, same arrangement as a product's: the preview keeps
     the browser's object URL, so it behaves like the real thing for as long as
     the tab is open and nothing leaves the machine. */
  if (seg[0] === 'admin' && seg[1] === 'bundles' && seg[3] === 'photo') {
    const b = db.bundles.find(x => x.id === seg[2])
    if (!b) throw new DemoError('Set tapılmadı.')

    if (method === 'DELETE') {
      if (b.image_url?.startsWith('blob:')) URL.revokeObjectURL(b.image_url)
      const was = b.image_url
      b.image_url = null
      b.thumb_url = null
      audit('bundle.photo.remove', 'bundle', b.id, { image_file: { from: was, to: null } })
      return bundleShape(b)
    }

    const file = body instanceof FormData ? body.get('photo') : null
    if (!file) throw new DemoError('Şəkil göndərilmədi.', { photo: ['Şəkil göndərilmədi.'] })
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      throw new DemoError('Yalnız JPEG, PNG və ya WebP.', { photo: ['Yalnız JPEG, PNG və ya WebP.'] })
    }

    if (b.image_url?.startsWith('blob:')) URL.revokeObjectURL(b.image_url)
    const url = URL.createObjectURL(file)
    b.image_url = url
    b.thumb_url = url
    audit('bundle.photo', 'bundle', b.id, { image_file: { from: null, to: file.name } })
    return bundleShape(b)
  }
  if (route === '/admin/bundles' && method === 'POST') {
    if (db.bundles.some(x => x.id === body.id)) throw new DemoError('Bu kod artıq var.', { id: ['Bu kod artıq var.'] })
    const b = {
      id: body.id, discount_percent: body.discount_percent, is_active: false, sort: db.bundles.length,
      image_url: null, thumb_url: null,
      name: Object.fromEntries(Object.entries(body.translations).filter(([, v]) => v.name).map(([k, v]) => [k, v.name])),
      description: Object.fromEntries(Object.entries(body.translations).filter(([, v]) => v.description).map(([k, v]) => [k, v.description])),
      items: body.items.map(i => ({ ...i })),
    }
    db.bundles.push(b)
    audit('bundle.create', 'bundle', b.id, { discount_percent: { from: null, to: b.discount_percent } })
    return bundleShape(b)
  }
  if (seg[0] === 'admin' && seg[1] === 'bundles' && method === 'PATCH') {
    const b = db.bundles.find(x => x.id === seg[2])
    if (body.items) b.items = body.items.map(i => ({ ...i }))
    for (const [k, v] of Object.entries(body.translations ?? {})) {
      if (v.name) b.name = { ...b.name, [k]: v.name }
      if (v.description !== undefined) b.description = { ...b.description, [k]: v.description }
    }
    if (body.discount_percent !== undefined && (body.discount_percent < 0 || body.discount_percent > 60)) {
      throw new DemoError('Endirim 0 və 60% arasında olmalıdır.',
        { discount_percent: ['Endirim 0 və 60% arasında olmalıdır.'] })
    }
    const changes = {}
    for (const key of ['discount_percent', 'is_active', 'sort']) {
      if (body[key] !== undefined && body[key] !== b[key]) {
        changes[key] = { from: b[key], to: body[key] }
        b[key] = body[key]
      }
    }
    if (Object.keys(changes).length) audit('bundle.update', 'bundle', b.id, changes)
    return bundleShape(b)
  }

  /* categories */
  const allCategories = () => {
    const seen = new Map()
    db.products.forEach(p => seen.set(p.category_id, p.category))
    const list = [...seen].map(([id, name], i) => ({ id, name, sort: i, is_active: !(db.hiddenCategories ?? []).includes(id),
      product_count: db.products.filter(p => p.category_id === id).length }))
    db.extraCategories.forEach((c, i) => list.push({ ...c, sort: list.length + i,
      product_count: db.products.filter(p => p.category_id === c.id).length }))
    const order = db.categoryOrder ?? []
    const rank = id => { const i = order.indexOf(id); return i < 0 ? order.length : i }
    return list.sort((a, b) => rank(a.id) - rank(b.id))
  }
  if (route === '/admin/categories/order' && method === 'POST') {
    db.categoryOrder = body.ids
    return { status: 'ok' }
  }
  if (route === '/admin/categories' && method === 'GET') return { data: allCategories() }
  if (route === '/admin/categories' && method === 'POST') {
    if (allCategories().some(c => c.id === body.id)) throw new DemoError('Bu kod artıq var.', { id: ['Bu kod artıq var.'] })
    const c = { id: body.id, is_active: true,
      name: Object.fromEntries(Object.entries(body.translations).filter(([, v]) => v.name).map(([k, v]) => [k, v.name])) }
    db.extraCategories.push(c)
    audit('category.create', 'category', c.id, { 'name:az': { from: null, to: c.name.az } })
    return { ...c, sort: 99, product_count: 0 }
  }
  if (seg[0] === 'admin' && seg[1] === 'categories' && method === 'PATCH') {
    const extra = db.extraCategories.find(c => c.id === seg[2])
    if (!extra && body.is_active !== undefined) {
      db.hiddenCategories = (db.hiddenCategories ?? []).filter(id => id !== seg[2])
      if (!body.is_active) db.hiddenCategories.push(seg[2])
    }
    if (extra) {
      if (body.is_active !== undefined) extra.is_active = body.is_active
      for (const [k, v] of Object.entries(body.translations ?? {})) if (v.name) extra.name = { ...extra.name, [k]: v.name }
    }
    return { status: 'ok' }
  }
  if (seg[0] === 'admin' && seg[1] === 'categories' && method === 'DELETE') {
    db.extraCategories = db.extraCategories.filter(c => c.id !== seg[2])
    return { status: 'ok' }
  }

  /* articles and reviews */
  db.articles ??= []
  if (route === '/admin/articles' && method === 'GET') return { data: db.articles }
  if (route === '/admin/articles' && method === 'POST') {
    const tr = f => Object.fromEntries(Object.entries(body.translations ?? {}).filter(([, v]) => v[f]).map(([l, v]) => [l, v[f]]))
    const x = { id: db.articles.length + 1, slug: body.slug, is_published: !!body.is_published, published_on: body.published_on, products: body.products ?? [],
      title: tr('title'), summary: tr('summary'), body: tr('body'), seo_title: tr('seo_title'), seo_description: tr('seo_description') }
    db.articles.unshift(x)
    return x
  }
  if (seg[0] === 'admin' && seg[1] === 'articles' && method === 'PATCH') {
    const x = db.articles.find(a => a.id === Number(seg[2]))
    Object.assign(x, body.is_published === undefined ? {} : { is_published: body.is_published })
    return x
  }
  if (seg[0] === 'admin' && seg[1] === 'articles' && method === 'DELETE') {
    db.articles = db.articles.filter(a => a.id !== Number(seg[2]))
    return { status: 'ok' }
  }
  if (route === '/admin/reviews' && method === 'GET') return { data: [], pending: 0 }

  /* collections */
  db.collections ??= []
  if (route === '/admin/collections' && method === 'GET') return { data: db.collections }
  if (route === '/admin/collections' && method === 'POST') {
    if (db.collections.some(x => x.slug === body.slug)) throw new DemoError('Bu ünvan artıq var.', { slug: ['Bu ünvan artıq var.'] })
    const c = collectionShape({ id: db.collections.length + 1, sort: db.collections.length }, body)
    db.collections.push(c)
    audit('collection.create', 'collection', String(c.id), { slug: { from: null, to: c.slug } })
    return c
  }
  if (seg[0] === 'admin' && seg[1] === 'collections' && method === 'PATCH') {
    const i = db.collections.findIndex(x => x.id === Number(seg[2]))
    db.collections[i] = collectionShape(db.collections[i], body)
    return db.collections[i]
  }
  if (seg[0] === 'admin' && seg[1] === 'collections' && method === 'DELETE') {
    db.collections = db.collections.filter(x => x.id !== Number(seg[2]))
    return { status: 'ok' }
  }

  /* zones */
  if (route === '/admin/zones' && method === 'GET') return { data: db.zones }
  if (route === '/admin/zones' && method === 'POST') {
    if (db.zones.some(x => x.id === body.id)) throw new DemoError('Bu kod artıq var.', { id: ['Bu kod artıq var.'] })
    const z = {
      id: body.id, fee_minor: body.fee_minor, min_order_minor: body.min_order_minor ?? 0, is_active: true, sort: db.zones.length,
      name: Object.fromEntries(Object.entries(body.translations).filter(([, v]) => v.name).map(([k, v]) => [k, v.name])),
    }
    db.zones.push(z)
    audit('zone.create', 'zone', z.id, { fee_minor: { from: null, to: z.fee_minor } })
    return { ...z }
  }
  if (seg[0] === 'admin' && seg[1] === 'zones' && method === 'PATCH') {
    const z = db.zones.find(x => x.id === seg[2])
    for (const [k, v] of Object.entries(body.translations ?? {})) if (v.name) z.name = { ...z.name, [k]: v.name }
    const changes = {}
    for (const key of ['fee_minor', 'min_order_minor', 'is_active', 'sort']) {
      if (body[key] !== undefined && body[key] !== z[key]) {
        changes[key] = { from: z[key], to: body[key] }
        z[key] = body[key]
      }
    }
    if (Object.keys(changes).length) audit('zone.update', 'zone', z.id, changes)
    return { ...z }
  }

  /* customers */
  if (route === '/admin/customers' && method === 'GET') {
    const email = params.get('email')
    const found = email
      ? db.customers.filter(u => u.email.toLowerCase() === email.toLowerCase())
      : db.customers
    return { data: found.map(summary), total: found.length, page: 1, last_page: 1 }
  }
  if (seg[0] === 'admin' && seg[1] === 'customers' && seg[3] === 'block') {
    const u = db.customers.find(x => x.id === seg[2])
    if (u.role !== 'customer') {
      throw new DemoError('Heyət hesabları serverdəki konsol əmri ilə idarə olunur.',
        { blocked: ['Heyət hesabları serverdəki konsol əmri ilə idarə olunur.'] })
    }
    const was = u.blocked_at
    u.blocked_at = body.blocked ? new Date().toISOString() : null
    audit(body.blocked ? 'customer.block' : 'customer.unblock', 'user', u.id,
      { blocked_at: { from: was, to: u.blocked_at } })
    return { status: 'ok', blocked_at: u.blocked_at }
  }
  if (seg[0] === 'admin' && seg[1] === 'customers' && seg.length === 3) {
    const u = db.customers.find(x => x.id === seg[2])
    audit('customer.view', 'user', u.id, null)
    const theirs = db.orders.filter(o => o.user_id === u.id)
    return {
      ...u,
      orders_count: theirs.length,
      spent_minor: theirs.filter(o => o.status === 'delivered')
        .reduce((s, o) => s + o.payable_minor, 0),
      orders: theirs.map(o => ({
        id: o.id, status: o.status, delivery_date: o.delivery_date, total_minor: o.payable_minor,
      })),
    }
  }

  /* orders */
  if (route === '/staff/orders' && method === 'GET') {
    const status = params.get('status')
    const date = params.get('date')
    const source = params.get('source')
    // Sample orders from each door, so the Mənbə column shows what it does.
    db.orders.forEach((o, i) => { o.source ??= ['web', 'ios', 'android', 'web', 'ios'][i % 5] })
    return {
      data: db.orders.filter(o =>
        (!status || o.status === status) && (!date || o.delivery_date === date) && (!source || o.source === source)),
    }
  }
  if (seg[0] === 'staff' && seg[1] === 'orders' && seg[2] && seg[3] === 'transition') {
    const o = db.orders.find(x => x.id === seg[2])
    if (!TRANSITIONS[o.status].includes(body.status)) {
      throw new DemoError('Bu status dəyişikliyi mümkün deyil.')
    }
    o.events.push({
      id: Date.now(), from_status: o.status, to_status: body.status,
      actor_role: 'admin', note: body.note ?? null, created_at: new Date().toISOString(),
    })
    o.status = body.status
    o.can_cancel = ['placed', 'confirmed'].includes(o.status)
    if (o.status === 'delivered') o.delivered_at = new Date().toISOString()
    return o
  }
  if (seg[0] === 'staff' && seg[1] === 'orders' && seg[2] && seg[3] === 'weights') {
    const o = db.orders.find(x => x.id === seg[2])
    // Re-priced from the unit price already on the order, exactly as the
    // server does it: the client sends kilograms and never money.
    o.items.forEach(i => {
      if (!i.is_weight_based) return
      const kg = Number(body.weights[i.id])
      if (!Number.isFinite(kg)) return
      i.confirmed_qty = kg
      i.final_line_total_minor = Math.round(i.unit_price_minor * kg)
    })
    const final = o.items.reduce((s, i) => s + (i.final_line_total_minor ?? i.line_total_minor), 0)
    o.final_total_minor = final + o.delivery_fee_minor
    o.payable_minor = o.final_total_minor
    o.weighed_at = new Date().toISOString()
    return o
  }
  if (seg[0] === 'staff' && seg[1] === 'orders' && seg.length === 3) {
    const o = db.orders.find(x => x.id === seg[2])
    return { order: o, events: o.events, can_transition_to: TRANSITIONS[o.status] }
  }

  throw new DemoError(`Preview has no answer for ${method} ${route}`)
}

const ME = {
  id: 'admin',
  email: 'siz@noortextile.az',
  name: 'Nümunə idarəçi',
  phone: '+994503521919',
  locale: 'az',
  profile_complete: true,
}

/** The banner the panel shows so nobody mistakes this for the shop's data. */
export const IS_DEMO = true
