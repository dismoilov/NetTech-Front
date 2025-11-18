// src/pages/Projects.tsx
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Calendar, ArrowRight} from "lucide-react";

import {useProjects} from "@/api/hooks";
import {useLang} from "@/api/useLang";
import {asArray} from "@/api/asArray";
import {useLanguage} from "@/contexts/LanguageContext";

const gradients = [
    "from-blue-500 to-cyan-500",
    "from-purple-500 to-pink-500",
    "from-green-500 to-teal-500",
    "from-orange-500 to-red-500",
    "from-indigo-500 to-purple-500",
    "from-pink-500 to-rose-500",
];

const staticProjects = [
    {
        title: "Корпоративная сеть для офиса",
        description: "Проектирование и внедрение Wi-Fi для 500+ пользователей с полным покрытием всех этажей",
        tags: ["Wi-Fi", "MikroTik", "SNR"],
        date: "Сентябрь 2024",
        gradient: "from-blue-500 to-cyan-500",
        details: "Реализован проект по созданию беспроводной сети с использованием контроллеров MikroTik и точек доступа SNR.",
    },
    {
        title: "Система видеонаблюдения",
        description: "Установка 50+ IP-камер с централизованным управлением и хранением",
        tags: ["IP-камеры", "Shinobi", "Хранение"],
        date: "Август 2024",
        gradient: "from-purple-500 to-pink-500",
        details: "Развернута система видеонаблюдения на базе Shinobi с резервным копированием данных.",
    },
    {
        title: "IP-телефония для колл-центра",
        description: "Развертывание Asterisk для 100 операторов с интеграцией CRM",
        tags: ["Asterisk", "FreePBX", "VoIP"],
        date: "Июль 2024",
        gradient: "from-green-500 to-teal-500",
        details: "Настроена IP-телефония с автоматическим распределением вызовов и записью разговоров.",
    },
    {
        title: "Система мониторинга инфраструктуры",
        description: "Настройка Zabbix и Graylog для комплексного мониторинга",
        tags: ["Zabbix", "Graylog", "Мониторинг"],
        date: "Июнь 2024",
        gradient: "from-orange-500 to-red-500",
        details: "Внедрена система мониторинга с оповещениями и визуализацией метрик в реальном времени.",
    },
    {
        title: "Построение СКУД",
        description: "Система контроля и управления доступом на 20 точек прохода",
        tags: ["СКУД", "Контроль доступа"],
        date: "Май 2024",
        gradient: "from-indigo-500 to-purple-500",
        details: "Установлены турникеты с биометрическими считывателями и интеграция с учётной системой.",
    },
    {
        title: "Защита сети с FreeRADIUS",
        description: "Централизованная аутентификация и авторизация пользователей",
        tags: ["FreeRADIUS", "DaloRADIUS", "Безопасность"],
        date: "Апрель 2024",
        gradient: "from-pink-500 to-rose-500",
        details: "Настроен RADIUS-сервер для безопасного доступа к корпоративной сети.",
    },
];

function formatDateRu(d?: string) {
    if (!d) return "";
    const dt = new Date(d);
    return isNaN(dt.getTime())
        ? d
        : dt.toLocaleDateString("ru-RU", {year: "numeric", month: "long", day: "numeric"});
}

const Projects = () => {
    const {t} = useLanguage();
    const lang = useLang();
    const {data, isLoading, error} = useProjects(lang);

    // Нормализация структуры API → в формат исходного дизайна
    const apiProjects = asArray<any>(data).map((p: any, i: number) => {
        const tags =
            Array.isArray(p?.tags)
                ? p.tags.map((t: any) => (typeof t === "string" ? t : t?.name)).filter(Boolean)
                : [];

        const date =
            p?.date_text ||
            formatDateRu(p?.date || p?.published_at || p?.created_at);

        return {
            title: p?.title ?? "",
            description: p?.excerpt || p?.description || "",
            tags,
            date,
            gradient: p?.gradient || gradients[i % gradients.length],
            details: p?.details || p?.summary || p?.short || "",
        };
    });

    const projects = apiProjects.length ? apiProjects : staticProjects;

    return (
        <div className="min-h-screen">
            <Navbar/>

            <section className="pt-32 pb-16 bg-gradient-hero">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            {t.services.title.split(' ')[0]} <span
                            className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{t.projects.title.split(' ')[1]}</span>
                        </h1>
                        <p className="text-xl text-muted-foreground">
                            {t.projects.subtitle}
                        </p>
                        {isLoading && <p className="mt-3 text-sm text-muted-foreground">{t.projects.loading}</p>}
                        {error && <p className="mt-3 text-sm text-red-500">Не удалось получить данные — показан базовый
                            список.</p>}
                    </div>
                </div>
            </section>

            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <Card
                                key={project.title + index}
                                className="group hover:shadow-elegant transition-smooth border-border/50 bg-card/50 backdrop-blur-sm animate-fade-in-up overflow-hidden"
                                style={{animationDelay: `${index * 0.1}s`, opacity: 0}}
                            >
                                <div className={`h-2 bg-gradient-to-r ${project.gradient}`}/>
                                <CardHeader>
                                    <div className="flex items-start justify-between mb-2">
                                        <CardTitle className="text-xl group-hover:text-primary transition-smooth">
                                            {project.title}
                                        </CardTitle>
                                    </div>
                                    <CardDescription className="text-base">
                                        {project.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    {project.details && (
                                        <p className="text-sm text-muted-foreground mb-4">{project.details}</p>
                                    )}

                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {asArray<string>(project.tags).map((tag, tagIndex) => (
                                            <Badge
                                                key={tag + tagIndex}
                                                variant="secondary"
                                                className="bg-primary/10 text-primary border-primary/20"
                                            >
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Calendar className="w-4 h-4"/>
                                            {project.date}
                                        </div>
                                    </div>

                                    <Button
                                        className="w-full mt-4 bg-gradient-primary text-black hover:opacity-90 transition-smooth group hover:text-white">
                                        <span>{t.projects.details}</span>
                                        <ArrowRight className="ml-2 w-4 h-4"/>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <Footer/>
        </div>
    );
};

export default Projects;