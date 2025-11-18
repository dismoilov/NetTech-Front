// src/pages/NewsDetail.tsx
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useArticle } from "@/api/hooks";
import { useLang } from "@/api/useLang";
import { useLanguage } from "@/contexts/LanguageContext";

const NewsDetail = () => {
  const { t } = useLanguage();
  const { slug = "" } = useParams<{ slug: string }>();
  const lang = useLang();
  const { data: article, isLoading, error } = useArticle(lang, slug);

  if (isLoading) return <div className="container mx-auto px-4 py-24">{t.news.loading}</div>;
  if (error || !article) return <div className="container mx-auto px-4 py-24 text-red-500">{t.notFound.title}</div>;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <section className="py-24 bg-muted/30 flex-1">
        <div className="container mx-auto px-4">
          <div className="mb-10">
            <Link to="/news" className="text-sm text-primary hover:underline">← {t.news.viewAll}</Link>
          </div>

          <Card className="bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-3xl">{article.title}</CardTitle>
              {article.excerpt && <CardDescription className="text-base">{article.excerpt}</CardDescription>}
              <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                {article.published_at && (
                  <span className="inline-flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {new Date(article.published_at).toLocaleDateString()}
                  </span>
                )}
                <span className="inline-flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {article.read_time || 0} {t.units.minutesShort}
                </span>
              </div>
              {(article.tags?.length ?? 0) > 0 && (
                <div className="flex gap-2 flex-wrap mt-3">
                  {article.tags!.map(tag => <Badge key={tag.slug}>{tag.name}</Badge>)}
                </div>
              )}
            </CardHeader>

            <CardContent>
              {article.content_html ? (
                <div
                  className="prose max-w-none dark:prose-invert"
                  dangerouslySetInnerHTML={{ __html: article.content_html }}
                />
              ) : article.content_md ? (
                <pre className="whitespace-pre-wrap text-sm">{article.content_md}</pre>
              ) : null}
            </CardContent>
          </Card>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default NewsDetail;