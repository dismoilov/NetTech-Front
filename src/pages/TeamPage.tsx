// src/pages/TeamPage.tsx
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {Card, CardContent} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Linkedin, Mail} from "lucide-react";
import {useTeam} from "@/api/hooks";
import {useLang} from "@/api/useLang";
import {asArray} from "@/api/asArray";
import {useLanguage} from "@/contexts/LanguageContext";

const gradients = [
    "from-blue-500 to-purple-500",
    "from-purple-500 to-pink-500",
    "from-cyan-500 to-blue-500",
    "from-green-500 to-teal-500",
    "from-orange-500 to-red-500",
    "from-indigo-500 to-purple-500",
    "from-pink-500 to-rose-500",
];

function getInitials(name?: string) {
    if (!name) return "N";
    const parts = name.trim().split(/\s+/);
    const first = parts[0]?.[0] || "";
    const second = parts[1]?.[0] || "";
    return (first + second).toUpperCase();
}

const TeamPage = () => {
    const {t} = useLanguage();
    const lang = useLang();
    const {data, isLoading, error} = useTeam(lang);
    const team = asArray<any>(data);

    return (
        <div className="min-h-screen">
            <Navbar/>

            <section className="pt-32 pb-16 bg-gradient-hero">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            {t.team.title.split(' ')[0]} <span
                            className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{t.team.title.split(' ')[1]} </span>
                        </h1>
                        <p className="text-xl text-muted-foreground">
                            {t.team.subtitle}
                        </p>
                        {isLoading && <p className="mt-3 text-sm text-muted-foreground">Загрузка команды…</p>}
                        {error && <p className="mt-3 text-sm text-red-500">Ошибка загрузки данных.</p>}
                    </div>
                </div>
            </section>

            <section className="py-24">
                <div className="container mx-auto px-4">
                    {(!isLoading && !error && team.length === 0) && (
                        <p className="text-center text-muted-foreground mb-8">Пока нет участников команды.</p>
                    )}

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {team.map((member: any, index: number) => {
                            const name = member?.name ?? "";
                            const role = member?.role ?? member?.position ?? "";
                            const bio = member?.bio ?? member?.about ?? member?.description ?? "";
                            const initials = member?.initials || getInitials(name);
                            const color = member?.color || gradients[index % gradients.length];
                            const linkedin = member?.linkedin || member?.links?.linkedin || "";
                            const email = member?.email || member?.mail || "";

                            return (
                                <Card
                                    key={(name || "member") + index}
                                    className="group hover:shadow-elegant transition-smooth border-border/50 bg-card/50 backdrop-blur-sm animate-fade-in-up overflow-hidden"
                                    style={{animationDelay: `${index * 0.1}s`, opacity: 0}}
                                >
                                    <CardContent className="p-8 text-center">
                                        <div
                                            className={`w-32 h-32 rounded-full bg-gradient-to-br ${color} mx-auto mb-6 flex items-center justify-center text-white text-3xl font-bold shadow-glow group-hover:scale-110 transition-smooth`}
                                        >
                                            {initials}
                                        </div>
                                        <h3 className="text-2xl font-bold mb-2">{name}</h3>
                                        {role && <p className="text-primary font-medium mb-3">{role}</p>}
                                        {bio && <p className="text-muted-foreground mb-6">{bio}</p>}

                                        <div className="flex gap-2 justify-center">
                                            {linkedin && (
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    asChild
                                                    className="hover:bg-primary hover:text-white transition-smooth"
                                                >
                                                    <a href={linkedin} target="_blank" rel="noopener noreferrer"
                                                       aria-label="LinkedIn">
                                                        <Linkedin className="w-5 h-5"/>
                                                    </a>
                                                </Button>
                                            )}
                                            {email && (
                                                <Button
                                                    size="icon"
                                                    variant="ghost"
                                                    asChild
                                                    className="hover:bg-primary hover:text-white transition-smooth"
                                                >
                                                    <a href={`mailto:${email}`} aria-label="Email">
                                                        <Mail className="w-5 h-5"/>
                                                    </a>
                                                </Button>
                                            )}
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            </section>

            <Footer/>
        </div>
    );
};

export default TeamPage;
