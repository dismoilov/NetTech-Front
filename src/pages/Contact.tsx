import {postContact} from "@/api/hooks";
import {useLang} from "@/api/useLang";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import {useLanguage} from "@/contexts/LanguageContext";

const Contact = () => {
    const {t} = useLanguage();

    const lang = useLang();

    async function submitForm(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const payload = {
            name: String(fd.get('name') || ''),
            email: String(fd.get('email') || ''),
            phone: String(fd.get('phone') || ''),
            message: String(fd.get('message') || ''),
            consent: !!fd.get('consent')
        };
        await postContact(payload);
        alert(t.contact.sent);
        e.currentTarget.reset();
    }

    return (
        <div className="min-h-screen">
            <Navbar/>
            <ContactSection/>
            <Footer/>
        </div>
    );
};

export default Contact;
