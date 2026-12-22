import type { Locale } from './config';

type Copy = { title: string; summary: string; decision: string; result: string };
type Entry = {
  path: string;
  evidence: string[];
  copy: Record<Locale, Copy>;
};

export const studies: Entry[] = [
  {
    path: '/work/council/',
    evidence: ['council-architecture', 'stripe-revenuecat-sync', 'claude-code-mcps-council', 'supabase-mcp-claude-code', 'revenuecat-mcp-claude-code'],
    copy: {
      en: {
        title: 'One Council subscription across web, iOS and Android',
        summary: 'A customer who pays on iOS should be able to open Council on the web and keep working. I built both clients and the service that decides who has access.',
        decision: 'Putting billing checks in each client would mean teaching the web app about mobile purchases and the mobile app about Stripe. I moved that work into the Next.js backend. Stripe and RevenueCat send different events, but both handlers update the same subscription record in Supabase.',
        result: 'Every quota check and paywall reads the same record. When access looks wrong, I can follow one purchase from the provider through the webhook to the account row. That also gives me a way to distinguish a missing event from a sign-in problem.',
      },
      ru: {
        title: 'Одна подписка на Council для браузера, iOS и Android',
        summary: 'Если человек оплатил подписку на iPhone, он должен сразу получить доступ и в браузере. Я разработал оба приложения и серверную часть, которая проверяет права доступа.',
        decision: 'Если проверять оплату на клиенте, веб-приложению придётся учитывать покупки в мобильных магазинах, а мобильному приложению — платежи Stripe. Я перенёс эту логику на сервер Next.js. События Stripe и RevenueCat различаются, но оба обработчика обновляют одну и ту же запись о подписке в Supabase.',
        result: 'Из этой записи оба приложения узнают, какие лимиты действуют и нужно ли показывать экран оплаты. При проблеме с доступом я могу проследить путь платежа от провайдера через вебхук до записи в базе и понять, дошло ли событие и в тот ли аккаунт вошёл пользователь.',
      },
      pl: {
        title: 'Jedna subskrypcja Council w przeglądarce, na iOS i Androidzie',
        summary: 'Po zakupie na iPhonie użytkownik powinien od razu mieć dostęp do Council w przeglądarce. Zbudowałem obie aplikacje i usługę, która sprawdza uprawnienia.',
        decision: 'Gdybym sprawdzał płatności po stronie klienta, aplikacja internetowa musiałaby obsługiwać zakupy mobilne, a mobilna płatności Stripe. Przeniosłem tę logikę na serwer Next.js. Zdarzenia ze Stripe i RevenueCat mają różną postać, ale oba mechanizmy obsługi aktualizują ten sam rekord subskrypcji w Supabase.',
        result: 'Na podstawie tego rekordu obie aplikacje sprawdzają limity i decydują, czy pokazać ekran płatności. Mogę prześledzić zakup od operatora przez webhook aż do zapisu w bazie i ustalić, czy zabrakło zdarzenia, czy użytkownik zalogował się na inne konto.',
      },
    },
  },
  {
    path: '/work/llm-latency-optimization/',
    evidence: ['cheap-ai-gates', 'council-architecture'],
    copy: {
      en: {
        title: 'Cutting the wait before three models can answer',
        summary: 'Over 30 days, Council needed web research in 24 of 135 runs. The other 111 still waited about a second for a decision they could often skip.',
        decision: 'I kept the planner because it writes the search queries. A faster model estimates whether the answer needs live data. Below a probability of 0.5, the panel can start without waiting for the planner. If the check fails, the original path still works.',
        result: 'The check takes about 300 ms at the median. I tested the threshold on 30 questions split evenly between those that needed research and those that did not. In this sample, 82% of runs needed no research. To measure total time saved, I would also need to time the rest of each response.',
      },
      ru: {
        title: 'Как я сократил ожидание перед запуском трёх моделей',
        summary: 'За 30 дней Council понадобился поиск в интернете в 24 из 135 запусков. В остальных 111 случаях модели тоже ждали решения планировщика около секунды.',
        decision: 'Я сохранил планировщик, потому что он формулирует поисковые запросы. Более быстрая модель оценивает, нужны ли свежие данные. При вероятности ниже 0,5 три модели начинают работу, не дожидаясь планировщика. При сбое проверки всё работает по прежней схеме.',
        result: 'Медианное время проверки составляет около 300 мс. Я проверил порог на 30 вопросах, для половины из которых требовался поиск. 82% — доля запусков без поиска. По ней нельзя судить, на сколько сократилось время до готового ответа.',
      },
      pl: {
        title: 'Jak skróciłem czas oczekiwania na start trzech modeli',
        summary: 'W ciągu 30 dni Council potrzebował wyszukiwania w sieci w 24 ze 135 przypadków. W pozostałych 111 modele też czekały około sekundy na decyzję.',
        decision: 'Zachowałem moduł planowania, bo układa zapytania do wyszukiwarki. Szybszy model ocenia, czy potrzebne są aktualne dane. Gdy prawdopodobieństwo spada poniżej 0,5, trzy modele mogą zacząć pracę od razu. Jeśli ocena się nie powiedzie, system działa tak jak wcześniej.',
        result: 'Mediana czasu oceny wynosi około 300 ms. Próg sprawdziłem na 30 pytaniach, z których połowa wymagała wyszukiwania. Odsetek 82% dotyczy przypadków bez wyszukiwania. Nie mówi, o ile skrócił się czas oczekiwania na całą odpowiedź.',
      },
    },
  },
  {
    path: '/work/multi-model-evaluation/',
    evidence: ['model-confidence-house-style', 'council-architecture'],
    copy: {
      en: {
        title: 'Can three AI models share a confidence scale?',
        summary: 'I wanted to know whether Council could use a model’s confidence score to recommend a follow-up. In 93 of 98 matched sessions, Claude Sonnet 5 gave the lowest score.',
        decision: 'Of 222 sessions, I kept the 98 in which the same three models answered the same question. They shared a prompt and response format. Each provider ran at its lowest reasoning setting. This let me compare scores without mixing different questions.',
        result: 'Gemini 3.7 Flash averaged 77.9 out of 100, GPT-5.6 Terra 75.4 and Claude Sonnet 5 55.6. A ranking based on those scores would systematically favor some models. To test accuracy I would need independently graded answers. A model’s own score cannot supply that evidence.',
      },
      ru: {
        title: 'Можно ли сравнивать уверенность трёх моделей по одной шкале?',
        summary: 'Я хотел понять, можно ли по оценке уверенности выбрать модель для следующего вопроса в Council. В 93 из 98 сопоставимых сессий самую низкую оценку дал Claude Sonnet 5.',
        decision: 'Из 222 сессий я отобрал 98, в которых одна и та же тройка моделей отвечала на один и тот же вопрос. Инструкции и формат ответа совпадали. Для каждой модели я выбрал минимальный доступный уровень рассуждения. Так я исключил влияние разных вопросов на сравнение.',
        result: 'В среднем Gemini 3.7 Flash оценивал свою уверенность в 77,9 балла из 100, GPT-5.6 Terra — в 75,4, Claude Sonnet 5 — в 55,6. При таком отборе одни модели постоянно получали бы преимущество. Чтобы сравнить точность, пришлось бы отдельно проверить правильность ответов.',
      },
      pl: {
        title: 'Czy trzy modele AI tak samo oceniają pewność odpowiedzi?',
        summary: 'Chciałem sprawdzić, czy na podstawie deklarowanej pewności można wybrać model do dalszej rozmowy w Council. W 93 z 98 porównywalnych sesji najniższą ocenę podał Claude Sonnet 5.',
        decision: 'Z 222 sesji wybrałem 98, w których te same trzy modele odpowiadały na to samo pytanie. Każdy otrzymał tę samą instrukcję i ten sam format odpowiedzi. U każdego dostawcy wybrałem najniższy dostępny poziom rozumowania. Dzięki temu różnice między pytaniami nie wpływały na porównanie.',
        result: 'Średnia dla Gemini 3.7 Flash wyniosła 77,9 na 100, dla GPT-5.6 Terra 75,4, a dla Claude Sonnet 5 tylko 55,6. Ranking oparty na tych ocenach stale faworyzowałby część modeli. Porównanie trafności wymaga niezależnej oceny poprawności odpowiedzi.',
      },
    },
  },
];

export const services: Entry[] = [
  {
    path: '/services/ai-architecture-review/',
    evidence: ['council-architecture', 'model-confidence-house-style'],
    copy: {
      en: {
        title: 'AI architecture and reliability review',
        summary: 'Your AI feature works in a demo but loses responses, stalls or behaves inconsistently in production. I trace one failing request across the stack.',
        decision: 'We start with a redacted trace, the expected answer and the user-visible failure. I review provider timeouts, retries, output validation and what the client shows when a model drops out. Then we replay the failure against the proposed fallback.',
        result: 'You get a prioritized list of failure modes, a test for the most consequential one and a rollout plan. Send a short description of the incident and how often it happens. Please keep customer data and credentials out of the first message.',
      },
      ru: {
        title: 'Аудит архитектуры и надёжности ИИ-систем',
        summary: 'На демонстрации всё работает, а у пользователей ответы пропадают, приходят с задержкой или противоречат друг другу. Я прослежу путь запроса от клиента до модели и обратно.',
        decision: 'Сначала разберём обезличенный пример, ожидаемый ответ и то, что увидел пользователь. Я проверю тайм-ауты, повторные запросы, проверку формата и поведение интерфейса при сбое одной из моделей. Затем воспроизведём сбой и проверим запасной сценарий.',
        result: 'Вы получите список рисков в порядке приоритета, тест для самой серьёзной проблемы и план внедрения изменений. Для начала опишите сбой и его частоту. Не присылайте данные клиентов и ключи доступа.',
      },
      pl: {
        title: 'Audyt architektury i niezawodności systemów AI',
        summary: 'Podczas prezentacji wszystko działa, ale użytkownicy czasem nie dostają odpowiedzi, długo czekają albo widzą sprzeczne wyniki. Prześledzę drogę jednego żądania.',
        decision: 'Zaczniemy od zanonimizowanego zapisu przebiegu żądania, oczekiwanego wyniku i tego, co zobaczył użytkownik. Sprawdzę limity czasu, ponowienia, walidację odpowiedzi i zachowanie interfejsu po awarii modelu. Następnie odtworzymy błąd i sprawdzimy rozwiązanie awaryjne.',
        result: 'Otrzymasz listę ryzyk według ważności, test najpoważniejszego przypadku i plan wdrożenia zmian. Na początek opisz awarię i jej częstotliwość. Pomiń dane klientów i klucze dostępu.',
      },
    },
  },
  {
    path: '/services/llm-optimization/',
    evidence: ['cheap-ai-gates', 'model-confidence-house-style'],
    copy: {
      en: {
        title: 'LLM latency and cost optimization',
        summary: 'If customers wait too long for the first useful answer or inference costs grow faster than usage, I measure where each request spends time and money.',
        decision: 'I separate queue time, retrieval, model calls and retries. We pick a representative set of questions and agree on quality checks before trying a cheaper model, running calls in parallel or skipping a step.',
        result: 'You get a comparison of response times, cost per completed task and answer quality on the same inputs. We define when to roll back. To start, share your latency target, request volume and the part of the flow users complain about.',
      },
      ru: {
        title: 'Как сократить задержку и расходы на LLM',
        summary: 'Если пользователи долго ждут полезного ответа или расходы на модели растут быстрее числа запросов, я измерю время и стоимость каждого этапа.',
        decision: 'Отдельно оценю ожидание в очереди, поиск данных, вызовы моделей и повторные попытки. Подберём типичные вопросы и согласуем критерии качества. Затем проверим, где можно взять более дешёвую модель, запустить вызовы параллельно или пропустить этап.',
        result: 'Вы получите сравнение времени ответа, стоимости решённой задачи и качества ответов на одних и тех же примерах. Определим условия отката. Для начала расскажите о нагрузке, желаемом времени ответа и жалобах пользователей.',
      },
      pl: {
        title: 'Optymalizacja czasu odpowiedzi i kosztów LLM',
        summary: 'Jeśli klienci długo czekają na przydatną odpowiedź lub koszty modeli rosną szybciej niż liczba zapytań, zmierzę czas i koszt każdego etapu.',
        decision: 'Osobno sprawdzę kolejkę, pobieranie danych, wywołania modeli i ponowienia. Wybierzemy typowe pytania i uzgodnimy kryteria jakości. Potem sprawdzimy, gdzie można użyć tańszego modelu, uruchomić zadania równolegle lub pominąć etap.',
        result: 'Otrzymasz porównanie czasu odpowiedzi, kosztu ukończonego zadania i jakości odpowiedzi dla tych samych pytań. Ustalimy, kiedy wycofać zmianę. Na początek podaj docelowy czas odpowiedzi, liczbę zapytań i najczęstsze skargi użytkowników.',
      },
    },
  },
  {
    path: '/services/fractional-staff-engineer/',
    evidence: ['council-architecture', 'google-play-12-testers'],
    copy: {
      en: {
        title: 'Fractional Staff Engineer for product teams',
        summary: 'I work alongside a small engineering team when a decision spans products or systems and nobody has time to own it through release.',
        decision: 'We choose one delivery risk and name the people who will maintain the change. I document the alternatives with the team, implement the riskiest part and review the integration. For cross-platform billing, that might mean defining which service owns access before either client changes.',
        result: 'The team keeps the decision record, working code, tests and a handover plan. Start with the decision that is blocking delivery, who it affects and the release date you are working toward.',
      },
      ru: {
        title: 'Staff-инженер для продуктовой команды на частичную занятость',
        summary: 'Я присоединяюсь к небольшой команде, когда решение затрагивает несколько систем, а у разработчиков нет времени довести его до релиза.',
        decision: 'Выбираем главный риск и определяем, кто будет поддерживать изменения. Я фиксирую варианты вместе с командой, реализую самую сложную часть и проверяю интеграцию. Например, для общей подписки сначала решаем, какой сервис отвечает за права доступа, и лишь потом меняем приложения.',
        result: 'У команды остаются обоснование решения, рабочий код, тесты и план передачи работы. Напишите, какое решение задерживает выпуск, кого оно затрагивает и на какую дату вы планируете релиз.',
      },
      pl: {
        title: 'Staff Engineer w niepełnym wymiarze dla zespołu produktowego',
        summary: 'Dołączam do małego zespołu, gdy decyzja dotyczy kilku systemów, a nikomu nie starcza czasu, by doprowadzić zmianę do wdrożenia.',
        decision: 'Wybieramy największe ryzyko i ustalamy, kto będzie utrzymywał rozwiązanie. Wspólnie opisujemy warianty, a ja wdrażam najtrudniejszą część i sprawdzam integrację. Przy wspólnej subskrypcji najpierw ustalamy, która usługa odpowiada za uprawnienia, zanim zmienimy aplikacje.',
        result: 'Zespołowi zostają uzasadnienie decyzji, działający kod, testy i plan przekazania obowiązków. Napisz, jaka decyzja wstrzymuje prace, kogo dotyczy i kiedy planujesz wdrożenie.',
      },
    },
  },
];

export const labels = {
  en: { title: 'Engineering decisions behind Council', intro: 'How I built a shared subscription system, reduced waiting time and compared three models using data from Council.', decision: 'What I changed', approach: 'How we work', deliverable: 'What you get', evidence: 'Technical articles' },
  ru: { title: 'Инженерные решения в Council', intro: 'Как я объединил подписки на трёх платформах, сократил время ожидания и сравнил три модели на данных Council.', decision: 'Что я изменил', approach: 'Как мы работаем', deliverable: 'Что вы получите', evidence: 'Технические статьи' },
  pl: { title: 'Decyzje techniczne w Council', intro: 'Jak połączyłem subskrypcje na trzech platformach, skróciłem czas oczekiwania i porównałem trzy modele na podstawie danych z Council.', decision: 'Co zmieniłem', approach: 'Jak pracujemy', deliverable: 'Co otrzymasz', evidence: 'Artykuły techniczne' },
};
