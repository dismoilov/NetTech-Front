import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useArticles } from "@/api/hooks";
import { useLang } from "@/api/useLang";
import { asArray } from "@/api/asArray";
import { useLanguage } from "@/contexts/LanguageContext";

const gradients = [
  "from-blue-500 to-cyan-500",
  "from-purple-500 to-pink-500",
  "from-green-500 to-teal-500",
];

function formatDateRu(d?: string) {
  if (!d) return "";
  const dt = new Date(d);
  return isNaN(dt.getTime())
    ? d
    : dt.toLocaleDateString("ru-RU", { year: "numeric", month: "long", day: "numeric" });
}

const News = () => {
  const { t } = useLanguage();
  const lang = useLang();
  // берём 3 последние
  const { data, isLoading, error } = useArticles(lang, { limit: 3 });

  const items = asArray<any>(data).slice(0, 3).map((x: any, i: number) => {
    const tags = asArray<any>(x?.tags).map((t) => (typeof t === "string" ? t : t?.name)).filter(Boolean);
    return {
      slug: x?.slug || "",
      title: x?.title || "",
      excerpt: x?.excerpt || "",
      date: x?.date_text || formatDateRu(x?.published_at || x?.date || x?.created_at),
      readTime: typeof x?.read_time === "number" && x.read_time > 0 ? `${x.read_time} мин` : "",
      tags,
      gradient: x?.gradient || gradients[i % gradients.length],
    };
  });

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold">
            {t.news.title.split(' ')[0]}{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{t.news.title.split(' ')[1]}</span>
          </h2>
          {isLoading && <p className="mt-3 text-sm text-muted-foreground">{t.news.loading}</p>}
          {error && <p className="mt-3 text-sm text-red-500">{t.news.error}</p>}
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {items.map((item, index) => (
            <Card
              key={(item.slug || "news") + index}
              className="group hover:shadow-xl bg-card/50 backdrop-blur-sm animate-fade-in-up overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
            >
              <div className={`h-1 bg-gradient-to-r ${item.gradient}`} />
              <CardHeader>
                <div className="flex flex-wrap gap-2 mb-3">
                  {item.tags.map((tag, i) => (
                    <Badge key={tag + i} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {item.title}
                </CardTitle>
                <CardDescription className="text-base mb-4 line-clamp-2">
                  {item.excerpt}
                </CardDescription>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {item.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {item.readTime || "—"}
                  </div>
                </div>

                {item.slug && (
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <Link to={`/news/${item.slug}`}>
                      {t.news.readMore}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                )}
              </CardHeader>
              <CardContent />
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" variant="outline" className="border-primary/20">
            <Link to="/news">{t.news.viewAll}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default News;