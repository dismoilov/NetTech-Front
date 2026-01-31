// src/components/Partners.tsx
import { usePartners } from "@/api/hooks";
import { useLang } from "@/api/useLang";
import { asArray } from "@/api/asArray";
import { useLanguage } from "@/contexts/LanguageContext";
import type { ImageObj } from "@/api/types";

type PartnerItem = {
    name: string;
    initials: string;
    url?: string;
    logo?: ImageObj;
};

const FALLBACK_PARTNERS: PartnerItem[] = [
    { name: "MikroTik", initials: "MT", url: "https://mikrotik.com" },
    { name: "SNR", initials: "SNR", url: "https://nag.ru" },
    { name: "Cisco", initials: "CS", url: "https://cisco.com" },
    { name: "Ubiquiti", initials: "UB", url: "https://ui.com" },
    { name: "Asterisk", initials: "AS", url: "https://asterisk.org" },
    { name: "Zabbix", initials: "ZB", url: "https://zabbix.com" },
    { name: "Graylog", initials: "GL", url: "https://graylog.org" },
    { name: "FreeRADIUS", initials: "FR", url: "https://freeradius.org" },
];

const SHOW_CAROUSEL_COUNT = 8; // если партнёров больше — включаем автокарусель

// Фиксированные размеры для единообразного вида
const CARD_WIDTH = 180; // px
const CARD_HEIGHT = 150; // px
const LOGO_SIZE = 100; // px

function initialsFromName(name?: string) {
    if (!name) return "N";
    const parts = name.trim().split(/\s+/);
    const a = (parts[0] || "").charAt(0);
    const b = (parts[1] || "").charAt(0);
    return (a + b || a || "N").toUpperCase();
}

// Компонент содержимого карточки партнёра
const PartnerCardContent = ({ partner }: { partner: PartnerItem }) => {
    const hasLogo = partner.logo && partner.logo.url;

    return (
        <div className="flex flex-col items-center justify-center h-full gap-2">
            {hasLogo ? (
                <>
                    <div
                        className="flex items-center justify-center"
                        style={{ width: LOGO_SIZE, height: LOGO_SIZE }}
                    >
                        <img
                            src={partner.logo!.url}
                            alt={partner.name}
                            className="max-w-full max-h-full object-contain"
                            loading="lazy"
                        />
                    </div>
                    <div className="text-xs text-muted-foreground text-center truncate w-full px-2">
                        {partner.name}
                    </div>
                </>
            ) : (
                <>
                    <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                        {partner.initials}
                    </div>
                    <div className="text-xs text-muted-foreground text-center truncate w-full px-2">
                        {partner.name}
                    </div>
                </>
            )}
        </div>
    );
};

const Partners = () => {
    const lang = useLang();
    const { data, isLoading, error } = usePartners(lang);
    const { t } = useLanguage();

    // Нормализуем ответ API и подстраховываемся статикой
    const apiPartners: PartnerItem[] = asArray<any>(data).map((p: any) => ({
        name: p?.name ?? "",
        initials: p?.initials || initialsFromName(p?.name),
        url: p?.url || p?.website || p?.link,
        logo: p?.logo || null,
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
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
                        {partners.map((partner, index) => {
                            const cardStyle = {
                                width: '100%',
                                height: `${CARD_HEIGHT}px`,
                            };
                            return partner.url ? (
                                <a
                                    key={(partner.name || "p") + index}
                                    href={partner.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-2xl bg-card border border-border flex items-center justify-center hover:shadow-glow hover:border-primary/50 hover:scale-105 transition-smooth"
                                    style={cardStyle}
                                    title={partner.name}
                                >
                                    <PartnerCardContent partner={partner} />
                                </a>
                            ) : (
                                <div
                                    key={(partner.name || "p") + index}
                                    className="rounded-2xl bg-card border border-border flex items-center justify-center"
                                    style={cardStyle}
                                    title={partner.name}
                                >
                                    <PartnerCardContent partner={partner} />
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    // АВТОКАРУСЕЛЬ (бесконечная прокрутка), без fade-in
                    <div className="relative overflow-hidden py-4">
                        {/* «шторки» по краям для красивого исчезновения */}
                        <div
                            className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
                        <div
                            className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />

                        {/* Трек с дублированными элементами (x2) для бесшовной прокрутки */}
                        <div
                            className="flex gap-6 group"
                            style={{ willChange: "transform" }}
                        >
                            <div
                                className="flex gap-6"
                                style={{
                                    animation: "partners-scroll 30s linear infinite",
                                    width: "max-content",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.animationPlayState = 'paused';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.animationPlayState = 'running';
                                }}
                            >
                                {[...partners, ...partners].map((partner, index) => {
                                    const cardStyle = {
                                        width: `${CARD_WIDTH}px`,
                                        height: `${CARD_HEIGHT}px`,
                                        flexShrink: 0,
                                    };
                                    return partner.url ? (
                                        <a
                                            key={(partner.name || "p") + index}
                                            href={partner.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="rounded-2xl bg-card border border-border flex items-center justify-center hover:shadow-glow hover:border-primary/50 hover:scale-105 transition-smooth"
                                            style={cardStyle}
                                            title={partner.name}
                                        >
                                            <PartnerCardContent partner={partner} />
                                        </a>
                                    ) : (
                                        <div
                                            key={(partner.name || "p") + index}
                                            className="rounded-2xl bg-card border border-border flex items-center justify-center"
                                            style={cardStyle}
                                            title={partner.name}
                                        >
                                            <PartnerCardContent partner={partner} />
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
