let lang='en';
let activeTemplateCategory='all';
let clearedHistorySnapshot=null;

const translations={
en:{
subtitle:'Create better prompts for ChatGPT and other AI assistants.',gettingStartedHeading:'From task to a ready-to-use prompt',gettingStartedDescription:'Choose a starting point, add context, then copy the prompt into the AI assistant you use.',gettingStartedStep1Title:'Choose a workflow',gettingStartedStep1Description:'Browse ready-made templates or jump straight to the meeting follow-up prompt.',gettingStartedStep1Link:'Try meeting follow-up',gettingStartedStep2Title:'Add your context',gettingStartedStep2Description:'Describe the task, audience and any constraints. Specific input leads to a more useful prompt.',gettingStartedStep2Link:'Customize a prompt',gettingStartedStep3Title:'Generate and use',gettingStartedStep3Description:'Review the result, copy it, and paste it into ChatGPT or another AI assistant.',gettingStartedStep3Link:'Go to prompt builder',gettingStartedNote:'Your prompts stay in this browser. This tool prepares prompts; it does not send them to an AI model.',libraryHeading:'Saved prompts',libraryDescription:'Keep useful prompts in your personal library on this browser.',libraryEmpty:'Save a prompt from your history to build your library.',librarySearch:'Search saved prompts...',librarySort:'Sort saved prompts',tagFilterAll:'All tags',tagFilterLabel:'Filter saved prompts by tag',sortNewest:'Newest first',sortOldest:'Oldest first',sortAZ:'A–Z',libraryNoResults:'No saved prompts match your search.',editDetails:'Edit details',titleLabel:'Saved prompt title',saveDetails:'Save details',cancelEdit:'Cancel',tagsLabel:'Tags (comma-separated)',notesLabel:'Personal note',saveToLibrary:'Save to library',savedToLibrary:'Prompt saved to your library.',alreadySaved:'This prompt is already in your library.',removeFromLibrary:'Remove',historyHeading:'Generation history',historyDescription:'Your 20 most recent prompts are saved in this browser only.',historyEmpty:'Generated prompts will appear here.',historySearch:'Search generation history...',historyNoResults:'No history entries match your search.',restorePrompt:'Restore',copyPrompt:'Copy prompt',promptCopied:'Prompt copied to clipboard.',copyFailed:'Could not copy prompt. Select and copy it manually.',deletePrompt:'Delete',clearHistory:'Clear history',undoClearHistory:'Undo clear',historyCleared:'Generation history cleared.',historyRestored:'Generation history restored.',historySaved:'Prompt added to your history.',templateCount:count=>`${count} templates available`,selectedTemplateLabel:'Selected template',templateEmpty:'No templates match your filters.',resetFilters:'Clear filters',builderHeading:'Customize your prompt',builderDescription:'Add the details that will make the result useful.',
task:'What do you want AI to do?',
template:'Start with a ready-made template',
searchHint:'Search templates...',categoryLabel:'Filter templates by category',categories:{all:'All categories',business:'Business & marketing',writing:'Writing & communication',learning:'Learning & research',technology:'Technology & data',career:'Career & productivity',lifestyle:'Travel & lifestyle',custom:'Custom templates'},
favoriteAdd:'☆ Add to favorites',favoriteRemove:'★ Remove from favorites',favoritesOnly:'Show favorites only',customName:'Name your custom template',customNameLabel:'Name your custom template',saveCustom:'Save current fields as template',deleteCustom:'Delete selected custom template',savedCustom:'Custom template saved.',deletedCustom:'Custom template deleted.',nameRequired:'Enter a name for your template.',favoriteSaved:'Favorites updated.',storageError:'Browser storage is unavailable; changes may not persist.',notCustom:'Select one of your custom templates first.',
templateButton:'Use template and generate',
taskHint:'Describe your task...',
audience:'Who is the result for?',
audienceHint:'Beginners, students, customers',
tone:'Choose the tone',
format:'Desired output format',
extra:'Additional requirements',
extraHint:'Any extra details or restrictions...',
generate:'Generate Prompt',
result:'Your generated prompt',
resultHint:'Your prompt will appear here...',
copy:'Copy Prompt',
clear:'Clear',
ready:'Prompt generated. Review it, then copy it.',
cleared:'Fields cleared.',
empty:'Please describe your task first.',
copied:'Prompt copied successfully!',
copyError:'Please select and copy the prompt manually.',
noPrompt:'Generate a prompt first.',
role:'Act as an expert assistant.',
taskWord:'TASK:',
audienceWord:'TARGET AUDIENCE:',
toneWord:'TONE:',
formatWord:'OUTPUT FORMAT:',
extraWord:'ADDITIONAL REQUIREMENTS:',
instruction:'Give a clear, accurate and actionable response. State important assumptions, distinguish verified facts from estimates or opinions, and explain uncertainty. For research, use reliable and current sources and cite them. Check calculations and internal consistency. If essential information is missing, ask focused clarifying questions instead of guessing.'
},
ru:{
subtitle:'Создавайте качественные запросы для ChatGPT и других ИИ-помощников.',gettingStartedHeading:'От задачи к готовому промпту',gettingStartedDescription:'Выберите сценарий, добавьте контекст, затем скопируйте промпт в используемый ИИ-помощник.',gettingStartedStep1Title:'Выберите сценарий',gettingStartedStep1Description:'Выберите готовый шаблон или сразу перейдите к промпту для итогов встречи.',gettingStartedStep1Link:'Промпт для итогов встречи',gettingStartedStep2Title:'Добавьте контекст',gettingStartedStep2Description:'Опишите задачу, аудиторию и ограничения. Чем точнее вводные, тем полезнее промпт.',gettingStartedStep2Link:'Настроить промпт',gettingStartedStep3Title:'Создайте и используйте',gettingStartedStep3Description:'Проверьте результат, скопируйте его и вставьте в ChatGPT или другой ИИ-помощник.',gettingStartedStep3Link:'Перейти к конструктору',gettingStartedNote:'Промпты остаются в этом браузере. Инструмент готовит запросы, но не отправляет их в ИИ-модель.',libraryHeading:'Сохранённые промпты',libraryDescription:'Полезные запросы сохраняются в личной библиотеке этого браузера.',libraryEmpty:'Сохраните запрос из истории, чтобы создать свою библиотеку.',librarySearch:'Поиск по сохранённым промптам...',librarySort:'Сортировка сохранённых промптов',tagFilterAll:'Все теги',tagFilterLabel:'Фильтр сохранённых промптов по тегу',sortNewest:'Сначала новые',sortOldest:'Сначала старые',sortAZ:'А–Я',libraryNoResults:'Поиск не дал результатов.',editDetails:'Изменить детали',titleLabel:'Название сохранённого промпта',saveDetails:'Сохранить',cancelEdit:'Отмена',tagsLabel:'Теги (через запятую)',notesLabel:'Личная заметка',saveToLibrary:'В библиотеку',savedToLibrary:'Запрос сохранён в библиотеке.',alreadySaved:'Этот запрос уже есть в библиотеке.',removeFromLibrary:'Удалить',historyHeading:'История генераций',historyDescription:'Последние 20 запросов сохраняются только в этом браузере.',historyEmpty:'Созданные запросы будут отображаться здесь.',historySearch:'Поиск по истории генераций...',historyNoResults:'В истории нет совпадений.',restorePrompt:'Восстановить',copyPrompt:'Скопировать промпт',promptCopied:'Промпт скопирован.',copyFailed:'Не удалось скопировать. Выделите и скопируйте промпт вручную.',deletePrompt:'Удалить',clearHistory:'Очистить историю',undoClearHistory:'Отменить очистку',historyCleared:'История генераций очищена.',historyRestored:'История генераций восстановлена.',historySaved:'Запрос добавлен в историю.',templateCount:count=>`Доступно шаблонов: ${count}`,selectedTemplateLabel:'Выбранный шаблон',templateEmpty:'По вашим фильтрам ничего не найдено.',resetFilters:'Сбросить фильтры',builderHeading:'Настройте свой запрос',builderDescription:'Добавьте детали, которые сделают результат полезнее.',
task:'Что должен сделать искусственный интеллект?',
template:'Выберите готовый шаблон',
searchHint:'Поиск шаблонов...',categoryLabel:'Фильтр шаблонов по категории',categories:{all:'Все категории',business:'Бизнес и маркетинг',writing:'Тексты и коммуникация',learning:'Обучение и исследования',technology:'Технологии и данные',career:'Карьера и продуктивность',lifestyle:'Путешествия и досуг',custom:'Мои шаблоны'},
favoriteAdd:'☆ В избранное',favoriteRemove:'★ Убрать из избранного',favoritesOnly:'Показывать только избранное',customName:'Название вашего шаблона',customNameLabel:'Название пользовательского шаблона',saveCustom:'Сохранить текущие поля как шаблон',deleteCustom:'Удалить выбранный пользовательский шаблон',savedCustom:'Пользовательский шаблон сохранён.',deletedCustom:'Пользовательский шаблон удалён.',nameRequired:'Введите название шаблона.',favoriteSaved:'Избранное обновлено.',storageError:'Хранилище браузера недоступно; изменения могут не сохраниться.',notCustom:'Сначала выберите пользовательский шаблон.',
templateButton:'Применить шаблон и создать запрос',
taskHint:'Опишите вашу задачу...',
audience:'Для кого предназначен результат?',
audienceHint:'Новички, студенты, клиенты',
tone:'Выберите стиль ответа',
format:'Формат результата',
extra:'Дополнительные требования',
extraHint:'Дополнительные детали или ограничения...',
generate:'Создать запрос',
result:'Ваш готовый запрос',
resultHint:'Здесь появится ваш запрос...',
copy:'Скопировать запрос',
clear:'Очистить',
ready:'Запрос создан. Проверьте его и скопируйте.',
cleared:'Поля очищены.',
empty:'Сначала опишите задачу.',
copied:'Запрос успешно скопирован!',
copyError:'Выделите и скопируйте запрос вручную.',
noPrompt:'Сначала создайте запрос.',
role:'Действуй как опытный эксперт и помощник.',
taskWord:'ЗАДАЧА:',
audienceWord:'ЦЕЛЕВАЯ АУДИТОРИЯ:',
toneWord:'СТИЛЬ ОТВЕТА:',
formatWord:'ФОРМАТ РЕЗУЛЬТАТА:',
extraWord:'ДОПОЛНИТЕЛЬНЫЕ ТРЕБОВАНИЯ:',
instruction:'Дай понятный, точный и применимый на практике ответ. Укажи важные допущения, отделяй проверенные факты от оценок и мнений, поясняй неопределённость. Для исследований используй надёжные и актуальные источники и указывай ссылки. Проверяй расчёты и внутреннюю согласованность. Если не хватает существенной информации, задай конкретные уточняющие вопросы, а не угадывай.'
}
};

const toneValues={
'Professional':'Профессиональный',
'Friendly':'Дружелюбный',
'Creative':'Креативный',
'Academic':'Академический',
'Simple and clear':'Простой и понятный'
};
const formatValues={
'Step-by-step guide':'Пошаговое руководство',
'Detailed explanation':'Подробное объяснение',
'Bullet points':'Список пунктов',
'Table':'Таблица',
'Short summary':'Краткое резюме'
};

function setLang(value){
lang=value;
const t=translations[lang];
document.documentElement.lang=lang;
document.getElementById('subtitle').textContent=t.subtitle;
['Heading','Description','Step1Title','Step1Description','Step1Link','Step2Title','Step2Description','Step2Link','Step3Title','Step3Description','Step3Link','Note'].forEach(key=>{const node=document.getElementById('gettingStarted'+key);if(node)node.textContent=t['gettingStarted'+key];});
document.getElementById('libraryHeading').textContent=t.libraryHeading;
document.getElementById('libraryDescription').textContent=t.libraryDescription;
document.getElementById('savedPromptEmpty').textContent=t.libraryEmpty;
document.getElementById('savedPromptSearch').placeholder=t.librarySearch;document.getElementById('savedPromptSearch').setAttribute('aria-label',t.librarySearch);document.getElementById('savedPromptSort').setAttribute('aria-label',t.librarySort);document.getElementById('savedPromptTagFilter').setAttribute('aria-label',t.tagFilterLabel);[...document.getElementById('savedPromptSort').options].forEach(option=>option.textContent=option.value==='newest'?t.sortNewest:option.value==='oldest'?t.sortOldest:t.sortAZ);
renderSavedPrompts();
document.getElementById('historyHeading').textContent=t.historyHeading;
document.getElementById('historyDescription').textContent=t.historyDescription;
document.getElementById('historySearch').placeholder=t.historySearch;document.getElementById('historySearch').setAttribute('aria-label',t.historySearch);
document.getElementById('clearHistoryBtn').textContent=t.clearHistory;
document.getElementById('undoClearHistoryBtn').textContent=t.undoClearHistory;
document.getElementById('undoClearHistoryBtn').hidden=!clearedHistorySnapshot;
renderHistory();
document.getElementById('builderHeading').textContent=t.builderHeading;
document.getElementById('builderDescription').textContent=t.builderDescription;
document.getElementById('templateLabel').textContent=t.template;
document.getElementById('templateSearch').placeholder=t.searchHint;
document.getElementById('categoryLabel').textContent=t.categoryLabel;
[...document.querySelectorAll('.category-chip')].forEach(button=>button.textContent=t.categories[button.dataset.category]);
document.getElementById('templateSearch').setAttribute('aria-label',t.searchHint);
document.getElementById('favoriteBtn').textContent=translations[lang].favoriteAdd;
document.getElementById('favoritesLabel').textContent=t.favoritesOnly;
document.getElementById('customName').placeholder=t.customName;
document.getElementById('customNameLabel').textContent=t.customNameLabel;
document.getElementById('saveTemplateBtn').textContent=t.saveCustom;
document.getElementById('deleteTemplateBtn').textContent=t.deleteCustom;
refreshTemplateControls();

const templateNames=lang==='ru'?{business:'Бизнес-план',social:'Контент для соцсетей',learning:'План обучения',coding:'Проверка кода',resume:'Резюме',email:'Деловое письмо',interview:'Подготовка к собеседованию',research:'План исследования',presentation:'План презентации',meeting:'Повестка встречи',marketing:'Маркетинговая стратегия',product:'Описание продукта',customer:'Ответ клиенту',translation:'Перевод и адаптация',data:'Анализ данных',travel:'План путешествия',project:'План проекта',budget:'Бюджет проекта',productbrief:'Продуктовое описание',roadmap:'Дорожная карта продукта',decision:'Сравнить варианты и принять решение'}:{business:'Business plan',social:'Social media content',learning:'Learning plan',coding:'Debug and explain code',resume:'CV and resume',email:'Professional email',interview:'Interview preparation',research:'Research outline',presentation:'Presentation plan',meeting:'Meeting agenda',marketing:'Marketing strategy',product:'Product description',customer:'Customer support reply',translation:'Translation and localization',data:'Data analysis',travel:'Travel itinerary',project:'Project plan',budget:'Project budget',productbrief:'Product brief',roadmap:'Product roadmap',decision:'Compare options & decide'};
[...document.getElementById('templateSelect').options].forEach(o=>{if(templateNames[o.value])o.textContent=templateNames[o.value];});
document.getElementById('taskLabel').textContent=t.task;
document.getElementById('task').placeholder=t.taskHint;
document.getElementById('audienceLabel').textContent=t.audience;
document.getElementById('audience').placeholder=t.audienceHint;
document.getElementById('toneLabel').textContent=t.tone;
document.getElementById('formatLabel').textContent=t.format;
document.getElementById('extraLabel').textContent=t.extra;
document.getElementById('extra').placeholder=t.extraHint;
document.getElementById('generateBtn').textContent=t.generate;
document.getElementById('resultLabel').textContent=t.result;
document.getElementById('result').placeholder=t.resultHint;
document.getElementById('copyBtn').textContent=t.copy;
document.getElementById('clearBtn').textContent=t.clear;
document.getElementById('enBtn').classList.toggle('active',lang==='en');
document.getElementById('ruBtn').classList.toggle('active',lang==='ru');
document.getElementById('enBtn').setAttribute('aria-pressed',String(lang==='en'));
document.getElementById('ruBtn').setAttribute('aria-pressed',String(lang==='ru'));
const tone=document.getElementById('tone');
const format=document.getElementById('format');
[...tone.options].forEach(o=>o.textContent=lang==='ru'?toneValues[o.value]:o.value);
[...format.options].forEach(o=>o.textContent=lang==='ru'?formatValues[o.value]:o.value);
filterTemplates();
refreshTemplateControls();
}

const promptTemplates={
business:{
en:{task:'Create a practical business plan for a small online clothing store. Include market research, target customers, positioning, product range, pricing, marketing, operations, startup costs and a 90-day launch plan.',audience:'A first-time small business owner',tone:'Professional',format:'Step-by-step guide',extra:'Use realistic assumptions, separate estimates from verified facts, and highlight the biggest risks.'},
ru:{task:'Создай практичный бизнес-план для небольшого интернет-магазина одежды. Включи анализ рынка, целевых клиентов, позиционирование, ассортимент, цены, маркетинг, операционные процессы, стартовые расходы и план запуска на 90 дней.',audience:'Начинающий владелец малого бизнеса',tone:'Professional',format:'Step-by-step guide',extra:'Используй реалистичные предположения, отделяй оценки от проверенных фактов и выдели главные риски.'}
},
social:{
en:{task:'Create a one-week social media content plan for a small brand. Include post ideas, short captions, calls to action and suggested formats.',audience:'Potential customers of a small brand',tone:'Creative',format:'Table',extra:'Keep the ideas practical, varied and suitable for a limited marketing budget.'},
ru:{task:'Создай контент-план на одну неделю для социальных сетей небольшого бренда. Добавь идеи публикаций, короткие тексты, призывы к действию и рекомендуемые форматы.',audience:'Потенциальные клиенты небольшого бренда',tone:'Creative',format:'Table',extra:'Предлагай практичные и разнообразные идеи с учётом ограниченного маркетингового бюджета.'}
},
learning:{
en:{task:'Build a beginner-friendly four-week learning plan for the topic I provide. Break it into weekly goals, daily practice, resources and progress checks.',audience:'A beginner studying independently',tone:'Simple and clear',format:'Step-by-step guide',extra:'Start with fundamentals and include realistic study sessions and review days.'},
ru:{task:'Составь понятный четырёхнедельный план изучения указанной мной темы для новичка. Разбей его на недельные цели, ежедневную практику, материалы и проверку прогресса.',audience:'Новичок, который учится самостоятельно',tone:'Simple and clear',format:'Step-by-step guide',extra:'Начни с основ, предусмотрев реалистичную продолжительность занятий и дни повторения.'}
},
coding:{
en:{task:'Review the code I provide, identify bugs and explain their causes. Suggest a corrected version and practical tests.',audience:'A beginner or intermediate developer',tone:'Professional',format:'Detailed explanation',extra:'Do not invent missing code or requirements. Explain important changes and point out security or performance concerns.'},
ru:{task:'Проверь предоставленный мной код, найди ошибки и объясни их причины. Предложи исправленную версию и практические тесты.',audience:'Начинающий или разработчик среднего уровня',tone:'Professional',format:'Detailed explanation',extra:'Не выдумывай отсутствующий код или требования. Объясни важные изменения и укажи на проблемы безопасности или производительности.'}
},
resume:{en:{task:"Help me create a clear, achievement-focused CV for the role I describe. Ask for missing facts rather than inventing experience, qualifications or results.",audience:"Recruiters and hiring managers",tone:"Professional",format:"Bullet points",extra:"Use concise bullet points and an ATS-friendly structure."},ru:{task:"Помоги составить понятное резюме с акцентом на достижения для указанной должности. Запрашивай недостающие факты, не выдумывай опыт, образование или результаты.",audience:"Рекрутеры и руководители по найму",tone:"Professional",format:"Bullet points",extra:"Используй краткие пункты и структуру, удобную для ATS."}},
email:{en:{task:"Draft a concise professional email from the situation and key points I provide. Include a useful subject and a clear next step.",audience:"A colleague, client or partner",tone:"Professional",format:"Detailed explanation",extra:"Do not invent dates, promises, attachments or facts."},ru:{task:"Составь краткое деловое письмо на основе описанной ситуации и ключевых тезисов. Добавь тему и понятный следующий шаг.",audience:"Коллега, клиент или партнёр",tone:"Professional",format:"Detailed explanation",extra:"Не выдумывай даты, обещания, вложения или факты."}},
interview:{en:{task:"Prepare me for a job interview for the role I specify. Create likely questions, answer frameworks and thoughtful questions for the interviewer.",audience:"A job candidate",tone:"Friendly",format:"Step-by-step guide",extra:"Tailor advice to the experience I provide. Do not fabricate achievements."},ru:{task:"Подготовь меня к собеседованию на указанную должность. Составь вероятные вопросы, структуру ответов и вопросы работодателю.",audience:"Кандидат на работу",tone:"Friendly",format:"Step-by-step guide",extra:"Учитывай мой опыт. Не придумывай достижения."}},
research:{en:{task:"Create a research outline with a focused question, scope, key themes, methodology options and source-evaluation criteria.",audience:"A student or researcher",tone:"Academic",format:"Detailed explanation",extra:"Distinguish facts from hypotheses. Do not invent citations or sources."},ru:{task:"Составь план исследования с чётким вопросом, границами темы, основными направлениями, методологией и критериями оценки источников.",audience:"Студент или исследователь",tone:"Academic",format:"Detailed explanation",extra:"Разделяй факты и гипотезы. Не выдумывай источники и цитаты."}},
presentation:{en:{task:"Create a persuasive presentation outline with a clear narrative, slide titles, key messages and suggested visuals.",audience:"A professional audience",tone:"Professional",format:"Bullet points",extra:"Keep one main message per slide and flag claims needing evidence."},ru:{task:"Создай убедительную структуру презентации с логичным повествованием, заголовками слайдов, тезисами и идеями визуализации.",audience:"Профессиональная аудитория",tone:"Professional",format:"Bullet points",extra:"Одна главная мысль на слайд; отмечай тезисы, требующие подтверждения."}},
meeting:{en:{task:"Prepare a focused meeting agenda with topics, time boxes, desired decisions and action-item ownership.",audience:"A project team",tone:"Professional",format:"Table",extra:"Keep timing realistic and distinguish discussion from decisions."},ru:{task:"Подготовь повестку встречи с темами, временем на каждый пункт, ожидаемыми решениями и ответственными.",audience:"Проектная команда",tone:"Professional",format:"Table",extra:"Соблюдай реалистичный тайминг и отделяй обсуждения от решений."}},
marketing:{en:{task:"Develop a practical marketing strategy covering target segments, positioning, channels, content themes, budget assumptions and success metrics.",audience:"A small business owner or marketing team",tone:"Creative",format:"Step-by-step guide",extra:"State assumptions and avoid unsupported performance guarantees."},ru:{task:"Разработай маркетинговую стратегию: целевые сегменты, позиционирование, каналы, темы контента, бюджетные предположения и метрики успеха.",audience:"Владелец малого бизнеса или маркетинговая команда",tone:"Creative",format:"Step-by-step guide",extra:"Обозначай предположения и не обещай неподтверждённых результатов."}},
product:{en:{task:"Write an accurate product description from the details I provide. Highlight benefits, use cases and important specifications.",audience:"Potential customers",tone:"Creative",format:"Bullet points",extra:"Do not invent features, certifications, materials or performance claims."},ru:{task:"Напиши точное описание товара по предоставленным характеристикам. Выдели преимущества, сценарии использования и важные параметры.",audience:"Потенциальные покупатели",tone:"Creative",format:"Bullet points",extra:"Не выдумывай функции, сертификаты, материалы или характеристики."}},
customer:{en:{task:"Draft a helpful customer support response. Acknowledge the concern, explain next steps and use a calm, respectful tone.",audience:"A customer seeking assistance",tone:"Friendly",format:"Detailed explanation",extra:"Do not promise refunds, deadlines or actions unless policy is provided."},ru:{task:"Составь полезный ответ службы поддержки. Признай неудобство, объясни дальнейшие шаги и сохрани уважительный тон.",audience:"Клиент, которому нужна помощь",tone:"Friendly",format:"Detailed explanation",extra:"Не обещай возврат, сроки или действия без соответствующих правил."}},
translation:{en:{task:"Translate the text into the target language and adapt idioms, register and cultural references for the intended audience.",audience:"Readers in the target language",tone:"Professional",format:"Detailed explanation",extra:"Preserve meaning and formatting. Flag ambiguous phrases instead of guessing."},ru:{task:"Переведи текст на указанный язык и адаптируй идиомы, стиль и культурные отсылки для целевой аудитории.",audience:"Читатели на целевом языке",tone:"Professional",format:"Detailed explanation",extra:"Сохраняй смысл и форматирование. Отмечай неоднозначные фразы."}},
data:{en:{task:"Analyze the dataset I provide. Identify trends, anomalies and limitations, then suggest useful next analyses.",audience:"A business or research decision-maker",tone:"Professional",format:"Table",extra:"Show calculations where possible and never fabricate missing data."},ru:{task:"Проанализируй предоставленные данные. Найди тенденции, аномалии и ограничения, затем предложи дальнейшие проверки.",audience:"Руководитель или исследователь",tone:"Professional",format:"Table",extra:"По возможности показывай расчёты и не выдумывай отсутствующие данные."}},

project:{en:{task:"Create an actionable project plan for the initiative I describe. Define outcomes, scope, workstreams, milestones, dependencies, owners, risks and a realistic timeline.",audience:"A project manager and delivery team",tone:"Professional",format:"Table",extra:"Separate confirmed constraints from assumptions. Include measurable acceptance criteria and identify decisions that need an owner."},ru:{task:"Составь практичный план проекта по моему описанию. Определи результаты, границы работ, направления, этапы, зависимости, ответственных, риски и реалистичные сроки.",audience:"Руководитель проекта и команда",tone:"Professional",format:"Table",extra:"Отделяй подтверждённые ограничения от предположений. Добавь измеримые критерии приёмки и решения, для которых нужен ответственный."}},
budget:{en:{task:"Build a practical budget for the project or business scenario I describe. Organize one-time and recurring costs, assumptions, contingencies and monthly cash flow.",audience:"A business owner or project lead",tone:"Professional",format:"Table",extra:"Show formulas and units, distinguish estimates from known costs, and flag missing inputs. Do not invent market prices."},ru:{task:"Составь практичный бюджет для описанного проекта или бизнеса. Раздели разовые и регулярные расходы, предположения, резерв и ежемесячный денежный поток.",audience:"Владелец бизнеса или руководитель проекта",tone:"Professional",format:"Table",extra:"Покажи формулы и единицы измерения, отделяй оценки от известных расходов и укажи недостающие данные. Не выдумывай рыночные цены."}},
productbrief:{en:{task:"Turn the product idea I provide into a concise product brief. Define the user problem, target users, value proposition, core use cases, requirements, non-goals and success metrics.",audience:"A product team and stakeholders",tone:"Professional",format:"Detailed explanation",extra:"Separate user evidence from hypotheses. Prioritize requirements and list the riskiest assumptions to validate."},ru:{task:"Преврати мою идею продукта в краткое продуктовое описание. Определи проблему пользователя, аудиторию, ценностное предложение, основные сценарии, требования, что не входит в объём и метрики успеха.",audience:"Продуктовая команда и заинтересованные стороны",tone:"Professional",format:"Detailed explanation",extra:"Отделяй пользовательские данные от гипотез. Расставь приоритеты требований и перечисли рискованные предположения для проверки."}},
roadmap:{en:{task:"Create a prioritized product roadmap from the goals, users, constraints and ideas I provide. Group initiatives into themes, explain sequencing and define measurable outcomes.",audience:"Product leadership and delivery teams",tone:"Professional",format:"Table",extra:"Prioritize by user value, effort, risk and dependencies. Avoid false date precision and label assumptions clearly."},ru:{task:"Составь приоритизированную дорожную карту продукта на основе целей, пользователей, ограничений и идей. Сгруппируй инициативы по направлениям, объясни порядок и определи измеримые результаты.",audience:"Руководители продукта и команды разработки",tone:"Professional",format:"Table",extra:"Расставляй приоритеты по ценности для пользователей, трудозатратам, рискам и зависимостям. Не создавай ложную точность сроков, явно отмечай предположения."}},
travel:{en:{task:"Create a practical travel itinerary from my destination, dates, interests and constraints. Organize days by area and use realistic pacing.",audience:"A traveler planning a trip",tone:"Friendly",format:"Step-by-step guide",extra:"Label estimates and remind me to verify opening hours, transport and booking requirements."},ru:{task:"Составь маршрут путешествия с учётом направления, дат, интересов и ограничений. Распредели дни по районам и соблюдай реалистичный темп.",audience:"Путешественник, планирующий поездку",tone:"Friendly",format:"Step-by-step guide",extra:"Отмечай оценки и напоминай проверять часы работы, транспорт и бронирование."}},
decision:{
en:{task:"Help me make a well-reasoned decision between the options I provide. First clarify the decision goal and constraints. Build a comparison matrix using explicit criteria, explain suggested criterion weights, score each option with evidence and confidence levels, identify deal-breakers and trade-offs, run a sensitivity check on the most important weights, and finish with a conditional recommendation plus the next action. If evidence is missing, label it and ask focused questions instead of inventing scores.",audience:"A person making a consequential personal or professional choice",tone:"Professional",format:"Table",extra:"Separate facts, estimates and preferences. Do not treat arbitrary numeric scores as objective truth; explain the scoring scale and show how the conclusion changes if priorities change."},
ru:{task:"Помоги принять обоснованное решение между вариантами, которые я предоставлю. Сначала уточни цель решения и ограничения. Построй сравнительную матрицу по явным критериям, объясни предлагаемые веса критериев, оцени каждый вариант на основе фактов и уровня уверенности, выяви критические ограничения и компромиссы, проверь чувствительность результата к самым важным весам и заверши условной рекомендацией и следующим действием. Если данных не хватает, отметь пробелы и задай конкретные вопросы, не выдумывая оценки.",audience:"Человек, принимающий важное личное или профессиональное решение",tone:"Professional",format:"Table",extra:"Отделяй факты, оценки и предпочтения. Не выдавай условные числовые баллы за объективную истину: объясни шкалу и покажи, как вывод меняется при других приоритетах."}
}
};


const STORAGE_KEYS={favorites:'useful-ai-tools-favorites-v1',custom:'useful-ai-tools-custom-templates-v1',history:'useful-ai-tools-generation-history-v1',library:'useful-ai-tools-saved-prompts-v1'};
let favorites=[];
let customTemplates=[];
let generationHistory=[];
let savedPrompts=[];
const HISTORY_LIMIT=20;
const isValidTimestamp=value=>Number.isFinite(value)&&Number.isFinite(new Date(value).getTime());

function readStored(key,fallback){
try{const raw=localStorage.getItem(key);return raw===null?fallback:JSON.parse(raw);}catch(e){return fallback;}
}
function writeStored(key,value){
try{localStorage.setItem(key,JSON.stringify(value));return true;}catch(e){return false;}
}
function writeStoredBatch(entries){
const previous=new Map();
try{
entries.forEach(([key,value])=>previous.set(key,localStorage.getItem(key)));
for(const [key,value] of entries)localStorage.setItem(key,JSON.stringify(value));
return true;
}catch(e){
for(const [key,raw] of previous){
try{if(raw===null)localStorage.removeItem(key);else localStorage.setItem(key,raw);}catch(rollbackError){}
}
return false;
}
}
function loadUserTemplates(){
const savedFavorites=readStored(STORAGE_KEYS.favorites,[]);
const savedCustom=readStored(STORAGE_KEYS.custom,[]);
customTemplates=Array.isArray(savedCustom)?savedCustom.filter(item=>
item&&typeof item.id==='string'&&item.id.startsWith('custom-')&&
typeof item.name==='string'&&item.name.trim().length>0&&item.name.length<=50&&
item.data&&typeof item.data.task==='string'&&item.data.task.trim().length>0&&
typeof item.data.audience==='string'&&
['Professional','Friendly','Creative','Academic','Simple and clear'].includes(item.data.tone)&&
['Step-by-step guide','Detailed explanation','Bullet points','Table','Short summary'].includes(item.data.format)&&
typeof item.data.extra==='string'
):[];
const validIds=new Set([...Object.keys(promptTemplates),...customTemplates.map(item=>item.id)]);
favorites=Array.isArray(savedFavorites)?[...new Set(savedFavorites.filter(id=>typeof id==='string'&&validIds.has(id)))]:[];
}
function loadGenerationHistory(){
 const saved=readStored(STORAGE_KEYS.history,[]);
 generationHistory=Array.isArray(saved)?saved.filter(item=>
  item&&typeof item.id==='string'&&typeof item.prompt==='string'&&item.prompt.length>0&&
  typeof item.task==='string'&&typeof item.audience==='string'&&
  ['Professional','Friendly','Creative','Academic','Simple and clear'].includes(item.tone)&&
  ['Step-by-step guide','Detailed explanation','Bullet points','Table','Short summary'].includes(item.format)&&
  typeof item.extra==='string'&&isValidTimestamp(item.createdAt)
 ).slice(0,HISTORY_LIMIT):[];
}
function loadSavedPrompts(){
 const saved=readStored(STORAGE_KEYS.library,[]);
 savedPrompts=Array.isArray(saved)?saved.filter(item=>item&&typeof item.id==='string'&&typeof item.prompt==='string'&&item.prompt.length>0&&typeof item.task==='string'&&typeof item.audience==='string'&&['Professional','Friendly','Creative','Academic','Simple and clear'].includes(item.tone)&&['Step-by-step guide','Detailed explanation','Bullet points','Table','Short summary'].includes(item.format)&&typeof item.extra==='string'&&isValidTimestamp(item.createdAt)).slice(0,100):[];
}
function addToLibrary(id){
 const entry=generationHistory.find(item=>item.id===id);if(!entry)return;
 const status=document.getElementById('status');
 if(savedPrompts.some(item=>item.prompt===entry.prompt)){status.textContent=translations[lang].alreadySaved;return;}
 const next=[entry,...savedPrompts].slice(0,100);
 if(!writeStored(STORAGE_KEYS.library,next)){status.textContent=translations[lang].storageError;return;}
 savedPrompts=next;renderSavedPrompts();status.textContent=translations[lang].savedToLibrary;
}
function renderSavedPrompts(){
 const list=document.getElementById('savedPromptList');if(!list)return;
 const t=translations[lang];list.replaceChildren();
 const query=(document.getElementById('savedPromptSearch')?.value||'').trim().toLocaleLowerCase();
 const sort=document.getElementById('savedPromptSort')?.value||'newest';
 const tagFilter=document.getElementById('savedPromptTagFilter');
 const selectedTag=tagFilter?.value||'';
 if(tagFilter){const tags=[...new Set(savedPrompts.flatMap(entry=>(entry.tags||'').split(',').map(tag=>tag.trim()).filter(Boolean)))].sort((a,b)=>a.localeCompare(b,lang));tagFilter.replaceChildren();const all=document.createElement('option');all.value='';all.textContent=t.tagFilterAll;tagFilter.append(all);tags.forEach(tag=>{const option=document.createElement('option');option.value=tag;option.textContent=tag;tagFilter.append(option);});tagFilter.value=tags.includes(selectedTag)?selectedTag:'';}
 const entries=[...savedPrompts].filter(entry=>(!selectedTag||(entry.tags||'').split(',').map(tag=>tag.trim()).includes(selectedTag))&&[entry.title,entry.templateName,entry.task,entry.prompt,entry.tags,entry.notes].filter(Boolean).join(' ').toLocaleLowerCase().includes(query));
 entries.sort((a,b)=>sort==='oldest'?a.createdAt-b.createdAt:sort==='az'?(a.title||a.templateName||a.task).localeCompare(b.title||b.templateName||b.task,lang):b.createdAt-a.createdAt);
 document.getElementById('savedPromptEmpty').textContent=t.libraryEmpty;
 document.getElementById('savedPromptEmpty').hidden=savedPrompts.length>0;
 const noResults=document.getElementById('savedPromptNoResults');noResults.textContent=t.libraryNoResults;noResults.hidden=savedPrompts.length===0||entries.length>0;
 entries.forEach(entry=>{
  const item=document.createElement('article');item.className='history-item saved-prompt-item';item.dataset.savedPromptId=entry.id;
  const heading=document.createElement('h3');heading.textContent=entry.title||entry.templateName||entry.task;
  const date=document.createElement('time');date.dateTime=new Date(entry.createdAt).toISOString();date.textContent=new Date(entry.createdAt).toLocaleString(lang==='ru'?'ru-RU':'en-GB');
  const preview=document.createElement('p');preview.textContent=entry.task;
  const details=document.createElement('p');details.className='saved-prompt-details';details.textContent=[entry.tags?((lang==='ru'?'Теги: ':'Tags: ')+entry.tags):'',entry.notes?((lang==='ru'?'Заметка: ':'Note: ')+entry.notes):''].filter(Boolean).join(' · ');
  const restore=document.createElement('button');restore.type='button';restore.dataset.action='restore-saved';restore.textContent=t.restorePrompt;
  const copy=document.createElement('button');copy.type='button';copy.className='secondary';copy.dataset.action='copy-saved';copy.textContent=t.copyPrompt;
  const edit=document.createElement('button');edit.type='button';edit.className='secondary';edit.dataset.action='edit-saved';edit.textContent=t.editDetails;
  const remove=document.createElement('button');remove.type='button';remove.className='secondary';remove.dataset.action='remove-saved';remove.textContent=t.removeFromLibrary;
  item.append(heading,date,preview,details,restore,copy,edit,remove);list.append(item);
 });
}
function editSavedPrompt(id){
 const entry=savedPrompts.find(item=>item.id===id);if(!entry)return;
 const item=document.querySelector(`.saved-prompt-item[data-saved-prompt-id="${CSS.escape(id)}"]`);if(!item)return;
 item.querySelector('.saved-prompt-details')?.remove();
 item.querySelectorAll('button').forEach(button=>button.hidden=true);
 const form=document.createElement('div');form.className='saved-prompt-editor';
 const titleLabel=document.createElement('label');titleLabel.textContent=translations[lang].titleLabel;
 const title=document.createElement('input');title.type='text';title.maxLength=120;title.value=entry.title||entry.templateName||entry.task;titleLabel.append(title);
 const tagsLabel=document.createElement('label');tagsLabel.textContent=translations[lang].tagsLabel;
 const tags=document.createElement('input');tags.type='text';tags.maxLength=200;tags.value=entry.tags||'';tagsLabel.append(tags);
 const notesLabel=document.createElement('label');notesLabel.textContent=translations[lang].notesLabel;
 const notes=document.createElement('textarea');notes.maxLength=1000;notes.value=entry.notes||'';notesLabel.append(notes);
 const save=document.createElement('button');save.type='button';save.textContent=translations[lang].saveDetails;
 const cancel=document.createElement('button');cancel.type='button';cancel.className='secondary';cancel.textContent=translations[lang].cancelEdit;
 save.addEventListener('click',()=>{const next=savedPrompts.map(value=>value.id===id?{...value,title:title.value.trim()||value.templateName||value.task,tags:tags.value.split(',').map(tag=>tag.trim()).filter(Boolean).join(', '),notes:notes.value.trim()}:value);if(!writeStored(STORAGE_KEYS.library,next)){document.getElementById('status').textContent=translations[lang].storageError;return;}savedPrompts=next;renderSavedPrompts();});
 cancel.addEventListener('click',renderSavedPrompts);
 form.append(titleLabel,tagsLabel,notesLabel,save,cancel);item.append(form);title.focus();
}
function removeSavedPrompt(id){
 const next=savedPrompts.filter(item=>item.id!==id);
 if(!writeStored(STORAGE_KEYS.library,next)){document.getElementById('status').textContent=translations[lang].storageError;return;}
 savedPrompts=next;renderSavedPrompts();
}
function saveGenerationHistory(entry){
 const next=[entry,...generationHistory].slice(0,HISTORY_LIMIT);
 if(!writeStored(STORAGE_KEYS.history,next))return false;
 generationHistory=next;
 renderHistory();
 return true;
}
function renderHistory(){
 const list=document.getElementById('historyList');
 if(!list)return;
 const t=translations[lang];
 list.replaceChildren();
 const query=(document.getElementById('historySearch')?.value||'').trim().toLocaleLowerCase();
 const entries=generationHistory.filter(entry=>[entry.templateName,entry.task,entry.prompt].filter(Boolean).join(' ').toLocaleLowerCase().includes(query));
 document.getElementById('historyEmpty').hidden=generationHistory.length>0;
 document.getElementById('historyNoResults').textContent=t.historyNoResults;
 document.getElementById('historyNoResults').hidden=generationHistory.length===0||entries.length>0;
 document.getElementById('clearHistoryBtn').hidden=generationHistory.length===0;
 entries.forEach(entry=>{
  const item=document.createElement('article');item.className='history-item';item.dataset.historyId=entry.id;
  const heading=document.createElement('h3');heading.textContent=entry.templateName||entry.task;
  const date=document.createElement('time');date.dateTime=new Date(entry.createdAt).toISOString();date.textContent=new Date(entry.createdAt).toLocaleString(lang==='ru'?'ru-RU':'en-GB');
  const preview=document.createElement('p');preview.textContent=entry.task;
  const restore=document.createElement('button');restore.type='button';restore.className='history-restore';restore.dataset.action='restore';restore.textContent=t.restorePrompt;
  const save=document.createElement('button');save.type='button';save.dataset.action='save';save.textContent=t.saveToLibrary;
  const copy=document.createElement('button');copy.type='button';copy.className='secondary';copy.dataset.action='copy-history';copy.textContent=t.copyPrompt;
  const remove=document.createElement('button');remove.type='button';remove.className='secondary history-delete';remove.dataset.action='delete';remove.textContent=t.deletePrompt;
  item.append(heading,date,preview,restore,save,copy,remove);list.append(item);
 });
}
async function copyWorkspacePrompt(prompt){
 const status=document.getElementById('status');
 try{
  if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(prompt);}
  else{
   const temporary=document.createElement('textarea');temporary.value=prompt;temporary.setAttribute('readonly','');temporary.style.position='fixed';temporary.style.opacity='0';document.body.append(temporary);temporary.select();
   const copied=document.execCommand('copy');temporary.remove();if(!copied)throw new Error('Clipboard unavailable');
  }
  status.textContent=translations[lang].promptCopied;
 }catch(error){status.textContent=translations[lang].copyFailed;}
}
function syncPromptReadiness(){
 ['task','audience','extra'].forEach(id=>{
  const field=document.getElementById(id);
  if(field)field.dispatchEvent(new Event('input',{bubbles:true}));
 });
}

function restoreHistoryEntry(id){
 const entry=generationHistory.find(item=>item.id===id);if(!entry)return;
 document.getElementById('task').value=entry.task;
 document.getElementById('audience').value=entry.audience;
 document.getElementById('tone').value=entry.tone;
 document.getElementById('format').value=entry.format;
 document.getElementById('extra').value=entry.extra;
 document.getElementById('result').value=entry.prompt;
 syncPromptReadiness();
 document.getElementById('status').textContent=translations[lang].ready;
 document.getElementById('builderHeading').scrollIntoView({behavior:'smooth',block:'start'});
}
function deleteHistoryEntry(id){
 const next=generationHistory.filter(item=>item.id!==id);
 if(!writeStored(STORAGE_KEYS.history,next)){document.getElementById('status').textContent=translations[lang].storageError;return;}
 generationHistory=next;renderHistory();
}
function clearGenerationHistory(){
 if(!generationHistory.length)return;
 if(!writeStored(STORAGE_KEYS.history,[])){document.getElementById('status').textContent=translations[lang].storageError;return;}
 clearedHistorySnapshot=generationHistory.map(entry=>({...entry}));
 generationHistory=[];renderHistory();
 document.getElementById('undoClearHistoryBtn').hidden=false;
 document.getElementById('status').textContent=translations[lang].historyCleared;
}
function undoClearGenerationHistory(){
 if(!clearedHistorySnapshot)return;
 if(!writeStored(STORAGE_KEYS.history,clearedHistorySnapshot)){document.getElementById('status').textContent=translations[lang].storageError;return;}
 generationHistory=clearedHistorySnapshot;
 clearedHistorySnapshot=null;
 renderHistory();
 document.getElementById('undoClearHistoryBtn').hidden=true;
 document.getElementById('status').textContent=translations[lang].historyRestored;
}
function selectedTemplateId(){return document.getElementById('templateSelect').value;}
function isFavorite(id){return favorites.includes(id);}
function refreshTemplateControls(){
const id=selectedTemplateId();
const t=translations[lang];
const favoriteButton=document.getElementById('favoriteBtn');
if(favoriteButton){
const favorite=isFavorite(id);
favoriteButton.textContent=favorite?t.favoriteRemove:t.favoriteAdd;
favoriteButton.setAttribute('aria-pressed',String(favorite));
}
const custom=customTemplates.some(item=>item.id===id);
const deleteButton=document.getElementById('deleteTemplateBtn');
if(deleteButton)deleteButton.disabled=!custom;
}
function rebuildTemplateOptions(){
const select=document.getElementById('templateSelect');
const current=select.value;
select.querySelectorAll('option[data-custom="true"]').forEach(option=>option.remove());
customTemplates.forEach(item=>{
const option=document.createElement('option');
option.value=item.id;option.textContent=item.name;option.dataset.custom='true';
select.appendChild(option);
});
if([...select.options].some(option=>option.value===current))select.value=current;
filterTemplates();refreshTemplateControls();
}
function toggleFavorite(){
const id=selectedTemplateId();
const previous=favorites;
const next=isFavorite(id)?favorites.filter(value=>value!==id):[...favorites,id];
const ok=writeStored(STORAGE_KEYS.favorites,next);
favorites=ok?next:previous;
refreshTemplateControls();
document.getElementById('templateStatus').textContent=ok?translations[lang].favoriteSaved:translations[lang].storageError;
}
function saveCustomTemplate(){
const name=document.getElementById('customName').value.trim();
const t=translations[lang];
if(!name){document.getElementById('templateStatus').textContent=t.nameRequired;document.getElementById('customName').focus();return;}
const id='custom-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);
const data={task:document.getElementById('task').value.trim(),audience:document.getElementById('audience').value.trim(),tone:document.getElementById('tone').value,format:document.getElementById('format').value,extra:document.getElementById('extra').value.trim()};
if(!data.task){document.getElementById('templateStatus').textContent=translations[lang].empty;document.getElementById('task').focus();return;}
customTemplates.push({id,name,data});
if(!writeStored(STORAGE_KEYS.custom,customTemplates)){customTemplates.pop();document.getElementById('templateStatus').textContent=t.storageError;return;}
rebuildTemplateOptions();document.getElementById('templateSelect').value=id;document.getElementById('customName').value='';
refreshTemplateControls();document.getElementById('templateStatus').textContent=t.savedCustom;
}
function deleteCustomTemplate(){
const id=selectedTemplateId();
if(!customTemplates.some(item=>item.id===id)){document.getElementById('templateStatus').textContent=translations[lang].notCustom;return;}
const previousCustom=customTemplates;
const previousFavorites=favorites;
const nextCustom=customTemplates.filter(item=>item.id!==id);
const nextFavorites=favorites.filter(value=>value!==id);
if(!writeStoredBatch([[STORAGE_KEYS.custom,nextCustom],[STORAGE_KEYS.favorites,nextFavorites]])){
customTemplates=previousCustom;
favorites=previousFavorites;
document.getElementById('templateStatus').textContent=translations[lang].storageError;
return;
}
customTemplates=nextCustom;
favorites=nextFavorites;
document.getElementById('templateSelect').value='business';rebuildTemplateOptions();
document.getElementById('templateStatus').textContent=translations[lang].deletedCustom;
}

const templateCategories={business:'business',social:'business',marketing:'business',product:'business',customer:'writing',email:'writing',translation:'writing',learning:'learning',research:'learning',coding:'technology',data:'technology',resume:'career',interview:'career',presentation:'career',meeting:'career',travel:'lifestyle',project:'career',budget:'business',productbrief:'business',roadmap:'career',decision:'career'};
function filterTemplates(){
const category=activeTemplateCategory;
const query=document.getElementById('templateSearch').value.trim().toLocaleLowerCase();
[...document.getElementById('templateSelect').options].forEach(option=>{
const id=option.value;
const custom=customTemplates.find(item=>item.id===id);
const preset=promptTemplates[id];
const searchableContent=custom
? [custom.name,custom.data.task,custom.data.audience,custom.data.extra,custom.data.tone,custom.data.format]
: [option.textContent,id,...(preset?['en','ru'].flatMap(language=>{const data=preset[language];return [data.task,data.audience,data.extra,data.tone,data.format];}):[])];
const matches=searchableContent.filter(Boolean).join(' ').toLocaleLowerCase().includes(query);
const favoriteMatch=!document.getElementById('favoritesOnly').checked||isFavorite(id);
const categoryMatch=(custom?'custom':templateCategories[id]||'custom')===category||category==='all';
option.hidden=!(matches&&favoriteMatch&&categoryMatch);
});
const visibleCount=[...document.getElementById('templateSelect').options].filter(option=>!option.hidden).length;
const t=translations[lang];
document.getElementById('templateCount').textContent=t.templateCount(visibleCount);
document.getElementById('templateEmpty').textContent=t.templateEmpty;
document.getElementById('templateEmpty').hidden=visibleCount>0;
document.getElementById('resetTemplateFilters').textContent=t.resetFilters;
document.getElementById('resetTemplateFilters').hidden=visibleCount>0;
renderTemplateCards();
}

function renderTemplateCards(){
const container=document.getElementById('templateCards');
if(!container)return;
const select=document.getElementById('templateSelect');
const selected=selectedTemplateId();
container.replaceChildren();
[...select.options].filter(option=>!option.hidden).forEach(option=>{
const id=option.value;
const custom=customTemplates.find(item=>item.id===id);
const data=custom?custom.data:promptTemplates[id]?.[lang];
const category=custom?'custom':templateCategories[id]||'custom';
const card=document.createElement('button');
card.type='button';
card.className='template-card'+(id===selected?' selected':'');
card.dataset.templateId=id;
card.setAttribute('aria-pressed',String(id===selected));
const title=document.createElement('span');title.className='template-card-title';title.textContent=option.textContent;
const tag=document.createElement('span');tag.className='template-card-category';tag.textContent=translations[lang].categories[category];
const description=document.createElement('span');description.className='template-card-description';description.textContent=(data?.task||'').replace(/\\s+/g,' ').trim();
card.append(title,tag,description);
if(isFavorite(id)){const star=document.createElement('span');star.className='template-card-favorite';star.textContent='★';star.setAttribute('aria-label',lang==='ru'?'В избранном':'Favorite');card.append(star);}
container.append(card);
});
const selectedOption=[...select.options].find(option=>option.value===selected);
const selectedCustom=customTemplates.find(item=>item.id===selected);
const selectedData=selectedCustom?selectedCustom.data:promptTemplates[selected]?.[lang];
const preview=document.getElementById('selectedTemplatePreview');
if(preview&&selectedOption){
document.getElementById('selectedTemplateLabel').textContent=translations[lang].selectedTemplateLabel;
document.getElementById('selectedTemplateName').textContent=selectedOption.textContent;
document.getElementById('selectedTemplateDescription').textContent=(selectedData?.task||'').replace(/\\s+/g,' ').trim();
preview.hidden=false;
}else if(preview){preview.hidden=true;}
const empty=document.getElementById('templateEmpty');
if(empty)empty.hidden=container.children.length>0;
}

function applyTemplate(){
const id=selectedTemplateId();
const custom=customTemplates.find(item=>item.id===id);
const preset=custom?custom.data:promptTemplates[id][lang];
document.getElementById('task').value=preset.task;
document.getElementById('audience').value=preset.audience;
document.getElementById('tone').value=preset.tone;
document.getElementById('format').value=preset.format;
document.getElementById('extra').value=preset.extra;
refreshTemplateControls();
syncPromptReadiness();
}

function generate(saveToHistory=true){
const t=translations[lang];
const task=document.getElementById('task').value.trim();
if(!task){document.getElementById('status').textContent=t.empty;document.getElementById('task').focus();return;}
const audience=document.getElementById('audience').value.trim()||(lang==='ru'?'Общая аудитория':'General audience');
const tone=document.getElementById('tone').value;
const format=document.getElementById('format').value;
const extra=document.getElementById('extra').value.trim()||(lang==='ru'?'Нет дополнительных требований':'No additional requirements');

const prompt=`${t.role}

${t.taskWord}
${task}

${t.audienceWord}
${audience}

${t.toneWord}
${lang==='ru'?toneValues[tone]:tone}

${t.formatWord}
${lang==='ru'?formatValues[format]:format}

${t.extraWord}
${extra}

${t.instruction}`;

document.getElementById('result').value=prompt;
 syncPromptReadiness();
 const selectedId=selectedTemplateId();
 const selectedOption=document.querySelector('#templateSelect option:checked');
 const entry={id:`history-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,prompt,task,audience,tone,format,extra,templateId:selectedId,templateName:selectedOption?.textContent||'',createdAt:Date.now()};
 if(saveToHistory){
  const saved=saveGenerationHistory(entry);
  document.getElementById('status').textContent=saved?t.ready:t.storageError;
 }else{
  document.getElementById('status').textContent=lang==='ru'?'Промпт создан и не сохранён в истории генераций.':'Prompt created and not saved to generation history.';
 }
}

async function copyPrompt(){
const result=document.getElementById('result');
const t=translations[lang];
if(!result.value){document.getElementById('status').textContent=t.noPrompt;return;}
try{
if(navigator.clipboard&&window.isSecureContext){
await navigator.clipboard.writeText(result.value);
}else{
result.focus();
result.select();
const copied=document.execCommand('copy');
if(!copied) throw new Error('Clipboard copy was not available');
}
document.getElementById('status').textContent=t.copied;
}catch(e){
result.focus();
result.select();
document.getElementById('status').textContent=t.copyError;
}
}

function clearAll(){
document.getElementById('task').value='';
document.getElementById('audience').value='';
document.getElementById('extra').value='';
syncPromptReadiness();
document.getElementById('result').value='';
document.getElementById('status').textContent=translations[lang].cleared;
document.getElementById('tone').selectedIndex=0;
document.getElementById('format').selectedIndex=0;
}

loadUserTemplates();
loadGenerationHistory();
loadSavedPrompts();
rebuildTemplateOptions();
document.getElementById('enBtn').addEventListener('click',()=>setLang('en'));
document.getElementById('ruBtn').addEventListener('click',()=>setLang('ru'));
document.getElementById('templateSearch').addEventListener('input',filterTemplates);
document.getElementById('resetTemplateFilters').addEventListener('click',()=>{document.getElementById('templateSearch').value='';document.getElementById('favoritesOnly').checked=false;activeTemplateCategory='all';document.querySelectorAll('.category-chip').forEach(chip=>{const active=chip.dataset.category==='all';chip.classList.toggle('active',active);chip.setAttribute('aria-pressed',String(active));});filterTemplates();});
document.getElementById('templateCards').addEventListener('click',event=>{
const card=event.target.closest('button[data-template-id]');
if(!card)return;
document.getElementById('templateSelect').value=card.dataset.templateId;
refreshTemplateControls();
renderTemplateCards();
applyTemplate();
});
document.getElementById('templateCategories').addEventListener('click',event=>{
const button=event.target.closest('button[data-category]');
if(!button)return;
activeTemplateCategory=button.dataset.category;
document.querySelectorAll('.category-chip').forEach(chip=>{
const active=chip===button;
chip.classList.toggle('active',active);
chip.setAttribute('aria-pressed',String(active));
});
filterTemplates();
});
document.getElementById('templateSelect').addEventListener('change',()=>{refreshTemplateControls();renderTemplateCards();applyTemplate();});

document.getElementById('favoriteBtn').addEventListener('click',toggleFavorite);
document.getElementById('favoritesOnly').addEventListener('change',filterTemplates);
document.getElementById('saveTemplateBtn').addEventListener('click',saveCustomTemplate);
document.getElementById('deleteTemplateBtn').addEventListener('click',deleteCustomTemplate);
document.getElementById('generateBtn').addEventListener('click',generate);
document.getElementById('copyBtn').addEventListener('click',copyPrompt);
document.getElementById('clearBtn').addEventListener('click',clearAll);
document.getElementById('clearHistoryBtn').addEventListener('click',clearGenerationHistory);
document.getElementById('undoClearHistoryBtn').addEventListener('click',undoClearGenerationHistory);
document.getElementById('historySearch').addEventListener('input',renderHistory);
document.getElementById('savedPromptSearch').addEventListener('input',renderSavedPrompts);
document.getElementById('savedPromptTagFilter').addEventListener('change',renderSavedPrompts);
document.getElementById('savedPromptSort').addEventListener('change',renderSavedPrompts);
document.getElementById('savedPromptList').addEventListener('click',event=>{
 const button=event.target.closest('button[data-action]');const item=event.target.closest('.saved-prompt-item');if(!button||!item)return;
 if(button.dataset.action==='restore-saved')restoreHistoryEntry(item.dataset.savedPromptId);
 if(button.dataset.action==='edit-saved')editSavedPrompt(item.dataset.savedPromptId);
 if(button.dataset.action==='remove-saved')removeSavedPrompt(item.dataset.savedPromptId);
});
document.getElementById('savedPromptList').addEventListener('click',event=>{
 const button=event.target.closest('button[data-action]');const item=event.target.closest('.saved-prompt-item');if(!button||!item)return;
 if(button.dataset.action==='copy-saved'){const entry=savedPrompts.find(value=>value.id===item.dataset.savedPromptId);if(entry)copyWorkspacePrompt(entry.prompt);}
});
document.getElementById('historyList').addEventListener('click',event=>{
 const button=event.target.closest('button[data-action]');
 const item=event.target.closest('.history-item');
 if(!button||!item)return;
 if(button.dataset.action==='restore')restoreHistoryEntry(item.dataset.historyId);
 if(button.dataset.action==='save')addToLibrary(item.dataset.historyId);
 if(button.dataset.action==='copy-history'){const entry=generationHistory.find(value=>value.id===item.dataset.historyId);if(entry)copyWorkspacePrompt(entry.prompt);}
 if(button.dataset.action==='delete')deleteHistoryEntry(item.dataset.historyId);
});
setLang('en');


(() => {
  const keys = {
    favorites: 'useful-ai-tools-favorites-v1',
    custom: 'useful-ai-tools-custom-templates-v1',
    history: 'useful-ai-tools-generation-history-v1',
    library: 'useful-ai-tools-saved-prompts-v1'
  };
  const presets = ['business','social','learning','coding','resume','email','interview','research','presentation','meeting','marketing','product','customer','translation','data','travel','project','budget','productbrief','roadmap','decision'];
  const tones = ['Professional','Friendly','Creative','Academic','Simple and clear'];
  const formats = ['Step-by-step guide','Detailed explanation','Bullet points','Table','Short summary'];
  const validEntry = item => item && typeof item.id === 'string' && typeof item.prompt === 'string' && item.prompt.length > 0 && typeof item.task === 'string' && typeof item.audience === 'string' && tones.includes(item.tone) && formats.includes(item.format) && typeof item.extra === 'string' && isValidTimestamp(item.createdAt);
  const validCustom = item => item && typeof item.id === 'string' && item.id.startsWith('custom-') && typeof item.name === 'string' && item.name.trim().length > 0 && item.name.length <= 50 && item.data && typeof item.data.task === 'string' && item.data.task.trim().length > 0 && typeof item.data.audience === 'string' && tones.includes(item.data.tone) && formats.includes(item.data.format) && typeof item.data.extra === 'string';
  const text = (en, ru) => document.documentElement.lang === 'ru' ? ru : en;
  const status = document.getElementById('backupStatus');
  const exportButton = document.getElementById('exportDataBtn');
  const fileInput = document.getElementById('importDataFile');
  if (!status || !exportButton || !fileInput) return;

  const readArray = key => {
    const raw = localStorage.getItem(key);
    if (raw === null) return [];
    const value = JSON.parse(raw);
    if (!Array.isArray(value)) throw new Error('Invalid stored data');
    return value;
  };
  const makeBackup = () => ({
    app: 'Useful AI Tools',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data: {
      favorites: readArray(keys.favorites),
      customTemplates: readArray(keys.custom),
      history: readArray(keys.history),
      library: readArray(keys.library)
    }
  });
  const validateBackup = backup => {
    if (!backup || backup.app !== 'Useful AI Tools' || backup.schemaVersion !== 1 || !backup.data) return null;
    const d = backup.data;
    if (!Array.isArray(d.favorites) || !Array.isArray(d.customTemplates) || !Array.isArray(d.history) || !Array.isArray(d.library)) return null;
    if (!d.customTemplates.every(validCustom) || !d.history.every(validEntry) || !d.library.every(validEntry)) return null;
    if (!d.favorites.every(id => typeof id === 'string')) return null;
    const custom = d.customTemplates.slice(0, 100);
    const validIds = new Set([...presets, ...custom.map(item => item.id)]);
    return {
      favorites: [...new Set(d.favorites.filter(id => validIds.has(id)))],
      custom,
      history: d.history.slice(0, 20),
      library: d.library.slice(0, 100)
    };
  };
  const writeBatch = entries => {
    const previous = new Map();
    try {
      for (const [key] of entries) previous.set(key, localStorage.getItem(key));
      for (const [key, value] of entries) localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      for (const [key, value] of previous) {
        try { if (value === null) localStorage.removeItem(key); else localStorage.setItem(key, value); } catch (rollbackError) {}
      }
      return false;
    }
  };
  exportButton.addEventListener('click', () => {
    try {
      const backup = makeBackup();
      const blob = new Blob([JSON.stringify(backup, null, 2)], {type: 'application/json'});
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'useful-ai-tools-backup.json';
      document.body.append(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      status.textContent = text('Backup exported. Keep the file somewhere safe.', 'Резервная копия создана. Сохраните файл в надёжном месте.');
    } catch (error) {
      status.textContent = text('Could not read browser data for export.', 'Не удалось прочитать данные браузера для экспорта.');
    }
  });
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    try {
      if (file.size > 2 * 1024 * 1024) throw new Error('File too large');
      const backup = JSON.parse(await file.text());
      const data = validateBackup(backup);
      if (!data) throw new Error('Unsupported backup');
      const entries = [[keys.favorites, data.favorites], [keys.custom, data.custom], [keys.history, data.history], [keys.library, data.library]];
      if (!writeBatch(entries)) throw new Error('Storage write failed');
      status.textContent = text('Backup restored. Reload the page to refresh all sections.', 'Резервная копия восстановлена. Обновите страницу, чтобы обновить все разделы.');
    } catch (error) {
      status.textContent = text('Import failed. Choose a valid Useful AI Tools backup file.', 'Импорт не выполнен. Выберите корректный файл резервной копии Useful AI Tools.');
    } finally {
      fileInput.value = '';
    }
  });
  document.getElementById('enBtn')?.addEventListener('click', () => {
    document.getElementById('backupHeading').textContent = 'Backup and restore';
    document.getElementById('backupDescription').textContent = 'Export your prompts and settings to a JSON file, or restore them in another browser.';
    document.getElementById('importDataLabel').textContent = 'Import backup file';
    exportButton.textContent = 'Export my data';
  });
  document.getElementById('ruBtn')?.addEventListener('click', () => {
    document.getElementById('backupHeading').textContent = 'Резервная копия и восстановление';
    document.getElementById('backupDescription').textContent = 'Экспортируйте промпты и настройки в JSON-файл или восстановите их в другом браузере.';
    document.getElementById('importDataLabel').textContent = 'Импорт файла резервной копии';
    exportButton.textContent = 'Экспортировать мои данные';
  });
})();

// Task-first workflow: turn raw meeting notes into a structured follow-up prompt.
// This prepares a prompt for an external AI assistant; it does not call an AI API.
(() => {
  const notes = document.getElementById('meetingNotes');
  const audience = document.getElementById('meetingAudience');
  const goal = document.getElementById('meetingGoal');
  const button = document.getElementById('meetingGenerateBtn');
  const status = document.getElementById('meetingWorkflowStatus');
  const privateMode = document.getElementById('meetingPrivateMode');
  const privateModeLabel = document.getElementById('meetingPrivateModeLabel');
  if (!notes || !audience || !goal || !button || !status || !privateMode || !privateModeLabel) return;

  const copy = {
    en: {
      empty: 'Add your meeting notes first.',
      task: 'Turn these meeting notes into a practical follow-up package:',
      missingGoal: 'No additional outcome specified.',
      requirements: 'Create: (1) a concise meeting recap, (2) confirmed decisions, (3) an action-item table with owner and deadline only when explicitly stated, (4) open questions and risks, and (5) a ready-to-edit follow-up email. Do not invent decisions, owners, dates or commitments. Mark missing details as “Not specified”. Keep the tone professional and the output easy to scan.',
      ready: 'Follow-up prompt created below. Review it, then copy it into your AI assistant.',
      privateReady: 'Follow-up prompt created without saving it to generation history.'
    },
    ru: {
      empty: 'Сначала добавьте заметки встречи.',
      task: 'Преобразуй эти заметки встречи в практический пакет дальнейших действий:',
      missingGoal: 'Дополнительный результат не указан.',
      requirements: 'Подготовь: (1) краткое резюме встречи, (2) подтверждённые решения, (3) таблицу задач с ответственными и сроками только если они прямо указаны, (4) открытые вопросы и риски, (5) черновик письма по итогам встречи. Не выдумывай решения, ответственных, даты или обязательства. Отмечай отсутствующие сведения как «Не указано». Используй деловой тон и удобную структуру.',
      ready: 'Промпт создан ниже. Проверь его и скопируй в свой ИИ-помощник.',
      privateReady: 'Промпт создан без сохранения в истории генераций.'
    }
  };

  const setWorkflowLanguage = () => {
    const ru = lang === 'ru';
    const t = ru ? {
      heading: 'Создайте промпт по заметкам встречи', description: 'Подготовьте запрос для ИИ-помощника: резюме, подтверждённые решения, задачи и черновик письма по итогам встречи.',
      notes: 'Добавьте заметки встречи',
      notesHint: 'Черновые заметки, решения, вопросы и следующие шаги...',
      audience: 'Кому отправить итоги?',
      audienceHint: 'Например: команда проекта и заказчик',
      goal: 'Какой следующий результат нужен? (необязательно)',
      goalHint: 'Например: согласовать объём и начать пилот',
      privacy: 'Заметки остаются в этом браузере. По умолчанию созданный промпт сохраняется в локальной истории генераций. Запрос к ИИ не отправляется.',
      privateChoice: 'Не сохранять этот промпт в истории генераций',
      button: 'Создать промпт для итогов встречи'
    } : {
      heading: 'Create a follow-up prompt from meeting notes', description: 'Build a prompt for your AI assistant to produce a recap, confirmed decisions, action items and a follow-up email draft.',
      notes: 'Paste your meeting notes',
      notesHint: 'Raw notes, decisions, questions and next steps...',
      audience: 'Who should receive the follow-up?',
      audienceHint: 'e.g. Project team and client',
      goal: 'What should happen next? (optional)',
      goalHint: 'e.g. Confirm scope and start the pilot',
      privacy: 'Your notes stay in this browser. By default, the generated prompt is saved in local generation history. No AI request is sent.',
      privateChoice: 'Do not save this prompt to generation history',
      button: 'Build follow-up prompt'
    };
    document.getElementById('workflowHeading').textContent = t.heading;
    document.getElementById('workflowDescription').textContent = t.description;
    document.getElementById('workflowNotesLabel').textContent = t.notes;
    notes.placeholder = t.notesHint;
    document.getElementById('workflowAudienceLabel').textContent = t.audience;
    audience.placeholder = t.audienceHint;
    document.getElementById('workflowGoalLabel').textContent = t.goal;
    goal.placeholder = t.goalHint;
    document.getElementById('workflowPrivacy').textContent = t.privacy;
    privateModeLabel.textContent = t.privateChoice;
    button.textContent = t.button;
  };

  button.addEventListener('click', () => {
    const meetingNotes = notes.value.trim();
    const t = copy[lang === 'ru' ? 'ru' : 'en'];
    if (!meetingNotes) {
      status.textContent = t.empty;
      notes.focus();
      return;
    }
    const ru = lang === 'ru';
    document.getElementById('task').value = t.task + '\n\n' + meetingNotes;
    document.getElementById('audience').value = audience.value.trim() || (ru ? 'Участники встречи' : 'Meeting participants');
    document.getElementById('tone').value = 'Professional';
    document.getElementById('format').value = 'Table';
    const nextOutcome = goal.value.trim() || t.missingGoal;
    document.getElementById('extra').value = (ru ? 'Желаемый следующий результат: ' : 'Desired next outcome: ') + nextOutcome + '\n\n' + t.requirements;
    generate(!privateMode.checked);
    status.textContent = privateMode.checked ? t.privateReady : t.ready;
    document.getElementById('result').scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });

  document.getElementById('enBtn')?.addEventListener('click', setWorkflowLanguage);
  document.getElementById('ruBtn')?.addEventListener('click', setWorkflowLanguage);
  setWorkflowLanguage();
})();


// Live prompt-readiness guidance. This checks only whether useful context is present;
// it does not score content quality or transmit any field values.
(() => {
  const task = document.getElementById('task');
  const audience = document.getElementById('audience');
  const extra = document.getElementById('extra');
  const summary = document.getElementById('readinessSummary');
  if (!task || !audience || !extra || !summary) return;

  const messages = {
    en: {
      start: 'Add a task to begin checking your prompt.',
      ready: 'A task is provided. You can generate your prompt.',
      richer: 'A task is provided. Add an audience or constraints if they matter.',
      task: 'Task description is required',
      taskDone: 'Task description added',
      audience: 'Audience helps tailor the result (optional)',
      audienceDone: 'Audience specified',
      extra: 'Constraints and context improve precision (optional)',
      extraDone: 'Additional context provided'
    },
    ru: {
      start: 'Добавьте задачу, чтобы проверить полноту вводных.',
      ready: 'Задача указана. Можно создавать промпт.',
      richer: 'Задача указана. При необходимости добавьте аудиторию или ограничения.',
      task: 'Описание задачи обязательно',
      taskDone: 'Описание задачи добавлено',
      audience: 'Аудитория помогает точнее настроить результат (необязательно)',
      audienceDone: 'Аудитория указана',
      extra: 'Контекст и ограничения повышают точность (необязательно)',
      extraDone: 'Дополнительный контекст указан'
    }
  };

  const update = () => {
    const t = messages[lang === 'ru' ? 'ru' : 'en'];
    document.getElementById('readinessHeading').textContent = lang === 'ru' ? 'Готовность промпта' : 'Prompt readiness';
    const hasTask = Boolean(task.value.trim());
    const hasAudience = Boolean(audience.value.trim());
    const hasExtra = Boolean(extra.value.trim());
    const setItem = (id, done, required, doneText, emptyText) => {
      const item = document.getElementById(id);
      item.dataset.state = done ? 'complete' : (required ? 'missing' : 'optional');
      item.querySelector('span:last-child').textContent = done ? doneText : emptyText;
    };
    setItem('readinessTask', hasTask, true, t.taskDone, t.task);
    setItem('readinessAudience', hasAudience, false, t.audienceDone, t.audience);
    setItem('readinessExtra', hasExtra, false, t.extraDone, t.extra);
    summary.textContent = !hasTask ? t.start : (hasAudience && hasExtra ? t.ready : t.richer);
    summary.dataset.ready = String(hasTask);
  };

  [task, audience, extra].forEach(field => field.addEventListener('input', update));
  document.getElementById('enBtn')?.addEventListener('click', update);
  document.getElementById('ruBtn')?.addEventListener('click', update);
  update();
})();
