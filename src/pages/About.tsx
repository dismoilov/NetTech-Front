import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {Card, CardContent} from "@/components/ui/card";
import {Target, Award, Users, Zap} from "lucide-react";
import {useLanguage} from "@/contexts/LanguageContext";

const About = () => {
    const {t} = useLanguage();
    const values = [
        {
            icon: Target,
            title: t.about.our_mission,
            description: t.about.our_mission_description,
        },
        {
            icon: Award,
            title: t.about.quality,
            description: t.about.quality_description,
        },
        {
            icon: Users,
            title: t.about.team,
            description: t.about.team_description,
        },
        {
            icon: Zap,
            title: t.about.innovations,
            description: t.about.innovations_description,
        },
    ];

    return (
        <div className="min-h-screen">
            <Navbar/>

            {/* Hero Section */}
            <section className="pt-32 pb-16 bg-gradient-hero">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            {t.nav.about} <span
                            className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">NetTech</span>
                        </h1>
                        <p className="text-xl text-muted-foreground">
                            {t.hero.subtitle}.
                        </p>
                    </div>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="prose prose-lg max-w-none">
                            <h2 className="text-3xl font-bold mb-6">{t.about.history}</h2>
                            <p className="text-muted-foreground mb-6">
                                {t.about.description.split('\n')[0]}
                            </p>
                            <p className="text-muted-foreground mb-6">
                                {t.about.description.split('\n')[1]}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-24 bg-muted/30">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-16">
                        {t.about.values.split(' ')[0]} <span
                        className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{t.about.values.split(' ')[1]}</span>
                    </h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <Card
                                key={index}
                                className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-elegant transition-smooth animate-fade-in-up"
                                style={{animationDelay: `${index * 0.1}s`, opacity: 0}}
                            >
                                <CardContent className="p-6 text-center">
                                    <div
                                        className="w-16 h-16 rounded-2xl bg-gradient-primary mx-auto mb-4 flex items-center justify-center shadow-glow group-hover:scale-110 transition-smooth">
                                        <value.icon className="w-8 h-8 text-black"/>
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                                    <p className="text-muted-foreground">{value.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            {number: "500+", label: t.about.projects_count},
                            {number: "10+", label: t.about.experience},
                            {number: "50+", label: t.about.clients},
                            {number: "24/7", label: t.about.support},
                        ].map((stat, index) => (
                            <div
                                key={index}
                                className="text-center animate-fade-in-up"
                                style={{animationDelay: `${index * 0.1}s`, opacity: 0}}
                            >
                                <div
                                    className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                                    {stat.number}
                                </div>
                                <div className="text-muted-foreground">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer/>
        </div>
    );
};

export default About;