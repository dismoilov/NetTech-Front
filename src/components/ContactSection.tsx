import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Input} from "@/components/ui/input";
import {Textarea} from "@/components/ui/textarea";
import {Button} from "@/components/ui/button";
import {Checkbox} from "@/components/ui/checkbox";
import {Label} from "@/components/ui/label";
import {MapPin, Phone, Mail, Clock, Send} from "lucide-react";
import {useState} from "react";
import {useToast} from "@/hooks/use-toast";
import {useLanguage} from "@/contexts/LanguageContext";

const YANDEX = {lat: 41.549649, lon: 60.605990}; // Urgench coords

const YandexMap = () => (
    <div className="relative w-full h-64">
        <iframe
            title="NetTech office map"
            src={`https://yandex.ru/map-widget/v1/?ll=${YANDEX.lon}%2C${YANDEX.lat}&z=16&pt=${YANDEX.lon},${YANDEX.lat},pm2rdl`}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
        />
        <a
            href={`https://yandex.ru/maps/?ll=${YANDEX.lon}%2C${YANDEX.lat}&z=16&pt=${YANDEX.lon},${YANDEX.lat},pm2rdl`}
            target="_blank"
            rel="noreferrer"
            className="absolute bottom-2 right-2 text-xs px-2 py-1 bg-background/80 backdrop-blur rounded-md border hover:underline"
        >
            Open in Yandex Maps
        </a>
    </div>
);

const ContactSection = () => {
    const {t} = useLanguage();
    const {toast} = useToast();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
        consent: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.consent) {
            toast({
                title: t.news.error,
                description: t.contact.needConsent,
                variant: "destructive",
            });
            return;
        }

        toast({
            title: t.contact.sent,                // ✔ «Сообщение отправлено!» / «Message sent!»
            description: t.contact.sent_desc,     // ✔ «Мы свяжемся…»
        });

        setFormData({name: "", email: "", phone: "", message: "", consent: false});
    };

    const contactInfo = [
        {icon: MapPin, title: t.contact.address, content: t.contact.f_address},
        {icon: Phone, title: t.contact.phone, content: "+998 (97) 360-70-73, +998 (94) 112-94-95"},
        {icon: Mail, title: t.contact.email, content: "info@nettech.uz"},
        {icon: Clock, title: t.contact.hours, content: t.contact.workHours}, // ✔ локализовано
    ];

    // аккуратный заголовок с градиентом: первая часть + остальное
    const [firstWord, ...restWords] = t.contact.title.split(" ");
    const titleTail = restWords.join(" ");

    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16 animate-fade-in-up">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        {firstWord}{" "}
                        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {titleTail}
            </span>
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        {t.contact.subtitle}
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Левая колонка: контакты + карта */}
                    <div className="space-y-6 animate-fade-in-up">
                        {contactInfo.map((info, index) => (
                            <Card key={index}
                                  className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-elegant transition-smooth">
                                <CardContent className="p-6 flex items-center gap-4">
                                    <div
                                        className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow flex-shrink-0">
                                        <info.icon className="w-6 h-6 text-black"/>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold mb-1">{info.title}</h3>
                                        <p className="text-muted-foreground">{info.content}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}

                        {/* Яндекс-карта */}
                        <Card className="border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden">
                            <CardContent className="p-0">
                                <YandexMap/>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Правая колонка: форма */}
                    <Card
                        className="border-border/50 bg-card/50 backdrop-blur-sm shadow-elegant animate-fade-in-up [animation-delay:0.2s] opacity-0">
                        <CardHeader>
                            <CardTitle className="text-2xl">{t.contact.formTitle}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <Label htmlFor="name">{t.contact.name} *</Label>
                                    <Input id="name" placeholder={t.contact.name} value={formData.name}
                                           onChange={(e) => setFormData({...formData, name: e.target.value})} required
                                           className="mt-1"/>
                                </div>

                                <div>
                                    <Label htmlFor="email">{t.contact.email}</Label>
                                    <Input id="email" type="email" placeholder="your@email.com" value={formData.email}
                                           onChange={(e) => setFormData({...formData, email: e.target.value})}
                                           className="mt-1"/>
                                </div>

                                <div>
                                    <Label htmlFor="phone">{t.contact.phone} *</Label>
                                    <Input id="phone" type="tel" placeholder="+998 (90) 123-45-67"
                                           value={formData.phone} required
                                           onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                           className="mt-1"/>
                                </div>

                                <div>
                                    <Label htmlFor="message">{t.contact.message} *</Label>
                                    <Textarea id="message" placeholder={t.contact.text_placeholder}
                                              value={formData.message} required
                                              onChange={(e) => setFormData({...formData, message: e.target.value})}
                                              className="mt-1 min-h-32"/>
                                </div>

                                <div className="flex items-start gap-2">
                                    <Checkbox id="consent" checked={formData.consent}
                                              onCheckedChange={(checked) => setFormData({
                                                  ...formData,
                                                  consent: checked as boolean
                                              })}/>
                                    <Label htmlFor="consent" className="text-sm text-muted-foreground cursor-pointer">
                                        {t.contact.consent}
                                    </Label>
                                </div>

                                <Button type="submit"
                                        className="w-full bg-gradient-primary text-black shadow-glow hover:opacity-90 transition-smooth group"
                                        size="lg">
                                    <span className="group-hover:text-white transition-smooth">{t.contact.send}</span>
                                    <Send className="ml-2 w-5 h-5 group-hover:text-white transition-smooth"/>
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
