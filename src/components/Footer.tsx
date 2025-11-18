import {useProfile} from "@/api/hooks";
import {useLang} from "@/api/useLang";
import {Link} from "react-router-dom";
import {Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin} from "lucide-react";
import {Button} from "@/components/ui/button";
import {useLanguage} from "@/contexts/LanguageContext";
import logo from "@/assets/nettech-logo.png";

const Footer = () => {
    const {t} = useLanguage();
    const lang = useLang();
    const {data: profile} = useProfile(lang);
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        company: [
            {name: t.nav.about, path: "/about"},
            {name: t.nav.team, path: "/about#team"},
        ],
        services: [
            {name: t.services.items[0].title, path: "/services/network"},
            {name: t.services.items[1].title, path: "/services/security"},
            {name: t.services.items[2].title, path: "/services/cctv"},
        ],
        resources: [
            {name: t.nav.projects, path: "/projects"},
            {name: t.nav.news, path: "/news"},
            {name: t.nav.contact, path: "/contact"},
        ],
    };

    const socialLinks = [
        {icon: Facebook, href: "#", label: "Facebook"},
        {icon: Twitter, href: "#", label: "Twitter"},
        {icon: Linkedin, href: "#", label: "LinkedIn"},
        {icon: Instagram, href: "#", label: "Instagram"},
    ];

    return (
        <footer className="bg-card border-t border-border">
            <div className="container mx-auto px-4 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <img src={logo} alt="NetTech"
                                 className="w-10 h-10 rounded-xl shadow-glow"/>
                            <span
                                className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                NetTech
              </span>
                        </Link>
                        <p className="text-muted-foreground mb-6 max-w-sm">
                            {t.footer.title}
                        </p>
                        <div className="flex gap-2">
                            {socialLinks.map((social, index) => (
                                <Button
                                    key={index}
                                    size="icon"
                                    variant="ghost"
                                    className="hover:bg-primary hover:text-white transition-smooth"
                                    asChild
                                >
                                    <a href={social.href} aria-label={social.label} target="_blank"
                                       rel="noopener noreferrer">
                                        <social.icon className="w-5 h-5"/>
                                    </a>
                                </Button>
                            ))}
                        </div>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="font-semibold mb-4">{t.footer.company}</h3>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        to={link.path}
                                        className="text-muted-foreground hover:text-primary transition-smooth"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="font-semibold mb-4">{t.footer.services}</h3>
                        <ul className="space-y-3">
                            {footerLinks.services.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        to={link.path}
                                        className="text-muted-foreground hover:text-primary transition-smooth"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="font-semibold mb-4">{t.footer.resources}</h3>
                        <ul className="space-y-3">
                            {footerLinks.resources.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        to={link.path}
                                        className="text-muted-foreground hover:text-primary transition-smooth"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="grid md:grid-cols-3 gap-6 py-8 border-t border-border">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Phone className="w-5 h-5 text-primary"/>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">{t.contact.phone}</p>
                            <p className="font-medium">+998 (97) 360-70-73</p>
                            <p className="font-medium">+998 (94) 112-94-95</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Mail className="w-5 h-5 text-primary"/>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Email</p>
                            <p className="font-medium">info@nettech.uz</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <MapPin className="w-5 h-5 text-primary"/>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">{t.contact.address}</p>
                            <p className="font-medium">{t.contact.f_address}</p>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
                    <p>&copy; {currentYear} NetTech. {t.footer.rights}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;