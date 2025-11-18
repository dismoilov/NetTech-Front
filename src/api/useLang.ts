import { useLanguage } from "@/contexts/LanguageContext";
export function useLang() {
  const { language } = useLanguage();
  return language;
}
