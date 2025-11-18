// src/pages/Services.tsx
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Link} from "react-router-dom";
import {useLanguage} from "@/contexts/LanguageContext";

import {
    Network, Shield, Camera, Phone, Lock, Activity, Code, Server,
    Wifi, HardDrive, Database, Globe,
} from "lucide-react";

import {useServices} from "@/api/hooks";
import {useLang} from "@/api/useLang";
import {asArray} from "@/api/asArray";

type IconType = typeof Network;

const iconMap: Record<string, IconType> = {
    network: Network, lan: Network, wifi: Wifi, wireless: Wifi,
    security: Shield, shield: Shield, firewall: Shield,
    camera: Camera, cctv: Camera, video: Camera,
    phone: Phone, telephony: Phone, voip: Phone,
    lock: Lock, access: Lock, skud: Lock,
    monitor: Activity, monitoring: Activity, zabbix: Activity,
    code: Code, dev: Code, software: Code,
    server: Server, hardware: Server, infra: Server,
    storage: HardDrive, "hard-drive": HardDrive, nas: HardDrive,
    database: Database, db: Database,
    cloud: Globe, aws: Globe, azure: Globe, gcp: Globe,
};

const staticServices = [
    {
        icon: Network,
        title: "Сетевые решения",
        description: "Проектирование и внедрение локальных и беспроводных сетей",
        details: ["Проектирование LAN/Wi-Fi", "Коммутаторы SNR", "Маршрутизация MikroTik", "OSPF/WireGuard", "Hotspot Portal"],
        color: "from-blue-500 to-cyan-500",
    },
    {
        icon: Shield,
        title: "Безопасность",
        description: "Комплексная защита корпоративной инфраструктуры",
        details: ["Настройка фаервол", "RADIUS/FreeRADIUS + DaloRADIUS", "Централизованный лог-сервер (Graylog)", "IDS/IPS", "VPN-решения"],
        color: "from-purple-500 to-pink-500",
    },
    {
        icon: Camera,
        title: "Видеонаблюдение",
        description: "Современные системы видеонаблюдения для любых объектов",
        details: ["Установка IP-камер", "Центральный сервер (Shinobi/ZoneMinder)", "Хранение и архивирование", "Удалённый доступ", "Аналитика видео"],
        color: "from-cyan-500 to-blue-500",
    },
    {
        icon: Phone,
        title: "IP-телефония",
        description: "Корпоративная телефония на базе Asterisk",
        details: ["Asterisk/FreePBX", "Корпоративная телефонная книга", "Интеграции с CRM", "Запись разговоров", "Голосовое меню (IVR)"],
        color: "from-green-500 to-teal-500",
    },
    {
        icon: Lock,
        title: "СКУД",
        description: "Системы контроля и управления доступом",
        details: ["Турникеты и шлюзы", "Биометрические считыватели", "Учёт рабочего времени", "Интеграция с HR-системами", "Отчёты и аналитика"],
        color: "from-orange-500 to-red-500",
    },
    {
        icon: Activity,
        title: "Мониторинг и алертинг",
        description: "Контроль состояния IT-инфраструктуры 24/7",
        details: ["Zabbix мониторинг", "Graylog для логов", "Системные дашборды", "Настройка алертов", "Grafana визуализация"],
        color: "from-red-500 to-pink-500",
    },
    {
        icon: Code,
        title: "Разработка ПО",
        description: "Создание веб-приложений и автоматизация процессов",
        details: ["Веб-сайты (Django/React)", "Telegram-боты", "Внутренние панели управления", "Интеграции API", "Автоматизация задач"],
        color: "from-indigo-500 to-purple-500",
    },
    {
        icon: Server,
        title: "Серверное оборудование",
        description: "Сборка и настройка серверов под ключ",
        details: ["Сборка серверов", "Настройка ПК и ноутбуков", "Поставка оборудования", "Техническая поддержка", "Апгрейд систем"],
        color: "from-pink-500 to-rose-500",
    },
    {
        icon: Wifi,
        title: "Беспроводные сети",
        description: "Проектирование Wi-Fi для любых масштабов",
        details: ["Радиообследование объекта", "Подбор оборудования", "Настройка mesh-сетей", "Guest Wi-Fi", "Балансировка нагрузки"],
        color: "from-blue-500 to-indigo-500",
    },
    {
        icon: HardDrive,
        title: "Системы хранения данных",
        description: "Надёжное хранение и резервное копирование",
        details: ["NAS/SAN решения", "Резервное копирование", "Disaster Recovery", "Cloud storage", "Миграция данных"],
        color: "from-teal-500 to-green-500",
    },
    {
        icon: Database,
        title: "Базы данных",
        description: "Администрирование и оптимизация СУБД",
        details: ["PostgreSQL/MySQL", "MongoDB", "Redis кэширование", "Репликация и кластеризация", "Оптимизация производительности"],
        color: "from-yellow-500 to-orange-500",
    },
    {
        icon: Globe,
        title: "Облачные решения",
        description: "Миграция и управление облачной инфраструктурой",
        details: ["Миграция в облако", "AWS/Azure/GCP", "Kubernetes", "CI/CD пайплайны", "Мониторинг облака"],
        color: "from-cyan-500 to-teal-500",
    },
];

function pickIcon(key?: string): IconType {
    const k = String(key || "").toLowerCase();
    return iconMap[k] || Network;
}

function normalizeDetails(anyList: any): string[] {
    const list = asArray<any>(anyList);
    if (list.length) return list.map(String).filter(Boolean);
    // иногда приходит одной строкой через \n
    if (typeof anyList === "string") {
        return anyList.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    }
    return [];
}

const Services = () => {
    const {t} = useLanguage();
    const lang = useLang();
    const {data, isLoading, error} = useServices(lang);

    // Нормализуем API к структуре исходного дизайна
    const apiServices = asArray<any>(data).map((s: any, i: number) => ({
        icon: pickIcon(s?.icon_key || s?.icon),
        title: s?.title ?? "",
        description: s?.summary || s?.description || "",
        details:
            normalizeDetails(s?.details || s?.features || s?.points) ||
            [],
        color: s?.gradient ||
            [
                "from-blue-500 to-cyan-500",
                "from-purple-500 to-pink-500",
                "from-cyan-500 to-blue-500",
                "from-green-500 to-teal-500",
                "from-orange-500 to-red-500",
                "from-red-500 to-pink-500",
                "from-indigo-500 to-purple-500",
                "from-pink-500 to-rose-500",
                "from-blue-500 to-indigo-500",
                "from-teal-500 to-green-500",
                "from-yellow-500 to-orange-500",
                "from-cyan-500 to-teal-500",
            ][i % 12],
    }));

    // Если API пустой/ошибка — используем твой статический список
    const services = apiServices.length ? apiServices : staticServices;

    return (
        <div className="min-h-screen">
            <Navbar/>

            <section className="pt-32 pb-16 bg-gradient-hero">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            {t.services.title.split(' ')[0]} <span
                            className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{t.services.title.split(' ')[1]}</span>
                        </h1>
                        <p className="text-xl text-muted-foreground">
                            {t.services.subtitle}
                        </p>
                        {isLoading && <p className="mt-3 text-sm text-muted-foreground">Загрузка каталога…</p>}
                        {error && <p className="mt-3 text-sm text-red-500">Не удалось получить данные — показан базовый
                            каталог.</p>}
                    </div>
                </div>
            </section>

            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <Card
                                key={(service as any)?.title || index}
                                className="group hover:shadow-elegant transition-smooth border-border/50 bg-card/50 backdrop-blur-sm animate-fade-in-up"
                                style={{animationDelay: `${index * 0.05}s`, opacity: 0}}
                            >
                                <CardHeader>
                                    <div
                                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 shadow-glow group-hover:scale-110 transition-smooth`}>
                                        {/* @ts-ignore */}
                                        <service.icon className="w-7 h-7 text-white"/>
                                    </div>
                                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                                    <CardDescription className="text-base">
                                        {service.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2">
                                        {asArray<string>(service.details).map((detail, detailIndex) => (
                                            <li key={detailIndex}
                                                className="flex items-start gap-2 text-sm text-muted-foreground">
                                                <span className="text-primary mt-1">•</span>
                                                {detail}
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    <div className="text-center mt-16">
                        <Link to="/contact">
                            <Button size="lg"
                                    className="bg-gradient-primary text-black shadow-glow hover:opacity-90 transition-smooth group">
                                <span className="group-hover:text-white transition-smooth">{t.contact.application}</span>
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            <Footer/>
        </div>
    );
};

export default Services;
