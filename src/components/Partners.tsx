// src/components/Partners.tsx
import {usePartners} from "@/api/hooks";
import {useLang} from "@/api/useLang";
import {asArray} from "@/api/asArray";
import {useLanguage} from "@/contexts/LanguageContext";

type PartnerItem = {
    name: string;
    initials: string;
    url?: string;
};

const FALLBACK_PARTNERS: PartnerItem[] = [
    {name: "MikroTik", initials: "MT", url: "https://mikrotik.com"},
    {name: "SNR", initials: "SNR", url: "https://nag.ru"},
    {name: "Cisco", initials: "CS", url: "https://cisco.com"},
    {name: "Ubiquiti", initials: "UB", url: "https://ui.com"},
    {name: "Asterisk", initials: "AS", url: "https://asterisk.org"},
    {name: "Zabbix", initials: "ZB", url: "https://zabbix.com"},
    {name: "Graylog", initials: "GL", url: "https://graylog.org"},
    {name: "FreeRADIUS", initials: "FR", url: "https://freeradius.org"},
];

const SHOW_CAROUSEL_COUNT = 8; // если партнёров больше — включаем автокарусель

function initialsFromName(name?: string) {
    if (!name) return "N";
    const parts = name.trim().split(/\s+/);
    const a = (parts[0] || "").charAt(0);
    const b = (parts[1] || "").charAt(0);
    return (a + b || a || "N").toUpperCase();
}

const Partners = () => {
    const lang = useLang();
    const {data, isLoading, error} = usePartners(lang);
    const {t} = useLanguage();

    // Нормализуем ответ API и подстраховываемся статикой
    const apiPartners: PartnerItem[] = asArray<any>(data).map((p: any) => ({
        name: p?.name ?? "",
        initials: p?.initials || initialsFromName(p?.name),
        url: p?.url || p?.website || p?.link,
    })).filter(p => p.name);

    const partners = apiPartners.length ? apiPartners : FALLBACK_PARTNERS;

    // Если элементов мало — показываем статичную сетку, иначе — автокарусель
    const useCarousel = partners.length > SHOW_CAROUSEL_COUNT;

    return (
        <section className="py-24">
            {/* keyframes для плавной бесконечной прокрутки карусели */}
            {useCarousel && (
                <style>{`
          @keyframes partners-scroll {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
            )}

            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        {t.partners.title.split(' ')[0]} <span
                        className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">{t.partners.title.split(' ')[1]}</span>
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        {t.partners.subtitle}
                    </p>

                    {/* Подписи о состоянии загрузки — без визуальных анимаций появления */}
                    {isLoading && <p className="mt-3 text-sm text-muted-foreground">Загрузка партнёров…</p>}
                    {error && <p className="mt-3 text-sm text-red-500">Не удалось получить данные — показан базовый
                        список.</p>}
                </div>

                {!useCarousel ? (
                    // СТАТИЧНАЯ СЕТКА (без эффектов появления)
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 items-center">
                        {partners.map((partner, index) => {
                            const content = (
                                <div className="text-center">
                                    <div
                                        className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                        {partner.initials}
                                    </div>
                                    <div className="text-xs text-muted-foreground mt-1">
                                        {partner.name}
                                    </div>
                                </div>
                            );
                            return partner.url ? (
                                <a
                                    key={(partner.name || "p") + index}
                                    href={partner.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full h-24 rounded-2xl bg-card border border-border flex items-center justify-center hover:shadow-glow hover:border-primary/50 hover:scale-105 transition-smooth"
                                >
                                    {content}
                                </a>
                            ) : (
                                <div
                                    key={(partner.name || "p") + index}
                                    className="w-full h-24 rounded-2xl bg-card border border-border flex items-center justify-center"
                                >
                                    {content}
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    // АВТОКАРУСЕЛЬ (бесконечная прокрутка), без fade-in
                    <div className="relative overflow-hidden">
                        {/* «шторки» по краям для красивого исчезновения */}
                        <div
                            className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10"/>
                        <div
                            className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10"/>

                        {/* Трек с дублированными элементами (x2) для бесшовной прокрутки */}
                        <div
                            className="flex gap-8"
                            style={{willChange: "transform"}}
                        >
                            <div
                                className="flex gap-8"
                                style={{
                                    animation: "partners-scroll 30s linear infinite",
                                    width: "max-content",
                                }}
                            >
                                {[...partners, ...partners].map((partner, index) => {
                                    const content = (
                                        <div className="text-center">
                                            <div
                                                className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                                                {partner.initials}
                                            </div>
                                            <div className="text-xs text-muted-foreground mt-1">
                                                {partner.name}
                                            </div>
                                        </div>
                                    );
                                    return partner.url ? (
                                        <a
                                            key={(partner.name || "p") + index}
                                            href={partner.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-shrink-0 w-40 h-24 rounded-2xl bg-card border border-border flex items-center justify-center hover:shadow-glow hover:border-primary/50 hover:scale-105 transition-smooth"
                                            title={partner.name}
                                        >
                                            {content}
                                        </a>
                                    ) : (
                                        <div
                                            key={(partner.name || "p") + index}
                                            className="flex-shrink-0 w-40 h-24 rounded-2xl bg-card border border-border flex items-center justify-center"
                                            title={partner.name}
                                        >
                                            {content}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Partners;
