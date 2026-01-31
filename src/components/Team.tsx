import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

import { useTeam } from "@/api/hooks";
import { useLang } from "@/api/useLang";
import { asArray } from "@/api/asArray";
import { useLanguage } from "@/contexts/LanguageContext";

const gradients = [
    "from-blue-500 to-purple-500",
    "from-purple-500 to-pink-500",
    "from-cyan-500 to-blue-500",
    "from-green-500 to-teal-500",
    "from-orange-500 to-red-500",
];

const staticTeam = [
    {
        name: "Александр Петров",
        role: "CEO & Основатель",
        bio: "15+ лет опыта в сетевой инфраструктуре",
        initials: "АП",
        color: "from-blue-500 to-purple-500",
    },
    {
        name: "Мария Иванова",
        role: "CTO",
        bio: "Эксперт по кибербезопасности",
        initials: "МИ",
        color: "from-purple-500 to-pink-500",
    },
    {
        name: "Дмитрий Смирнов",
        role: "Lead Developer",
        bio: "Full-stack разработка и DevOps",
        initials: "ДС",
        color: "from-cyan-500 to-blue-500",
    },
];

function initialsFromName(name?: string) {
    if (!name) return "N";
    const parts = name.trim().split(/\s+/);
    const a = (parts[0] || "").charAt(0);
    const b = (parts[1] || "").charAt(0);
    return (a + b || a || "N").toUpperCase();
}

const Team = () => {
    const { t } = useLanguage();
    const lang = useLang();
    const { data, isLoading, error } = useTeam(lang);

    // Приводим ответ API к исходному формату компонентов
    const apiTeam = asArray<any>(data).map((m: any, i: number) => ({
        name: m?.name ?? "",
        role: m?.role ?? "",
        bio: m?.bio || m?.about || "",
        initials: m?.initials || initialsFromName(m?.name),
        color: gradients[i % gradients.length],
        photo: m?.photo || null,
    }));

    const team = apiTeam.length ? apiTeam : staticTeam;

    return (
        <section className="py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 animate-fade-in-up">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        {t.team.title.split(' ')[0]} <span
                            className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{t.team.title.split(' ')[1]}</span>
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        {t.team.subtitle}
                    </p>
                    {isLoading && <p className="mt-3 text-sm text-muted-foreground">{t.team.loading}</p>}
                    {error && <p className="mt-3 text-sm text-red-500">{t.team.error}</p>}
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    {team.map((member: any, index: number) => {
                        const hasPhoto = member.photo && member.photo.url;

                        return (
                            <Card
                                key={(member?.name || "member") + index}
                                className="group hover:shadow-elegant transition-smooth border-border/50 bg-card/50 backdrop-blur-sm animate-fade-in-up overflow-hidden"
                                style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
                            >
                                <CardContent className="p-8 text-center">
                                    {hasPhoto ? (
                                        <div className="w-40 h-40 rounded-full mx-auto mb-6 overflow-hidden shadow-glow group-hover:scale-110 transition-smooth">
                                            <img
                                                src={member.photo.url}
                                                alt={member.name}
                                                className="w-full h-full object-cover"
                                                loading="lazy"
                                            />
                                        </div>
                                    ) : (
                                        <div
                                            className={`w-40 h-40 rounded-full bg-gradient-to-br ${member.color} mx-auto mb-6 flex items-center justify-center text-white text-4xl font-bold shadow-glow group-hover:scale-110 transition-smooth`}
                                        >
                                            {member.initials || initialsFromName(member.name)}
                                        </div>
                                    )}
                                    <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                                    <p className="text-primary font-medium mb-3">{member.role}</p>
                                    {member.bio && <p className="text-muted-foreground">{member.bio}</p>}
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                <div className="text-center">
                    <Link to="/team">
                        <Button size="lg" variant="outline" className="border-primary/20">
                            {t.team.viewAll}
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Team;