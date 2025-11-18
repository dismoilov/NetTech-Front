import {Card, CardContent} from "@/components/ui/card";
import {Star, Quote} from "lucide-react";

import {useTestimonials} from "@/api/hooks";
import {useLang} from "@/api/useLang";
import {asArray} from "@/api/asArray";
import { useLanguage } from "@/contexts/LanguageContext";

const gradients = [
    "from-blue-500 to-cyan-500",
    "from-purple-500 to-pink-500",
    "from-green-500 to-teal-500",
    "from-orange-500 to-red-500",
];

const staticTestimonials = [
    {
        name: "Владимир Козлов",
        role: "IT-директор, TechCorp",
        text:
            "NetTech полностью модернизировали нашу сетевую инфраструктуру. Профессиональная команда, качественная работа!",
        rating: 5,
        initials: "ВК",
        color: "from-blue-500 to-cyan-500",
    },
    {
        name: "Елена Сидорова",
        role: "Генеральный директор, BizGroup",
        text:
            "Отличная система видеонаблюдения и СКУД. Всё работает стабильно, техподдержка на высоте.",
        rating: 5,
        initials: "ЕС",
        color: "from-purple-500 to-pink-500",
    },
    {
        name: "Игорь Новиков",
        role: "Руководитель отдела, StartupHub",
        text:
            "Быстро внедрили IP-телефонию для нашего колл-центра. Результат превзошёл ожидания!",
        rating: 5,
        initials: "ИН",
        color: "from-green-500 to-teal-500",
    },
];

function initialsFromName(name?: string) {
    if (!name) return "N";
    const parts = name.trim().split(/\s+/);
    const a = (parts[0] || "").charAt(0);
    const b = (parts[1] || "").charAt(0);
    return (a + b || a || "N").toUpperCase();
}

const Testimonials = () => {
  const { t } = useLanguage();
    const lang = useLang();
    const {data, isLoading, error} = useTestimonials(lang);

    const apiTestimonials = asArray<any>(data).map((t: any, i: number) => ({
        name: t?.name ?? "",
        role: t?.role ?? t?.position ?? "",
        text: t?.text ?? t?.message ?? t?.content ?? "",
        rating: Math.max(1, Math.min(5, Number(t?.rating ?? 5))),
        initials: t?.initials || initialsFromName(t?.name),
        color: t?.color || gradients[i % gradients.length],
    }));

    const testimonials = apiTestimonials.length ? apiTestimonials : staticTestimonials;

    return (
        <section className="py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 animate-fade-in-up">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        {t.testimonials.title.split(' ')[0]} <span
                        className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{t.testimonials.title.split(' ')[1]}</span>
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        {t.testimonials.subtitle}
                    </p>
                    {isLoading && <p className="mt-3 text-sm text-muted-foreground">Загрузка отзывов…</p>}
                    {error && <p className="mt-3 text-sm text-red-500">Не удалось получить данные — показан базовый
                        набор.</p>}
                </div>

                {/* Исходная верстка: 3 колонки, крупная кавычка, fill-primary звёзды, градиентный круг с инициалами */}
                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial: any, index: number) => (
                        <Card
                            key={(testimonial?.name || "t") + index}
                            className="group hover:shadow-elegant transition-smooth border-border/50 bg-card/50 backdrop-blur-sm animate-fade-in-up relative overflow-hidden"
                            style={{animationDelay: `${index * 0.1}s`, opacity: 0}}
                        >
                            <CardContent className="p-8">
                                <Quote className="w-12 h-12 text-primary/20 mb-4"/>

                                <div className="flex mb-4">
                                    {Array.from({length: testimonial.rating || 5}).map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-primary text-primary"/>
                                    ))}
                                </div>

                                <p className="text-muted-foreground mb-6 leading-relaxed">
                                    “{testimonial.text}”
                                </p>

                                <div className="flex items-center gap-4">
                                    <div
                                        className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold shadow-glow`}
                                    >
                                        {testimonial.initials || initialsFromName(testimonial.name)}
                                    </div>
                                    <div>
                                        <p className="font-semibold">{testimonial.name}</p>
                                        {testimonial.role && (
                                            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                        )}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;