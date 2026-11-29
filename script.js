/* ============================================================
   Ömər Babayev — Portfolio
   Shared script: AZ/EN language switching + accessible
   contact-form validation, submitted via Web3Forms (no backend
   of your own needed — see the access_key setup note in
   contact.html).
   Loaded on every page; each block only acts on elements
   that exist on the current page.
   ============================================================ */

const translations = {
  az: {
    pageTitle: {
      index: "Ömər Babayev — Full-stack Developer & AI Integrator",
      projects: "Layihələr — Ömər Babayev",
      contact: "Əlaqə — Ömər Babayev",
      about: "Haqqımda — Ömər Babayev"
    },
    "skip": "Əsas məzmuna keç",
    "logo": "omarAI-mühəndisi",
    "nav.home": "Ana səhifə",
    "nav.projects": "Layihələr",
    "nav.contact": "Əlaqə",
    "nav.about": "Haqqımda",
    "nav.aria": "Əsas naviqasiya",
    "lang.aria": "Dil seçimi",
    "theme.aria": "Tema seçimi",
    "theme.dark.aria": "Qaranlıq tema",
    "theme.light.aria": "İşıqlı tema",

    "footer.tagline.html": "<span class=\"amber\">Vibe coding</span> ilə sürətli iterasiya — AI alətləri ilə ideyadan production-a qədər real işlək sistemlər.",
    "footer.col.nav.aria": "Səhifə naviqasiyası",
    "footer.col.nav": "Səhifə",
    "footer.col.more.aria": "Digər keçidlər",
    "footer.col.more": "Digər",
    "footer.col.social": "Əlaqə",
    "footer.links.github": "GitHub profili",
    "footer.social.github.aria": "GitHub profilinə keç (yeni pəncərədə açılır)",
    "footer.social.linkedin.aria": "LinkedIn profilinə keç (yeni pəncərədə açılır)",
    "footer.social.x.aria": "X (Twitter) profilinə keç (yeni pəncərədə açılır)",
    "footer.social.instagram.aria": "Instagram profilinə keç (yeni pəncərədə açılır)",
    "footer.social.email.aria": "Email yazmaq üçün poçt müştərisini aç",
    "footer.copyright": "© 2026 Ömər Babayev · Mingəçevir, Azərbaycan. Bütün hüquqlar qorunur.",

    "hero.role": "Vibe Coder / AI-Assisted Full-stack Developer",
    "hero.title.html": "AI ilə <span class=\"amber\">vibe coding</span> edirəm, sürətlə deploy edirəm.",
    "hero.tagline.html": "Fikri prompt-a, prompt-u işlək məhsula çevirirəm. Next.js, FastAPI və <strong>Supabase</strong> üzərində, Claude/Gemini/OpenRouter kimi AI alətlərini iş axınımın mərkəzinə qoyaraq — ideyadan production-a qədər sürətli, təkrarlanan dövrələrlə inkişaf edirəm.",
    "cta.github.aria": "Ömərin GitHub profilinə keç (yeni pəncərədə açılır)",
    "cta.github": "GitHub → github.com/etikhacker",
    "cta.linkedin.aria": "Ömərin LinkedIn profilinə keç (yeni pəncərədə açılır)",
    "cta.linkedin": "LinkedIn profili",
    "hero.projects": "Layihələrə bax",
    "hero.contact": "Mənimlə əlaqə saxla",
    "hero.visual.aria": "AI ilə inkişaf workflow-u",
    "terminal.identity": "Ömər Babayev · AI inteqratoru",
    "terminal.deployed": "uğurla deploy edildi",
    "availability": "iş üçün açığam",
    "location": "Mingəçevir · Azərbaycan",

    "about.heading": "Haqqımda",
    "about.lead": "Texnologiyanı sadəcə yazmıram — real problemlər üçün işlək sistemlərə çevirirəm.",
    "about.note": "Sürətli prototip. Təmiz interfeys. Production düşüncəsi.",
    "about.body": "IT tələbəsiyəm — Mingəçevir Dövlət Universitetində (2024–2028) təhsil alıram — və paralel olaraq freelance əsaslı vibe coder kimi çalışıram. Mingəçevir, Azərbaycanda yerləşirəm. AI alətlərini (Claude, Cursor və oxşarları) iş prosesimin əsasına qoyaraq, sürətli prompt-əsaslı iterasiyalarla universitet və şəhər səviyyəli real problemləri (cədvəl planlaşdırma, vətəndaş şikayətləri, enerji monitorinqi) həll edən platformalar qururam.",

    "aboutpage.eyebrow": "/ about me",
    "aboutpage.heading": "Haqqımda",
    "aboutpage.tagline": "Mingəçevir Dövlət Universitetinin IT tələbəsi, freelance full-stack developer və AI inteqratoru. Texnologiyanı sadəcə yazmıram — real problemlər üçün işlək sistemlərə çevirirəm.",
    "aboutpage.profile.label": "Profil",
    "aboutpage.name": "Ömər Babayev",
    "aboutpage.university": "Mingəçevir Dövlət Universiteti · IT tələbəsi (2024–2028)",
    "aboutpage.role": "Freelance Full-stack + AI Integrator",
    "aboutpage.bio": "Mingəçevirdə yaşayıram, universitetdə təhsil alıram və paralel olaraq freelance işləyirəm. AI alətlərini (Claude, Cursor, Gemini) iş prosesimin mərkəzinə qoyuram: cədvəl planlaşdırma, vətəndaş müraciətləri və enerji monitorinqi kimi universitet və şəhər səviyyəli problemlərə həll yolu verən platformalar qururam. Hər layihə sadəcə işləyən deyil — sonradan başqa inkişafçının da davam edə biləcəyi təmiz kod bazası olmalıdır.",
    "aboutpage.why.title": "Niyə AI-ə fokuslanmışam?",
    "aboutpage.why.1": "Problemləri daha ağıllı həll etməyə inanıram — texnologiya çətinliyi azaltmalı, onu artırmamalıdır.",
    "aboutpage.why.2": "AI alətləri ilə insanlara real dəyər yaratmaq mənim üçün motivasiyadır.",
    "aboutpage.why.3": "Gələcəyin məhsullarını bu gün qurmaq istəyirəm — gözləmək əvəzinə sınamaq.",
    "aboutpage.stack.title": "Skills / Stack",
    "aboutpage.stack.body": "Gündəlik istifadə etdiyim texnologiyalar — hər layihədən əvvəl seçdiyim alətlər.",
    "aboutpage.vibe.body": "Gündəlik işimi <strong>vibe coding</strong> ilə aparıram: fikri prompt-a çevirirəm, AI agentləri ilə tez iterasiya edirəm və nəticəni özüm yoxlayıram — sürətli, amma təmiz və production-ready.",
    "exp.title": "İş Təcrübəsi",
    "exp.body": "Paralel olaraq universitetdə təhsil alıram, iş təcrübəsi toplayıram və öz layihələrimi qururam.",
    "exp.remote": "Remote təcrübələr",
    "exp.skills": "Bacarıqlar:",
    "exp.1.org": "Talora · Öz işim",
    "exp.1.period": "Noy 2026 — indi",
    "exp.1.dur": "1 ay",
    "exp.1.place": "Azərbaycan · Ofisdə",
    "exp.1.note": "Süni intellekt ilə hazırlanıb",
    "exp.2.period": "Okt 2026 — indi",
    "exp.2.dur": "2 ay",
    "exp.2.place": "Bakı, Azərbaycan · Uzaqdan",
    "exp.3.period": "Noy 2026 — indi",
    "exp.3.dur": "1 ay",
    "exp.3.place": "Bakı, Azərbaycan · Uzaqdan",
    "exp.4.period": "Okt 2026 — indi",
    "exp.4.dur": "2 ay",
    "exp.4.place": "Mingəçevir, Orta Aran, Azərbaycan · Ofisdə",
    "exp.5.period": "Mar 2026 — İyn 2026",
    "exp.5.dur": "4 ay",
    "exp.5.place": "Mingəçevir, Orta Aran, Azərbaycan · Ofisdə",
    "exp.5.b1": "Kompüterlərə və IT avadanlığına texniki dəstək göstərdim",
    "exp.5.b2": "Şəbəkənin qurulmasına və nasazlıqların aradan qaldırılmasına kömək etdim",
    "exp.5.b3": "İstifadəçilərin avadanlıq və proqram problemlərini həll etməyə kömək etdim",
    "exp.5.b4": "Rəqəmsal sistemlər və məlumatla bağlı tapşırıqlara dəstək verdim",
    "exp.5.b5": "Komanda ilə birgə İT işlərinin problemsiz davam etməsini təmin etdim",
    "exp.5.skills": "Texniki Dəstək və İT Əməliyyatları",
    "exp.r1.role": "Backend AI Engineering Intern",
    "exp.r1.org": "FlyRank AI · uzaqdan, Çikaqo",
    "exp.r2.role": "Python Programming Intern",
    "exp.r2.org": "CodeAlpha · uzaqdan, Hindistan",
    "exp.r3.role": "Senior Python Data Scraping Engineer",
    "exp.r3.org": "Mindrift · uzaqdan, Amsterdam",

    "cert.heading": "Sertifikatlar",
    "cert.intro": "AI, bulud texnologiyaları və proqramlaşdırma sahəsində rəsmi sertifikatlar.",
    "cert.marquee.aria": "Sertifikat verən təşkilatlar",
    "cert.issued": "verildi",
    "cert.credential": "Kimlik ID",
    "cert.copy": "Kimliyi kopyala",
    "cert.copied": "Kopyalandı",
    "cert.skills": "Bacarıqlar",
    "cert.date.1": "Noyabr 2026",
    "cert.date.2": "Sentyabr 2026",
    "cert.date.3": "Avqust 2026",
    "cert.date.4": "Avqust 2026",
    "cert.date.5": "İyul 2026",
    "cert.date.6": "İyul 2026",
    "cert.date.7": "İyul 2026",
    "cert.date.8": "İyul 2026",
    "cert.date.9": "May 2026",
    "cert.date.10": "Mart 2026",
    "cert.date.11": "Fevral 2026",
    "cert.date.12": "Fevral 2026",
    "cert.date.13": "Fevral 2026",
    "cert.date.14": "Fevral 2026",

    "stack.heading": "Texnologiya Stack-i",
    "stack.frontend": "Frontend",
    "stack.backend": "Backend",
    "stack.ai": "AI",
    "stack.infra": "İnfrastruktur",

    "preview.heading": "Seçilmiş layihələr",
    "preview.body": "Beş seçilmiş production layihə — universitet platformalarından vətəndaş müraciətlərinə qədər.",
    "preview.cta": "Bütün layihələrə bax →",
    "stats.projects": "production layihə",
    "stats.internships": "internship təcrübəsi",
    "stats.stack": "əsas texnologiya istiqaməti",
    "stats.learning": "öyrənmə və iterasiya",
    "proj.schedule.short": "Universitetlər üçün multi-tenant cədvəl planlaşdırma platforması.",
    "proj.ekoai.short": "Telegram və AI ilə enerji monitorinqi sistemi.",
    "proj.renthome.short": "Kirayə ev elanları üçün müasir axtarış və əlaqə platforması.",
    "proj.talora.short": "Müraciətdən sertifikata qədər vahid təcrübə idarəetmə platforması.",
    "proj.cityai.short": "Vətəndaş müraciətlərini AI ilə təsnif edib izləmə platforması.",
    "project.schedule.meta": "01 / SaaS",
    "project.energy.meta": "02 / Enerji",
    "project.proptech.meta": "04 / PropTech",
    "project.talora.meta": "03 / EDU TECH",
    "project.live.concept": "canlı konsept",
    "project.ai.bot": "AI + BOT",
    "project.live": "canlı",

    "projects.heading": "Layihələr",
    "projects.tagline": "On iki production layihə — universitetlərdən təcrübə platformalarına qədər, AI API-ləri ilə gücləndirilmiş.",
    "projects.list.label": "Layihələrin siyahısı",

    "proj.schedule.desc.html": "Universitetlər üçün <strong>multi-tenant</strong> cədvəl planlaşdırma SaaS platforması. Superadmin və universitet admini üçün rol ayrımı, Row Level Security, real vaxtda konflikt aşkarlanması, CSV/PDF ixracı və Resend üzərindən email dəvət sistemi daxildir. Mingəçevir Dövlət Universitetinin Mühəndislik fakültəsi üçün hazırlanmış interaktiv cədvəl generatorundan böyüyüb. ABB Innovation inkubasiya proqramına təqdim olunub.",
    "proj.cityai.desc.html": "Şəhər infrastruktur problemlərini (yol, işıqlandırma, su, təmizlik) bildirmək və müraciətin gedişini izləmək üçün platforma. <strong>DeepSeek</strong> (və ya Gemini) görüntü modeli şəkli analiz edib kateqoriya, təsvir, təcili dərəcə və məsul qurum təklif edir. <strong>AZE-XXXXXXXX</strong> izləmə kodu, e-poçtla göndərilən kod, GPS/ünvan, əvvəl–sonra müqayisəsi və operator üçün admin paneli daxildir. Next.js 15, TypeScript və Supabase (PostgreSQL, Storage, RLS) üzərində qurulub, Vercel-də deploy olunub. ASAN AI Hub Challenge 2026 üçün hazırlanıb və ABB Innovation inkubasiya proqramına təqdim olunub.",
    "proj.codeacademy.desc.html": "Azərbaycan kinosu üçün katalog saytı — <strong>sadə HTML, CSS və JavaScript</strong> ilə yazılıb, framework və build addımı yoxdur. 48 real Azərbaycan filmi janr filtri, axtarış, hero slayder, klassiklər və onilliklər zaman xətti ilə təqdim edilir; istifadəçi siyahısı və profil isə brauzerin <code>localStorage</code>-ında saxlanılır. History API ilə səhifələrarası keçid, telefonda alt tab bar, <code>prefers-reduced-motion</code> dəstəyi və Vercel-də statik deploy + <code>vercel.json</code> SPA fallback quruluşu var.",
    "proj.ekoai.desc.html": "Telegram botu ilə inteqrasiya olunmuş <strong>AI dəstəkli enerji monitorinqi</strong> platforması. Bot Pipedream və OpenRouter üzərindən qurulub; söhbət yaddaşı və inline keyboard funksionallığı var. Frontend-də üzən dəstək düyməsi inteqrasiyası mövcuddur.",
    "proj.promptr.desc.html": "Qısa sorğuları optimallaşdırılmış AI promptlarına çevirən veb tətbiq. OpenRouter-in pulsuz modellərindən istifadə edir və bütün deployment lifecycle Vercel üzərindən idarə olunub.",
    "proj.renthome.desc.html": "Kirayə ev elanları üçün hazırlanmış platforma — son layihələrimdən biri.",
    "proj.talora.desc.html": "Azərbaycanda tələb və gənclər üçün <strong>internship lifecycle platforması</strong> — müraciətdən sertifikata qədər vahid rəqəmsal sistem. Tələb dashboard-u, tapşırıq və submission axını (mətn / link / GitHub / fayl), admin yoxlama paneli, ödəniş qəbzinin yüklənməsi və <strong>public sertifikat yoxlaması</strong> (Certificate ID ilə login-siz) daxildir. Təhlükəsizlik <strong>PostgreSQL RLS</strong> və <strong>SECURITY DEFINER</strong> funksiyaları ilə qurulub — admin hüquq frontend-ə deyil, database səviyyəsində müəyyən edilir. Next.js, Supabase və Tailwind CSS üzərində qurulub, Vercel-də deploy olunub.",
    "proj.releaseguard.desc.html": "IBM BOB hackathon layihəsi — <strong>real mənbə yoxlamaları</strong> edən release doğrulama platforması. Açıq GitHub repozitoriyasını və ya ZIP arxivini skan edir: <strong>package.json</strong> sintaksisi, məxfi açar əlamətləri, mühit dəvişəni sənədləri, test və miqrasiya faylları, riskli kod nümunələri və həmin commit üçün CI statusları. Hər nəticədə fayl yolu, mümkün olduqda sətir, izah və düzəliş tövsiyəsi verilir; kritik uğursuzluq yayımlamanı bloklayır. Next.js 16, TypeScript və Tailwind CSS 4 ilə qurulub — tam AZ/EN interfeys, ödənişli AI API açarı tələb etmir.",
    "proj.techses.desc.html": "Səs ilə işləyən IT dəstək konsolu — <strong>AssemblyAI Voice Agent</strong> Hackathon submission. Mikrofonla real vaxt səs söhbəti, canlı transkript, söylənilən troubleshooting və eskalasiya üçün strukturlaşdırılmış ticket yaradılması. API açarı Vercel serverless funksiyasında qalır, brauzerə yalnız qısamüddətli token ötürülür.",
    "proj.unpack.desc.html": "Gemini API ilə işləyən <strong>konsept izahedicisi</strong> — tələbələr üçün seçilmiş çətinlik səviyyəsində (başlanğıc/orta/qabaqcıl) izahlar. UI və prompt səviyyəsində tam AZ/EN dəstəyi, hədəf auditoriyası üçün tənzimlənən kontekst. ShadowFox AI Engineer Internship Beginner track üçün hazırlanıb.",
    "proj.atlas.desc.html": "PySide6 ilə qurulmuş <strong>Windows masaüstü AI köməkçi</strong> əsası. OpenAI, Gemini və Anthropic üçün provayder adapterləri, asinxron söhbət, push-to-talk və TTS daxildir. API açarları `keyring` vasitəsilə Windows Credential Manager-də təhlükəsiz saxlanılır, fayla və ya loga yazılmır.",
    "proj.weather.desc.html": "Open-Meteo API üzərindən React 19 + TypeScript ilə qurulmuş <strong>hava dashboard</strong>. Şəhər axtarışı və ya browser geolokasiyası ilə cari hava şəraiti, 6 saatlıq proqnoz və tam AZ/EN dəstəyi. Gizli API açarı tələb etmir — server yoxdur, brauzerdən birbaşa sorğu.",

    "proj.tags.aria.schedule": "E-Cədvəl layihəsində istifadə olunan texnologiyalar",
    "proj.tags.aria.cityai": "CityAI layihəsində istifadə olunan texnologiyalar",
    "proj.tags.aria.codeacademy": "Code Academy layihəsində istifadə olunan texnologiyalar",
    "proj.tags.aria.ekoai": "EkoAI layihəsində istifadə olunan texnologiyalar",
    "proj.tags.aria.promptr": "Promptr layihəsində istifadə olunan texnologiyalar",
    "proj.tags.aria.renthome": "RentHome layihəsində istifadə olunan texnologiyalar",
    "proj.tags.aria.talora": "Talora layihəsində istifadə olunan texnologiyalar",
    "proj.tags.aria.techses": "TechSəs layihəsində istifadə olunan texnologiyalar",
    "proj.tags.aria.releaseguard": "ReleaseGuard layihəsində istifadə olunan texnologiyalar",
    "proj.tags.aria.unpack": "Unpack layihəsində istifadə olunan texnologiyalar",
    "proj.tags.aria.atlas": "ATLAS layihəsində istifadə olunan texnologiyalar",
    "proj.tags.aria.weather": "Weather Dashboard layihəsində istifadə olunan texnologiyalar",

    "link.live": "canlı sayt →",
    "link.github": "GitHub →",
    "link.live.aria.schedule": "E-Cədvəl layihəsinin canlı saytına keç (yeni pəncərədə açılır)",
    "link.github.aria.schedule": "E-Cədvəl layihəsinin GitHub profilinə keç (yeni pəncərədə açılır)",
    "link.live.aria.cityai": "CityAI layihəsinin canlı saytına keç (yeni pəncərədə açılır)",
    "link.github.aria.cityai": "CityAI layihəsinin GitHub reposuna keç (yeni pəncərədə açılır)",
    "link.live.aria.codeacademy": "Code Academy layihəsinin canlı saytına keç (yeni pəncərədə açılır)",
    "link.github.aria.codeacademy": "Code Academy layihəsinin GitHub reposuna keç (yeni pəncərədə açılır)",
    "link.live.aria.ekoai": "EkoAI layihəsinin canlı saytına keç (yeni pəncərədə açılır)",
    "link.github.aria.ekoai": "EkoAI layihəsinin GitHub profilinə keç (yeni pəncərədə açılır)",
    "link.github.aria.promptr": "Promptr layihəsinin GitHub profilinə keç (yeni pəncərədə açılır)",
    "link.live.aria.renthome": "RentHome layihəsinin canlı saytına keç (yeni pəncərədə açılır)",
    "link.github.aria.renthome": "RentHome layihəsinin GitHub profilinə keç (yeni pəncərədə açılır)",
    "link.live.aria.talora": "Talora layihəsinin canlı saytına keç (yeni pəncərədə açılır)",
    "link.github.aria.talora": "Talora layihəsinin GitHub reposuna keç (yeni pəncərədə açılır)",
    "link.live.aria.techses": "TechSəs layihəsinin canlı saytına keç (yeni pəncərədə açılır)",
    "link.live.aria.releaseguard": "ReleaseGuard layihəsinin canlı saytına keç (yeni pəncərədə açılır)",
    "link.github.aria.techses": "TechSəs layihəsinin GitHub reposuna keç (yeni pəncərədə açılır)",
    "link.github.aria.releaseguard": "ReleaseGuard layihəsinin GitHub reposuna keç (yeni pəncərədə açılır)",
    "link.github.aria.unpack": "Unpack layihəsinin GitHub reposuna keç (yeni pəncərədə açılır)",
    "link.github.aria.atlas": "ATLAS layihəsinin GitHub reposuna keç (yeni pəncərədə açılır)",
    "link.github.aria.weather": "Weather Dashboard layihəsinin GitHub reposuna keç (yeni pəncərədə açılır)",

    "contact.banner.title": "İdeyanız var? Gəlin birlikdə quraq.",
    "contact.banner.body": "Yeni layihələr, freelance iş və texniki əməkdaşlıq üçün açığam.",
    "contact.banner.cta": "Əlaqə saxla",
    "contact.heading": "Birlikdə nəsə quraq",
    "contact.tagline": "Yeni layihələr, freelance iş və əməkdaşlıq üçün açığam. Aşağıdakı formu doldurun və ya birbaşa email yazın.",
    "contact.email.label": "Email:",
    "contact.legend": "Mesaj formu",
    "contact.name.label": "Ad Soyad",
    "contact.email.field.label": "Email",
    "contact.subject.label": "Mövzu",
    "contact.subject.hint": "Məcburi deyil",
    "contact.message.label": "Mesaj",
    "contact.submit": "Göndər",

    "validation.name": "Zəhmət olmasa adınızı daxil edin.",
    "validation.email": "Zəhmət olmasa düzgün email ünvanı daxil edin.",
    "validation.message": "Zəhmət olmasa mesajınızı yazın.",
    "status.error": "Formda xətalar var — zəhmət olmasa işarələnmiş sahələri düzəldin.",
    "status.success": "Mesajınız göndərildi — tezliklə cavab verəcəyəm.",
    "status.sending": "Göndərilir…",
    "status.network-error": "Mesaj göndərilmədi — internet bağlantınızı yoxlayıb yenidən cəhd edin."
  },

  en: {
    pageTitle: {
      index: "Omar Babayev — Full-stack Developer & AI Integrator",
      projects: "Projects — Omar Babayev",
      contact: "Contact — Omar Babayev",
      about: "About — Omar Babayev"
    },
    "skip": "Skip to main content",
    "logo": "omarAI-engineer",
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "nav.about": "About",
    "nav.aria": "Main navigation",
    "lang.aria": "Language selection",
    "theme.aria": "Theme selection",
    "theme.dark.aria": "Dark theme",
    "theme.light.aria": "Light theme",

    "footer.tagline.html": "Fast iteration with <span class=\"amber\">vibe coding</span> — using AI tools to ship real, working systems from idea to production.",
    "footer.col.nav.aria": "Page navigation",
    "footer.col.nav": "Page",
    "footer.col.more.aria": "Other links",
    "footer.col.more": "Other",
    "footer.col.social": "Connect",
    "footer.links.github": "GitHub profile",
    "footer.social.github.aria": "Go to the GitHub profile (opens in a new window)",
    "footer.social.linkedin.aria": "Go to the LinkedIn profile (opens in a new window)",
    "footer.social.x.aria": "Go to the X (Twitter) profile (opens in a new window)",
    "footer.social.instagram.aria": "Go to the Instagram profile (opens in a new window)",
    "footer.social.email.aria": "Open the email client to write a message",
    "footer.copyright": "© 2026 Omar Babayev · Mingachevir, Azerbaijan. All rights reserved.",

    "hero.role": "Vibe Coder / AI-Assisted Full-stack Developer",
    "hero.title.html": "I <span class=\"amber\">vibe code</span> with AI and ship fast.",
    "hero.tagline.html": "I turn ideas into prompts, and prompts into working products. Built on Next.js, FastAPI and <strong>Supabase</strong>, with AI tools like Claude, Gemini and OpenRouter at the center of my workflow — fast, iterative cycles from concept to production.",
    "cta.github.aria": "Go to Omar's GitHub profile (opens in a new window)",
    "cta.github": "GitHub → github.com/etikhacker",
    "cta.linkedin.aria": "Go to Omar's LinkedIn profile (opens in a new window)",
    "cta.linkedin": "LinkedIn profile",
    "hero.projects": "View projects",
    "hero.contact": "Let's work together",
    "hero.visual.aria": "AI development workflow",
    "terminal.identity": "Omar Babayev · AI Integrator",
    "terminal.deployed": "deployed successfully",
    "availability": "available for work",
    "location": "Mingachevir · Azerbaijan",

    "about.heading": "About",
    "about.lead": "I don't just write technology — I turn it into working systems for real problems.",
    "about.note": "Fast prototypes. Clean interfaces. Production thinking.",
    "about.body": "I'm an IT student at Mingachevir State University (2024–2028), and I work in parallel as a freelance vibe coder based in Mingachevir, Azerbaijan. I put AI tools (Claude, Cursor, and similar) at the center of my workflow, building real university- and city-level solutions — timetable planning, citizen complaints, energy monitoring — through fast, prompt-driven iteration.",

    "aboutpage.eyebrow": "/ about me",
    "aboutpage.heading": "About",
    "aboutpage.tagline": "IT student at Mingachevir State University, freelance full-stack developer and AI integrator. I don't just write technology — I turn it into working systems for real problems.",
    "aboutpage.profile.label": "Profile",
    "aboutpage.name": "Omar Babayev",
    "aboutpage.university": "Mingachevir State University · IT student (2024–2028)",
    "aboutpage.role": "Freelance Full-stack + AI Integrator",
    "aboutpage.bio": "I live in Mingachevir, study at university and work freelance in parallel. I put AI tools (Claude, Cursor, Gemini) at the center of my workflow: building platforms that solve university- and city-level problems — timetable planning, citizen reporting, energy monitoring. Every project should not only work, but stay clean enough for another developer to pick up later.",
    "aboutpage.why.title": "Why I focus on AI",
    "aboutpage.why.1": "I believe problems can be solved more clearly — technology should reduce complexity, not create it.",
    "aboutpage.why.2": "Using AI tools to create real value for people is what motivates me.",
    "aboutpage.why.3": "I want to build tomorrow's products today — try it rather than wait for it.",
    "aboutpage.stack.title": "Skills / Stack",
    "aboutpage.stack.body": "The technologies I work with daily — the tools I choose before every project.",
    "aboutpage.vibe.body": "I run my day-to-day work with <strong>vibe coding</strong>: I turn ideas into prompts, iterate fast with AI agents, and verify the output myself — fast, but clean and production-ready.",
    "exp.title": "Work Experience",
    "exp.body": "Studying at university while collecting work experience and building my own projects.",
    "exp.remote": "Remote internships",
    "exp.skills": "Skills:",
    "exp.1.org": "Talora · Own business",
    "exp.1.period": "Nov 2026 — Present",
    "exp.1.dur": "1 mo",
    "exp.1.place": "Azerbaijan · On-site",
    "exp.1.note": "Developed with AI",
    "exp.2.period": "Oct 2026 — Present",
    "exp.2.dur": "2 mo",
    "exp.2.place": "Baku, Azerbaijan · Remote",
    "exp.3.period": "Nov 2026 — Present",
    "exp.3.dur": "1 mo",
    "exp.3.place": "Baku, Azerbaijan · Remote",
    "exp.4.period": "Oct 2026 — Present",
    "exp.4.dur": "2 mo",
    "exp.4.place": "Mingachevir, Aran, Azerbaijan · On-site",
    "exp.5.period": "Mar 2026 — Jun 2026",
    "exp.5.dur": "4 mo",
    "exp.5.place": "Mingachevir, Aran, Azerbaijan · On-site",
    "exp.5.b1": "Provided technical support for computers and IT equipment",
    "exp.5.b2": "Assisted in basic network setup and troubleshooting",
    "exp.5.b3": "Helped users resolve hardware and software issues",
    "exp.5.b4": "Supported digital systems and data-related tasks",
    "exp.5.b5": "Collaborated with team members to ensure smooth IT operations",
    "exp.5.skills": "Technical Support & IT Operations",
    "exp.r1.role": "Backend AI Engineering Intern",
    "exp.r1.org": "FlyRank AI · remote, Chicago",
    "exp.r2.role": "Python Programming Intern",
    "exp.r2.org": "CodeAlpha · remote, India",
    "exp.r3.role": "Senior Python Data Scraping Engineer",
    "exp.r3.org": "Mindrift · remote, Amsterdam",

    "cert.heading": "Certificates",
    "cert.intro": "Official certificates across AI, cloud technologies and programming.",
    "cert.marquee.aria": "Certification providers",
    "cert.issued": "issued",
    "cert.credential": "Credential ID",
    "cert.copy": "Copy credential ID",
    "cert.copied": "Copied",
    "cert.skills": "Skills",
    "cert.date.1": "Nov 2026",
    "cert.date.2": "Sep 2026",
    "cert.date.3": "Aug 2026",
    "cert.date.4": "Aug 2026",
    "cert.date.5": "Jul 2026",
    "cert.date.6": "Jul 2026",
    "cert.date.7": "Jul 2026",
    "cert.date.8": "Jul 2026",
    "cert.date.9": "May 2026",
    "cert.date.10": "Mar 2026",
    "cert.date.11": "Feb 2026",
    "cert.date.12": "Feb 2026",
    "cert.date.13": "Feb 2026",
    "cert.date.14": "Feb 2026",

    "stack.heading": "Tech Stack",
    "stack.frontend": "Frontend",
    "stack.backend": "Backend",
    "stack.ai": "AI",
    "stack.infra": "Infrastructure",

    "preview.heading": "Selected Projects",
    "preview.body": "Five selected production projects — from university platforms to citizen reporting.",
    "preview.cta": "View all projects →",
    "stats.projects": "production projects",
    "stats.internships": "internship experiences",
    "stats.stack": "core technology areas",
    "stats.learning": "learning and iteration",
    "proj.schedule.short": "A multi-tenant timetable planning platform for universities.",
    "proj.ekoai.short": "An energy monitoring system powered by Telegram and AI.",
    "proj.renthome.short": "A modern search and contact platform for rental home listings.",
    "proj.talora.short": "An all-in-one internship management platform — from application to certificate.",
    "proj.cityai.short": "An AI-powered citizen reporting platform with live request tracking.",
    "project.schedule.meta": "01 / SaaS",
    "project.energy.meta": "02 / Energy",
    "project.proptech.meta": "04 / PropTech",
    "project.talora.meta": "03 / EDU TECH",
    "project.live.concept": "live concept",
    "project.ai.bot": "AI + BOT",
    "project.live": "live",

    "projects.heading": "Projects",
    "projects.tagline": "Twelve production projects — from universities to internship platforms, powered by AI APIs.",
    "projects.list.label": "List of projects",

    "proj.schedule.desc.html": "A <strong>multi-tenant</strong> timetable planning SaaS platform for universities. It includes separate superadmin and university admin roles, Row Level Security, real-time conflict detection, CSV/PDF export and email invitations through Resend. The project grew out of an interactive timetable generator built for the Engineering Faculty at Mingachevir State University and was submitted to the ABB Innovation incubation program.",
    "proj.cityai.desc.html": "A platform for reporting city infrastructure problems (roads, lighting, water, cleanliness) and tracking the progress of each request. A <strong>DeepSeek</strong> (or Gemini) vision model analyzes the photo and proposes a category, description, urgency level and responsible institution. Includes <strong>AZE-XXXXXXXX</strong> tracking codes, email delivery of the code, GPS/address capture, before/after comparison and an operator admin panel. Built with Next.js 15, TypeScript and Supabase (PostgreSQL, Storage, RLS), deployed on Vercel. Built for ASAN AI Hub Challenge 2026 and submitted to the ABB Innovation incubation program.",
    "proj.codeacademy.desc.html": "A catalog site for Azerbaijani cinema — written in <strong>plain HTML, CSS and JavaScript</strong>, with no framework and no build step. 48 real Azerbaijani films with genre filters, search, a hero slider, classics and decade timelines; the watchlist and profile live in the browser's <code>localStorage</code>. Client-side routing via the History API, a bottom tab bar on mobile, <code>prefers-reduced-motion</code> support and a static Vercel deploy with SPA fallback configured in <code>vercel.json</code>.",
    "proj.ekoai.desc.html": "An <strong>AI-assisted energy monitoring</strong> platform integrated with a Telegram bot. The bot is built on Pipedream and OpenRouter, with chat memory and inline keyboard functionality. The frontend includes a floating support button integration.",
    "proj.promptr.desc.html": "A web app that turns short requests into optimized AI prompts. It uses free models from OpenRouter, with the full deployment lifecycle managed on Vercel.",
    "proj.renthome.desc.html": "A platform for rental home listings — one of my latest projects.",
    "proj.talora.desc.html": "An <strong>internship lifecycle platform</strong> for students and young professionals in Azerbaijan — one digital system from application to certificate. It includes a student dashboard, a task and submission flow (text / link / GitHub / file), an admin review panel, receipt upload for certificate payments, and <strong>public certificate verification</strong> by Certificate ID without login. Security is enforced with <strong>PostgreSQL RLS</strong> and <strong>SECURITY DEFINER</strong> functions — admin rights are defined at the database level, not in the frontend. Built with Next.js, Supabase and Tailwind CSS, deployed on Vercel.",
    "proj.releaseguard.desc.html": "An IBM BOB hackathon project — a release verification platform built on <strong>real source checks</strong>. It scans public GitHub repositories or ZIP archives: <strong>package.json</strong> syntax, secret patterns, environment variable files, test and migration files, risky code constructs, and the CI status of the exact commit. Every finding includes the file path, line number where possible, an explanation and a fix recommendation; critical failures block the release. Built with Next.js 16, TypeScript and Tailwind CSS 4 — full AZ/EN interface, no paid AI API key required.",
    "proj.techses.desc.html": "A voice-first IT support console — a <strong>AssemblyAI Voice Agent</strong> Hackathon submission. Real-time microphone conversations, live transcripts, spoken troubleshooting, and structured ticket summaries for escalation. The permanent API key stays on a Vercel serverless function; only short-lived tokens reach the browser.",
    "proj.unpack.desc.html": "A Gemini-powered <strong>concept explainer</strong> built for students. Explains any topic at a chosen depth (beginner/intermediate/advanced) with full AZ/EN support in both the UI and prompts, plus optional student context. Built for the Beginner track of the ShadowFox AI Engineer Internship.",
    "proj.atlas.desc.html": "A <strong>Windows desktop AI assistant</strong> foundation built with PySide6. Includes provider adapters for OpenAI, Gemini and Anthropic, async chat, push-to-talk and TTS. Credentials are stored securely through the Windows Credential Manager via `keyring` — never written to files or logs.",
    "proj.weather.desc.html": "A <strong>weather dashboard</strong> built with React 19 and TypeScript on top of the Open-Meteo API. City search or browser geolocation for current conditions, a six-hour outlook, and full AZ/EN support. No secret API key needed — no server, direct browser-side requests.",

    "proj.tags.aria.schedule": "Technologies used in the E-Cədvəl project",
    "proj.tags.aria.cityai": "Technologies used in the CityAI project",
    "proj.tags.aria.codeacademy": "Technologies used in the Code Academy project",
    "proj.tags.aria.ekoai": "Technologies used in the EkoAI project",
    "proj.tags.aria.promptr": "Technologies used in the Promptr project",
    "proj.tags.aria.renthome": "Technologies used in the RentHome project",
    "proj.tags.aria.talora": "Technologies used in the Talora project",
    "proj.tags.aria.techses": "Technologies used in the TechSəs project",
    "proj.tags.aria.releaseguard": "Technologies used in the ReleaseGuard project",
    "proj.tags.aria.unpack": "Technologies used in the Unpack project",
    "proj.tags.aria.atlas": "Technologies used in the ATLAS project",
    "proj.tags.aria.weather": "Technologies used in the Weather Dashboard project",

    "link.live": "live site →",
    "link.github": "GitHub →",
    "link.live.aria.schedule": "Go to the E-Cədvəl live site (opens in a new window)",
    "link.github.aria.schedule": "Go to the E-Cədvəl GitHub profile (opens in a new window)",
    "link.live.aria.cityai": "Go to the CityAI live site (opens in a new window)",
    "link.github.aria.cityai": "Go to the CityAI GitHub repository (opens in a new window)",
    "link.live.aria.codeacademy": "Go to the Code Academy live site (opens in a new window)",
    "link.github.aria.codeacademy": "Go to the Code Academy GitHub repository (opens in a new window)",
    "link.live.aria.ekoai": "Go to the EkoAI live site (opens in a new window)",
    "link.github.aria.ekoai": "Go to the EkoAI GitHub profile (opens in a new window)",
    "link.github.aria.promptr": "Go to the Promptr GitHub profile (opens in a new window)",
    "link.live.aria.renthome": "Go to the RentHome live site (opens in a new window)",
    "link.github.aria.renthome": "Go to the RentHome GitHub profile (opens in a new window)",
    "link.live.aria.talora": "Go to the Talora live site (opens in a new window)",
    "link.github.aria.talora": "Go to the Talora GitHub repository (opens in a new window)",
    "link.live.aria.techses": "Go to the TechSəs live site (opens in a new window)",
    "link.live.aria.releaseguard": "Go to the ReleaseGuard live site (opens in a new window)",
    "link.github.aria.techses": "Go to the TechSəs GitHub repository (opens in a new window)",
    "link.github.aria.releaseguard": "Go to the ReleaseGuard GitHub repository (opens in a new window)",
    "link.github.aria.unpack": "Go to the Unpack GitHub repository (opens in a new window)",
    "link.github.aria.atlas": "Go to the ATLAS GitHub repository (opens in a new window)",
    "link.github.aria.weather": "Go to the Weather Dashboard GitHub repository (opens in a new window)",

    "contact.banner.title": "Have an idea? Let's build it together.",
    "contact.banner.body": "I'm open to new projects, freelance work and technical collaboration.",
    "contact.banner.cta": "Get in touch",
    "contact.heading": "Let's build something together",
    "contact.tagline": "I'm open to new projects, freelance work and collaboration. Fill out the form below or email me directly.",
    "contact.email.label": "Email:",
    "contact.legend": "Message form",
    "contact.name.label": "Full name",
    "contact.email.field.label": "Email",
    "contact.subject.label": "Subject",
    "contact.subject.hint": "Optional",
    "contact.message.label": "Message",
    "contact.submit": "Send",

    "validation.name": "Please enter your name.",
    "validation.email": "Please enter a valid email address.",
    "validation.message": "Please write your message.",
    "status.error": "There are errors in the form — please fix the highlighted fields.",
    "status.success": "Your message has been sent — I'll get back to you soon.",
    "status.sending": "Sending…",
    "status.network-error": "Couldn't send your message — check your connection and try again."
  }
};

(function () {
  const body = document.body;
  const page = body.getAttribute("data-page") || "index";

  const textNodes = document.querySelectorAll("[data-i18n]");
  const htmlNodes = document.querySelectorAll("[data-i18n-html]");
  const ariaNodes = document.querySelectorAll("[data-i18n-aria]");
  const langButtons = document.querySelectorAll(".lang-btn");

  let currentLang = localStorage.getItem("portfolio-language") || "az";

  function dict() {
    return translations[currentLang] || translations.az;
  }

  function setLanguage(lang) {
    if (!translations[lang]) lang = "az";
    currentLang = lang;
    const d = dict();

    textNodes.forEach((node) => {
      const key = node.dataset.i18n;
      if (d[key] !== undefined) node.textContent = d[key];
    });

    htmlNodes.forEach((node) => {
      const key = node.dataset.i18nHtml;
      if (d[key] !== undefined) node.innerHTML = d[key];
    });

    ariaNodes.forEach((node) => {
      const key = node.dataset.i18nAria;
      if (d[key] !== undefined) node.setAttribute("aria-label", d[key]);
    });

    document.documentElement.lang = lang;
    if (d.pageTitle && d.pageTitle[page]) document.title = d.pageTitle[page];
    localStorage.setItem("portfolio-language", lang);

    langButtons.forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (typeof window.refreshVisibleErrors === "function") window.refreshVisibleErrors();
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  setLanguage(currentLang);

  /* ---------------------------------------------------------
     Light/dark theme toggle — persisted, falls back to the
     visitor's OS-level preference on first visit.
     --------------------------------------------------------- */
  const themeButtons = document.querySelectorAll(".theme-btn");
  const storedTheme = localStorage.getItem("portfolio-theme-v2");
  let currentTheme = storedTheme === "dark" ? "dark" : "light";

  function setTheme(theme) {
    if (theme !== "light" && theme !== "dark") theme = "dark";
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme-v2", theme);
    localStorage.setItem("portfolio-theme", theme);
    themeButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.theme === theme));
    });
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener("click", () => setTheme(btn.dataset.theme));
  });

  setTheme(currentTheme);

  /* ---------------------------------------------------------
     Contact form: validation + mailto submission (contact.html)
     --------------------------------------------------------- */
  const form = document.getElementById("contact-form");
  if (form) {
    const status = document.getElementById("form-status");
    const fieldDefs = [
      { id: "name", errorId: "name-error", key: "validation.name" },
      {
        id: "email",
        errorId: "email-error",
        key: "validation.email",
        validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      },
      { id: "message", errorId: "message-error", key: "validation.message" },
    ];

    function validateField(field) {
      const input = document.getElementById(field.id);
      const errorEl = document.getElementById(field.errorId);
      const value = input.value.trim();
      const isValid = field.validate ? field.validate(value) : value.length > 0;

      if (!isValid) {
        input.setAttribute("aria-invalid", "true");
        input.closest(".form-group").classList.add("has-error");
        errorEl.textContent = dict()[field.key];
        return false;
      }

      input.removeAttribute("aria-invalid");
      input.closest(".form-group").classList.remove("has-error");
      errorEl.textContent = "";
      return true;
    }

    window.refreshVisibleErrors = function () {
      fieldDefs.forEach((field) => {
        const input = document.getElementById(field.id);
        const errorEl = document.getElementById(field.errorId);
        if (input.getAttribute("aria-invalid") === "true") {
          errorEl.textContent = dict()[field.key];
        }
      });
      if (status.dataset.state === "error") {
        status.textContent = dict()["status.error"];
      } else if (status.dataset.state === "success") {
        status.textContent = dict()["status.success"];
      }
    };

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      // Honeypot: real visitors never fill this hidden field.
      // Bots that auto-fill every input will — pretend success, send nothing.
      const botcheck = form.querySelector('[name="botcheck"]');
      if (botcheck && botcheck.checked) {
        status.textContent = dict()["status.success"];
        status.classList.remove("is-error");
        status.dataset.state = "success";
        form.reset();
        return;
      }

      let firstInvalid = null;
      let allValid = true;

      fieldDefs.forEach((field) => {
        if (!validateField(field)) {
          allValid = false;
          if (!firstInvalid) firstInvalid = document.getElementById(field.id);
        }
      });

      if (!allValid) {
        status.textContent = dict()["status.error"];
        status.classList.add("is-error");
        status.dataset.state = "error";
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const accessKey = document.getElementById("access-key").value;
      if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
        status.textContent = "Setup incomplete: paste your Web3Forms access key into contact.html.";
        status.classList.add("is-error");
        status.dataset.state = "error";
        return;
      }

      status.classList.remove("is-error");
      status.textContent = dict()["status.sending"];
      status.dataset.state = "sending";

      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      const payload = {
        access_key: accessKey,
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        subject:
          document.getElementById("subject").value.trim() ||
          "Portfolio contact form",
        message: document.getElementById("message").value.trim(),
      };

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            status.textContent = dict()["status.success"];
            status.dataset.state = "success";
            form.reset();
          } else {
            status.textContent = dict()["status.network-error"];
            status.classList.add("is-error");
            status.dataset.state = "network-error";
          }
        })
        .catch(() => {
          status.textContent = dict()["status.network-error"];
          status.classList.add("is-error");
          status.dataset.state = "network-error";
        })
        .finally(() => {
          if (submitBtn) submitBtn.disabled = false;
        });
    });

    fieldDefs.forEach((field) => {
      const input = document.getElementById(field.id);
      input.addEventListener("input", () => {
        if (input.getAttribute("aria-invalid") === "true") validateField(field);
      });
    });
  }
  /* ---------------------------------------------------------
     Certificate marquee: add copies until the track covers the
     viewport, so the last logo never leaves an empty tail
     --------------------------------------------------------- */
  const marqueeTrack = document.querySelector(".cert-marquee .marquee-track");

  if (marqueeTrack) {
    const marqueeGroups = marqueeTrack.querySelectorAll(".marquee-group");
    const marqueeTemplate = marqueeGroups[marqueeGroups.length - 1];

    const layoutMarquee = function () {
      if (!marqueeTemplate || marqueeGroups.length < 2) return;
      /* One loop travels a group plus the flex gap. */
      const step = marqueeGroups[1].offsetLeft - marqueeGroups[0].offsetLeft;
      if (!step) return;
      const viewport = marqueeTrack.parentElement.clientWidth;

      /* scrollWidth also counts the hidden hover tooltips, so measure
         the real trailing edge of the last group instead. */
      const contentWidth = function () {
        const last = marqueeTrack.lastElementChild;
        return last.offsetLeft + last.offsetWidth;
      };

      while (contentWidth() - step < viewport) {
        const clone = marqueeTemplate.cloneNode(true);
        clone.querySelectorAll("a").forEach(function (a) { a.tabIndex = -1; });
        marqueeTrack.appendChild(clone);
      }

      const duration = Math.max(24, step / 17);
      marqueeTrack.style.setProperty("--marquee-shift", -step + "px");
      marqueeTrack.style.setProperty("--marquee-duration", duration + "s");
    };

    layoutMarquee();
    window.addEventListener("resize", layoutMarquee);
  }

  /* ---------------------------------------------------------
     Certificate credential IDs: copy to clipboard (about.html)
     --------------------------------------------------------- */
  const copyButtons = document.querySelectorAll(".cert-copy");

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async function () {
      const value = btn.getAttribute("data-copy") || "";
      if (!value) return;

      let copied = false;
      try {
        await navigator.clipboard.writeText(value);
        copied = true;
      } catch (e) {
        /* Clipboard API needs a secure context — fall back to a
           throwaway textarea so the button still works on http:// */
        const helper = document.createElement("textarea");
        helper.value = value;
        helper.setAttribute("readonly", "");
        helper.style.position = "absolute";
        helper.style.left = "-9999px";
        document.body.appendChild(helper);
        helper.select();
        try {
          copied = document.execCommand("copy");
        } catch (e2) {
          copied = false;
        }
        document.body.removeChild(helper);
      }

      if (!copied) return;

      const label = btn.querySelector(".cert-copy-label");
      btn.classList.add("is-copied");
      if (label) label.textContent = dict()["cert.copied"];

      clearTimeout(btn.copyTimer);
      btn.copyTimer = setTimeout(function () {
        btn.classList.remove("is-copied");
        if (label) label.textContent = dict()["cert.copy"];
      }, 1800);
    });
  });

})();

/* ---------------------------------------------------------
   Scroll-reveal text animations
   Every animated element is tagged from JS, so if scripting
   is unavailable the page stays fully readable.
   --------------------------------------------------------- */
(function () {
  if (!("IntersectionObserver" in window)) return;

  /* Respect the OS "reduce motion" preference. The ?animate query flag
     forces the animation on for testing. */
  const forceAnimation = /[?&]animate\b/.test(window.location.search);
  if (!forceAnimation && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.documentElement.classList.add("js-anim");

  /* Split the hero headline into masked lines so each line
     rises on its own instead of the whole block moving as one. */
  const heroH1 = document.querySelector(".hero-copy h1");
  if (heroH1 && !heroH1.dataset.animSplit) {
    heroH1.dataset.animSplit = "1";
    heroH1.innerHTML = heroH1.innerHTML
      .split(/<br\s*\/?>/i)
      .map(function (chunk) {
        return chunk.trim()
          ? '<span class="anim-line"><span class="anim-line-inner">' + chunk + "</span></span>"
          : "";
      })
      .join("");
  }

  const groups = [
    { selector: ".hero-topline > *", type: "up" },
    { selector: ".hero-kicker", type: "up" },
    { selector: ".hero-copy h1", type: "fade" },
    { selector: ".hero-intro", type: "up" },
    { selector: ".hero-actions .pill", type: "up" },
    { selector: ".hero-socials a", type: "up" },
    { selector: ".portrait-frame", type: "up" },
    { selector: ".band-stat", type: "up" },
    { selector: ".band-copy h2", type: "clip" },
    { selector: ".about-heading .eyebrow", type: "up" },
    { selector: ".about-heading h2", type: "clip" },
    { selector: ".about-copy p", type: "up" },
    { selector: ".about-copy .text-link", type: "up" },
    { selector: ".section-intro .eyebrow", type: "up" },
    { selector: ".section-intro h2", type: "clip" },
    { selector: ".section-intro > p", type: "up" },
    { selector: ".editorial-project", type: "up" },
    { selector: ".view-all", type: "up" },
    { selector: ".service-title .eyebrow", type: "up" },
    { selector: ".service-title h2", type: "clip" },
    { selector: ".service-list > div", type: "up" },
    { selector: ".contact-band .eyebrow", type: "up" },
    { selector: ".contact-band h2", type: "clip" },
    { selector: ".contact-band .pill", type: "up" },
    { selector: ".hero-role", type: "up" },
    { selector: "#page-heading", type: "clip" },
    { selector: ".tagline", type: "up" },
    { selector: ".proj", type: "up" },
    { selector: ".direct-contact", type: "up" },
    { selector: ".form-group", type: "up" },
    { selector: "#contact-form button[type=submit]", type: "up" },
    { selector: ".footer-logo", type: "up" },
    { selector: ".footer-tagline", type: "up" },
    { selector: ".footer-col", type: "up" },
    { selector: ".about-avatar", type: "up" },
    { selector: ".about-identity h3", type: "clip" },
    { selector: ".identity-meta", type: "up" },
    { selector: ".identity-bio", type: "up" },
    { selector: ".identity-socials", type: "up" },
    { selector: ".why-head h2", type: "clip" },
    { selector: ".why-list li", type: "up" },
    { selector: ".stack-group", type: "up" },
    { selector: ".exp-list li", type: "up" },
    { selector: ".exp-remote-list li", type: "up" },
    { selector: ".vibe-note", type: "up" },
    { selector: ".cert-marquee", type: "up" },
    { selector: ".cert", type: "up" }
  ];

  const seen = new Set();
  const targets = [];

  groups.forEach(function (group) {
    document.querySelectorAll(group.selector).forEach(function (el) {
      if (seen.has(el)) return;
      seen.add(el);
      el.setAttribute("data-anim", group.type);
      targets.push(el);
    });
  });

  /* Stagger siblings so related elements cascade instead of
     appearing all at once. */
  const counters = new Map();
  targets.forEach(function (el) {
    const parent = el.parentElement;
    const index = counters.get(parent) || 0;
    counters.set(parent, index + 1);
    el.style.setProperty("--anim-delay", Math.min(index, 6) * 80 + "ms");
  });

  /* A clipped element reports an empty intersection rect, so it can
     never trigger its own observer callback. Clip-animated elements are
     therefore watched through their parent instead. */
  const watched = new Map();

  function watch(element, revealTarget) {
    if (!watched.has(element)) watched.set(element, []);
    watched.get(element).push(revealTarget);
  }

  targets.forEach(function (el) {
    const type = el.getAttribute("data-anim");
    const observerTarget = type === "clip" ? el.parentElement : el;
    if (!observerTarget) return;
    watch(observerTarget, el);
  });

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        (watched.get(entry.target) || []).forEach(function (el) {
          el.classList.add("anim-in");
        });
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -4% 0px" }
  );

  watched.forEach(function (revealTargets, element) {
    observer.observe(element);
  });

  /* Safety net: reveal anything that is already on screen, even if the
     observer never fired for it. Guarantees text is never stuck hidden. */
  let scheduled = false;

  function revealOnScreen() {
    scheduled = false;
    const viewport = window.innerHeight || document.documentElement.clientHeight;
    targets.forEach(function (el) {
      if (el.classList.contains("anim-in")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < viewport * 0.95 && rect.bottom > 0) el.classList.add("anim-in");
    });
  }

  function scheduleReveal() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(revealOnScreen);
  }

  window.addEventListener("scroll", scheduleReveal, { passive: true });
  window.addEventListener("resize", scheduleReveal);
  window.addEventListener("load", scheduleReveal);
  setTimeout(scheduleReveal, 400);
  scheduleReveal();
})();