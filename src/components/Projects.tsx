// src/components/Projects.tsx
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {ArrowRight, Calendar} from "lucide-react";
import {Link} from "react-router-dom";

import {useProjects} from "@/api/hooks";
import {useLang} from "@/api/useLang";
import {asArray} from "@/api/asArray";
import {useLanguage} from "@/contexts/LanguageContext";

// палитра только для оформления (не данные)
const GRADIENTS = [
    "from-blue-500 to-cyan-500",
    "from-purple-500 to-pink-500",
    "from-green-500 to-teal-500",
    "from-orange-500 to-red-500",
];

const Projects = () => {
    const {t} = useLanguage();
    const lang = useLang();
    // если нужны только «избранные», оставь { is_featured: true }, иначе убери второй аргумент
    const {data, isLoading, error} = useProjects(lang, {limit: 4});
    const apiProjects = asArray<any>(data);

    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 animate-fade-in-up">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        {t.projects.title.split(' ')[0]} <span
                        className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{t.projects.title.split(' ')[1]}</span>
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        {t.projects.subtitle}
                    </p>

                    {isLoading && <p className="mt-3 text-sm text-muted-foreground">{t.projects.loading}</p>}
                    {error && (
                        <p className="mt-3 text-sm text-red-500">
                            {t.projects.error}
                        </p>
                    )}
                </div>

                {/* НИКАКОГО статического фолбэка: если нет данных — показываем пустое состояние */}
                {!isLoading && !error && apiProjects.length === 0 && (
                    <div className="text-center text-muted-foreground mb-12">
                        {t.projects.empty}
                    </div>
                )}

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    {apiProjects.map((p, index) => {
                        const tags = Array.isArray(p?.tags)
                            ? p.tags.map((t: any) => (typeof t === "string" ? t : t?.name)).filter(Boolean)
                            : [];

                        const dateRaw =
                            p?.date || p?.published_at || p?.start_date || p?.started_at || p?.created_at;
                        const date =
                            typeof dateRaw === "string" && dateRaw
                                ? new Date(dateRaw).toLocaleDateString()
                                : p?.date_text || "";

                        const gradient = p?.gradient || GRADIENTS[index % GRADIENTS.length];
                        const slug = p?.slug; // используем ТОЛЬКО то, что пришло с API

                        return (
                            <Card
                                key={slug || p?.id || index}
                                className="group hover:shadow-elegant transition-smooth border-border/50 bg-card/50 backdrop-blur-sm animate-fade-in-up overflow-hidden"
                                style={{animationDelay: `${index * 0.1}s`, opacity: 0}}
                            >
                                <div className={`h-2 bg-gradient-to-r ${gradient}`}/>
                                <CardHeader>
                                    <div className="flex items-start justify-between mb-2">
                                        <CardTitle className="text-2xl group-hover:text-primary transition-smooth">
                                            {p?.title}
                                        </CardTitle>
                                        <div
                                            className={`w-16 h-16 rounded-xl bg-gradient-to-br ${gradient} opacity-10 group-hover:opacity-20 transition-smooth`}
                                        />
                                    </div>
                                    <CardDescription className="text-base">
                                        {p?.excerpt || p?.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {tags.map((tag: string, tagIndex: number) => (
                                            <Badge
                                                key={tagIndex}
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
                                            {date}
                                        </div>

                                        {/* если нет slug — делаем кнопку неактивной, чтобы не вести на 404 */}
                                        {slug ? (
                                            <Link to={`/projects/${slug}`}>
                                                <Button variant="outline" size="sm"
                                                        className="group/btn hover:text-white">
                                                    {t.projects.details}
                                                    <ArrowRight
                                                        className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:text-white transition-smooth"/>
                                                </Button>
                                            </Link>
                                        ) : (
                                            <Button variant="outline" size="sm" disabled>
                                                Недоступно
                                            </Button>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                <div className="text-center">
                    <Link to="/projects">
                        <Button size="lg" variant="outline" className="border-primary/20">
                            {t.projects.viewAll}
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Projects;