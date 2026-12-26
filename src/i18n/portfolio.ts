import type { Locale } from './config';

type Copy = { title: string; summary: string; decision: string; result: string; details?: { title: string; body: string }[] };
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
        details: [
          { title: 'What counts as an active subscription?', body: 'Each customer has one row in Supabase with one of two statuses, active or expired. Trials, renewals and cancelled plans that are still paid up are all active. Cancelling does not remove access. Only a RevenueCat EXPIRATION event or Stripe’s customer.subscription.deleted does.' },
          { title: 'What if someone pays before creating an account?', body: 'A mobile purchase can arrive under an anonymous RevenueCat id, and signing in later sends no new purchase event. So the app calls a sync endpoint after every purchase and every sign-in, and the server asks RevenueCat whether that user has an active subscription. The sync can grant access but never remove it.' },
          { title: 'Which failures did the design have to handle?', body: 'The same event can arrive twice, so the write is an upsert. An old iOS plan can expire after the customer has subscribed on the web, so an expiry may only close the subscription it belongs to. If someone who is already on Pro starts another web checkout, the server returns a 409 instead of charging them again.' },
        ],
      },
      ru: {
        title: 'Одна подписка на Council для браузера, iOS и Android',
        summary: 'Если человек оплатил подписку на iPhone, он должен сразу получить доступ и в браузере. Я разработал оба приложения и серверную часть, которая проверяет права доступа.',
        decision: 'Если проверять оплату на клиенте, веб-приложению придётся учитывать покупки в мобильных магазинах, а мобильному приложению — платежи Stripe. Я перенёс эту логику на сервер Next.js. События Stripe и RevenueCat различаются, но оба обработчика обновляют одну и ту же запись о подписке в Supabase.',
        result: 'Из этой записи оба приложения узнают, какие лимиты действуют и нужно ли показывать экран оплаты. При проблеме с доступом я могу проследить путь платежа от провайдера через вебхук до записи в базе и понять, дошло ли событие и в тот ли аккаунт вошёл пользователь.',
        details: [
          { title: 'Что считается активной подпиской?', body: 'У каждого покупателя одна запись в Supabase и один из двух статусов: active или expired. Пробный период, продление и отменённая, но ещё оплаченная подписка считаются активными. Отмена не закрывает доступ. Его закрывает только событие EXPIRATION от RevenueCat или customer.subscription.deleted от Stripe.' },
          { title: 'Что, если человек заплатил до создания аккаунта?', body: 'Мобильная покупка может прийти с анонимным id RevenueCat, а после входа в аккаунт новое событие о ней не приходит. Поэтому приложение вызывает синхронизацию после каждой покупки и каждого входа, а сервер спрашивает у RevenueCat, есть ли у пользователя активная подписка. Синхронизация может открыть доступ, но не может его закрыть.' },
          { title: 'Какие сбои пришлось предусмотреть?', body: 'Одно событие может прийти дважды, поэтому запись обновляется через upsert. Старая подписка на iOS может закончиться уже после оформления новой в браузере, поэтому событие об окончании закрывает только ту подписку, к которой относится. Если пользователь с Pro снова начинает оплату в браузере, сервер отвечает 409 и не списывает деньги второй раз.' },
        ],
      },
      pl: {
        title: 'Jedna subskrypcja Council w przeglądarce, na iOS i Androidzie',
        summary: 'Po zakupie na iPhonie użytkownik powinien od razu mieć dostęp do Council w przeglądarce. Zbudowałem obie aplikacje i usługę, która sprawdza uprawnienia.',
        decision: 'Gdybym sprawdzał płatności po stronie klienta, aplikacja internetowa musiałaby obsługiwać zakupy mobilne, a mobilna płatności Stripe. Przeniosłem tę logikę na serwer Next.js. Zdarzenia ze Stripe i RevenueCat mają różną postać, ale oba mechanizmy obsługi aktualizują ten sam rekord subskrypcji w Supabase.',
        result: 'Na podstawie tego rekordu obie aplikacje sprawdzają limity i decydują, czy pokazać ekran płatności. Mogę prześledzić zakup od operatora przez webhook aż do zapisu w bazie i ustalić, czy zabrakło zdarzenia, czy użytkownik zalogował się na inne konto.',
        details: [
          { title: 'Kiedy subskrypcja jest aktywna?', body: 'Każdy klient ma w Supabase jeden rekord z jednym z dwóch statusów: active lub expired. Okres próbny, odnowienie i plan anulowany, ale wciąż opłacony, liczą się jako aktywne. Anulowanie nie odbiera dostępu. Robi to dopiero zdarzenie EXPIRATION z RevenueCat albo customer.subscription.deleted ze Stripe.' },
          { title: 'Co, jeśli ktoś zapłaci przed założeniem konta?', body: 'Zakup mobilny może przyjść z anonimowym id RevenueCat, a po zalogowaniu nie pojawia się nowe zdarzenie zakupu. Dlatego aplikacja uruchamia synchronizację po każdym zakupie i każdym logowaniu, a serwer pyta RevenueCat, czy użytkownik ma aktywną subskrypcję. Synchronizacja może przyznać dostęp, ale nigdy go nie odbiera.' },
          { title: 'Jakie awarie trzeba było przewidzieć?', body: 'To samo zdarzenie może przyjść dwa razy, dlatego zapis to upsert. Stary plan na iOS może wygasnąć już po wykupieniu subskrypcji w przeglądarce, więc wygaśnięcie zamyka tylko tę subskrypcję, której dotyczy. Gdy użytkownik z aktywnym Pro ponownie rozpoczyna płatność w przeglądarce, serwer odpowiada 409 i nie pobiera drugiej opłaty.' },
        ],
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
        details: [
          { title: 'How long was the planner holding up each run?', body: 'The planner took 1,087 ms at the median and 2,532 ms at worst. The three expert models could not start until it finished, even when it decided that no research was needed.' },
          { title: 'How did I choose the 0.5 threshold?', body: 'I scored 30 test questions. Every question that needed live data scored 0.92 or higher, and every other question scored 0.70 or lower, so a threshold of 0.5 catches every question that needs research, at the cost of an occasional unnecessary wait for the planner. A benchmark script fails the build if recall drops below 1.0, precision below 0.9 or the median time rises above 600 ms. The published run had a precision of 0.94, a recall of 1.00 and a median of 296 ms.' },
          { title: 'What happens when the check itself fails?', body: 'It has 1.5 seconds and one retry. A timeout, an HTTP error or an unreadable response gives no verdict, and Council then waits for the planner as it did before. The check does not replace the planner: when research is needed, the planner still writes the search queries.' },
        ],
      },
      ru: {
        title: 'Как я сократил ожидание перед запуском трёх моделей',
        summary: 'За 30 дней Council понадобился поиск в интернете в 24 из 135 запусков. В остальных 111 случаях модели тоже ждали решения планировщика около секунды.',
        decision: 'Я сохранил планировщик, потому что он формулирует поисковые запросы. Более быстрая модель оценивает, нужны ли свежие данные. При вероятности ниже 0,5 три модели начинают работу, не дожидаясь планировщика. При сбое проверки всё работает по прежней схеме.',
        result: 'Медианное время проверки составляет около 300 мс. Я проверил порог на 30 вопросах, для половины из которых требовался поиск. 82% — доля запусков без поиска. По ней нельзя судить, на сколько сократилось время до готового ответа.',
        details: [
          { title: 'Сколько планировщик задерживал каждый запуск?', body: 'Медианное время работы планировщика — 1087 мс, максимальное — 2532 мс. Три модели не могли начать, пока он не закончит, даже если поиск в итоге был не нужен.' },
          { title: 'Как я выбрал порог 0,5?', body: 'Я проверил 30 вопросов. Все вопросы, которым нужны свежие данные, получили 0,92 и выше, остальные — 0,70 и ниже. При пороге 0,5 не теряется ни один вопрос, которому нужен поиск, хотя изредка система зря ждёт планировщика. Проверочный скрипт останавливает сборку, если полнота падает ниже 1,0, точность — ниже 0,9 или медианное время превышает 600 мс. В опубликованном прогоне точность составила 0,94, полнота — 1,00, медианное время — 296 мс.' },
          { title: 'Что происходит, если сбой даёт сама проверка?', body: 'На неё отводится 1,5 секунды и одна повторная попытка. При тайм-ауте, ошибке HTTP или нечитаемом ответе решения нет, и Council ждёт планировщика, как раньше. Проверка его не заменяет: если поиск нужен, запросы по-прежнему формулирует планировщик.' },
        ],
      },
      pl: {
        title: 'Jak skróciłem czas oczekiwania na start trzech modeli',
        summary: 'W ciągu 30 dni Council potrzebował wyszukiwania w sieci w 24 ze 135 przypadków. W pozostałych 111 modele też czekały około sekundy na decyzję.',
        decision: 'Zachowałem moduł planowania, bo układa zapytania do wyszukiwarki. Szybszy model ocenia, czy potrzebne są aktualne dane. Gdy prawdopodobieństwo spada poniżej 0,5, trzy modele mogą zacząć pracę od razu. Jeśli ocena się nie powiedzie, system działa tak jak wcześniej.',
        result: 'Mediana czasu oceny wynosi około 300 ms. Próg sprawdziłem na 30 pytaniach, z których połowa wymagała wyszukiwania. Odsetek 82% dotyczy przypadków bez wyszukiwania. Nie mówi, o ile skrócił się czas oczekiwania na całą odpowiedź.',
        details: [
          { title: 'Jak długo moduł planowania wstrzymywał każde uruchomienie?', body: 'Mediana czasu jego pracy wynosiła 1087 ms, a maksimum 2532 ms. Trzy modele nie mogły zacząć, dopóki nie skończył, nawet jeśli wyszukiwanie okazywało się niepotrzebne.' },
          { title: 'Jak wybrałem próg 0,5?', body: 'Oceniłem 30 pytań testowych. Wszystkie pytania wymagające aktualnych danych dostały co najmniej 0,92, a pozostałe najwyżej 0,70. Przy progu 0,5 system nie pomija żadnego pytania, które wymaga wyszukiwania, choć czasem niepotrzebnie czeka na moduł planowania. Skrypt testowy przerywa budowanie, gdy czułość spada poniżej 1,0, precyzja poniżej 0,9 albo mediana czasu przekracza 600 ms. W opublikowanym przebiegu precyzja wyniosła 0,94, czułość 1,00, a mediana 296 ms.' },
          { title: 'Co się dzieje, gdy zawiedzie sama ocena?', body: 'Ma na odpowiedź 1,5 sekundy i jedną ponowną próbę. Po przekroczeniu czasu, błędzie HTTP lub nieczytelnej odpowiedzi nie ma decyzji i Council czeka na moduł planowania tak jak wcześniej. Ocena go nie zastępuje: gdy wyszukiwanie jest potrzebne, zapytania nadal układa moduł planowania.' },
        ],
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
        details: [
          { title: 'Is the result just one person’s way of asking?', body: 'No. One account, almost certainly my own testing, had 50 sessions, so I removed it and ran the numbers again. The remaining 93 sessions came from 79 people. The averages were 78.0 for Gemini, 75.1 for GPT and 55.1 for Claude, and Claude was still the least confident in 89 of 93.' },
          { title: 'Does a more confident model agree with the verdict more often?', body: 'No. Gemini reported the highest confidence but backed the final verdict in 82.4% of cases. GPT backed it in 91.7% and Claude in 74.8%. If confidence predicted agreement, the most confident model would come first here too.' },
          { title: 'What does this mean for a product that uses several models?', body: 'Do not rank or route between vendors on self-reported confidence. I replayed a rule that picks the most confident advisor across 138 sessions: it chose Gemini 3.7 Flash 63.0% of the time and Claude Sonnet 5 once. The data covers one prompt and the lowest reasoning settings, so it says nothing about which model is more accurate.' },
        ],
      },
      ru: {
        title: 'Можно ли сравнивать уверенность трёх моделей по одной шкале?',
        summary: 'Я хотел понять, можно ли по оценке уверенности выбрать модель для следующего вопроса в Council. В 93 из 98 сопоставимых сессий самую низкую оценку дал Claude Sonnet 5.',
        decision: 'Из 222 сессий я отобрал 98, в которых одна и та же тройка моделей отвечала на один и тот же вопрос. Инструкции и формат ответа совпадали. Для каждой модели я выбрал минимальный доступный уровень рассуждения. Так я исключил влияние разных вопросов на сравнение.',
        result: 'В среднем Gemini 3.7 Flash оценивал свою уверенность в 77,9 балла из 100, GPT-5.6 Terra — в 75,4, Claude Sonnet 5 — в 55,6. При таком отборе одни модели постоянно получали бы преимущество. Чтобы сравнить точность, пришлось бы отдельно проверить правильность ответов.',
        details: [
          { title: 'Может, дело в том, как спрашивает один человек?', body: 'Нет. На один аккаунт, почти наверняка мой тестовый, приходилось 50 сессий. Я исключил его и пересчитал результат. Осталось 93 сессии от 79 человек. Средние оценки составили 78,0 у Gemini, 75,1 у GPT и 55,1 у Claude, и Claude снова был наименее уверен в 89 случаях из 93.' },
          { title: 'Чаще ли более уверенная модель поддерживает итоговый вердикт?', body: 'Нет. Самую высокую уверенность сообщал Gemini, но итоговый вердикт он поддержал в 82,4% случаев. GPT поддержал его в 91,7%, Claude — в 74,8%. Если бы уверенность предсказывала согласие, самая уверенная модель была бы первой и здесь.' },
          { title: 'Что это значит для продукта с несколькими моделями?', body: 'Не стоит сравнивать модели разных компаний или выбирать между ними по их собственной оценке уверенности. Я применил правило «выбрать самого уверенного советника» к 138 сессиям: Gemini 3.7 Flash оказался выбран в 63,0% случаев, Claude Sonnet 5 — один раз. Данные получены на одной инструкции и минимальном уровне рассуждения, поэтому о точности моделей они ничего не говорят.' },
        ],
      },
      pl: {
        title: 'Czy trzy modele AI tak samo oceniają pewność odpowiedzi?',
        summary: 'Chciałem sprawdzić, czy na podstawie deklarowanej pewności można wybrać model do dalszej rozmowy w Council. W 93 z 98 porównywalnych sesji najniższą ocenę podał Claude Sonnet 5.',
        decision: 'Z 222 sesji wybrałem 98, w których te same trzy modele odpowiadały na to samo pytanie. Każdy otrzymał tę samą instrukcję i ten sam format odpowiedzi. U każdego dostawcy wybrałem najniższy dostępny poziom rozumowania. Dzięki temu różnice między pytaniami nie wpływały na porównanie.',
        result: 'Średnia dla Gemini 3.7 Flash wyniosła 77,9 na 100, dla GPT-5.6 Terra 75,4, a dla Claude Sonnet 5 tylko 55,6. Ranking oparty na tych ocenach stale faworyzowałby część modeli. Porównanie trafności wymaga niezależnej oceny poprawności odpowiedzi.',
        details: [
          { title: 'Czy wynik zależy od stylu pytań jednej osoby?', body: 'Nie. Jedno konto, niemal na pewno moje testowe, miało 50 sesji, więc je usunąłem i przeliczyłem wynik. Zostały 93 sesje od 79 osób. Średnie wyniosły 78,0 dla Gemini, 75,1 dla GPT i 55,1 dla Claude, a Claude nadal był najmniej pewny w 89 z 93 sesji.' },
          { title: 'Czy pewniejszy model częściej popiera końcowy werdykt?', body: 'Nie. Najwyższą pewność deklarował Gemini, ale końcowy werdykt poparł w 82,4% przypadków. GPT poparł go w 91,7%, a Claude w 74,8%. Gdyby pewność przewidywała zgodność, najpewniejszy model byłby pierwszy także tutaj.' },
          { title: 'Co to oznacza dla produktu z kilkoma modelami?', body: 'Nie porównuj modeli różnych dostawców ani nie wybieraj między nimi na podstawie deklarowanej pewności. Zastosowałem regułę „wybierz najpewniejszego doradcę” do 138 sesji: Gemini 3.7 Flash został wybrany w 63,0% przypadków, a Claude Sonnet 5 tylko raz. Dane dotyczą jednej instrukcji i najniższego poziomu rozumowania, więc nie mówią, który model jest trafniejszy.' },
        ],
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
  en: { title: 'Engineering decisions behind Council', intro: 'How I built a shared subscription system, reduced waiting time and compared three models using data from Council.', decision: 'What I changed', approach: 'How we work', deliverable: 'What you get', evidence: 'Technical articles', related: 'Related work and services' },
  ru: { title: 'Инженерные решения в Council', intro: 'Как я объединил подписки на трёх платформах, сократил время ожидания и сравнил три модели на данных Council.', decision: 'Что я изменил', approach: 'Как мы работаем', deliverable: 'Что вы получите', evidence: 'Технические статьи', related: 'Проекты и услуги по теме' },
  pl: { title: 'Decyzje techniczne w Council', intro: 'Jak połączyłem subskrypcje na trzech platformach, skróciłem czas oczekiwania i porównałem trzy modele na podstawie danych z Council.', decision: 'Co zmieniłem', approach: 'Jak pracujemy', deliverable: 'Co otrzymasz', evidence: 'Artykuły techniczne', related: 'Powiązane projekty i usługi' },
};

// Case studies and services that cite a post, so the post can link back to them.
export const getEntriesCiting = (slug: string): Entry[] =>
  [...studies, ...services].filter((entry) => entry.evidence.includes(slug));

// For a case study, the services that share its evidence, and the other way round.
export const getCounterparts = (entry: Entry): Entry[] =>
  (studies.includes(entry) ? services : studies).filter((other) => other.evidence.some((slug) => entry.evidence.includes(slug)));
