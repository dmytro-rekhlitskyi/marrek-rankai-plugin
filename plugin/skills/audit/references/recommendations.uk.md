<!-- Generated from packages/catalog (catalog 2026.12, uk). Do not edit by hand. -->

# Рекомендації (2026.12, uk)

## ACC-01 · Пошукові ШІ-боти в robots.txt

- Провал, коли: robots.txt забороняє OAI-SearchBot, Claude-SearchBot або PerplexityBot доступ до сторінок, які мають потрапляти у відповіді ШІ.
- Як виправити: Дозвольте пошукових ШІ-ботів (OAI-SearchBot, Claude-SearchBot, PerplexityBot) у robots.txt. Щодо ботів для навчання (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended) вирішуйте окремо, за політикою компанії: їхнє блокування не прибирає сайт з ШІ-пошуку.
- Ефект: Сайт знову може цитуватися у відповідях ChatGPT Search, Claude і Perplexity. (Близько 24 годин для ChatGPT Search, за даними OpenAI.)
- Вартість: free · Трудомісткість: S · Режим виправлення: auto · Важливість: critical · Області: geo
- Джерела: [OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots), [Google Search Central: Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)

## ACC-02 · Доступ Googlebot і Bingbot

- Провал, коли: robots.txt закриває для Googlebot або Bingbot важливі розділи чи CSS і JavaScript, потрібні для рендеру сторінок.
- Як виправити: Приберіть правила Disallow, що закривають розділи для індексації, CSS або JS. Закривайте лише службові зони (адмінку, кошик, внутрішній пошук).
- Ефект: Google і Bing можуть сканувати й рендерити сторінки; AI Overviews, AI Mode і Copilot беруть дані з того самого індексу. (Від кількох днів до тижнів, після повторного сканування.)
- Вартість: free · Трудомісткість: S · Режим виправлення: auto · Важливість: critical · Області: seo
- Джерела: [Google Search Central: Introduction to robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro), [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

## ACC-03 · Блокування ботів на WAF або CDN

- Провал, коли: Запит з user-agent пошукового або ШІ-бота отримує 403, 429 чи сторінку перевірки, а браузер отримує сторінку.
- Як виправити: Додайте в налаштуваннях CDN або WAF дозвіл для перевірених пошукових і ШІ-ботів (у Cloudflare — AI Crawl Control і налаштування ботів). Перевіряйте ботів за опублікованими діапазонами IP, а не лише за user-agent.
- Ефект: Боти, яким robots.txt дозволяє доступ, справді можуть завантажити сторінки. (Кілька годин після зміни правил.)
- Вартість: free · Трудомісткість: S · Режим виправлення: plan · Важливість: high · Області: geo
- Джерела: [OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots), [Google Search Central: HTTP status codes, network and DNS errors](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)

## ACC-04 · noindex, nosnippet і max-snippet

- Провал, коли: Сторінки, які мають індексуватися, містять noindex, nosnippet або обмежувальний max-snippet у мета-тезі чи заголовку X-Robots-Tag.
- Як виправити: Приберіть noindex і nosnippet зі сторінок, призначених для пошуку. Щоб приховати окремий фрагмент, використовуйте data-nosnippet замість блокування всієї сторінки.
- Ефект: Сторінки можуть індексуватися і цитуватися в сніпетах, AI Overviews і AI Mode. (Від кількох днів до тижнів, після повторного сканування.)
- Вартість: free · Трудомісткість: S · Режим виправлення: auto · Важливість: critical · Області: seo, geo
- Джерела: [Google Search Central: Robots meta tag, data-nosnippet and X-Robots-Tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag), [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

## REN-01 · Контент у вихідному HTML

- Провал, коли: Без JavaScript видно менше 80% тексту сторінки (поріг налаштовується).
- Як виправити: Рендерте ключові маршрути на сервері: SSR, статична генерація або пререндер. Основний текст, заголовки, посилання і JSON-LD мають бути у відповіді HTML.
- Ефект: GPTBot, ClaudeBot і PerplexityBot не виконують JavaScript; текст, відрендерений на сервері, стає для них видимим. (Тижні розробки, потім повторне сканування.)
- Вартість: free · Трудомісткість: L · Режим виправлення: plan · Важливість: critical · Області: geo, seo
- Джерела: [Vercel and MERJ: The rise of the AI crawler (2024)](https://vercel.com/blog/the-rise-of-the-ai-crawler), [Google Search Central: JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

## TEC-01 · XML-карта сайту

- Провал, коли: Карта сайту містить URL, що не повертають 200 або не є канонічними, не має lastmod або не вказана в robots.txt.
- Як виправити: Генеруйте карту сайту з канонічних URL, доступних для індексації, з реальним lastmod, і додайте рядок Sitemap: у robots.txt.
- Ефект: Швидше виявлення і повторне сканування нових та оновлених сторінок. (Тижні.)
- Вартість: free · Трудомісткість: S · Режим виправлення: auto · Важливість: medium · Області: seo
- Джерела: [Google Search Central: Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## TEC-02 · Редиректи й коди відповіді

- Провал, коли: Ланцюжки редиректів довші за один перехід, внутрішні посилання на сторінки 404 або soft 404 (сторінка помилки з кодом 200).
- Як виправити: Ведіть редиректи одразу на кінцевий URL, оновіть внутрішні посилання на кінцеві адреси, а для відсутніх сторінок повертайте 404 або 410.
- Ефект: Менше витраченого бюджету сканування і без втрат ваги посилань у ланцюжках. (Тижні.)
- Вартість: free · Трудомісткість: M · Режим виправлення: auto · Важливість: high · Області: seo
- Джерела: [Google Search Central: Redirects and Google Search](https://developers.google.com/search/docs/crawling-indexing/301-redirects), [Google Search Central: HTTP status codes, network and DNS errors](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)

## TEC-03 · Канонічні URL і дублі

- Провал, коли: Сторінка не має канонічного посилання на себе, canonical суперечить noindex або та сама сторінка відкривається з www і без, через http і https, зі слешем і без або з параметрами.
- Як виправити: Оберіть одну версію URL, налаштуйте на неї 301-редирект з інших і додайте канонічне посилання на себе на кожну сторінку для індексації.
- Ефект: Сигнали збираються на одному URL; дублі перестають конкурувати. (Від кількох тижнів до місяця.)
- Вартість: free · Трудомісткість: M · Режим виправлення: auto · Важливість: high · Області: seo
- Джерела: [Google Search Central: How to specify a canonical URL](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

## TEC-04 · Мобільна версія

- Провал, коли: Сторінки не мають мета-тегу viewport або мобільна версія показує менше контенту, ніж десктопна.
- Як виправити: Використовуйте адаптивну верстку з мета-тегом viewport і однаковим основним контентом, заголовками, посиланнями та розміткою на мобільних і десктопі.
- Ефект: Google індексує мобільну версію; нічого не випадає з індексу. (Тижні.)
- Вартість: free · Трудомісткість: M · Режим виправлення: plan · Важливість: high · Області: seo
- Джерела: [Google Search Central: Mobile-first indexing best practices](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing)

## TEC-05 · hreflang

- Провал, коли: Мовні версії не посилаються одна на одну взаємно, коди мов невалідні або немає x-default.
- Як виправити: Перелічіть усі мовні версії на кожній версії, включно з нею самою, з валідними кодами ISO (uk, а не ua) і x-default.
- Ефект: Користувачі отримують сторінку своєю мовою; версії перестають конкурувати. (Від одного до трьох місяців.)
- Вартість: free · Трудомісткість: M · Режим виправлення: auto · Важливість: medium · Області: seo
- Джерела: [Google Search Central: Localized versions of your pages](https://developers.google.com/search/docs/specialty/international/localized-versions)

## TEC-06 · Внутрішня перелінковка

- Провал, коли: Сторінки-сироти (на них немає внутрішніх посилань) або сторінки, до яких більше 3 кліків від головної.
- Як виправити: Поставте посилання на кожну сторінку для індексації з хабу або батьківської сторінки, додайте хлібні крихти і тримайте важливі сторінки в межах 3 кліків від головної.
- Ефект: Сторінки частіше знаходять і сканують, вони отримують вагу внутрішніх посилань. (Від одного до трьох місяців.)
- Вартість: free · Трудомісткість: M · Режим виправлення: plan · Важливість: medium · Області: seo
- Джерела: [Google Search Central: Link best practices](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)

## TEC-07 · Core Web Vitals

- Провал, коли: На 75-му перцентилі LCP більше 2,5 с, INP більше 200 мс або CLS більше 0,1 (польові дані CrUX, лабораторні — якщо польових немає).
- Як виправити: Зменште JavaScript-бандл, віддавайте зображення в сучасних форматах із заданими розмірами, попередньо завантажуйте LCP-зображення і шрифти, резервуйте місце під контент, що з’являється пізніше.
- Ефект: Кращий досвід на сторінці; помірний сигнал ранжування. (CrUX показує зміни у 28-денному вікні.)
- Вартість: free · Трудомісткість: L · Режим виправлення: plan · Важливість: medium · Області: seo
- Джерела: [Google Search Central: Understanding Core Web Vitals and Google search results](https://developers.google.com/search/docs/appearance/core-web-vitals), [web.dev: Web Vitals](https://web.dev/articles/vitals)

## MET-01 · Title, description і H1

- Провал, коли: Title, meta description або H1 порожні чи повторюються на різних сторінках, або на сторінці більше одного H1.
- Як виправити: Напишіть шаблони title, description і H1 для кожного типу сторінок, щоб кожна сторінка мала унікальний, змістовний набір і один H1.
- Ефект: Зрозуміліші заголовки і сніпети у видачі; вищий CTR після повторного сканування. (Тижні.)
- Вартість: free · Трудомісткість: S · Режим виправлення: auto · Важливість: medium · Області: seo
- Джерела: [Google Search Central: Influencing your title links](https://developers.google.com/search/docs/appearance/title-link), [Google Search Central: Control your snippets in search results](https://developers.google.com/search/docs/appearance/snippet)

## SCH-01 · Валідність JSON-LD

- Провал, коли: JSON-LD не розбирається, не проходить перевірку schema.org або містить факти (ціни, назви, рейтинги), що відрізняються від видимого тексту.
- Як виправити: Виправте синтаксис і генеруйте розмітку з тих самих даних, що й сторінку, щоб вона завжди збігалася з видимим текстом.
- Ефект: Розмітка може давати розширені результати; немає ризику ручних санкцій за оманливу розмітку. (Тижні.)
- Вартість: free · Трудомісткість: S · Режим виправлення: auto · Важливість: high · Області: seo, aeo
- Джерела: [Google Search Central: General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

## SCH-02 · Organization і sameAs

- Провал, коли: Немає розмітки Organization або в ній бракує name, logo, url чи посилань sameAs на офіційні профілі (Wikidata, LinkedIn, соцмережі).
- Як виправити: Додайте JSON-LD Organization на головну або сторінку «Про компанію» з name, url, logo, контактами і посиланнями sameAs на всі офіційні профілі.
- Ефект: Пошуковики й ШІ-системи пов’язують бренд з однією сутністю; основа для панелі знань. (Місяці.)
- Вартість: free · Трудомісткість: S · Режим виправлення: auto · Важливість: medium · Області: aeo
- Джерела: [Google Search Central: Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization)

## SCH-03 · BreadcrumbList, Article і Product

- Провал, коли: На шаблонах, яким вона потрібна, немає розмітки BreadcrumbList, Article (з автором і датами) або Product.
- Як виправити: Додайте BreadcrumbList на вкладені сторінки, Article з автором, datePublished і dateModified — на статті, Product з offers — на сторінки товарів, формуючи їх з даних сторінки.
- Ефект: Розширені результати і зрозуміліший контекст сторінки для пошуковиків. (Тижні.)
- Вартість: free · Трудомісткість: M · Режим виправлення: auto · Важливість: low · Області: seo
- Джерела: [Google Search Central: Breadcrumb structured data](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb), [Google Search Central: Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article)

## SCH-04 · Розмітка FAQPage і HowTo

- Провал, коли: Розмітку FAQPage або HowTo використано в розрахунку на розширені результати.
- Як виправити: Дій не потрібно: розмітка валідна й не шкодить, але Google більше не показує розширені результати FAQ і HowTo. Не розраховуйте на них.
- Ефект: Правильні очікування; Bing та інші системи можуть і далі читати розмітку. (—)
- Вартість: дій не потрібно · Трудомісткість: S · Режим виправлення: none · Важливість: info · Області: aeo
- Джерела: [Google Search Central blog: Changes to HowTo and FAQ rich results (2023)](https://developers.google.com/search/blog/2023/08/howto-faq-changes), [The HOTH: Google deprecates FAQ rich results (2026)](https://www.thehoth.com/blog/google-faq-rich-results-deprecated/)

## CON-01 · Відповідь на початку розділу

- Провал, коли: Після заголовка-питання (H2/H3) немає короткої прямої відповіді: першого абзацу немає або він довший за 60 слів.
- Як виправити: Відповідайте на питання в перших одному-двох реченнях під заголовком (оптимально 40–60 слів), а далі розкривайте тему списками, кроками чи таблицею.
- Ефект: Більше featured snippets, відповідей у PAA і цитувань в AI Overviews. (Тижні після повторного сканування.)
- Вартість: free · Трудомісткість: M · Режим виправлення: plan · Важливість: medium · Області: aeo, geo
- Джерела: [Seer Interactive: Trex AI Overviews case study](https://www.seerinteractive.com/work/case-studies/trex-ai-overviews)

## CON-02 · Факти, цитати й джерела

- Провал, коли: Інформаційна сторінка має менше двох із трьох ознак: статистика або числа, цитати експертів з указаним автором, посилання на джерела.
- Як виправити: Додайте конкретні числа з датами, цитати названих експертів і посилання на першоджерела. Найбільше важать власні дані.
- Ефект: У дослідженні GEO статистика, цитати й джерела підвищували видимість у генеративних відповідях до 40%. (Від кількох тижнів до місяців.)
- Вартість: free_or_paid · Трудомісткість: M · Режим виправлення: plan · Важливість: medium · Області: geo
- Джерела: [Aggarwal et al., GEO: Generative Engine Optimization (KDD 2024)](https://arxiv.org/abs/2311.09735), [Google Search Central: Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## CON-03 · Автор і дати

- Провал, коли: У статті немає видимого автора, дати публікації чи оновлення або її розмітка Article не має dateModified.
- Як виправити: Додайте в шаблон статті блок автора з посиланням на його сторінку і видимі дати публікації та оновлення, продублюйте їх у розмітці Article.
- Ефект: Сильніші сигнали довіри і помітна свіжість для пошуку та ШІ-систем. (Тижні.)
- Вартість: free · Трудомісткість: S · Режим виправлення: auto · Важливість: medium · Області: seo, geo
- Джерела: [Google Search Central: Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [Google Search Central: Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article)

## CON-04 · Шаблонний контент

- Провал, коли: Помітна частка сторінок майже дублює одна одну (поріг калібрується на пілоті).
- Як виправити: Об’єднайте майже однакові сторінки в одну або дайте кожній власні факти, приклади й дані. Не генеруйте сторінки під кожен варіант запиту.
- Ефект: Прибирає ризик санкцій за масштабований контент і зосереджує сигнали на корисних сторінках. (Місяці; зазвичай помітно після core update.)
- Вартість: free · Трудомісткість: L · Режим виправлення: plan · Важливість: high · Області: seo
- Джерела: [Google Search Central: Spam policies — scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies), [Google Search Central: Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)

## CON-05 · Сторінки порівнянь

- Провал, коли: Немає сторінок «найкращі X для Y», «X проти Y» чи альтернатив під продуктові промпти проєкту.
- Як виправити: Напишіть чесні сторінки порівнянь і «найкраще для» для кожного сегмента аудиторії: з критеріями, таблицею і тим, коли конкурент підходить краще.
- Ефект: Сторінки, що відповідають тому, як люди просять ШІ-асистентів порівняти продукти. (Від кількох тижнів до місяця.)
- Вартість: free · Трудомісткість: M · Режим виправлення: plan · Важливість: low · Області: geo
- Джерела: [TopCited: GEO case studies primer (Ramp, Webflow and others)](https://topcited.ai/blog/geo-case-studies-primer)

## ENT-01 · Назва, адреса, телефон (NAP)

- Провал, коли: Назва, адреса або телефон на сайті відрізняються на різних сторінках чи від Google Business Profile і налаштувань проєкту.
- Як виправити: Використовуйте одне точне написання назви, адреси й телефону на сайті, у розмітці Organization і в Google Business Profile.
- Ефект: Узгоджені дані про компанію для локального пошуку і відповідей ШІ. (Від кількох тижнів до місяців.)
- Вартість: free · Трудомісткість: S · Режим виправлення: plan · Важливість: medium · Області: aeo, seo
- Джерела: [Google Business Profile Help: Tips to improve your local ranking](https://support.google.com/business/answer/7091), [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

## LOG-01 · Помилки для ботів у логах сервера і CDN

- Провал, коли: ШІ-боти або Googlebot часто отримують відповіді 4xx чи 5xx (понад 5% їхніх запитів).
- Як виправити: Знайдіть URL, що повертають ботам помилки, виправте помилки чи биті посилання і зніміть обмеження частоти, що зачіпають перевірених ботів.
- Ефект: Боти стабільно отримують сторінки; бюджет сканування не витрачається на помилки. (Тижні.)
- Вартість: free · Трудомісткість: M · Режим виправлення: plan · Важливість: medium · Області: seo, geo
- Джерела: [Google Search Central: Crawl budget management for large sites](https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget), [Google Search Central: HTTP status codes, network and DNS errors](https://developers.google.com/search/docs/crawling-indexing/http-network-errors)

## INF-01 · llms.txt

- Провал, коли: Лише фіксує, чи є файл /llms.txt.
- Як виправити: Необов’язково, низький пріоритет. Дані Ahrefs, Otterly і SE Ranking не показують зв’язку між llms.txt і цитуванням у ШІ, а Google пише, що файл не потрібен.
- Ефект: Доведеного впливу на видимість у ШІ немає. (—)
- Вартість: дій не потрібно · Трудомісткість: S · Режим виправлення: none · Важливість: info · Області: geo
- Джерела: [Otterly.AI: The llms.txt experiment](https://otterly.ai/blog/the-llms-txt-experiment/), [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

## OFF-01 · Згадки бренду на зовнішніх майданчиках

- Провал, коли: Бренд згадують на Reddit, YouTube і в медіа помітно рідше, ніж конкурентів.
- Як виправити: Розвивайте присутність там, де ШІ-відповіді беруть джерела: корисні треди Reddit, відео YouTube, галузеві медіа й сайти відгуків. У звіті — треди й відео, які ШІ-відповіді вже цитують.
- Ефект: Згадки бренду корелюють з видимістю в AI Overviews на рівні 0,664, бекліньки — 0,218 (Ahrefs, 75 000 брендів). (3–12 місяців.)
- Вартість: paid · Трудомісткість: L · Режим виправлення: none · Важливість: high · Області: geo
- Джерела: [TDM Insights: Brand mentions beat backlinks in Ahrefs’ own data](https://tdminsights.com/insights/brand-mentions-beat-backlinks-in-ahrefs-own-data/), [Profound: The data on Reddit and AI search](https://www.tryprofound.com/blog/the-data-on-reddit-and-ai-search)

## OFF-03 · Частка появ у ШІ-відповідях

- Провал, коли: Бренд з’являється у ШІ-відповідях рідше за конкурентів з урахуванням довірчого інтервалу.
- Як виправити: Закрийте промпти й fan-out-підзапити, де з’являються лише конкуренти (скіл content), і розвивайте згадки на джерелах, які цитують ці відповіді.
- Ефект: Вища частка появ у різних рушіях, виміряна на багатьох прогонах. (1–3 місяці.)
- Вартість: paid · Трудомісткість: L · Режим виправлення: none · Важливість: high · Області: geo
- Джерела: [Etavrian: AI brand recommendation instability study (SparkToro and Gumshoe, 2026)](https://www.etavrian.com/news/ai-brand-recommendation-instability-study), [Aggarwal et al., GEO: Generative Engine Optimization (KDD 2024)](https://arxiv.org/abs/2311.09735)

## SRP-01 · Featured snippets, PAA і AI Overviews

- Провал, коли: Сайт рідко отримує featured snippets, відповіді в People Also Ask чи цитування в AI Overviews за ключовими словами проєкту.
- Як виправити: Перебудуйте сторінки, що ранжуються за цими ключами, за принципом «відповідь спочатку»: пряма відповідь під заголовком-питанням, далі список або таблиця.
- Ефект: У кейсі Trex сторінки з відповіддю на початку отримали в 2,8 раза більше цитувань в AI Overviews і на 71% більше кліків (Seer Interactive). (Тижні.)
- Вартість: free_or_paid · Трудомісткість: M · Режим виправлення: none · Важливість: medium · Області: aeo
- Джерела: [Seer Interactive: Trex AI Overviews case study](https://www.seerinteractive.com/work/case-studies/trex-ai-overviews), [Ahrefs: AI Overviews reduce clicks (2026 update)](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update), [SerpApi: pricing](https://serpapi.com/pricing)

## FAC-01 · Факти про бренд у ШІ-відповідях

- Провал, коли: ШІ-відповідь суперечить фактам про бренд з налаштувань проєкту: ціні, тарифам, функціям чи контактам.
- Як виправити: Оновіть сторінки, які цитує відповідь: спочатку власні сторінки цін і функцій, потім застарілі картки й огляди на інших сайтах.
- Ефект: ШІ-відповіді перестають повторювати неправильні ціни й функції. (Тижні, залежно від повторного сканування процитованих джерел.)
- Вартість: free · Трудомісткість: M · Режим виправлення: none · Важливість: high · Області: geo, aeo
- Джерела: [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

## FAN-01 · Покриття fan-out-підзапитів

- Провал, коли: Пошукові підзапити, які моделі роблять за промптами проєкту, не покриті сторінками сайту.
- Як виправити: Перетворіть непокриті підзапити на брифи й сторінки за допомогою скілу content: доповнюйте наявну сторінку, якщо вона підходить, а нову створюйте лише під окрему потребу.
- Ефект: Більше сторінок, які моделі знаходять, коли шукають відповідь на промпт. (1–3 місяці.)
- Вартість: free · Трудомісткість: M · Режим виправлення: none · Важливість: medium · Області: geo
- Джерела: [Gemini API: Grounding with Google Search](https://ai.google.dev/gemini-api/docs/google-search)
