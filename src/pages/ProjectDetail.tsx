import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {Card, CardContent, CardHeader, CardTitle, CardDescription} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {Calendar, MapPin} from "lucide-react";
import {Link, useParams} from "react-router-dom";
import {useProject} from "@/api/hooks";
import {useLang} from "@/api/useLang";
import { useLanguage } from "@/contexts/LanguageContext";

const ProjectDetail = () => {
  const { t } = useLanguage();
    const {id = ""} = useParams<{ id: string }>();           // ← id
    const lang = useLang();
    const {data: project, isLoading, error} = useProject(lang, id);

    if (isLoading) return <div className="container mx-auto px-4 py-24">{t.projects.loading}</div>;
    if (error || !project) return <div className="container mx-auto px-4 py-24 text-red-500">{t.notFound.title}</div>;

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar/>
            <section className="py-24 flex-1">
                <div className="container mx-auto px-4">
                    <div className="mb-10">
                        <Link to="/projects" className="text-sm text-primary hover:underline">← {t.projects.viewAll}</Link>
                    </div>

                    <Card className="bg-card/50 backdrop-blur-sm">
                        <CardHeader>
                            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                                <CardTitle className="text-3xl">{project.title}</CardTitle>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    {(project.date || project.date_text) && (
                                        <span className="inline-flex items-center gap-2">
                      <Calendar className="w-4 h-4"/>
                                            {project.date
                                                ? new Date(project.date).toLocaleDateString()
                                                : project.date_text}
                    </span>
                                    )}
                                    {project.location && (
                                        <span className="inline-flex items-center gap-2">
                      <MapPin className="w-4 h-4"/>
                                            {project.location}
                    </span>
                                    )}
                                </div>
                            </div>
                            {project.excerpt &&
                                <CardDescription className="text-base">{project.excerpt}</CardDescription>}
                        </CardHeader>

                        <CardContent className="space-y-8">
                            {(project.tags?.length ?? 0) > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {(project.tags as any[]).map((tag: any, i: number) => (
                                        <Badge key={(tag.slug || tag.name || i)}>{tag.name || String(tag)}</Badge>
                                    ))}
                                </div>
                            )}

                            {project.content_html ? (
                                <div
                                    className="prose max-w-none dark:prose-invert"
                                    dangerouslySetInnerHTML={{__html: project.content_html}}
                                />
                            ) : project.content_md ? (
                                <pre className="whitespace-pre-wrap text-sm">{project.content_md}</pre>
                            ) : null}

                            {(project.gallery?.length ?? 0) > 0 && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {project.gallery!.map((g: any, i: number) => (
                                        <div key={i} className="aspect-video rounded-xl overflow-hidden bg-muted"
                                             title={g.alt || ""}/>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </section>
            <Footer/>
        </div>
    );
};
export default ProjectDetail;