// src/components/Services.tsx
import {Network, Shield, Camera, Phone, Lock, Activity, Code, Server} from "lucide-react";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Link} from "react-router-dom";

// Подключение к API (но рендер остаётся как в оригинале)
import {useServices} from "@/api/hooks";
import {useLang} from "@/api/useLang";
import {asArray} from "@/api/asArray";
import { useLanguage } from "@/contexts/LanguageContext";

type IconType = typeof Network;

const iconMap: Record<string, IconType> = {
    network: Network,
    lan: Network,
    wifi: Network,
    security: Shield,
    shield: Shield,
    camera: Camera,
    cctv: Camera,
    phone: Phone,
    telephony: Phone,
    lock: Lock,
    access: Lock,
    activity: Activity,
    monitor: Activity,
    code: Code,
    dev: Code,
    server: Server,
    hw: Server,
};

const colorPalette = [
    "text-blue-500",
    "text-purple-500",
    "text-cyan-500",
    "text-green-500",
    "text-orange-500",
    "text-red-500",
    "text-indigo-500",
    "text-pink-500",
];

// Твой исходный статический список — используется как фолбэк
const staticServices: Array<{ icon: IconType; title: string; description: string; color: string }> = [
    {
        icon: Network,
        title: "Сетевые решения",
        description: "Проектирование LAN/Wi-Fi, коммутаторы SNR, маршрутизация MikroTik, OSPF/WireGuard",
        color: "text-blue-500"
    },
    {
        icon: Shield,
        title: "Безопасность",
        description: "Фаервол, RADIUS/FreeRADIUS, централизованный лог-сервер Graylog, IDS/IPS",
        color: "text-purple-500"
    },
    {
        icon: Camera,
        title: "Видеонаблюдение",
        description: "Установка камер, центральный сервер, хранение и архивирование данных",
        color: "text-cyan-500"
    },
    {
        icon: Phone,
        title: "IP-телефония",
        description: "Asterisk/FreePBX, корпоративная телефонная книга, интеграции",
        color: "text-green-500"
    },
    {
        icon: Lock,
        title: "СКУД",
        description: "Системы контроля и управления доступом, учет рабочего времени",
        color: "text-orange-500"
    },
    {
        icon: Activity,
        title: "Мониторинг",
        description: "Zabbix, Graylog, системные дашборды, алертинг и уведомления",
        color: "text-red-500"
    },
    {
        icon: Code,
        title: "Разработка ПО",
        description: "Веб-сайты, Django/React, телеграм-боты, внутренние панели управления",
        color: "text-indigo-500"
    },
    {
        icon: Server,
        title: "Серверное оборудование",
        description: "Сборка и настройка ПК, ноутбуков, серверов, поставка оборудования",
        color: "text-pink-500"
    },
];

const Services = () => {
  const { t } = useLanguage();
    const lang = useLang();
    const {data, isLoading, error} = useServices(lang, {is_featured: true});

    // Нормализуем ответ API в массив и приводим к структуре исходного дизайна.
    const apiItems = asArray<any>(data).map((s, i) => {
        const key = String(s?.icon_key || "").toLowerCase();
        const icon = iconMap[key] || Network;
        return {
            icon,
            title: s?.title ?? "",
            description: s?.summary || s?.description || "",
            color: colorPalette[i % colorPalette.length],
        };
    });

    // Если API вернул список — используем его; иначе — твой статический первоначальный список.
    const services = apiItems.length ? apiItems : staticServices;

    // Даже при ошибке не ломаем верстку — просто показываем статический список + кнопку
    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 animate-fade-in-up">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        {t.services.title.split(' ')[0]} <span
                        className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{t.services.title.split(' ')[1]}</span>
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        {t.services.subtitle}
                    </p>
                    {isLoading && <p className="mt-3 text-sm text-muted-foreground">{t.services.loading}</p>}
                    {error &&
                        <p className="mt-3 text-sm text-red-500">{t.services.error}</p>}
                </div>

                {/* ВЕРСТКА КАК В ИЗНАЧАЛЬНОМ ДИЗАЙНЕ: 2x4 сетка, стили карточек и кнопка без ссылок на каждый айтем */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {services.map((service, index) => (
                        <Card
                            key={index}
                            className="group hover:shadow-elegant transition-smooth hover:scale-105 border-border/50 bg-card/50 backdrop-blur-sm animate-fade-in-up"
                            style={{animationDelay: `${index * 0.1}s`, opacity: 0}}
                        >
                            <CardHeader>
                                <div
                                    className={`w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4 group-hover:shadow-glow transition-smooth ${service.color}`}>
                                    <service.icon className="w-6 h-6"/>
                                </div>
                                <CardTitle className="text-xl">{service.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-base">
                                    {service.description}
                                </CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="text-center">
                    <Link to="/services">
                        <Button size="lg" variant="outline" className="border-primary/20">
                            {t.services.viewAll}
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Services;