// Simple i18n implementation
export type Language = "RU" | "EN" | "UZ";

export const translations = {
    RU: {
        nav: {
            home: "Домой",
            about: "О нас",
            services: "Услуги",
            projects: "Проекты",
            news: "Новости",
            shop: "Товары",
            team: "Команда",
            contact: "Связаться",
        },
        hero: {
            title: "Инновационные IT-решения для вашего бизнеса",
            subtitle: "Сети, безопасность, разработка и техническая поддержка",
            cta1: "Связаться",
            cta2: "Наши услуги",

            features: ["Сетевые решения", "Безопасность", "Серверы", "Автоматизация"],
            tagline: "Ваш партнёр в мире технологий"
        },
        services: {
            title: "Наши услуги",
            subtitle: "Комплексные IT-решения для вашего бизнеса",
            viewAll: "Посмотреть все услуги",

            loading: "Загрузка каталога…",
            error: "Не удалось получить данные — показан базовый список.",
            items: [
                {title: "Сети", description: "Проектирование Wi‑Fi, VLAN, маршрутизация и QoS"},
                {title: "Безопасность", description: "Фаервол, FreeRADIUS, Graylog, IDS/IPS"},
                {title: "Видеонаблюдение", description: "Установка камер, NVR, архив и хранение"},
                {title: "IP‑телефония", description: "Asterisk/FreePBX, интеграции, запись разговоров"},
                {title: "СКУД", description: "Контроль доступа и учёт рабочего времени"},
                {title: "Мониторинг", description: "Zabbix, Graylog, дашборды и оповещения"},
                {title: "Разработка", description: "Django/React, API, интеграции"},
                {title: "Серверы", description: "Ubuntu Server, виртуализация, резервное копирование"}
            ]
        },
        projects: {
            title: "Недавние проекты",
            subtitle: "Успешные внедрения IT-решений",
            viewAll: "Все проекты",
            details: "Подробнее",

            loading: "Загрузка проектов…",
            error: "Не удалось загрузить проекты. Попробуйте обновить страницу.",
            empty: "Пока нет проектов для отображения."
        },
        news: {
            title: "Последние новости",
            subtitle: "Новости и статьи из мира IT",
            viewAll: "Все новости",
            readMore: "Читать далее",

            loading: "Загрузка…",
            error: "Не удалось получить данные."
        },
        team: {
            title: "Наша команда",
            subtitle: "Профессионалы с многолетним опытом",
            viewAll: "Узнать больше о команде",

            loading: "Загрузка команды…",
            error: "Не удалось получить данные — показан базовый состав."
        },
        contact: {
            title: "Свяжитесь с нами",
            subtitle: "Готовы обсудить ваш проект",
            address: "Адрес",
            phone: "Телефон",
            email: "Email",
            hours: "Часы работы",
            workHours: "Пн–Пт: 9:00–18:00",
            formTitle: "Оставьте заявку",
            name: "Имя",
            message: "Сообщение",
            text_placeholder: "Расскажите о вашем проекте…",
            send: "Отправить сообщение",
            consent: "Согласен на обработку персональных данных",
            needConsent: "Необходимо согласие на обработку данных",
            f_address: "Ургенч, Истиклол 9",
            sent: "Сообщение отправлено!",
            sent_desc: "Мы свяжемся с вами в ближайшее время.",
            application: "Оставьте заявку"
        },
        testimonials: {
            title: "Отзывы клиентов",
            subtitle: "Что говорят о нас наши партнёры",
        }
        ,
        partners: {
            title: "Наши партнёры",
            subtitle: "Работаем с ведущими производителями",
            loading: "Загрузка партнёров…",
            error: "Не удалось получить данные — показан базовый список.",
        }
        ,
        footer: {
            company: "Компания",
            services: "Услуги",
            resources: "Ресурсы",
            support: "Поддержка",
            contacts: "Контакты",
            newsletterTitle: "Подписка на новости",
            placeholder: "Ваш email",
            subscribe: "Подписаться",
            rights: "Все права защищены.",
            title: "Передовые IT-решения для вашего бизнеса. Сетевая инфраструктура, безопасность, разработка ПО."
        }
        ,
        notFound: {
            title: "Страница не найдена",
            backHome: "Вернуться на главную",
        }
        ,
        units: {minutesShort: "мин"}
        ,
        about: {
            history: 'Наша история',
            description: 'NetTech была основана в 2015 году группой энтузиастов, увлечённых сетевыми технологиями и автоматизацией. За годы работы мы выросли из небольшой команды в компанию с десятками успешных проектов и довольных клиентов.' +
                '\n' +
                'Сегодня мы специализируемся на комплексных решениях: от проектирования сетевой инфраструктуры до разработки собственного программного обеспечения. Наш опыт охватывает широкий спектр технологий — MikroTik, SNR, Asterisk, Zabbix, Graylog и многие другие.',
            values: 'Наши ценности',
            our_mission: 'Наша миссия',
            our_mission_description: 'Предоставлять инновационные IT-решения, которые помогают бизнесу расти и развиваться в цифровую эпоху.',
            quality: 'Качество',
            quality_description: 'Мы используем только проверенное оборудование и следуем лучшим практикам индустрии.',
            team: 'Команда',
            team_description: 'Опытные специалисты с сертификациями от ведущих производителей.',
            innovations: 'Инновации',
            innovations_description: 'Постоянно изучаем новые технологии и внедряем их в наши проекты.',
            projects_count: 'Проектов',
            experience: 'Лет опыта',
            clients: 'Клиентов',
            support: 'Поддержка',
        }
    },
    EN: {
        nav: {
            home: "Home",
            about: "About",
            services: "Services",
            projects: "Projects",
            news: "News",
            shop: "Shop",
            team: "Team",
            contact: "Contact",
        },
        hero: {
            title: "Innovative IT Solutions for Your Business",
            subtitle: "Networks, Security, Development and Technical Support",
            cta1: "Contact Us",
            cta2: "Our Services",

            features: ["Networking", "Security", "Servers", "Automation"],
            tagline: "Your partner in technology"
        },
        services: {
            title: "Our Services",
            subtitle: "Comprehensive IT solutions for your business",
            viewAll: "View all services",

            loading: "Loading catalog…",
            error: "Failed to fetch data — showing fallback.",
            items: [
                {title: "Networking", description: "Wi‑Fi design, VLANs, routing and QoS"},
                {title: "Security", description: "Firewall, FreeRADIUS, Graylog, IDS/IPS"},
                {title: "Video surveillance", description: "Cameras, NVR, archiving and storage"},
                {title: "IP telephony", description: "Asterisk/FreePBX, integrations, call recording"},
                {title: "Access control", description: "Access control and time tracking"},
                {title: "Monitoring", description: "Zabbix, Graylog, dashboards and alerts"},
                {title: "Development", description: "Django/React, APIs, integrations"},
                {title: "Servers", description: "Ubuntu Server, virtualization, backups"}
            ]
        },
        projects: {
            title: "Recent Projects",
            subtitle: "Successful IT implementations",
            viewAll: "All Projects",
            details: "Details",

            loading: "Loading projects…",
            error: "Failed to load projects. Please refresh.",
            empty: "No projects to display yet."
        },
        news: {
            title: "Latest News",
            subtitle: "News and articles from IT world",
            viewAll: "All News",
            readMore: "Read More",

            loading: "Loading…",
            error: "Failed to fetch data."
        },
        team: {
            title: "Our Team",
            subtitle: "Professionals with years of experience",
            viewAll: "Learn more about the team",

            loading: "Loading team…",
            error: "Failed to fetch data — showing base roster."
        },
        contact: {
            title: "Contact Us",
            subtitle: "Ready to discuss your project",
            address: "Address",
            phone: "Phone",
            email: "Email",
            hours: "Working hours",
            workHours: "Mon–Fri: 9:00–18:00",
            formTitle: "Leave a Request",
            name: "Name",
            message: "Message",
            text_placeholder: "Tell us about your project…",
            send: "Send Message",
            consent: "I agree to the processing of personal data",
            needConsent: "Consent to data processing is required",
            f_address: "Urgench, Istiqlol 9",
            sent: "Message sent!",
            sent_desc: "We will contact you shortly.",
            application: "Contact us"
        },
        testimonials: {
            title: "Client Testimonials",
            subtitle: "What our partners say about us",
        }
        ,
        partners: {
            title: "Our Partners",
            subtitle: "We work with leading manufacturers",
            loading: "Loading partners…",
            error: "Failed to fetch data — showing fallback.",
        }
        ,
        footer: {
            company: "Company",
            services: "Services",
            resources: "Resources",
            support: "Support",
            contacts: "Contacts",
            newsletterTitle: "Subscribe to updates",
            placeholder: "Your email",
            subscribe: "Subscribe",
            rights: "All rights reserved.",
            title: "Advanced IT solutions for your business. Network infrastructure, security, software development."
        }
        ,
        notFound: {
            title: "Page not found",
            backHome: "Return to Home",
        }
        ,
        units: {minutesShort: "min"}
        ,
        about: {
            history: 'Our history',
            description: 'NetTech was founded in 2015 by a group of enthusiasts passionate about networking and automation. Over the years, we have grown from a small team into a company with dozens of successful projects and satisfied customers.' +
                '\n' +
                'Today, we specialize in comprehensive solutions, from network infrastructure design to proprietary software development. Our experience covers a wide range of technologies — MikroTik, SNR, Asterisk, Zabbix, Graylog and many others.',
            values: 'Our values',
            our_mission: 'Our mission',
            our_mission_description: 'To provide innovative IT solutions that help businesses grow and develop in the digital age.',
            quality: 'Quality',
            quality_description: 'We use only proven equipment and follow the best industry practices.',
            team: 'Team',
            team_description: 'Experienced specialists with certifications from leading manufacturers.',
            innovations: 'Innovations',
            innovations_description: 'We are constantly exploring new technologies and implementing them in our projects.',
            projects_count: 'Projects',
            experience: 'Years of experience',
            clients: 'Clients',
            support: 'Support',
        }
    },
    UZ: {
        nav: {
            home: "Bosh sahifa",
            about: "Biz haqimizda",
            services: "Xizmatlar",
            projects: "Loyihalar",
            news: "Yangiliklar",
            shop: "Do'kon",
            team: "Jamoa",
            contact: "Aloqa",
        },
        hero: {
            title: "Biznesingiz uchun innovatsion IT yechimlari",
            subtitle: "Tarmoqlar, xavfsizlik, dasturlash va texnik yordam",
            cta1: "Bog'lanish",
            cta2: "Bizning xizmatlar",

            features: ["Tarmoq yechimlari", "Xavfsizlik", "Serverlar", "Avtomatlashtirish"],
            tagline: "Texnologiyada ishonchli hamkoringiz"
        },
        services: {
            title: "Bizning xizmatlar",
            subtitle: "Biznesingiz uchun kompleks IT yechimlari",
            viewAll: "Barcha xizmatlarni ko'rish",

            loading: "Katalog yuklanmoqda…",
            error: "Ma’lumotlarni olish imkoni bo‘lmadi — asosiy ro‘yxat ko‘rsatilmoqda.",
            items: [
                {title: "Tarmoqlar", description: "Wi‑Fi loyihalash, VLAN, marshrutlash va QoS"},
                {title: "Xavfsizlik", description: "Firewall, FreeRADIUS, Graylog, IDS/IPS"},
                {title: "Videokuzatuv", description: "Kameralar, NVR, arxiv va saqlash"},
                {title: "IP‑telefoniya", description: "Asterisk/FreePBX, integratsiyalar, qo‘ng‘iroqlar yozuvi"},
                {title: "Kirish nazorati", description: "Kirish nazorati va ish vaqti hisobi"},
                {title: "Monitoring", description: "Zabbix, Graylog, boshqaruv panellari va ogohlantirishlar"},
                {title: "Dasturlash", description: "Django/React, APIlar, integratsiyalar"},
                {title: "Serverlar", description: "Ubuntu Server, virtualizatsiya, zaxira nusxalar"}
            ]
        },
        projects: {
            title: "So'nggi loyihalar",
            subtitle: "Muvaffaqiyatli IT yechimlari",
            viewAll: "Barcha loyihalar",
            details: "Batafsil",

            loading: "Loyihalar yuklanmoqda…",
            error: "Loyihalarni yuklab bo‘lmadi. Sahifani yangilang.",
            empty: "Hozircha loyihalar yo‘q."
        },
        news: {
            title: "So'nggi yangiliklar",
            subtitle: "IT dunyosidan yangiliklar va maqolalar",
            viewAll: "Barcha yangiliklar",
            readMore: "Davomini o'qish",

            loading: "Yuklanmoqda…",
            error: "Ma’lumotlarni olish imkoni bo‘lmadi."
        },
        team: {
            title: "Bizning jamoa",
            subtitle: "Ko'p yillik tajribaga ega mutaxassislar",
            viewAll: "Jamoa haqida batafsil",

            loading: "Jamoa yuklanmoqda…",
            error: "Ma’lumotlarni olish imkoni bo‘lmadi — asosiy tarkib ko‘rsatilmoqda."
        },
        contact: {
            title: "Biz bilan bog'laning",
            subtitle: "Loyihangizni muhokama qilishga tayyormiz",
            address: "Manzil",
            phone: "Telefon",
            email: "Email",
            hours: "Ish vaqti",
            workHours: "Du–Ju: 9:00–18:00",
            formTitle: "So'rov qoldiring",
            name: "Ism",
            message: "Xabar",
            text_placeholder: "Loyihangiz haqida yozing…",
            send: "Xabar yuborish",
            consent: "Shaxsiy ma'lumotlarni qayta ishlashga roziman",
            needConsent: "Ma'lumotlarni qayta ishlashga rozilik zarur",
            f_address: "Urganch, Istiqlol 9",
            sent: "Xabar yuborildi!",
            sent_desc: "Tez orada siz bilan bog'lanamiz.",
            application: "Ariza qoldiring"
        },
        testimonials: {
            title: "Mijozlar fikrlari",
            subtitle: "Hamkorlarimiz biz haqimizda nimalar deyishadi",
        }
        ,
        partners: {
            title: "Hamkorlarimiz",
            subtitle: "Etakchi ishlab chiqaruvchilar bilan ishlashamiz",
            loading: "Hamkorlar yuklanmoqda…",
            error: "Ma’lumotlarni olish imkoni bo‘lmadi — asosiy ro‘yxat ko‘rsatilmoqda.",
        }
        ,
        footer: {
            company: "Kompaniya",
            services: "Xizmatlar",
            resources: "Resurslar",
            support: "Qo‘llab-quvvatlash",
            contacts: "Aloqa",
            newsletterTitle: "Yangiliklarga obuna bo‘ling",
            placeholder: "Emailingiz",
            subscribe: "Obuna bo‘lish",
            rights: "Barcha huquqlar himoyalangan.",
            title: "Sizning biznesingiz uchun ilg'or IT yechimlari. Tarmoq infratuzilmasi, xavfsizlik, dasturiy ta'minotni ishlab chiqish."
        }
        ,
        notFound: {
            title: "Sahifa topilmadi",
            backHome: "Bosh sahifaga qaytish",
        }
        ,
        units: {minutesShort: "daq"}
        ,
        about: {
            history: 'Bizning tariximiz',
            description: 'NetTech 2015 yilda tarmoq va avtomatlashtirishga ishtiyoqli bir guruh ixlosmandlar tomonidan tashkil etilgan. Yillar davomida biz kichik jamoadan o\'nlab muvaffaqiyatli loyihalar va qoniqarli mijozlarga ega kompaniyaga aylandik.' +
                '\n' +
                'Bugungi kunda biz tarmoq infratuzilmasini loyihalashdan tortib xususiy dasturiy ta\'minotni ishlab chiqishga qadar keng qamrovli echimlarga ixtisoslashganmiz. MikroTik, SNR, Asterisk, Zabbix, Graylog va boshqa ko\'plab — bizning tajriba texnologiyalari keng ko\'lamli qamrab oladi.',
            values: 'Bizning qadriyatlarimiz',
            our_mission: 'Bizning missiyamiz',
            our_mission_description: 'Raqamli asrda biznesning o\'sishi va rivojlanishiga yordam beradigan innovatsion it-echimlarni taqdim etish.',
            quality: 'Sifat',
            quality_description: 'Biz faqat tasdiqlangan uskunalardan foydalanamiz va eng yaxshi sanoat amaliyotiga amal qilamiz.',
            team: 'Jamoa',
            team_description: 'Etakchi ishlab chiqaruvchilarning sertifikatlariga ega tajribali mutaxassislar.',
            innovations: 'Innovatsiyalar',
            innovations_description: 'Biz doimiy ravishda yangi texnologiyalarni o\'rganamiz va ularni loyihalarimizda qo\'llaymiz.',
            projects_count: 'Loyihalar',
            experience: 'Yillik tajriba',
            clients: 'Mijozlar',
            support: 'Qo\'llab-quvvatlash',
        }
    },
};

export const getTranslations = (lang: Language) => translations[lang];
