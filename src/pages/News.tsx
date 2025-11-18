import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {Calendar, Clock, ArrowRight} from "lucide-react";
import {useArticles} from "@/api/hooks";
import {useLang} from "@/api/useLang";
import {asArray} from "@/api/asArray";
import {Link} from "react-router-dom"; // ⬅️ добавили
import {useLanguage} from "@/contexts/LanguageContext";

const gradients = [
    "from-blue-500 to-cyan-500",
    "from-purple-500 to-pink-500",
    "from-green-500 to-teal-500",
    "from-orange-500 to-red-500",
    "from-indigo-500 to-purple-500",
    "from-pink-500 to-rose-500",
];

function formatDateRu(d?: string) {
    if (!d) return "";
    const dt = new Date(d);
    return isNaN(dt.getTime())
        ? d
        : dt.toLocaleDateString("ru-RU", {year: "numeric", month: "long", day: "numeric"});
}

const News = () => {
    const {t} = useLanguage();
    const lang = useLang();
    const {data, isLoading, error} = useArticles(lang);

    const newsItems = asArray<any>(data).map((item: any, i: number) => {
        const tags = asArray<any>(item?.tags)
            .map((t) => (typeof t === "string" ? t : t?.name))
            .filter(Boolean);

        const readTime =
            typeof item?.read_time === "number" && item.read_time > 0
                ? `${item.read_time} мин`
                : (typeof item?.readTime === "string" ? item.readTime : "");

        return {
            // ⬇️ ВАЖНО: добавили slug
            slug: item?.slug || "",
            title: item?.title ?? "",
            excerpt: item?.excerpt || item?.summary || "",
            content: item?.content || item?.body || item?.description || "",
            date: item?.date_text || formatDateRu(item?.published_at || item?.date || item?.created_at),
            readTime,
            tags,
            gradient: item?.gradient || gradients[i % gradients.length],
        };
    });

    return (
        <div className="min-h-screen">
            <Navbar/>

            <section className="pt-32 pb-16 bg-gradient-hero">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            {t.news.title.split(' ')[0]}{' '}
                            <span
                                className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{t.news.title.split(' ')[1]}</span>
                        </h1>
                        <p className="text-xl text-muted-foreground">
                            {t.news.subtitle}
                        </p>
                        {isLoading && <p className="mt-3 text-sm text-muted-foreground">Загрузка новостей…</p>}
                        {error && <p className="mt-3 text-sm text-red-500">Ошибка загрузки данных.</p>}
                    </div>
                </div>
            </section>

            <section className="py-24">
                <div className="container mx-auto px-4">
                    {!isLoading && !error && newsItems.length === 0 && (
                        <p className="text-center text-muted-foreground mb-8">Пока нет новостей.</p>
                    )}

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {newsItems.map((item, index) => (
                            <Card
                                key={`${item.slug || item.title || "news"}-${index}`}
                                className="group hover:shadow-elegant transition-smooth border-border/50 bg-card/50 backdrop-blur-sm animate-fade-in-up overflow-hidden"
                                style={{animationDelay: `${index * 0.1}s`, opacity: 0}}
                            >
                                <div className={`h-1 bg-gradient-to-r ${item.gradient}`}/>
                                <CardHeader>
                                    <div className="flex flex-wrap gap-2 mb-3">
                                        {asArray<string>(item.tags).map((tag, tagIndex) => (
                                            <Badge
                                                key={tag + tagIndex}
                                                variant="secondary"
                                                className="bg-primary/10 text-primary border-primary/20"
                                            >
                                                {tag}
                                            </Badge>
                                        ))}
                                    </div>
                                    <CardTitle className="text-xl group-hover:text-primary transition-smooth">
                                        {item.title}
                                    </CardTitle>
                                </CardHeader>

                                <CardContent>
                                    {item.excerpt && (
                                        <CardDescription className="text-base mb-2">
                                            {item.excerpt}
                                        </CardDescription>
                                    )}
                                    {item.content && (
                                        <p className="text-sm text-muted-foreground mb-4">{item.content}</p>
                                    )}

                                    <div
                                        className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="w-4 h-4"/>
                                            {item.date}
                                        </div>
                                        {item.readTime && (
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-4 h-4"/>
                                                {item.readTime}
                                            </div>
                                        )}
                                    </div>

                                    {/* ⬇️ Рабочая кнопка: ведёт на /news/:slug; если slug пуст — дизейбл */}
                                    {item.slug ? (
                                        <Button asChild
                                                className="w-full bg-gradient-primary text-black hover:opacity-90 transition-smooth group hover:text-white">
                                            <Link to={`/news/${item.slug}`}>
                                                <span>{t.news.readMore}</span>
                                                <ArrowRight className="ml-2 w-4 h-4"/>
                                            </Link>
                                        </Button>
                                    ) : (
                                        <Button
                                            disabled
                                            className="w-full opacity-60 cursor-not-allowed"
                                            title="Для этой новости не указан адрес (slug)"
                                        >
                                            <span>{t.news.readMore}</span>
                                            <ArrowRight className="ml-2 w-4 h-4"/>
                                        </Button>
                                    )}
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

export default News;