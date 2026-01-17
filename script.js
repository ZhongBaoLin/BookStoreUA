// Основні дані книг (30 товарів по 10 на категорію)
const books = [
    // ХУДОЖНІ КНИГИ (10)
    {
        id: 1,
        title: "5 типів багатства. Трансформаційний путівник життям вашої мрії",
        author: "Сахіл Блум",
        genre: "Саморозвиток",
        format: "Паперова",
        publisher: "Book Chef",
        price: 460,
        category: "художні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/274ba2bb1664e69238223826e1132b42/b/b/bb2e8a52-f236-11f0-91d6-005056b02ec0_0ce5d5d7-f238-11f0-91d6-005056b02ec0.jpg",
        description: "Трансформаційний путівник, який допоможе вам знайти шлях до життя вашої мрії через розуміння п'яти типів багатства: фінансового, емоційного, соціального, фізичного та духовного.",
        isNew: true,
        isBestseller: true
    },
    {
        id: 2,
        title: "П'ята угода. Книга толтекської мудрості. Практичний посібник із самовдосконалення",
        author: "Дон Міґель Руїс, Дон Хосе Руїс, Джанет Міллз",
        genre: "Філософія",
        format: "Паперова",
        publisher: "Book Chef",
        price: 280,
        category: "художні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/79524a38d3bc3d0f3b6015a08841400c/b/b/bbb29c24-f232-11f0-91d6-005056b02ec0_90817ce9-f234-11f0-91d6-005056b02ec0.jpg",
        description: "Продовження знаменитої серії про чотири угоди. П'ята угода запрошує нас глибше в світ толтекської мудрості та пропонує практичні інструменти для самовдосконалення.",
        isNew: true,
        isBestseller: false
    },
    {
        id: 3,
        title: "Микола Гоголь – український письменник в імперії. Дослідження ідентичності",
        author: "Олег Ільницький",
        genre: "Біографія",
        format: "Паперова",
        publisher: "Літопис",
        price: 390,
        category: "художні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/79524a38d3bc3d0f3b6015a08841400c/c/3/c323d605-efd7-11f0-91d6-005056b02ec0_a68a47fc-efd8-11f0-91d6-005056b02ec0.jpg",
        description: "Глибоке дослідження творчості та особистості Миколи Гоголя в контексті української ідентичності та імперського впливу.",
        isNew: true,
        isBestseller: false
    },
    {
        id: 4,
        title: "Дзвінок для пробудження",
        author: "Бет О'Лірі",
        genre: "Мотивація",
        format: "Паперова",
        publisher: "Vivat",
        price: 482,
        category: "художні",
        image: "https://static.yakaboo.ua/media/catalog/product/b/6/b6c9f761_978-617-17-1394-9.webp",
        description: "Потужна мотиваційна книга, яка допоможе вам пробудитися від рутини та знайти своє справжнє призначення.",
        isNew: true,
        isBestseller: true
    },
    {
        id: 5,
        title: "Не закохані. Книга 1",
        author: "Алі Гейзелвуд",
        genre: "Роман",
        format: "Паперова",
        publisher: "Vivat",
        price: 476,
        category: "художні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/79524a38d3bc3d0f3b6015a08841400c/0/6/06d25c41-eca8-11f0-91d6-005056b02ec0_73c3aef0-ecaa-11f0-91d6-005056b02ec0.jpg",
        description: "Захоплива любовна історія, перша частина трилогії про складні стосунки та несподівані повороти долі.",
        isNew: true,
        isBestseller: false
    },
    {
        id: 6,
        title: "Прощавай, Східна Європо. Особиста історія розділених земель",
        author: "Якуб Мікановський",
        genre: "Історія",
        format: "Паперова",
        publisher: "Локальна Історія",
        price: 558,
        category: "художні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/274ba2bb1664e69238223826e1132b42/e/e/ee11fc04-f12f-11f0-91d6-005056b02ec0_216da395-f135-11f0-91d6-005056b02ec0.jpg",
        description: "Особистий погляд на історію Східної Європи та процеси, які сформували сучасний регіон.",
        isNew: false,
        isBestseller: true
    },
    {
        id: 7,
        title: "Про тиранію. Двадцять уроків ХХ століття",
        author: "Тімоті Снайдер",
        genre: "Політологія",
        format: "Паперова",
        publisher: "Човен",
        price: 379,
        category: "художні",
        image: "https://img.imageboss.me/sl/width/1920/format:webp/2023-03-14/6cf767ab_d5ed_11ec_816f_0050568ef5e6_6fbc3249_d5ee_11ec_816f_0050568ef5e6.jpg",
        description: "Важливі уроки з історії ХХ століття, які допомагають зрозуміти небезпеки тиранії та способи її протистояння.",
        isNew: false,
        isBestseller: true
    },
    {
        id: 8,
        title: "Людина з клеймом. Книга 8 (Детектив Корморан Страйк)",
        author: "Роберт Ґалбрейт, Джоан Ролінґ",
        genre: "Детектив",
        format: "Тверда обкладинка",
        publisher: "Stone Publishing",
        price: 975,
        category: "художні",
        image: "https://static.yakaboo.ua/media/catalog/product/8/4/846514_1_original.jpg",
        description: "Нова частина захоплюючої детективної серії про приватного детектива Корморана Страйка.",
        isNew: false,
        isBestseller: false
    },
    {
        id: 9,
        title: "Болотяна дружина",
        author: "Кей Хроністер",
        genre: "Трилер",
        format: "Паперова",
        publisher: "Потяг",
        price: 550,
        category: "художні",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMtmZuXMNRM64KDJhYPc-fH22SpVGvtLrbNw&s",
        description: "Захопливий трилер про таємничі події в маленькому містечку та жінку, яка намагається розкрити правду.",
        isNew: false,
        isBestseller: true
    },
    {
        id: 10,
        title: "Повернення Рейчел Прайс",
        author: "Голлі Джексон",
        genre: "Містика",
        format: "Паперова",
        publisher: "READBERRY",
        price: 690,
        category: "художні",
        image: "https://radioclub.ua/upload/editor/00/2025/d9/2d/69195d41155e0_kniga_14.jpg",
        description: "Містичний трилер про жінку, яка повертається додому після багатьох років відсутності та стикається з незрозумілими подіями.",
        isNew: false,
        isBestseller: false
    },
    
    // НАВЧАЛЬНІ КНИГИ (10)
    {
        id: 11,
        title: "Таймінг у анімації",
        author: "Гарольд Вітакер, Джон Галас",
        genre: "Мистецтво",
        format: "Паперова",
        publisher: "ArtHuss",
        price: 426,
        category: "навчальні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/274ba2bb1664e69238223826e1132b42/4/7/47ab77dc-f05c-11f0-91d6-005056b02ec0_73fd4445-f05d-11f0-91d6-005056b02ec0.png",
        description: "Повний посібник з таймінгу в анімації, який розкриває секрети створення плавних та реалістичних рухів.",
        isNew: true,
        isBestseller: false
    },
    {
        id: 12,
        title: "Створюємо вітражі ручної роботи",
        author: "Розі Лайнбо",
        genre: "Ремесла",
        format: "Паперова",
        publisher: "ArtHuss",
        price: 564,
        category: "навчальні",
        image: "https://static.yakaboo.ua/media/catalog/product/h/a/handglass-presale-700x1000.png",
        description: "Практичний посібник з створення вітражів ручної роботи для початківців та досвідчених майстрів.",
        isNew: true,
        isBestseller: true
    },
    {
        id: 13,
        title: "Кав'ярня «Таро». Том 2",
        author: "Сан Сун Пак",
        genre: "Манга",
        format: "Паперова",
        publisher: "Manga Media",
        price: 230,
        category: "навчальні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/79524a38d3bc3d0f3b6015a08841400c/2/e/2e33d9e0-efb9-11f0-91d6-005056b02ec0_b50594fe-efbc-11f0-91d6-005056b02ec0.jpg",
        description: "Другий том популярної манги про життя та пригоди в незвичайній кав'ярні, де подають таро.",
        isNew: false,
        isBestseller: false
    },
    {
        id: 14,
        title: "Надзвичайні. До мрії",
        author: "Іра Бова, Юлія Мороко",
        genre: "Мотивація",
        format: "Паперова",
        publisher: "Чорні вівці",
        price: 451,
        category: "навчальні",
        image: "https://books-xxi.com.ua/files/originals/obkladinka-nadzvichaini_2-min.jpg",
        description: "Надихаюча книга про те, як долати перешкоди та йти до своєї мрії, незалежно від обставин.",
        isNew: false,
        isBestseller: true
    },
    {
        id: 15,
        title: "Кульбабове місто",
        author: "Ілля Макаренко",
        genre: "Поезія",
        format: "Паперова",
        publisher: "Книги-XXI",
        price: 522,
        category: "навчальні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/79524a38d3bc3d0f3b6015a08841400c/0/1/01b35c50-ef89-11f0-91d6-005056b02ec0_72c836f0-efaa-11f0-91d6-005056b02ec0.jpg",
        description: "Збірка поезії сучасного українського автора, яка досліджує теми міста, природи та людських стосунків.",
        isNew: false,
        isBestseller: false
    },
    {
        id: 16,
        title: "Друзі назавжди",
        author: "Пшемислав Вехтерович, Емілія Дзюбак",
        genre: "Дитяча література",
        format: "Паперова",
        publisher: "Видавництво Старого Лева",
        price: 474,
        category: "навчальні",
        image: "https://s9.vcdn.biz/static/f/2858458761/image.jpg/pt/r375x0x4",
        description: "Чарівна дитяча книжка про дружбу та пригоди, яка навчить малюків цінувати справжніх друзів.",
        isNew: false,
        isBestseller: true
    },
    {
        id: 17,
        title: "Книга Еміля",
        author: "Ілларіон Павлюк",
        genre: "Філософія",
        format: "Паперова",
        publisher: "Видавництво Старого Лева",
        price: 750,
        category: "навчальні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/79524a38d3bc3d0f3b6015a08841400c/0/b/0bd12cdf-aa81-11f0-81c4-005056b0789c_5aa72531-aa86-11f0-81c4-005056b0789c_69.jpg",
        description: "Філософський роман, який досліджує питання існування, часу та сенсу життя через призму долі головного героя.",
        isNew: false,
        isBestseller: false
    },
    {
        id: 18,
        title: "Літопис Сірого Ордену. Книжка 3. Пісня дібров",
        author: "Павло Дерев'янко",
        genre: "Фентезі",
        format: "Паперова",
        publisher: "Видавництво Старого Лева",
        price: 700,
        category: "навчальні",
        image: "https://www.arfa.in.ua/image/catalog/9_ARFA_Image/arfa_049/21.png",
        description: "Третя частина епічної фентезі-саги про пригоди лицарів Сірого Ордену у світі магії та чарівних істот.",
        isNew: false,
        isBestseller: true
    },
    {
        id: 19,
        title: "Тільки не пиши мені про війну",
        author: "Павло Вишебаба",
        genre: "Публіцистика",
        format: "Паперова",
        publisher: "Видавництво Однієї Книги",
        price: 295,
        category: "навчальні",
        image: "https://d1b1gedgcp1py7.cloudfront.net/uploads/book/picture/3321/small_cover.jpg",
        description: "Збірка есеїв та роздумів про війну, мир та людську природу в сучасному світі.",
        isNew: false,
        isBestseller: false
    },
    {
        id: 20,
        title: "Чутливий наратор",
        author: "Ольга Токарчук",
        genre: "Літературознавство",
        format: "Паперова",
        publisher: "Темпора",
        price: 350,
        category: "навчальні",
        image: "https://nashformat.ua/files/products/chutlyvyj-narator-950813.800x800.jpeg",
        description: "Літературний аналіз творчості Ольги Токарчук та дослідження особливостей її наративної техніки.",
        isNew: false,
        isBestseller: true
    },
    
    // ЕЛЕКТРОННІ КНИГИ (10)
    {
        id: 21,
        title: "E-book: Життя після Кафки",
        author: "Магдалена Плацова",
        genre: "Літературознавство",
        format: "Електронна",
        publisher: "Видавництво Анетти Антоненко",
        price: 150,
        category: "електронні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/274ba2bb1664e69238223826e1132b42/6/a/6a93944d-f08a-11f0-91d6-005056b02ec0_9e901c48-f08a-11f0-91d6-005056b02ec0.jpg",
        description: "Електронна книга, що досліджує вплив творчості Франца Кафки на сучасну літературу та мислення.",
        isNew: true,
        isBestseller: false
    },
    {
        id: 22,
        title: "E-book: Ведмежий танок",
        author: "Ірена Доускова",
        genre: "Роман",
        format: "Електронна",
        publisher: "Видавництво Анетти Антоненко",
        price: 180,
        category: "електронні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/274ba2bb1664e69238223826e1132b42/f/c/fc23b6e3-f087-11f0-91d6-005056b02ec0_48eb29d4-f088-11f0-91d6-005056b02ec0.jpg",
        description: "Електронна версія бестселера про складні родинні стосунки та таємниці, що переслідують героїв.",
        isNew: true,
        isBestseller: true
    },
    {
        id: 23,
        title: "E-book: Нічого втішного",
        author: "Міхал Сикора",
        genre: "Драма",
        format: "Електронна",
        publisher: "Видавництво Анетти Антоненко",
        price: 174,
        category: "електронні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/274ba2bb1664e69238223826e1132b42/3/3/33b3328f-f087-11f0-91d6-005056b02ec0_897d0ba4-f087-11f0-91d6-005056b02ec0.jpg",
        description: "Потужна драма про життєві випробування та пошук сенсу в найскладніших життєвих обставинах.",
        isNew: true,
        isBestseller: false
    },
    {
        id: 24,
        title: "E-book: Мемуари вбивці",
        author: "Кім Йонха",
        genre: "Трилер",
        format: "Електронна",
        publisher: "Видавництво Анетти Антоненко",
        price: 108,
        category: "електронні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/274ba2bb1664e69238223826e1132b42/a/0/a08984a2-f086-11f0-91d6-005056b02ec0_d2308d38-f086-11f0-91d6-005056b02ec0.jpg",
        description: "Електронний трилер від відомого корейського автора, який розповідає історію вбивці з незвичайною мотивацією.",
        isNew: true,
        isBestseller: true
    },
    {
        id: 25,
        title: "E-book: Змова проти Америки",
        author: "Філіп Рот",
        genre: "Альтернативна історія",
        format: "Електронна",
        publisher: "Видавництво Анетти Антоненко",
        price: 270,
        category: "електронні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/274ba2bb1664e69238223826e1132b42/b/9/b9ab6668-f084-11f0-91d6-005056b02ec0_17aacd2e-f085-11f0-91d6-005056b02ec0.jpg",
        description: "Електронна версія знаменитого роману Філіпа Рота, що описує альтернативну історію Америки 1940-х років.",
        isNew: false,
        isBestseller: false
    },
    {
        id: 26,
        title: "E-book: Собаки й сучі діти",
        author: "Артуро Перес-Реверте",
        genre: "Детектив",
        format: "Електронна",
        publisher: "Видавництво Анетти Антоненко",
        price: 150,
        category: "електронні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/274ba2bb1664e69238223826e1132b42/3/1/314edf8d-f084-11f0-91d6-005056b02ec0_66d1bdb5-f084-11f0-91d6-005056b02ec0.jpg",
        description: "Електронний детектив від майстра жанру, який поєднує захопливий сюжет з глибоким психологізмом.",
        isNew: false,
        isBestseller: true
    },
    {
        id: 27,
        title: "E-book: Заборонений зошит",
        author: "Альба де Сеспедес",
        genre: "Історичний роман",
        format: "Електронна",
        publisher: "Видавництво Анетти Антоненко",
        price: 150,
        category: "електронні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/79524a38d3bc3d0f3b6015a08841400c/a/c/acf41ebb-f083-11f0-91d6-005056b02ec0_f88a6fe9-f083-11f0-91d6-005056b02ec0.jpg",
        description: "Електронна версія історичного роману про жінку, яка веде щоденник у важкі часи, ризикуючи власним життям.",
        isNew: false,
        isBestseller: false
    },
    {
        id: 28,
        title: "E-book: Аталасса",
        author: "Костас Лімбурис",
        genre: "Поезія",
        format: "Електронна",
        publisher: "Видавництво Анетти Антоненко",
        price: 126,
        category: "електронні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/274ba2bb1664e69238223826e1132b42/1/b/1b689078-f07e-11f0-91d6-005056b02ec0_30b505e2-f083-11f0-91d6-005056b02ec0.jpg",
        description: "Електронна збірка поезії сучасного грецького автора, що досліджує теми любові, втрати та відродження.",
        isNew: false,
        isBestseller: true
    },
    {
        id: 29,
        title: "E-book: Глибше за мертвих. Книга 1 (Віра Боєтт)",
        author: "Дебра Вебб",
        genre: "Трилер",
        format: "Електронна",
        publisher: "Потяг",
        price: 493,
        category: "електронні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/5b60c1d27124133d25d51d92180dbd15/1/8/182fff2a-e003-11f0-91d5-005056b02ec0_4edc7c7f-e005-11f0-91d5-005056b02ec0.jpg",
        description: "Перша частина електронної серії трилерів про детектива Віру Боєтт, яка розслідує найзаплутаніші справи.",
        isNew: false,
        isBestseller: false
    },
    {
        id: 30,
        title: "E-book: Моя сестра – серійна вбивця",
        author: "Оїнкан Брейтвейт",
        genre: "Трилер",
        format: "Електронна",
        publisher: "Потяг",
        price: 351,
        category: "електронні",
        image: "https://book-ye.com.ua/media/catalog/product/cache/274ba2bb1664e69238223826e1132b42/8/9/8975ff12-63e3-11f0-81be-005056b0789c_4261825b-63e4-11f0-81be-005056b0789c.jpg",
        description: "Електронний трилер про складні стосунки сестер, одна з яких виявляється серійною вбивцею.",
        isNew: false,
        isBestseller: true
    }
];

// Глобальні змінні
let cart = [];
let currentCategory = "художні";
let filteredBooks = [...books];
let searchTimeout = null;

// DOM елементи
const productsGrid = document.querySelector('.products-grid');
const categoryTabs = document.querySelectorAll('.category-tab');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchResults = document.getElementById('searchResults');
const categoryFilter = document.getElementById('categoryFilter');
const authorFilter = document.getElementById('authorFilter');
const genreFilter = document.getElementById('genreFilter');
const publisherFilter = document.getElementById('publisherFilter');
const priceFilter = document.getElementById('priceFilter');
const resetFiltersBtn = document.getElementById('resetFilters');
const cartCount = document.querySelector('.cart-count');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.querySelector('.close-cart');
const cartItems = document.querySelector('.cart-items');
const cartTotal = document.querySelector('.total-price');
const cartIcon = document.querySelector('.cart-icon');
const checkoutBtn = document.getElementById('checkoutBtn');
const productModal = document.getElementById('productModal');
const productOverlay = document.getElementById('productOverlay');
const closeProduct = document.querySelector('.close-product');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutOverlay = document.getElementById('checkoutOverlay');
const closeCheckout = document.querySelector('.close-checkout');
const checkoutForm = document.getElementById('checkoutForm');
const orderItems = document.getElementById('orderItems');
const orderTotalPrice = document.querySelector('.order-total-price');

// Ініціалізація
document.addEventListener('DOMContentLoaded', function() {
    initFilters();
    renderBooksByCategory(currentCategory);
    initSliders();
    loadCart();
    updateCartCount();
    setupEventListeners();
});

// Ініціалізація слайдерів
function initSliders() {
    // Слайдер новинок
    const newBooks = books.filter(book => book.isNew);
    const newBooksSlider = document.querySelector('.new-books-slider .swiper-wrapper');
    
    newBooks.forEach(book => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        slide.innerHTML = createProductCard(book);
        newBooksSlider.appendChild(slide);
    });
    
    // Слайдер хітів
    const bestsellers = books.filter(book => book.isBestseller);
    const bestsellersSlider = document.querySelector('.bestsellers-slider .swiper-wrapper');
    
    bestsellers.forEach(book => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide';
        slide.innerHTML = createProductCard(book);
        bestsellersSlider.appendChild(slide);
    });
    
    // Ініціалізація Swiper
    const swiperConfig = {
        slidesPerView: 1,
        spaceBetween: 20,
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
            },
            992: {
                slidesPerView: 3,
            },
            1200: {
                slidesPerView: 4,
            }
        }
    };
    
    new Swiper('.new-books-slider', swiperConfig);
    new Swiper('.bestsellers-slider', swiperConfig);
    
    // Додавання обробників подій для кнопок у слайдерах
    setTimeout(() => {
        document.querySelectorAll('.new-books-slider .add-to-cart, .new-books-slider .view-details').forEach(btn => {
            btn.addEventListener('click', handleProductAction);
        });
        document.querySelectorAll('.bestsellers-slider .add-to-cart, .bestsellers-slider .view-details').forEach(btn => {
            btn.addEventListener('click', handleProductAction);
        });
    }, 100);
}

// Ініціалізація фільтрів
function initFilters() {
    // Отримання унікальних авторів, жанрів та видавництв
    const authors = [...new Set(books.map(book => book.author))];
    const genres = [...new Set(books.map(book => book.genre))];
    const publishers = [...new Set(books.map(book => book.publisher))];
    
    // Заповнення фільтрів
    authors.forEach(author => {
        const option = document.createElement('option');
        option.value = author;
        option.textContent = author;
        authorFilter.appendChild(option);
    });
    
    genres.forEach(genre => {
        const option = document.createElement('option');
        option.value = genre;
        option.textContent = genre;
        genreFilter.appendChild(option);
    });
    
    publishers.forEach(publisher => {
        const option = document.createElement('option');
        option.value = publisher;
        option.textContent = publisher;
        publisherFilter.appendChild(option);
    });
}

// Налаштування обробників подій
function setupEventListeners() {
    // Перемикання категорій
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            categoryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.getAttribute('data-category');
            renderBooksByCategory(currentCategory);
        });
    });
    
    // Пошук з автозаповненням
    searchInput.addEventListener('input', handleSearchInput);
    searchInput.addEventListener('focus', function() {
        if (this.value.trim().length > 0) {
            searchResults.classList.add('active');
        }
    });
    
    searchBtn.addEventListener('click', performFullSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performFullSearch();
        }
    });
    
    // Закриття результатів пошуку при кліку поза ними
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.search-container')) {
            searchResults.classList.remove('active');
        }
    });
    
    // Фільтри
    categoryFilter.addEventListener('change', applyFilters);
    authorFilter.addEventListener('change', applyFilters);
    genreFilter.addEventListener('change', applyFilters);
    publisherFilter.addEventListener('change', applyFilters);
    priceFilter.addEventListener('change', applyFilters);
    resetFiltersBtn.addEventListener('click', resetFilters);
    
    // Кошик
    cartIcon.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);
    checkoutBtn.addEventListener('click', openCheckout);
    
    // Модальні вікна
    closeProduct.addEventListener('click', closeProductModal);
    productOverlay.addEventListener('click', closeProductModal);
    closeCheckout.addEventListener('click', closeCheckoutModal);
    checkoutOverlay.addEventListener('click', closeCheckoutModal);
    
    // Форма замовлення
    checkoutForm.addEventListener('submit', submitOrder);
    
    // Закриття кошика при кліку поза ним
    document.addEventListener('click', function(event) {
        if (!cartSidebar.contains(event.target) && !cartIcon.contains(event.target) && cartSidebar.classList.contains('open')) {
            closeCartSidebar();
        }
    });
}

// Обробка введення в поле пошуку
function handleSearchInput() {
    const searchTerm = this.value.trim();
    
    // Очищення попереднього таймауту
    if (searchTimeout) {
        clearTimeout(searchTimeout);
    }
    
    // Якщо поле порожнє, приховуємо результати
    if (searchTerm.length === 0) {
        searchResults.classList.remove('active');
        return;
    }
    
    // Затримка перед пошуком (дебаунс)
    searchTimeout = setTimeout(() => {
        performSearch(searchTerm, true);
    }, 300);
}

// Пошук книг для автозаповнення
function performSearch(searchTerm, isAutoComplete = false) {
    const term = searchTerm.toLowerCase();
    
    if (term === '') {
        if (isAutoComplete) {
            searchResults.classList.remove('active');
        }
        return;
    }
    
    // Пошук по всіх полях
    const results = books.filter(book => 
        book.title.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term) ||
        book.genre.toLowerCase().includes(term) ||
        book.publisher.toLowerCase().includes(term) ||
        book.category.toLowerCase().includes(term)
    );
    
    if (isAutoComplete) {
        displaySearchResults(results.slice(0, 5)); // Показуємо тільки 5 результатів
        searchResults.classList.add('active');
    } else {
        // Повний пошук - фільтруємо всі книги
        filteredBooks = results;
        renderBooks(results);
    }
}

// Повний пошук (при натисканні кнопки або Enter)
function performFullSearch() {
    const searchTerm = searchInput.value.trim();
    
    if (searchTerm === '') {
        applyFilters();
        searchResults.classList.remove('active');
        return;
    }
    
    performSearch(searchTerm, false);
    searchResults.classList.remove('active');
}

// Відображення результатів пошуку у випадаючому списку
function displaySearchResults(results) {
    searchResults.innerHTML = '';
    
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div class="search-result-empty">
                <i class="fas fa-search"></i>
                <p>Нічого не знайдено</p>
            </div>
        `;
        return;
    }
    
    results.forEach(book => {
        const resultItem = document.createElement('a');
        resultItem.className = 'search-result-item';
        resultItem.href = '#';
        resultItem.innerHTML = `
            <img src="${book.image}" alt="${book.title}" class="search-result-img">
            <div class="search-result-info">
                <div class="search-result-title">${book.title}</div>
                <div class="search-result-author">${book.author}</div>
                <div class="search-result-price">${book.price} ₴</div>
            </div>
        `;
        
        resultItem.addEventListener('click', function(e) {
            e.preventDefault();
            showProductDetails(book);
            searchResults.classList.remove('active');
            searchInput.value = '';
        });
        
        searchResults.appendChild(resultItem);
    });
    
    // Додавання кнопки "Переглянути всі результати"
    if (results.length >= 5) {
        const viewAllLink = document.createElement('a');
        viewAllLink.className = 'search-view-all';
        viewAllLink.href = '#';
        viewAllLink.textContent = 'Переглянути всі результати';
        
        viewAllLink.addEventListener('click', function(e) {
            e.preventDefault();
            performFullSearch();
            // Прокручуємо до категорій
            document.querySelector('#categories').scrollIntoView({ behavior: 'smooth' });
        });
        
        searchResults.appendChild(viewAllLink);
    }
}

// Застосування фільтрів
function applyFilters() {
    const selectedCategory = categoryFilter.value;
    const selectedAuthor = authorFilter.value;
    const selectedGenre = genreFilter.value;
    const selectedPublisher = publisherFilter.value;
    const selectedPrice = priceFilter.value;
    
    filteredBooks = books.filter(book => {
        // Фільтрація за категорією
        if (selectedCategory !== 'all' && book.category !== selectedCategory) {
            return false;
        }
        
        // Фільтрація за автором
        if (selectedAuthor !== 'all' && book.author !== selectedAuthor) {
            return false;
        }
        
        // Фільтрація за жанром
        if (selectedGenre !== 'all' && book.genre !== selectedGenre) {
            return false;
        }
        
        // Фільтрація за видавництвом
        if (selectedPublisher !== 'all' && book.publisher !== selectedPublisher) {
            return false;
        }
        
        return true;
    });
    
    // Сортування за ціною
    if (selectedPrice === 'expensive') {
        filteredBooks.sort((a, b) => b.price - a.price);
    } else if (selectedPrice === 'cheap') {
        filteredBooks.sort((a, b) => a.price - b.price);
    }
    
    renderBooks(filteredBooks);
}

// Скидання фільтрів
function resetFilters() {
    categoryFilter.value = 'all';
    authorFilter.value = 'all';
    genreFilter.value = 'all';
    publisherFilter.value = 'all';
    priceFilter.value = 'all';
    searchInput.value = '';
    
    filteredBooks = [...books];
    renderBooksByCategory(currentCategory);
    searchResults.classList.remove('active');
}

// Відображення книг за категорією
function renderBooksByCategory(category) {
    const categoryBooks = books.filter(book => book.category === category);
    filteredBooks = categoryBooks;
    renderBooks(categoryBooks);
    
    // Оновлення активного фільтра категорії
    categoryFilter.value = category;
}

// Відображення списку книг
function renderBooks(booksToRender) {
    productsGrid.innerHTML = '';
    
    if (booksToRender.length === 0) {
        document.querySelector('.no-results').style.display = 'block';
        return;
    }
    
    document.querySelector('.no-results').style.display = 'none';
    
    booksToRender.forEach(book => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = createProductCard(book);
        productsGrid.appendChild(productCard);
    });
    
    // Додавання обробників подій для нових карток
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', handleProductAction);
    });
    
    document.querySelectorAll('.view-details').forEach(btn => {
        btn.addEventListener('click', handleProductAction);
    });
}

// Створення картки товару
function createProductCard(book) {
    return `
        <div class="product-img">
            <img src="${book.image}" alt="${book.title}">
        </div>
        <div class="product-info">
            <h3 class="product-title">${book.title}</h3>
            <p class="product-author">${book.author}</p>
            <div class="product-meta">
                <span class="product-genre">${book.genre}</span>
                <span class="product-format">${book.format}</span>
            </div>
            <div class="product-price">${book.price} ₴</div>
            <div class="product-actions">
                <button class="add-to-cart" data-id="${book.id}">
                    <i class="fas fa-cart-plus"></i> В кошик
                </button>
                <button class="view-details" data-id="${book.id}">
                    <i class="fas fa-eye"></i> Детальніше
                </button>
            </div>
        </div>
    `;
}

// Обробка дій з товаром (додавання в кошик або перегляд)
function handleProductAction(e) {
    const bookId = parseInt(e.currentTarget.getAttribute('data-id'));
    const book = books.find(b => b.id === bookId);
    
    if (e.currentTarget.classList.contains('add-to-cart')) {
        addToCart(book);
        showNotification(`"${book.title}" додано до кошика!`);
    } else if (e.currentTarget.classList.contains('view-details')) {
        showProductDetails(book);
    }
}

// Додавання товару в кошик
function addToCart(book) {
    const existingItem = cart.find(item => item.id === book.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...book,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    if (cartSidebar.classList.contains('open')) {
        renderCartItems();
    }
}

// Збереження кошика в localStorage
function saveCart() {
    localStorage.setItem('bookstore_cart', JSON.stringify(cart));
}

// Завантаження кошика з localStorage
function loadCart() {
    const savedCart = localStorage.getItem('bookstore_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

// Оновлення лічильника кошика
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Відкриття кошика
function openCart() {
    renderCartItems();
    cartSidebar.classList.add('open');
    cartOverlay.style.display = 'block';
    setTimeout(() => {
        cartOverlay.style.opacity = '1';
    }, 10);
}

// Закриття кошика
function closeCartSidebar() {
    cartSidebar.classList.remove('open');
    cartOverlay.style.opacity = '0';
    setTimeout(() => {
        cartOverlay.style.display = 'none';
    }, 300);
}

// Відображення товарів у кошику
function renderCartItems() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        document.querySelector('.cart-empty').style.display = 'block';
        document.querySelector('.cart-footer').style.display = 'none';
        return;
    }
    
    document.querySelector('.cart-empty').style.display = 'none';
    document.querySelector('.cart-footer').style.display = 'block';
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.title}</h4>
                <p class="cart-item-author">${item.author}</p>
                <div class="cart-item-price">${item.price} ₴</div>
                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button class="quantity-btn decrease" data-id="${item.id}">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn increase" data-id="${item.id}">+</button>
                    </div>
                    <button class="remove-item" data-id="${item.id}">Видалити</button>
                </div>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
    
    updateCartTotal();
    
    // Додавання обробників подій для кнопок у кошику
    document.querySelectorAll('.quantity-btn.decrease').forEach(btn => {
        btn.addEventListener('click', function() {
            updateCartItemQuantity(parseInt(this.getAttribute('data-id')), -1);
        });
    });
    
    document.querySelectorAll('.quantity-btn.increase').forEach(btn => {
        btn.addEventListener('click', function() {
            updateCartItemQuantity(parseInt(this.getAttribute('data-id')), 1);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
            removeFromCart(parseInt(this.getAttribute('data-id')));
        });
    });
}

// Оновлення кількості товару в кошику
function updateCartItemQuantity(bookId, change) {
    const item = cart.find(item => item.id === bookId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== bookId);
        }
        
        saveCart();
        updateCartCount();
        renderCartItems();
    }
}

// Видалення товару з кошика
function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    saveCart();
    updateCartCount();
    renderCartItems();
}

// Оновлення загальної суми кошика
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `${total} ₴`;
}

// Показати деталі товару
function showProductDetails(book) {
    const productModalContent = document.querySelector('.product-modal-content');
    
    productModalContent.innerHTML = `
        <div class="product-detail">
            <div class="product-detail-img">
                <img src="${book.image}" alt="${book.title}">
            </div>
            <div class="product-detail-info">
                <h2 class="product-detail-title">${book.title}</h2>
                <p class="product-detail-author">${book.author}</p>
                <div class="product-detail-meta">
                    <span class="product-detail-category">${book.category}</span>
                    <span class="product-detail-genre">${book.genre}</span>
                    <span class="product-detail-format">${book.format}</span>
                    <span class="product-detail-publisher">${book.publisher}</span>
                </div>
                <div class="product-detail-description">
                    <p>${book.description}</p>
                </div>
                <div class="product-detail-price">${book.price} ₴</div>
                <div class="product-detail-actions">
                    <button class="btn add-to-cart-detail" data-id="${book.id}">
                        <i class="fas fa-cart-plus"></i> Додати до кошика
                    </button>
                </div>
            </div>
        </div>
    `;
    
    productModal.classList.add('open');
    productOverlay.classList.add('open');
    
    // Додавання обробника подій для кнопки в модальному вікні
    document.querySelector('.add-to-cart-detail').addEventListener('click', function() {
        addToCart(book);
        showNotification(`"${book.title}" додано до кошика!`);
        closeProductModal();
    });
}

// Закриття модального вікна товару
function closeProductModal() {
    productModal.classList.remove('open');
    productOverlay.classList.remove('open');
}

// Відкриття форми оформлення замовлення
function openCheckout() {
    if (cart.length === 0) {
        showNotification('Кошик порожній. Додайте товари перед оформленням замовлення.', 'error');
        return;
    }
    
    renderOrderSummary();
    checkoutModal.classList.add('open');
    checkoutOverlay.classList.add('open');
}

// Закриття форми оформлення замовлення
function closeCheckoutModal() {
    checkoutModal.classList.remove('open');
    checkoutOverlay.classList.remove('open');
}

// Відображення підсумку замовлення
function renderOrderSummary() {
    orderItems.innerHTML = '';
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <span>${item.title} x${item.quantity}</span>
            <span>${itemTotal} ₴</span>
        `;
        orderItems.appendChild(orderItem);
    });
    
    orderTotalPrice.textContent = `${total} ₴`;
}

// Відправлення замовлення
function submitOrder(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        payment: document.getElementById('payment').value,
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
    
    // Тут зазвичай буде відправка даних на сервер
    // Для прикладу просто показуємо повідомлення
    showNotification(`Замовлення успішно оформлено! На суму ${formData.total} ₴. Дякуємо за покупку!`, 'success');
    
    // Очищення кошика
    cart = [];
    saveCart();
    updateCartCount();
    renderCartItems();
    
    // Закриття форм
    closeCheckoutModal();
    closeCartSidebar();
    
    // Очищення форми
    checkoutForm.reset();
}

// Показати сповіщення
function showNotification(message, type = 'success') {
    // Видаляємо попереднє сповіщення, якщо воно є
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Анімація появи
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 10);
    
    // Автоматичне видалення через 3 секунди
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Додавання стилів для сповіщень
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4a6fa5;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 2000;
        opacity: 0;
        transform: translateY(-20px);
        transition: all 0.3s ease;
        max-width: 400px;
    }
    
    .notification.success {
        background-color: #28a745;
    }
    
    .notification.error {
        background-color: #dc3545;
    }
    
    .notification i {
        font-size: 20px;
    }
`;
document.head.appendChild(notificationStyles);