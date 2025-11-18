import {useQuery} from "@tanstack/react-query";
import {apiGet, apiPost, Language} from "./client";
import type {
    CompanyProfile,
    Partner,
    Testimonial,
    Service,
    Project,
    ProjectDetail,
    Article,
    ArticleDetail,
    TeamMember,
    HomePayload,
} from "./types";

export const keys = {
    profile: (lang: Language) => ["profile", lang] as const,
    partners: (lang: Language) => ["partners", lang] as const,
    testimonials: (lang: Language) => ["testimonials", lang] as const,
    services: (lang: Language, params?: Record<string, any>) => ["services", lang, params] as const,
    projects: (lang: Language, params?: Record<string, any>) => ["projects", lang, params] as const,

    // ключи детальных теперь по ID
    project: (lang: Language, id: string | number) => ["project", lang, String(id)] as const,
    articles: (lang: Language, params?: Record<string, any>) => ["articles", lang, params] as const,
    article: (lang: Language, slug: string) => ["article", lang, slug] as const,

    team: (lang: Language) => ["team", lang] as const,
    home: (lang: Language) => ["home", lang] as const,
};

export function useProfile(lang: Language) {
    return useQuery({
        queryKey: keys.profile(lang),
        queryFn: () => apiGet<CompanyProfile>("site/profile", {lang}),
    });
}

export function usePartners(lang: Language) {
    return useQuery({
        queryKey: keys.partners(lang),
        queryFn: () => apiGet<Partner[]>("partners", {lang}),
    });
}

export function useTestimonials(lang: Language) {
    return useQuery({
        queryKey: keys.testimonials(lang),
        queryFn: () => apiGet<Testimonial[]>("testimonials", {lang}),
    });
}

export function useServices(lang: Language, params?: Record<string, any>) {
    return useQuery({
        queryKey: keys.services(lang, params),
        queryFn: () => apiGet<Service[]>("services", {lang, query: params}),
    });
}

export function useProjects(lang: Language, params?: Record<string, any>) {
    return useQuery({
        queryKey: keys.projects(lang, params),
        queryFn: () => apiGet<Project[]>("projects", {lang, query: params}),
    });
}

// ВАЖНО: деталь — по ID
export function useProject(lang: Language, id: string | number) {
    return useQuery({
        queryKey: keys.project(lang, id),
        queryFn: () => apiGet<ProjectDetail>(`projects/${id}`, {lang}),
        enabled: !!id,
    });
}

// список новостей
export function useArticles(lang: Language, params?: Record<string, any>) {
    return useQuery({
        queryKey: keys.articles(lang, params),
        queryFn: () => apiGet<Article[]>("articles", {lang, query: params}),
        staleTime: 60_000,
    });
}

// детальная новость
export function useArticle(lang: Language, slug: string) {
    const safe = typeof slug === "string" ? slug : "";
    return useQuery({
        queryKey: keys.article(lang, safe),
        queryFn: () => apiGet<ArticleDetail>(`articles/${encodeURIComponent(safe)}`, {lang}),
        enabled: !!safe && safe !== "undefined" && safe !== "null",
        retry: 0,
    });
}

export function useTeam(lang: Language) {
    return useQuery({
        queryKey: keys.team(lang),
        queryFn: () => apiGet<TeamMember[]>("team", {lang}),
    });
}

export function useHome(lang: Language) {
    return useQuery({
        queryKey: keys.home(lang),
        queryFn: () => apiGet<HomePayload>("home", {lang}),
    });
}

// Contact form
export async function postContact(payload: {
    name: string;
    email?: string;
    phone?: string;
    message: string;
    consent?: boolean;
    source_path?: string;
}) {
    return apiPost<{ ok: boolean }>("contact", payload);
}
