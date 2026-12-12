import { LanguageCode } from '../lib/i18n.tsx';

export type ToolGuideId =
  | 'tz-map'
  | 'world-clock'
  | 'compare'
  | 'tz-converter'
  | 'city-diff'
  | 'dst'
  | 'unix'
  | 'date-calc'
  | 'calendar'
  | 'age'
  | 'sun-moon'
  | 'stopwatch'
  | 'timer'
  | 'alarm';

export interface ToolGuideFaq {
  q: string;
  a: string;
}

export interface ToolGuideContent {
  heading: string;
  summary: string;
  points: [string, string, string];
  faqs: [ToolGuideFaq, ToolGuideFaq];
}

type LocalizedGuide = Record<LanguageCode, ToolGuideContent>;

function g(
  heading: string,
  summary: string,
  points: [string, string, string],
  faqs: [ToolGuideFaq, ToolGuideFaq]
): ToolGuideContent {
  return { heading, summary, points, faqs };
}

export const TOOL_GUIDES: Record<ToolGuideId, LocalizedGuide> = {
  'tz-map': {
    es: g(
      'Sobre el Mapa de Husos Horarios',
      'Este mapa interactivo proyecta las fronteras reales de los husos horarios políticos del mundo (incluyendo zonas nacionales unificadas como China en UTC+8 y desfases fraccionarios como India en UTC+5:30) sobre la curva solar día/noche en vivo.',
      [
        'Pasa el cursor o toca cualquier país o territorio para resaltar su zona horaria política real (por ejemplo, toda China se ilumina de forma continua en UTC+8).',
        'Activa o desactiva la capa solar para visualizar qué regiones están de día, en crepúsculo o de noche.',
        'Pasa el cursor por los puntos de ciudad o haz clic en cualquier tarjeta inferior para abrir su reloj principal.'
      ],
      [
        { q: '¿Por qué toda China comparte el mismo huso horario (UTC+8)?', a: 'Aunque geográficamente abarca cinco meridianos, China adoptó oficialmente un único horario nacional (hora estándar de Pekín, UTC+8) en todo su territorio.' },
        { q: '¿Existen husos de media hora o 45 minutos?', a: 'Sí. Países como India (UTC+5:30), Irán (UTC+3:30), Nepal (UTC+5:45) o Terranova (UTC-3:30) aparecen resaltados directamente en el mapa con su hora exacta.' }
      ]
    ),
    en: g(
      'About the World Time Zone Map',
      'This interactive map renders real-world political time zone borders (including unified nationwide zones like China on UTC+8 and fractional offsets like India on UTC+5:30) overlaid with the live solar day and night curve.',
      [
        'Hover or tap any country or region to highlight its actual political time zone (hovering anywhere in China highlights the entire country on UTC+8).',
        'Toggle the Solar Day/Night layer to see which regions are in daylight, twilight, or night.',
        'Hover over city markers for live local times or click any city card below to open its primary clock.'
      ],
      [
        { q: 'Why does all of China share one single time zone (UTC+8)?', a: 'Even though China spans five geographic meridians from east to west, it officially uses a single nationwide standard time (Beijing Time, UTC+8) across the entire country.' },
        { q: 'Does the map support half-hour and 45-minute offsets?', a: 'Yes. Regions such as India (UTC+5:30), Iran (UTC+3:30), Nepal (UTC+5:45), and Central Australia (UTC+9:30) highlight directly with their exact offset and live clock.' }
      ]
    ),
    pt: g(
      'Sobre o Mapa de Fusos Horários',
      'Este mapa interativo exibe as fronteiras reais dos fusos horários políticos do mundo (incluindo zonas unificadas como a China em UTC+8 e frações como a Índia em UTC+5:30) com a curva solar dia/noite em tempo real.',
      [
        'Passe o cursor ou toque em qualquer país ou região para destacar seu fuso real (toda a China se ilumina em UTC+8).',
        'Ative ou desative a camada solar para identificar regiões em luz do dia, crepúsculo ou noite.',
        'Passe o cursor sobre as cidades no mapa ou clique nos cartões abaixo para abrir o relógio principal.'
      ],
      [
        { q: 'Por que toda a China usa o mesmo fuso horário (UTC+8)?', a: 'Embora abranja cinco meridianos geográficos, a China adota oficialmente um único horário nacional (Horário de Pequim, UTC+8) em todo o seu território.' },
        { q: 'O mapa inclui fusos de meia hora ou 45 minutos?', a: 'Sim. Lugares como Índia (UTC+5:30), Irã (UTC+3:30) e Nepal (UTC+5:45) são destacados diretamente no mapa com sua hora exata.' }
      ]
    ),
    fr: g(
      'À propos de la Carte des Fuseaux Horaires',
      'Cette carte interactive affiche les véritables frontières politiques des fuseaux horaires (dont les zones nationales unifiées comme la Chine à UTC+8 et les décalages fractionnaires comme l’Inde à UTC+5:30) avec la courbe solaire jour/nuit en direct.',
      [
        'Survolez ou touchez un pays ou une région pour illuminer son fuseau officiel réel (toute la Chine s’affiche en UTC+8).',
        'Activez ou masquez la couche solaire pour voir les zones éclairées ou dans la nuit.',
        'Survolez les villes sur la carte ou cliquez sur une carte ci-dessous pour ouvrir son horloge principale.'
      ],
      [
        { q: 'Pourquoi toute la Chine utilise-t-elle un seul fuseau horaire (UTC+8) ?', a: 'Bien qu’elle s’étende sur cinq méridiens géographiques, la Chine applique officiellement une heure nationale unique (UTC+8) sur l’ensemble de son territoire.' },
        { q: 'La carte gère-t-elle les décalages de 30 ou 45 minutes ?', a: 'Oui, l’Inde (UTC+5:30), l’Iran (UTC+3:30) ou le Népal (UTC+5:45) s’affichent directement sur la carte avec leur heure exacte.' }
      ]
    ),
    ru: g(
      'О карте часовых поясов',
      'Интерактивная карта показывает реальные политические границы часовых поясов мира (включая единый пояс Китая UTC+8 и дробные смещения вроде Индии UTC+5:30) с живой линией дня и ночи.',
      [
        'Наведите курсор или нажмите на страну, чтобы подсветить её реальный пояс (весь Китай целиком выделяется как UTC+8).',
        'Включайте и отключайте слой дня и ночи для оценки освещённости регионов.',
        'Наведите на точку города для мгновенной подсказки или откройте карточку города ниже.'
      ],
      [
        { q: 'Почему весь Китай живёт в одном часовом поясе (UTC+8)?', a: 'Несмотря на то что территория Китая охватывает пять географических меридианов, в стране официально действует единое пекинское время (UTC+8).' },
        { q: 'Поддерживаются ли получасовые пояса?', a: 'Да, Индия (UTC+5:30), Иран (UTC+3:30) и Непал (UTC+5:45) подсвечиваются на карте со своим точным смещением.' }
      ]
    ),
    zh: g(
      '关于世界时区地图',
      '本交互式地图按真实国际行政边界绘制全球时区（包括横跨五个经度带但全国统一的东八区 UTC+8 中国时间，以及印度 UTC+5:30 等半小时时区），并实时叠加太阳昼夜分界线。',
      [
        '悬停或轻触任意国家或地区即可高亮显示其真实标准时区（悬停中国任意地区都会整片高亮东八区）。',
        '可随时切换太阳昼夜图层，直观分辨白天、黄昏与夜晚区域。',
        '悬停地图城市圆点可实时预览当地时间，点击下方卡片可打开主时钟。'
      ],
      [
        { q: '为什么中国全境都使用同一时区（UTC+8）？', a: '尽管中国东西跨度跨越五个地理经度时区，但全国统一采用东八区北京时间（UTC+8）作为标准时间。' },
        { q: '地图支持半小时或 45 分钟时区吗？', a: '支持。印度（UTC+5:30）、伊朗（UTC+3:30）和尼泊尔（UTC+5:45）等都会直接按实际偏移量高亮并显示准确时间。' }
      ]
    ),
    ja: g(
      '世界タイムゾーンマップについて',
      'このインタラクティブ地図は実際の政治的タイムゾーン境界（東西5経度帯にわたり全国統一の中国 UTC+8 や、インド UTC+5:30 などの30分・45分単位の時差を含む）とリアルタイムの昼夜境界線を表示します。',
      [
        '国や地域にカーソルを合わせるかタップすると、実際の公式タイムゾーンがハイライトされます（中国全土が UTC+8 として一体表示されます）。',
        '昼夜レイヤーを切り替えて、各地の昼・薄明・夜をひと目で確認できます。',
        '都市の点にカーソルを合わせると現地時刻が浮かび上がり、下のカードから詳細時計を開けます。'
      ],
      [
        { q: 'なぜ中国全土が単一のタイムゾーン（UTC+8）なのですか？', a: '中国は地理的には5つの経度帯にまたがっていますが、国内で単一の標準時（北京時間・UTC+8）を公式に採用しています。' },
        { q: '30分や45分単位の時差も地図上で確認できますか？', a: 'はい。インド（UTC+5:30）、イラン（UTC+3:30）、ネパール（UTC+5:45）なども地図上でそのまま選択して正確な時刻を確認できます。' }
      ]
    ),
    ar: g(
      'حول خريطة المناطق الزمنية',
      'تعرض هذه الخريطة التفاعلية الحدود السياسية الفعلية للمناطق الزمنية حول العالم (بما في ذلك المناطق الموحدة مثل الصين على UTC+8 والفروق الكسرية مثل الهند على UTC+5:30) مع منحنى الليل والنهار الشمسي المباشر.',
      [
        'مرّر المؤشر أو المس أي دولة لتظليل منطقتها الزمنية الفعلية (تُضاء الصين بأكملها كمنطقة واحدة على UTC+8).',
        'فعّل أو عطّل طبقة الليل والنهار لمعرفة المناطق المضاءة حاليًا.',
        'مرّر المؤشر فوق نقاط المدن لمعاينة الوقت أو اضغط على أي بطاقة أدناه لفتح ساعتها الرئيسية.'
      ],
      [
        { q: 'لماذا تستخدم الصين بأكملها منطقة زمنية واحدة (UTC+8)؟', a: 'رغم امتداد الصين عبر خمسة خطوط طول جغرافية، تعتمد الدولة رسميًا توقيتًا وطنيًا موحدًا (توقيت بكين UTC+8) في جميع أرجائها.' },
        { q: 'هل تدعم الخريطة مناطق نصف الساعة أو 45 دقيقة؟', a: 'نعم، تُبرز الخريطة دولًا مثل الهند (UTC+5:30) وإيران (UTC+3:30) ونيبال (UTC+5:45) بفارقها الدقيق مباشرة.' }
      ]
    ),
    hi: g(
      'विश्व समय क्षेत्र मानचित्र के बारे में',
      'यह इंटरैक्टिव मानचित्र दुनिया के वास्तविक राजनीतिक समय क्षेत्रों (जैसे पूरे चीन के लिए एकसमान UTC+8 और भारत के लिए UTC+5:30) को लाइव सौर दिन-रात वक्र के साथ दिखाता है।',
      [
        'किसी भी देश या क्षेत्र पर होवर या टैप करके उसका वास्तविक समय क्षेत्र देखें (चीन में कहीं भी होवर करने पर पूरा चीन UTC+8 के रूप में हाइलाइट होता है)।',
        'दिन और रात के क्षेत्र देखने के लिए सौर परत को चालू या बंद करें।',
        'शहर बिंदुओं पर होवर करके स्थानीय समय देखें या मुख्य घड़ी खोलने के लिए नीचे कार्ड पर क्लिक करें।'
      ],
      [
        { q: 'पूरा चीन एक ही समय क्षेत्र (UTC+8) का उपयोग क्यों करता है?', a: 'भौगोलिक रूप से पाँच देशांतर क्षेत्रों में फैले होने के बावजूद, चीन पूरे देश में आधिकारिक तौर पर एक ही मानक समय (UTC+8) का उपयोग करता है।' },
        { q: 'क्या मानचित्र आधे या 45 मिनट के समय क्षेत्र भी दिखाता है?', a: 'हाँ, भारत (UTC+5:30), ईरान (UTC+3:30) और नेपाल (UTC+5:45) मानचित्र पर सीधे अपने सटीक अंतर के साथ हाइलाइट होते हैं।' }
      ]
    ),
    bn: g(
      'বিশ্ব সময় অঞ্চল মানচিত্র সম্পর্কে',
      'এই ইন্টারঅ্যাক্টিভ মানচিত্রটি বিশ্বের প্রকৃত রাজনৈতিক সময় অঞ্চলের সীমা (যেমন পুরো চীনের একক UTC+8 অঞ্চল এবং ভারতের UTC+5:30) ও সরাসরি সৌর দিন-রাতের রেখা প্রদর্শন করে।',
      [
        'যেকোনো দেশ বা অঞ্চলে হোভার বা ট্যাপ করে তার প্রকৃত সময় অঞ্চল হাইলাইট করুন (চীনের যেকোনো স্থানে হোভার করলে পুরো চীন UTC+8 হিসেবে আলোকিত হয়)।',
        'কোথায় দিন বা রাত তা দেখতে সৌর স্তরটি চালু বা বন্ধ করুন।',
        'শহরের বিন্দুতে হোভার করে লাইভ সময় দেখুন বা মূল ঘড়ি খুলতে নিচের কার্ডে ক্লিক করুন।'
      ],
      [
        { q: 'পুরো চীন কেন একই সময় অঞ্চল (UTC+8) ব্যবহার করে?', a: 'ভৌগোলিকভাবে পাঁচটি দ্রাঘিমাংশীয় অঞ্চলে বিস্তৃত হলেও চীন আনুষ্ঠানিকভাবে সারা দেশে একটি একক মান সময় (বেইজিং সময়, UTC+8) অনুসরণ করে।' },
        { q: 'মানচিত্রে কি আধা ঘণ্টা বা ৪৫ মিনিটের সময় অঞ্চল দেখা যায়?', a: 'হ্যাঁ, ভারত (UTC+5:30), ইরান (UTC+3:30) এবং নেপাল (UTC+5:45) মানচিত্রে তাদের সঠিক পার্থক্যসহ সরাসরি হাইলাইট হয়।' }
      ]
    )
  },
  'world-clock': {
    es: g(
      'Sobre el Reloj Mundial en Vivo',
      'Consulta la hora exacta sincronizada de las principales capitales y centros financieros del mundo, agrupados en un tablero claro con estado laboral.',
      [
        'Fija tus ciudades frecuentes para compararlas al instante sin volver a buscarlas.',
        'Identifica de un vistazo dónde es horario laboral, de día o de noche.',
        'Todos los relojes se ajustan automáticamente al horario de verano (DST) vigente.'
      ],
      [
        { q: '¿Los relojes se actualizan con el cambio de hora (DST)?', a: 'Sí. Usamos la base oficial IANA para aplicar cada cambio estacional de forma automática.' },
        { q: '¿La hora está sincronizada?', a: 'Sí, utiliza el mismo motor horario calibrado por red que el reloj principal de Time 941.' }
      ]
    ),
    en: g(
      'About the Live World Clock',
      'Track exact synchronized local times across global capitals and financial hubs in a single scannable dashboard with business-hour context.',
      [
        'Pin your priority cities to monitor them side by side without searching again.',
        'Spot at a glance where offices are open, in daylight, or asleep.',
        'All clocks update automatically for current Daylight Saving Time (DST) rules.'
      ],
      [
        { q: 'Do clocks adjust automatically for DST?', a: 'Yes. Every city uses official IANA time zone rules so seasonal shifts apply automatically.' },
        { q: 'Are these clocks synchronized?', a: 'Yes, they share the same network-calibrated time engine as the main Time 941 clock.' }
      ]
    ),
    pt: g(
      'Sobre o Relógio Mundial ao Vivo',
      'Acompanhe a hora exata sincronizada das principais capitais e centros financeiros em um painel limpo com indicador de horário comercial.',
      [
        'Fixe suas cidades mais usadas para compará-las rapidamente.',
        'Veja de imediato onde é dia, noite ou horário de expediente.',
        'Todos os fusos seguem automaticamente as regras atuais de horário de verão.'
      ],
      [
        { q: 'Os horários mudam sozinhos no horário de verão?', a: 'Sim, usamos as regras oficiais IANA para aplicar cada mudança sazonal.' },
        { q: 'Os relógios são sincronizados?', a: 'Sim, utilizam o mesmo motor calibrado por rede do relógio principal.' }
      ]
    ),
    fr: g(
      'À propos de l’Horloge Mondiale en Direct',
      'Suivez l’heure exacte synchronisée des grandes métropoles mondiales dans un tableau clair avec indication des heures ouvrées.',
      [
        'Épinglez vos villes favorites pour les garder sous les yeux.',
        'Repérez d’un coup d’œil les villes de jour, de nuit ou en heures de bureau.',
        'Les passages à l’heure d’été sont appliqués automatiquement.'
      ],
      [
        { q: 'L’heure d’été est-elle gérée automatiquement ?', a: 'Oui, chaque ville s’appuie sur la base officielle IANA.' },
        { q: 'Les horloges sont-elles synchronisées ?', a: 'Oui, elles partagent le moteur calibré par réseau de Time 941.' }
      ]
    ),
    ru: g(
      'О мировых часах',
      'Отслеживайте точное синхронизированное время в крупнейших городах и деловых центрах мира с подсказками о рабочих часах.',
      [
        'Закрепляйте нужные города для быстрого ежедневного контроля.',
        'Мгновенно определяйте, где сейчас день, ночь или рабочее время.',
        'Переход на летнее и зимнее время учитывается автоматически.'
      ],
      [
        { q: 'Учитывается ли сезонный перевод часов?', a: 'Да, используются актуальные правила базы IANA.' },
        { q: 'Время синхронизировано?', a: 'Да, все часы работают от единого откалиброванного источника.' }
      ]
    ),
    zh: g(
      '关于实时世界时钟',
      '在一个清晰面板中实时查看全球主要城市与金融中心的同步时间，并附带工作时段提示。',
      [
        '可固定常用城市，无需重复搜索即可并排查看。',
        '一眼区分各地处于白天、夜晚还是办公时间。',
        '自动适配各国夏令时规则变化。'
      ],
      [
        { q: '夏令时会自动切换吗？', a: '是的，基于官方 IANA 时区数据库自动更新。' },
        { q: '时间是同步校准的吗？', a: '是的，与主时钟共享同一网络校准时间引擎。' }
      ]
    ),
    ja: g(
      'リアルタイム世界時計について',
      '世界の主要都市・金融ハブの正確な同期時刻を、営業時間ステータスとともに一覧で確認できます。',
      [
        'よく使う都市をピン留めして並べて比較できます。',
        '昼・夜・営業時間の状況をひと目で把握できます。',
        'サマータイム（DST）の切り替えにも自動対応します。'
      ],
      [
        { q: 'サマータイムは自動反映されますか？', a: 'はい、公式 IANA タイムゾーン定義に従って自動更新されます。' },
        { q: '時刻は同期されていますか？', a: 'はい、Time 941 のメイン時計と同じ補正エンジンを使用しています。' }
      ]
    ),
    ar: g(
      'حول الساعة العالمية المباشرة',
      'تابع التوقيت الدقيق المتزامن لأبرز العواصم والمراكز المالية العالمية في لوحة واضحة مع مؤشر ساعات العمل.',
      [
        'ثبّت مدنك المفضلة لمراقبتها جنبًا إلى جنب دون إعادة البحث.',
        'اعرف فورًا أين يسود النهار أو الليل أو أوقات الدوام.',
        'تُحدَّث جميع الساعات تلقائيًا مع التوقيت الصيفي.'
      ],
      [
        { q: 'هل يتغير الوقت تلقائيًا مع التوقيت الصيفي؟', a: 'نعم، تعتمد كل مدينة على قواعد IANA الرسمية.' },
        { q: 'هل الساعات متزامنة؟', a: 'نعم، تستخدم نفس محرك المزامنة الشبكية للساعة الرئيسية.' }
      ]
    ),
    hi: g(
      'लाइव विश्व घड़ी के बारे में',
      'दुनिया के प्रमुख शहरों और वित्तीय केंद्रों का सटीक सिंक किया गया समय और कार्य-घंटों की स्थिति एक ही जगह देखें।',
      [
        'बार-बार खोजे बिना तुलना करने के लिए अपने पसंदीदा शहर पिन करें।',
        'एक नज़र में जानें कि कहाँ दिन, रात या ऑफिस का समय है।',
        'सभी घड़ियाँ डेलाइट सेविंग टाइम (DST) के अनुसार स्वतः अपडेट होती हैं।'
      ],
      [
        { q: 'क्या DST अपने आप लागू होता है?', a: 'हाँ, हर शहर आधिकारिक IANA समय क्षेत्र नियमों का पालन करता है।' },
        { q: 'क्या ये घड़ियाँ सिंक हैं?', a: 'हाँ, ये मुख्य Time 941 घड़ी के समान नेटवर्क-कैलिब्रेटेड इंजन का उपयोग करती हैं।' }
      ]
    ),
    bn: g(
      'লাইভ বিশ্ব ঘড়ি সম্পর্কে',
      'একটি পরিষ্কার ড্যাশবোর্ডে বিশ্বের প্রধান শহর ও আর্থিক কেন্দ্রগুলোর সিঙ্ক করা সঠিক সময় এবং অফিস সময়ের অবস্থা দেখুন।',
      [
        'সহজে তুলনা করতে আপনার প্রয়োজনীয় শহরগুলো পিন করে রাখুন।',
        'এক নজরে বুঝে নিন কোথায় দিন, রাত বা কাজের সময় চলছে।',
        'সব ঘড়ি স্বয়ংক্রিয়ভাবে ডে-লাইট সেভিং টাইম (DST) অনুসরণ করে।'
      ],
      [
        { q: 'DST কি স্বয়ংক্রিয়ভাবে আপডেট হয়?', a: 'হ্যাঁ, প্রতিটি শহর অফিসিয়াল IANA নিয়ম মেনে চলে।' },
        { q: 'ঘড়িগুলো কি সিঙ্ক করা?', a: 'হ্যাঁ, মূল Time 941 ঘড়ির একই নেটওয়ার্ক-ক্যালিব্রেটেড ইঞ্জিন ব্যবহার করে।' }
      ]
    )
  },
  compare: {
    es: g(
      'Sobre el Planificador de Reuniones',
      'Encuentra la mejor franja horaria para equipos internacionales comparando horas laborales, horarios nocturnos y cambios de fecha en una línea de tiempo de 24 horas.',
      [
        'Desliza la barra horaria para simular cualquier hora futura y ver el equivalente exacto en cada ciudad.',
        'La franja destacada señala las horas con mayor coincidencia laboral sin madrugones ni trasnochos.',
        'Exporta la reunión elegida a tu calendario en formato .ics o comparte el enlace.'
      ],
      [
        { q: '¿Cómo se elige la mejor hora sugerida?', a: 'Priorizamos el intervalo donde todas las ciudades coinciden dentro de horario laboral estándar (9:00–18:00).' },
        { q: '¿Funciona si algún país cambia de día?', a: 'Sí, la tarjeta indica explícitamente +1 día o -1 día cuando la reunión cruza la medianoche.' }
      ]
    ),
    en: g(
      'About the Meeting Planner',
      'Find the fairest overlap for distributed teams by comparing working hours, sleeping hours, and date rollovers across a 24-hour timeline.',
      [
        'Scrub along the 24-hour slider to preview any future time across all selected cities.',
        'Highlighted windows show where standard business hours overlap.',
        'Download an .ics calendar invite or share the exact comparison URL in one click.'
      ],
      [
        { q: 'How is the best meeting slot chosen?', a: 'It scores each hour to maximize standard 9:00–18:00 business-hour overlap and avoid late-night hours.' },
        { q: 'Does it handle next-day or previous-day shifts?', a: 'Yes, date badges clearly mark +1 day or -1 day whenever a slot crosses midnight.' }
      ]
    ),
    pt: g(
      'Sobre o Planejador de Reuniões',
      'Encontre o melhor horário para equipes globais comparando expediente, descanso e virada de dia em uma linha do tempo de 24 horas.',
      [
        'Arraste o seletor de 24 horas para simular qualquer horário futuro em todas as cidades.',
        'Os destaques mostram a melhor interseção de horário comercial.',
        'Exporte o convite em .ics ou compartilhe o link da comparação.'
      ],
      [
        { q: 'Como o melhor horário é calculado?', a: 'Priorizamos a faixa em que mais cidades estão em horário comercial padrão (9h–18h).' },
        { q: 'Ele avisa quando muda o dia?', a: 'Sim, exibe +1 dia ou -1 dia sempre que cruzar a meia-noite.' }
      ]
    ),
    fr: g(
      'À propos du Planificateur de Réunions',
      'Trouvez le créneau idéal pour vos équipes internationales en comparant heures ouvrées, nuit et changement de date sur 24 heures.',
      [
        'Faites glisser le curseur 24h pour tester n’importe quel créneau dans toutes les villes.',
        'La zone mise en avant indique le meilleur chevauchement de bureau.',
        'Exportez un fichier .ics ou partagez le lien en un clic.'
      ],
      [
        { q: 'Comment le meilleur créneau est-il choisi ?', a: 'Nous privilégions la plage où la majorité des participants est entre 9h et 18h.' },
        { q: 'Les changements de jour sont-ils indiqués ?', a: 'Oui, un repère +1 jour ou -1 jour apparaît dès que minuit est franchi.' }
      ]
    ),
    ru: g(
      'О планировщике встреч',
      'Подбирайте удобное время для международных команд, сравнивая рабочие часы, ночь и смену даты на 24-часовой шкале.',
      [
        'Передвигайте ползунок на 24 часа для проверки любого будущего времени.',
        'Подсвеченный интервал показывает лучшее совпадение рабочих часов.',
        'Экспортируйте встречу в .ics или делитесь ссылкой на подбор.'
      ],
      [
        { q: 'Как определяется лучшее время?', a: 'Алгоритм ищет часы, когда большинство участников находится в рабочем окне 9:00–18:00.' },
        { q: 'Учитывается ли переход через полночь?', a: 'Да, при смене даты отображается пометка +1 день или -1 день.' }
      ]
    ),
    zh: g(
      '关于会议时间规划器',
      '在 24 小时时间轴上对比各地工作与休息时段，为跨时区团队快速找到最合理的会议窗口。',
      [
        '拖动 24 小时滑块即可预览任意时间点在各城市的对应时刻。',
        '高亮区间标出工作时间重合度最高的时段。',
        '支持一键导出 .ics 日历文件或分享对比链接。'
      ],
      [
        { q: '系统如何推荐最佳时段？', a: '优先匹配各城市均处于 9:00–18:00 标准工作时间内的交集。' },
        { q: '跨天时会提示吗？', a: '会的，跨越午夜时会明确标注 +1 天或 -1 天。' }
      ]
    ),
    ja: g(
      'ミーティングプランナーについて',
      '24時間タイムラインで各地の営業時間・深夜帯・日付変更を比較し、グローバルチームに最適な会議時間を見つけます。',
      [
        '24時間スライダーを動かして、任意の時刻を全都市で同時にプレビューできます。',
        'ハイライト表示により、営業時間が重なる最適な枠がすぐ分かります。',
        '.ics カレンダー出力や比較URLの共有もワンクリックで行えます。'
      ],
      [
        { q: '最適な時間帯はどう選ばれますか？', a: '各都市の標準営業時間（9:00〜18:00）が最も多く重なる時間帯を優先します。' },
        { q: '日付をまたぐ場合も分かりますか？', a: 'はい、0時をまたぐと +1日 / -1日 のバッジが明示されます。' }
      ]
    ),
    ar: g(
      'حول مخطط الاجتماعات',
      'اعثر على أفضل وقت مشترك للفرق الدولية عبر مقارنة ساعات العمل والراحة وتبدل التاريخ على شريط 24 ساعة.',
      [
        'حرّك شريط الساعات الـ 24 لمعاينة أي وقت مستقبلي عبر كل المدن المختارة.',
        'تُظهر الفترات المميزة أفضل تقاطع لساعات العمل الرسمية.',
        'صدّر الدعوة بصيغة .ics أو شارك رابط المقارنة بضغطة واحدة.'
      ],
      [
        { q: 'كيف يُختار أفضل وقت للاجتماع؟', a: 'يتم تفضيل الساعات التي تتقاطع فيها أوقات العمل الرسمية (9:00–18:00) لدى الجميع.' },
        { q: 'هل يوضح تغير اليوم؟', a: 'نعم، يظهر تنبيه +1 يوم أو -1 يوم عند تجاوز منتصف الليل.' }
      ]
    ),
    hi: g(
      'मीटिंग प्लानर के बारे में',
      '24-घंटे की टाइमलाइन पर कार्य घंटों, नींद के समय और तारीख बदलाव की तुलना करके वैश्विक टीमों के लिए सबसे उचित समय चुनें।',
      [
        'सभी चुने गए शहरों में किसी भी समय को देखने के लिए 24-घंटे स्लाइडर घुमाएँ।',
        'हाइलाइट किए गए स्लॉट कामकाजी घंटों का सबसे अच्छा मिलान दिखाते हैं।',
        'एक क्लिक में .ics कैलेंडर फाइल डाउनलोड करें या लिंक साझा करें।'
      ],
      [
        { q: 'सबसे अच्छा मीटिंग समय कैसे चुना जाता है?', a: 'हम उन घंटों को प्राथमिकता देते हैं जहाँ अधिकतर शहर 9:00–18:00 कार्य समय में हों।' },
        { q: 'क्या तारीख बदलने की जानकारी मिलती है?', a: 'हाँ, मध्यरात्रि पार होने पर +1 दिन या -1 दिन स्पष्ट दिखता है।' }
      ]
    ),
    bn: g(
      'মিটিং প্ল্যানার সম্পর্কে',
      '২৪ ঘণ্টার টাইমলাইনে অফিস সময়, বিশ্রামের সময় ও তারিখ পরিবর্তন তুলনা করে আন্তর্জাতিক দলের জন্য সেরা মিটিং সময় খুঁজুন।',
      [
        'যেকোনো সময় পরীক্ষা করতে ২৪ ঘণ্টার স্লাইডারটি সরান।',
        'হাইলাইট করা অংশটি কর্মঘণ্টার সেরা মিল দেখায়।',
        'এক ক্লিকে .ics ক্যালেন্ডার ফাইল ডাউনলোড বা লিংক শেয়ার করুন।'
      ],
      [
        { q: 'সেরা মিটিং সময় কীভাবে নির্ধারিত হয়?', a: 'সবচেয়ে বেশি শহর ৯:০০–১৮:০০ অফিস সময়ের মধ্যে থাকে এমন ঘণ্টাগুলোকে অগ্রাধিকার দেওয়া হয়।' },
        { q: 'দিন পরিবর্তন হলে কি বোঝা যায়?', a: 'হ্যাঁ, মধ্যরাত পার হলে +১ দিন বা -১ দিন ব্যাজ দেখানো হয়।' }
      ]
    )
  },
  'tz-converter': {
    es: g(
      'Sobre el Conversor de Siglas Horarias',
      'Convierte al instante siglas como EST, PST, CST, CET, UTC, GMT o IST con detección automática de horario de verano y tabla completa de 24 horas.',
      [
        'Cambia la fecha si necesitas planificar una conversión en otra época del año.',
        'Desambigua siglas repetidas como CST (EE. UU., China o Cuba) antes de enviar una cita.',
        'Revisa la tabla inferior para consultar de una vez las 24 horas del día.'
      ],
      [
        { q: '¿Por qué EST y EDT son distintos?', a: 'EST es el horario estándar de invierno (UTC-5) y EDT es el de verano (UTC-4). El conversor detecta cuál aplica según la fecha.' },
        { q: '¿Qué significa CST?', a: 'Puede referirse a Central Standard Time (EE. UU.), China Standard Time o Cuba Standard Time; aquí puedes elegir la región exacta.' }
      ]
    ),
    en: g(
      'About the Time Zone Abbreviation Converter',
      'Convert abbreviations such as EST, PST, CST, CET, UTC, GMT, and IST with automatic DST awareness and a full 24-hour reference table.',
      [
        'Pick any target date to account for upcoming or past Daylight Saving transitions.',
        'Disambiguate shared abbreviations like CST (US, China, or Cuba) with confidence.',
        'Use the 24-hour table below to scan all hours of the day at once.'
      ],
      [
        { q: 'What is the difference between EST and EDT?', a: 'EST is standard time (UTC-5) and EDT is daylight time (UTC-4). The converter applies the right one for your selected date.' },
        { q: 'Why does CST have multiple meanings?', a: 'CST is shared by US Central, China, and Cuba time zones; selecting the region prevents scheduling mistakes.' }
      ]
    ),
    pt: g(
      'Sobre o Conversor de Siglas Horárias',
      'Converta siglas como EST, PST, CST, CET, UTC, GMT e IST com detecção automática de horário de verão e tabela completa de 24 horas.',
      [
        'Escolha qualquer data para considerar mudanças sazonais de horário.',
        'Diferencie siglas repetidas como CST (EUA, China ou Cuba).',
        'Consulte a tabela abaixo para ver todas as 24 horas de uma só vez.'
      ],
      [
        { q: 'Qual a diferença entre EST e EDT?', a: 'EST é o horário padrão (UTC-5) e EDT é o horário de verão (UTC-4).' },
        { q: 'Por que CST aparece mais de uma vez?', a: 'A sigla é usada nos EUA, na China e em Cuba; aqui você escolhe a região correta.' }
      ]
    ),
    fr: g(
      'À propos du Convertisseur de Fuseaux (Sigles)',
      'Convertissez instantanément EST, PST, CST, CET, UTC, GMT ou IST avec gestion automatique de l’heure d’été et tableau sur 24 heures.',
      [
        'Modifiez la date pour tenir compte des changements d’heure saisonniers.',
        'Évitez les confusions sur les sigles partagés comme CST (États-Unis, Chine, Cuba).',
        'Parcourez le tableau complet de 00h à 23h en un clin d’œil.'
      ],
      [
        { q: 'Quelle différence entre EST et EDT ?', a: 'EST est l’heure d’hiver (UTC-5) et EDT l’heure d’été (UTC-4).' },
        { q: 'Pourquoi CST a-t-il plusieurs sens ?', a: 'Ce sigle désigne aussi bien l’heure du Centre américain que la Chine ou Cuba.' }
      ]
    ),
    ru: g(
      'О конвертере аббревиатур часовых поясов',
      'Мгновенный перевод EST, PST, CST, CET, UTC, GMT и IST с учётом летнего времени и полной таблицей на 24 часа.',
      [
        'Выберите нужную дату, чтобы учесть сезонный перевод времени.',
        'Уточняйте одинаковые сокращения вроде CST (США, Китай, Куба).',
        'Используйте таблицу ниже для просмотра всех 24 часов сразу.'
      ],
      [
        { q: 'Чем отличается EST от EDT?', a: 'EST — зимнее время (UTC-5), EDT — летнее время (UTC-4).' },
        { q: 'Почему у CST несколько значений?', a: 'Эту аббревиатуру используют США, Китай и Куба; точный выбор исключает ошибки.' }
      ]
    ),
    zh: g(
      '关于时区缩写转换器',
      '快速转换 EST、PST、CST、CET、UTC、GMT、IST 等常用缩写，自动识别夏令时并提供 24 小时对照表。',
      [
        '支持选择任意日期，准确应对不同季节的夏令时变化。',
        '清晰区分如 CST（美国中部、中国、古巴）等重名缩写。',
        '下方 24 小时对照表便于一次查看全天对应时间。'
      ],
      [
        { q: 'EST 和 EDT 有什么区别？', a: 'EST 为标准时间（UTC-5），EDT 为夏令时（UTC-4），系统会根据日期自动匹配。' },
        { q: '为什么 CST 有多个含义？', a: '美国中部时间、中国标准时间和古巴标准时间均简称为 CST。' }
      ]
    ),
    ja: g(
      'タイムゾーン略称コンバーターについて',
      'EST・PST・CST・CET・UTC・GMT・IST などの略称を、サマータイム自動判定と24時間対応表付きで瞬時に変換します。',
      [
        '日付を指定して夏時間・冬時間の切り替えを正確に反映できます。',
        'CST（米国・中国・キューバ）など重複する略称も明確に区別します。',
        '下部の24時間表で1日の対応時刻をまとめて確認できます。'
      ],
      [
        { q: 'EST と EDT の違いは何ですか？', a: 'EST は標準時（UTC-5）、EDT は夏時間（UTC-4）で、日付に応じて自動判定されます。' },
        { q: 'なぜ CST には複数の地域があるのですか？', a: '米国中部、中国、キューバが同じ略称を使うため、地域選択で誤りを防ぎます。' }
      ]
    ),
    ar: g(
      'حول محوّل اختصارات المناطق الزمنية',
      'حوّل اختصارات مثل EST وPST وCST وCET وUTC وGMT وIST فورًا مع كشف تلقائي للتوقيت الصيفي وجدول 24 ساعة.',
      [
        'اختر أي تاريخ لمراعاة تغييرات التوقيت الصيفي والشتوي.',
        'ميّز بين الاختصارات المشتركة مثل CST (أمريكا أو الصين أو كوبا).',
        'راجع جدول الـ 24 ساعة بالأسفل لمعرفة جميع الساعات دفعة واحدة.'
      ],
      [
        { q: 'ما الفرق بين EST وEDT؟', a: 'EST هو التوقيت القياسي (UTC-5) وEDT هو التوقيت الصيفي (UTC-4).' },
        { q: 'لماذا يحمل الاختصار CST أكثر من معنى؟', a: 'يُستخدم للوقت المركزي الأمريكي وتوقيت الصين وكوبا، لذا نوفر تحديد المنطقة بدقة.' }
      ]
    ),
    hi: g(
      'समय क्षेत्र संक्षिप्त नाम कनवर्टर के बारे में',
      'EST, PST, CST, CET, UTC, GMT और IST जैसे संक्षिप्त रूपों को स्वचालित DST पहचान और 24-घंटे की तालिका के साथ तुरंत बदलें।',
      [
        'मौसमी समय बदलाव देखने के लिए कोई भी तारीख चुनें।',
        'CST (अमेरिका, चीन या क्यूबा) जैसे समान संक्षिप्त नामों में अंतर स्पष्ट करें।',
        'पूरे दिन के घंटों को एक साथ देखने के लिए नीचे की 24-घंटे तालिका देखें।'
      ],
      [
        { q: 'EST और EDT में क्या अंतर है?', a: 'EST मानक समय (UTC-5) है और EDT डेलाइट समय (UTC-4) है।' },
        { q: 'CST के कई अर्थ क्यों हैं?', a: 'यह संक्षिप्त नाम अमेरिका, चीन और क्यूबा तीनों में उपयोग होता है।' }
      ]
    ),
    bn: g(
      'সময় অঞ্চল সংক্ষিপ্ত রূপ কনভার্টার সম্পর্কে',
      'স্বয়ংক্রিয় DST শনাক্তকরণ এবং ২৪ ঘণ্টার রেফারেন্স টেবিলসহ EST, PST, CST, CET, UTC, GMT ও IST সহজে রূপান্তর করুন।',
      [
        'যেকোনো তারিখের DST পরিবর্তন দেখতে তারিখ নির্বাচন করুন।',
        'CST (যুক্তরাষ্ট্র, চীন বা কিউবা)-এর মতো একই সংক্ষিপ্ত রূপ আলাদা করুন।',
        'নিচের ২৪ ঘণ্টার টেবিলে পুরো দিনের সময় একসাথে দেখুন।'
      ],
      [
        { q: 'EST এবং EDT-এর মধ্যে পার্থক্য কী?', a: 'EST হলো স্ট্যান্ডার্ড সময় (UTC-5) এবং EDT হলো ডেলাইট সময় (UTC-4)।' },
        { q: 'CST-এর একাধিক অর্থ কেন?', a: 'যুক্তরাষ্ট্র, চীন ও কিউবা একই সংক্ষিপ্ত রূপ ব্যবহার করে, তাই সঠিক অঞ্চল বেছে নেওয়া জরুরি।' }
      ]
    )
  },
  'city-diff': {
    es: g(
      'Sobre la Diferencia Horaria entre Ciudades',
      'Compara dos ciudades al instante para conocer la diferencia exacta en horas, la distancia geográfica en kilómetros, el tiempo estimado de vuelo y la tabla de 24 horas.',
      [
        'Invierte el orden de las ciudades con un clic para leer la diferencia en ambos sentidos.',
        'Consulta la tabla horaria para identificar horas laborales compatibles.',
        'Abre ambas ciudades directamente en el Planificador de Reuniones si necesitas sumar más participantes.'
      ],
      [
        { q: '¿Cómo se calcula la distancia y el vuelo?', a: 'La distancia usa la fórmula ortodrómica (Haversine) y el vuelo es una estimación comercial directa.' },
        { q: '¿La diferencia horaria puede cambiar durante el año?', a: 'Sí, si una ciudad aplica horario de verano y la otra no, la diferencia varía temporalmente.' }
      ]
    ),
    en: g(
      'About City-to-City Time Difference',
      'Compare any two cities for exact hour difference, great-circle distance, estimated direct flight duration, and a 24-hour side-by-side table.',
      [
        'Swap cities in one click to read the offset in either direction.',
        'Scan the 24-hour grid to spot overlapping daytime or office hours.',
        'Jump straight into the Meeting Planner to add more cities to the comparison.'
      ],
      [
        { q: 'How are distance and flight time calculated?', a: 'Distance uses great-circle Haversine coordinates and flight time estimates a typical commercial cruising speed.' },
        { q: 'Can the time difference change during the year?', a: 'Yes, when one city observes Daylight Saving Time and the other does not, the gap shifts by 1 hour.' }
      ]
    ),
    pt: g(
      'Sobre a Diferença Horária entre Cidades',
      'Compare duas cidades para ver a diferença exata de horas, distância em quilômetros, tempo estimado de voo e tabela de 24 horas.',
      [
        'Inverta as cidades em um clique para ver o desvio nos dois sentidos.',
        'Use a tabela de 24 horas para encontrar horários úteis compatíveis.',
        'Leve as duas cidades para o Planejador de Reuniões se precisar incluir mais locais.'
      ],
      [
        { q: 'Como a distância e o voo são calculados?', a: 'A distância usa a fórmula ortodrômica e o voo é uma estimativa comercial direta.' },
        { q: 'A diferença pode mudar ao longo do ano?', a: 'Sim, quando apenas uma das cidades adota horário de verão.' }
      ]
    ),
    fr: g(
      'À propos du Décalage Horaire entre Villes',
      'Comparez deux villes pour obtenir l’écart exact en heures, la distance orthodromique, la durée de vol estimée et un tableau sur 24 heures.',
      [
        'Inversez les villes d’un clic pour lire l’écart dans les deux sens.',
        'Repérez les plages de bureau communes dans le tableau 24h.',
        'Transférez la paire vers le Planificateur de Réunions pour ajouter d’autres villes.'
      ],
      [
        { q: 'Comment la distance est-elle calculée ?', a: 'Elle repose sur le calcul orthodromique (Haversine) entre les coordonnées des deux villes.' },
        { q: 'L’écart horaire peut-il varier selon la saison ?', a: 'Oui, si une seule des deux villes applique l’heure d’été.' }
      ]
    ),
    ru: g(
      'О разнице времени между городами',
      'Сравните любые два города: точная разница в часах, расстояние по прямой, примерное время перелёта и таблица на 24 часа.',
      [
        'Меняйте города местами одним нажатием для обратной проверки.',
        'Находите удобные рабочие часы в 24-часовой таблице.',
        'Перенесите оба города в планировщик встреч при необходимости.'
      ],
      [
        { q: 'Как рассчитывается расстояние?', a: 'По формуле большого круга (гаверсинусов) между координатами городов.' },
        { q: 'Может ли разница меняться в течение года?', a: 'Да, если один из городов переводит часы на летнее время, а другой — нет.' }
      ]
    ),
    zh: g(
      '关于城市间时差对比',
      '即时对比任意两座城市的精确时差、大圆距离、预估直飞时长以及 24 小时对照表。',
      [
        '一键互换城市顺序，双向查看时间差。',
        '通过 24 小时对照表快速找到双方都方便沟通的时段。',
        '可将两座城市直接带入会议规划器继续添加更多地点。'
      ],
      [
        { q: '距离与飞行时间如何计算？', a: '距离按地球大圆弧长公式计算，飞行时间为常见民航巡航速度估算值。' },
        { q: '两地时差会随季节变化吗？', a: '会的，当其中一方实行夏令时而另一方不实行时，时差会变化 1 小时。' }
      ]
    ),
    ja: g(
      '都市間の時差比較について',
      '2つの都市の時差、大圏距離、概算フライト時間、24時間比較表をまとめて確認できます。',
      [
        'ワンクリックで都市を入れ替え、双方向の時差を確認できます。',
        '24時間表で連絡を取りやすい日中の時間帯をすぐに見つけられます。',
        'ミーティングプランナーへそのまま引き継いで都市を追加できます。'
      ],
      [
        { q: '距離とフライト時間はどう算出されますか？', a: '緯度・経度から大圏距離を計算し、一般的な旅客機の巡航速度で所要時間を概算しています。' },
        { q: '年間で時差が変わることはありますか？', a: 'はい、片方のみサマータイムを実施している場合は季節によって1時間変化します。' }
      ]
    ),
    ar: g(
      'حول فرق التوقيت بين المدن',
      'قارن أي مدينتين لمعرفة الفارق الدقيق بالساعات، المسافة الجغرافية، مدة الرحلة التقديرية وجدول الـ 24 ساعة.',
      [
        'بدّل ترتيب المدينتين بضغطة واحدة لقراءة الفارق في الاتجاهين.',
        'استعرض جدول الـ 24 ساعة لتحديد ساعات العمل المشتركة.',
        'افتح المدينتين مباشرة في مخطط الاجتماعات لإضافة مدن أخرى.'
      ],
      [
        { q: 'كيف تُحسب المسافة ومدة الطيران؟', a: 'تُحسب المسافة بأقصر مسار على سطح الأرض وتُقدّر مدة الرحلة وفق متوسط سرعة الطيران التجاري.' },
        { q: 'هل يتغير فرق التوقيت خلال السنة؟', a: 'نعم، إذا طبّقت إحدى المدينتين التوقيت الصيفي دون الأخرى.' }
      ]
    ),
    hi: g(
      'शहर-से-शहर समय अंतर के बारे में',
      'किसी भी दो शहरों के बीच सटीक घंटों का अंतर, दूरी, अनुमानित उड़ान समय और 24-घंटे की तुलना तालिका देखें।',
      [
        'दोनों दिशाओं में अंतर देखने के लिए एक क्लिक में शहरों को बदलें।',
        'साझा कार्य समय खोजने के लिए 24-घंटे तालिका देखें।',
        'अधिक शहर जोड़ने के लिए सीधे मीटिंग प्लानर में जाएँ।'
      ],
      [
        { q: 'दूरी और उड़ान का समय कैसे निकाला जाता है?', a: 'दूरी निर्देशांकों के बीच ग्रेट-सर्कल गणना से और उड़ान समय औसत गति से अनुमानित होता है।' },
        { q: 'क्या साल के दौरान समय अंतर बदल सकता है?', a: 'हाँ, यदि एक शहर में DST लागू होता है और दूसरे में नहीं।' }
      ]
    ),
    bn: g(
      'দুটি শহরের সময়ের পার্থক্য সম্পর্কে',
      'যেকোনো দুটি শহরের সঠিক সময়ের পার্থক্য, ভৌগোলিক দূরত্ব, আনুমানিক ফ্লাইট সময় এবং ২৪ ঘণ্টার তুলনা টেবিল দেখুন।',
      [
        'উভয় দিকের পার্থক্য দেখতে এক ক্লিকে শহর দুটি অদলবদল করুন।',
        'কাজের সময়ের মিল খুঁজতে ২৪ ঘণ্টার গ্রিড দেখুন।',
        'আরও শহর যোগ করতে সরাসরি মিটিং প্ল্যানারে যান।'
      ],
      [
        { q: 'দূরত্ব ও ফ্লাইট সময় কীভাবে হিসাব করা হয়?', a: 'স্থানাঙ্ক অনুযায়ী গ্রেট-সার্কেল দূরত্বে এবং বাণিজ্যিক বিমানের গড় গতিতে সময় অনুমান করা হয়।' },
        { q: 'সারা বছরে কি সময়ের পার্থক্য বদলায়?', a: 'হ্যাঁ, একটি শহরে DST চালু থাকলে এবং অন্যটিতে না থাকলে পার্থক্য ১ ঘণ্টা বদলাতে পারে।' }
      ]
    )
  },
  dst: {
    es: g(
      'Sobre el Detector de Cambio de Hora (DST)',
      'Verifica al instante si una ciudad adelanta o atrasa el reloj, cuántos días faltan para el próximo ajuste y si aplica horario de verano todo el año.',
      [
        'Evita confusiones durante las semanas de desfase entre EE. UU., Europa y América Latina.',
        'Consulta la fecha exacta y la dirección del próximo cambio (+1 h o -1 h).',
        'Comprueba si un país permanece en horario estándar permanente.'
      ],
      [
        { q: '¿Por qué EE. UU. y Europa no cambian el mismo día?', a: 'EE. UU. cambia en marzo y noviembre, mientras que Europa lo hace el último domingo de marzo y octubre, generando semanas con 1 hora menos o más de diferencia.' },
        { q: '¿Todos los países usan horario de verano?', a: 'No. La mayoría de los países cercanos al ecuador y gran parte de Asia y Sudamérica mantienen un único horario todo el año.' }
      ]
    ),
    en: g(
      'About the DST Clock Change Tracker',
      'Check instantly whether a city observes Daylight Saving Time, how many days remain until the next transition, and whether clocks move forward or back.',
      [
        'Avoid scheduling surprises during the weeks when the US and Europe shift on different dates.',
        'See the exact date and direction (+1 h or -1 h) of the upcoming transition.',
        'Confirm when a country stays on permanent standard time year-round.'
      ],
      [
        { q: 'Why do the US and Europe change clocks on different weeks?', a: 'The US shifts in early March and early November, while Europe shifts on the last Sunday of March and October.' },
        { q: 'Do all countries observe DST?', a: 'No. Most equatorial regions, Asia, and much of South America keep a single offset all year.' }
      ]
    ),
    pt: g(
      'Sobre o Detector de Horário de Verão (DST)',
      'Veja na hora se uma cidade adianta ou atrasa o relógio, quantos dias faltam para a próxima mudança ou se mantém horário fixo.',
      [
        'Evite erros nas semanas em que EUA e Europa mudam em datas diferentes.',
        'Consulte a data exata e a direção (+1 h ou -1 h) do próximo ajuste.',
        'Confirme se o país adota fuso permanente o ano inteiro.'
      ],
      [
        { q: 'Por que EUA e Europa mudam em semanas diferentes?', a: 'Os EUA mudam em março e novembro; a Europa, no último domingo de março e outubro.' },
        { q: 'Todos os países têm horário de verão?', a: 'Não. Grande parte da América Latina, África e Ásia mantém o mesmo fuso o ano todo.' }
      ]
    ),
    fr: g(
      'À propos du Suivi du Changement d’Heure (DST)',
      'Vérifiez immédiatement si une ville avance ou recule l’horloge, le compte à rebours avant le prochain passage et la règle annuelle applicable.',
      [
        'Anticipez les semaines de décalage entre l’Amérique du Nord et l’Europe.',
        'Consultez la date exacte et le sens (+1 h ou -1 h) du prochain changement.',
        'Vérifiez si un pays conserve une heure fixe toute l’année.'
      ],
      [
        { q: 'Pourquoi l’Europe et les États-Unis changent-ils à des dates différentes ?', a: 'Les États-Unis basculent début mars et début novembre, l’Europe le dernier dimanche de mars et d’octobre.' },
        { q: 'Tous les pays pratiquent-ils l’heure d’été ?', a: 'Non, la majorité des pays tropicaux et asiatiques gardent la même heure toute l’année.' }
      ]
    ),
    ru: g(
      'О трекере перехода на летнее время (DST)',
      'Узнайте, переводит ли город стрелки, сколько дней осталось до ближайшей смены и в какую сторону изменится время.',
      [
        'Избегайте путаницы в недели, когда США и Европа меняют время в разные даты.',
        'Смотрите точную дату и направление сдвига (+1 ч или -1 ч).',
        'Проверяйте, действует ли в стране постоянное время круглый год.'
      ],
      [
        { q: 'Почему США и Европа переводят часы в разные недели?', a: 'В США переход происходит в марте и ноябре, а в Европе — в последнее воскресенье марта и октября.' },
        { q: 'Все ли страны переводят часы?', a: 'Нет, большинство стран Азии, Африки и Южной Америки живут по постоянному времени.' }
      ]
    ),
    zh: g(
      '关于夏令时（DST）追踪器',
      '立即查看某座城市是否实行夏令时、距离下次调表还有几天，以及时钟拨快或拨慢的方向。',
      [
        '避开欧美夏令时切换日期不同步造成的会议时间偏差。',
        '清晰查看下次调整的具体日期与方向（+1 小时或 -1 小时）。',
        '确认国家或地区是否全年保持固定标准时间。'
      ],
      [
        { q: '为什么美国和欧洲切换夏令时的日期不同？', a: '美国在 3 月和 11 月切换，而欧洲在 3 月和 10 月的最后一个周日切换。' },
        { q: '所有国家都实行夏令时吗？', a: '不是。多数低纬度及亚洲国家全年使用固定时区。' }
      ]
    ),
    ja: g(
      'サマータイム（DST）トラッカーについて',
      '対象都市がサマータイムを実施しているか、次回の切り替えまでの日数、時計を進めるか戻すかを即座に確認できます。',
      [
        '米国と欧州で切り替え日がずれる数週間の時差変動に備えられます。',
        '次回の変更日時と増減（+1時間 / -1時間）を正確に把握できます。',
        '通年で標準時を維持する地域かどうかも確認できます。'
      ],
      [
        { q: '米国と欧州で切り替え日が違うのはなぜですか？', a: '米国は3月・11月、欧州は3月・10月の最終日曜日に切り替えるためです。' },
        { q: 'すべての国にサマータイムがありますか？', a: 'いいえ、日本やアジアの多くの国・地域は通年同じ時刻を使用します。' }
      ]
    ),
    ar: g(
      'حول متتبع التوقيت الصيفي (DST)',
      'تحقق فورًا مما إذا كانت المدينة تطبق التوقيت الصيفي، وعدد الأيام المتبقية للتبديل القادم واتجاه تقديم أو تأخير الساعة.',
      [
        'تجنب أخطاء المواعيد خلال الأسابيع التي تختلف فيها تواريخ التبديل بين أمريكا وأوروبا.',
        'اعرف التاريخ الدقيق واتجاه التغيير (+1 ساعة أو -1 ساعة).',
        'تأكد مما إذا كانت الدولة تعتمد توقيتًا ثابتًا طوال العام.'
      ],
      [
        { q: 'لماذا تختلف مواعيد التوقيت الصيفي بين أمريكا وأوروبا؟', a: 'تبدّل أمريكا في مارس ونوفمبر، بينما تبدّل أوروبا في آخر أحد من مارس وأكتوبر.' },
        { q: 'هل تطبق جميع الدول التوقيت الصيفي؟', a: 'لا، معظم الدول الاستوائية والآسيوية تحافظ على توقيت ثابت طوال السنة.' }
      ]
    ),
    hi: g(
      'DST घड़ी बदलाव ट्रैकर के बारे में',
      'तुरंत जांचें कि कोई शहर डेलाइट सेविंग टाइम का पालन करता है या नहीं, अगले बदलाव में कितने दिन बचे हैं और घड़ी आगे होगी या पीछे।',
      [
        'अमेरिका और यूरोप के अलग-अलग बदलाव सप्ताहों में समय भ्रम से बचें।',
        'अगले बदलाव की सटीक तारीख और दिशा (+1 घंटा या -1 घंटा) देखें।',
        'जाँचें कि क्या देश पूरे वर्ष स्थायी मानक समय रखता है।'
      ],
      [
        { q: 'अमेरिका और यूरोप अलग सप्ताहों में घड़ी क्यों बदलते हैं?', a: 'अमेरिका मार्च और नवंबर में, जबकि यूरोप मार्च और अक्टूबर के अंतिम रविवार को बदलता है।' },
        { q: 'क्या सभी देश DST अपनाते हैं?', a: 'नहीं, भारत सहित अधिकांश एशियाई और भूमध्यरेखीय देश पूरे वर्ष एक ही समय रखते हैं।' }
      ]
    ),
    bn: g(
      'DST সময় পরিবর্তন ট্র্যাকার সম্পর্কে',
      'কোনো শহরে ডে-লাইট সেভিং টাইম আছে কি না, পরবর্তী পরিবর্তনের কত দিন বাকি এবং ঘড়ি সামনে না পেছনে যাবে তা তাৎক্ষণিক দেখুন।',
      [
        'যুক্তরাষ্ট্র ও ইউরোপের ভিন্ন তারিখের পরিবর্তনের সময় সূচি বিভ্রান্তি এড়ান।',
        'পরবর্তী পরিবর্তনের সঠিক তারিখ ও দিক (+১ ঘণ্টা বা -১ ঘণ্টা) জানুন।',
        'সারা বছর স্থায়ী সময় চলে কি না তা যাচাই করুন।'
      ],
      [
        { q: 'যুক্তরাষ্ট্র ও ইউরোপ আলাদা সপ্তাহে ঘড়ি বদলায় কেন?', a: 'যুক্তরাষ্ট্র মার্চ ও নভেম্বরে এবং ইউরোপ মার্চ ও অক্টোবরের শেষ রবিবারে পরিবর্তন করে।' },
        { q: 'সব দেশেই কি DST আছে?', a: 'না, বাংলাদেশসহ এশিয়া ও নিরক্ষীয় অঞ্চলের বেশিরভাগ দেশ সারা বছর একই সময় রাখে।' }
      ]
    )
  },
  unix: {
    es: g(
      'Sobre el Conversor Unix Timestamp / Epoch',
      'Convierte marcas de tiempo Epoch en segundos, milisegundos o microsegundos a fechas legibles UTC, hora local e ISO 8601 en tiempo real.',
      [
        'Pega cualquier timestamp numérico y el conversor detecta automáticamente su unidad.',
        'Copia formatos listos para código y APIs: ISO-8601, RFC 2822 o etiquetas relativas.',
        'El reloj Epoch superior avanza con la hora atómica calibrada del sistema.'
      ],
      [
        { q: '¿Qué es el Epoch Unix?', a: 'Es el número de segundos transcurridos desde el 1 de enero de 1970 a las 00:00:00 UTC, sin contar segundos intercalares.' },
        { q: '¿Cómo distinguir segundos de milisegundos?', a: 'Los segundos actuales tienen 10 dígitos (~1.7×10⁹); los milisegundos tienen 13 dígitos.' }
      ]
    ),
    en: g(
      'About the Unix Timestamp & Epoch Converter',
      'Convert Epoch timestamps in seconds, milliseconds, or microseconds to readable UTC, local time, and ISO 8601 formats in real time.',
      [
        'Paste any numeric timestamp and unit scale is detected automatically.',
        'Copy developer-ready outputs including ISO-8601, RFC 2822, and relative tags.',
        'The live Epoch counter runs on the calibrated atomic clock engine.'
      ],
      [
        { q: 'What is a Unix Epoch timestamp?', a: 'It counts seconds elapsed since January 1, 1970 at 00:00:00 UTC, excluding leap seconds.' },
        { q: 'How do I tell seconds from milliseconds?', a: 'Current Unix timestamps in seconds are 10 digits long, while milliseconds are 13 digits.' }
      ]
    ),
    pt: g(
      'Sobre o Conversor Unix Timestamp / Epoch',
      'Converta timestamps Epoch em segundos, milissegundos ou microssegundos para UTC, hora local e ISO 8601 em tempo real.',
      [
        'Cole qualquer número e a escala (s, ms, µs) é detectada automaticamente.',
        'Copie formatos prontos para código: ISO-8601, RFC 2822 e tags relativas.',
        'O contador ao vivo usa a referência atômica calibrada.'
      ],
      [
        { q: 'O que é Unix Epoch?', a: 'É a contagem de segundos desde 1 de janeiro de 1970 às 00:00:00 UTC.' },
        { q: 'Como diferenciar segundos de milissegundos?', a: 'Timestamps atuais em segundos têm 10 dígitos; em milissegundos, 13 dígitos.' }
      ]
    ),
    fr: g(
      'À propos du Convertisseur Unix / Epoch',
      'Convertissez les horodatages Epoch (secondes, millisecondes, microsecondes) en date UTC, heure locale et ISO 8601 en temps réel.',
      [
        'Collez un timestamp numérique : l’unité est reconnue automatiquement.',
        'Copiez les formats ISO-8601, RFC 2822 et balises relatives en un clic.',
        'Le compteur Epoch en direct suit l’horloge calibrée du système.'
      ],
      [
        { q: 'Qu’est-ce que l’époque Unix ?', a: 'C’est le nombre de secondes écoulées depuis le 1er janvier 1970 à 00:00:00 UTC.' },
        { q: 'Comment distinguer secondes et millisecondes ?', a: 'Les secondes actuelles comportent 10 chiffres, les millisecondes 13 chiffres.' }
      ]
    ),
    ru: g(
      'О конвертере Unix Timestamp / Epoch',
      'Переводите метки времени Epoch в секундах, миллисекундах и микросекундах в UTC, местное время и ISO 8601.',
      [
        'Вставьте любое число — единица измерения определится автоматически.',
        'Копируйте готовые форматы ISO-8601, RFC 2822 и относительные теги.',
        'Счётчик Epoch работает от откалиброванных системных часов.'
      ],
      [
        { q: 'Что такое Unix Epoch?', a: 'Количество секунд, прошедших с 00:00:00 UTC 1 января 1970 года.' },
        { q: 'Как отличить секунды от миллисекунд?', a: 'Сейчас секунды состоят из 10 цифр, а миллисекунды — из 13.' }
      ]
    ),
    zh: g(
      '关于 Unix 时间戳转换器',
      '实时将秒、毫秒或微秒级 Epoch 时间戳转换为可读的 UTC 时间、本地时间与 ISO 8601 格式。',
      [
        '输入数字时间戳即可自动识别秒、毫秒或微秒单位。',
        '一键复制 ISO-8601、RFC 2822 及相对时间语法。',
        '顶部实时时间戳由网络校准原子时间驱动。'
      ],
      [
        { q: '什么是 Unix 时间戳？', a: '指自 1970 年 1 月 1 日 00:00:00 UTC 起经过的秒数（不含闰秒）。' },
        { q: '如何区分秒和毫秒？', a: '当前秒级时间戳为 10 位数字，毫秒级为 13 位数字。' }
      ]
    ),
    ja: g(
      'Unix タイムスタンプ変換について',
      '秒・ミリ秒・マイクロ秒の Epoch 値をリアルタイムで UTC、ローカル時刻、ISO 8601 形式に変換します。',
      [
        '数値を貼り付けるだけで単位（秒・ミリ秒・マイクロ秒）を自動判別します。',
        'ISO-8601 や RFC 2822 形式をワンクリックでコピーできます。',
        '上部のライブ Epoch カウンターは補正済み時刻で動作します。'
      ],
      [
        { q: 'Unix Epoch とは何ですか？', a: '1970年1月1日 00:00:00 UTC からの経過秒数です。' },
        { q: '秒とミリ秒の見分け方は？', a: '現在の秒表記は10桁、ミリ秒表記は13桁になります。' }
      ]
    ),
    ar: g(
      'حول محوّل الطابع الزمني Unix / Epoch',
      'حوّل طوابع Epoch بالثواني أو المللي ثانية إلى توقيت UTC والتوقيت المحلي وصيغة ISO 8601 مباشرة.',
      [
        'ألصق أي رقم وسيتم التعرف على الوحدة تلقائيًا.',
        'انسخ صيغ المطورين الجاهزة مثل ISO-8601 وRFC 2822.',
        'يعمل عداد Epoch المباشر وفق الساعة الذرية المتزامنة.'
      ],
      [
        { q: 'ما هو Unix Epoch؟', a: 'عدد الثواني المنقضية منذ 1 يناير 1970 الساعة 00:00:00 بتوقيت UTC.' },
        { q: 'كيف نفرق بين الثواني والمللي ثانية؟', a: 'الثواني الحالية تتكون من 10 أرقام بينما المللي ثانية من 13 رقمًا.' }
      ]
    ),
    hi: g(
      'Unix टाइमस्टैम्प और Epoch कनवर्टर के बारे में',
      'सेकंड, मिलीसेकंड या माइक्रोसेकंड में Epoch टाइमस्टैम्प को तुरंत UTC, स्थानीय समय और ISO 8601 में बदलें।',
      [
        'कोई भी संख्या पेस्ट करें और इकाई अपने आप पहचानी जाएगी।',
        'ISO-8601 और RFC 2822 जैसे डेवलपर-रेडी प्रारूप एक क्लिक में कॉपी करें।',
        'लाइव Epoch काउंटर कैलिब्रेटेड समय इंजन पर चलता है।'
      ],
      [
        { q: 'Unix Epoch क्या है?', a: 'यह 1 जनवरी 1970 को 00:00:00 UTC के बाद से बीते सेकंडों की गिनती है।' },
        { q: 'सेकंड और मिलीसेकंड कैसे पहचानें?', a: 'वर्तमान सेकंड 10 अंकों का और मिलीसेकंड 13 अंकों का होता है।' }
      ]
    ),
    bn: g(
      'Unix টাইমস্ট্যাম্প কনভার্টার সম্পর্কে',
      'সেকেন্ড, মিলিসেকেন্ড বা মাইক্রোসেকেন্ডের Epoch টাইমস্ট্যাম্প রিয়েল-টাইমে UTC, স্থানীয় সময় ও ISO 8601 ফরম্যাটে রূপান্তর করুন।',
      [
        'যেকোনো সংখ্যা পেস্ট করলে একক স্বয়ংক্রিয়ভাবে শনাক্ত হয়।',
        'ISO-8601 এবং RFC 2822 ফরম্যাট এক ক্লিকে কপি করুন।',
        'লাইভ Epoch কাউন্টার ক্যালিব্রেটেড সময় ইঞ্জিনে চলে।'
      ],
      [
        { q: 'Unix Epoch কী?', a: '১ জানুয়ারি ১৯৭০ ০০:০০:০০ UTC থেকে অতিক্রান্ত সেকেন্ডের সংখ্যা।' },
        { q: 'সেকেন্ড ও মিলিসেকেন্ড কীভাবে চিনবেন?', a: 'বর্তমান সেকেন্ড ১০ অঙ্কের এবং মিলিসেকেন্ড ১৩ অঙ্কের হয়।' }
      ]
    )
  },
  'date-calc': {
    es: g(
      'Sobre la Calculadora de Fechas y Días Hábiles',
      'Calcula el intervalo exacto entre dos fechas, suma o resta días calendario y cuenta días laborables descontando fines de semana y feriados nacionales.',
      [
        'Usa los atajos de +15, +30, +60 o +90 días para plazos legales, visas o entregas.',
        'Activa el modo de días hábiles y selecciona el país para excluir sus festivos oficiales.',
        'Descarga la fecha resultante en .ics para añadirla a tu calendario.'
      ],
      [
        { q: '¿Qué incluye el conteo de días hábiles?', a: 'Excluye los días de fin de semana seleccionados y los feriados nacionales del país elegido.' },
        { q: '¿Puedo incluir el día final en la duración?', a: 'Sí, el selector permite contar tanto intervalos estrictos como incluir el último día.' }
      ]
    ),
    en: g(
      'About the Date & Business Days Calculator',
      'Measure the exact span between two dates, add or subtract calendar days, and count working days excluding weekends and national holidays.',
      [
        'Use one-click +15, +30, +60, or +90 day presets for contracts, travel, or visas.',
        'Switch to Business Days and pick a country to automatically exclude public holidays.',
        'Export the resulting target date as an .ics calendar event.'
      ],
      [
        { q: 'What is excluded in Business Days mode?', a: 'Selected weekend days and official public holidays for the chosen country are skipped.' },
        { q: 'Can I include the end date in the total?', a: 'Yes, toggle the end-date option whenever your deadline counts both boundary dates.' }
      ]
    ),
    pt: g(
      'Sobre a Calculadora de Datas e Dias Úteis',
      'Calcule a duração exata entre duas datas, some ou subtraia dias e conte dias úteis descontando fins de semana e feriados.',
      [
        'Use atalhos de +15, +30, +60 ou +90 dias para prazos e viagens.',
        'Ative Dias Úteis e escolha o país para excluir feriados oficiais.',
        'Exporte a data final em .ics para o seu calendário.'
      ],
      [
        { q: 'O que é descontado nos dias úteis?', a: 'Fins de semana configurados e feriados oficiais do país selecionado.' },
        { q: 'Posso incluir o dia final na contagem?', a: 'Sim, basta ativar a opção correspondente.' }
      ]
    ),
    fr: g(
      'À propos du Calculateur de Dates et Jours Ouvrés',
      'Calculez la durée exacte entre deux dates, ajoutez ou retirez des jours et comptez les jours ouvrés hors week-ends et jours fériés.',
      [
        'Utilisez les raccourcis +15, +30, +60 ou +90 jours pour vos échéances.',
        'Sélectionnez un pays en mode Jours ouvrés pour exclure ses jours fériés.',
        'Téléchargez la date calculée au format .ics.'
      ],
      [
        { q: 'Quels jours sont exclus en mode jours ouvrés ?', a: 'Les week-ends choisis et les jours fériés officiels du pays sélectionné.' },
        { q: 'Peut-on inclure le dernier jour ?', a: 'Oui, une option permet d’inclure la date de fin dans le calcul.' }
      ]
    ),
    ru: g(
      'О калькуляторе дат и рабочих дней',
      'Вычисляйте точный интервал между датами, прибавляйте или вычитайте дни и считайте рабочие дни без выходных и праздников.',
      [
        'Быстрые кнопки +15, +30, +60 и +90 дней для договоров и поездок.',
        'Выбор страны в режиме рабочих дней автоматически исключает праздники.',
        'Экспорт итоговой даты в календарь (.ics).'
      ],
      [
        { q: 'Что исключается при подсчёте рабочих дней?', a: 'Выбранные выходные и официальные праздники указанной страны.' },
        { q: 'Можно ли включить конечную дату?', a: 'Да, переключатель позволяет учитывать оба граничных дня.' }
      ]
    ),
    zh: g(
      '关于日期与工作日计算器',
      '精确计算两个日期的间隔天数、增减天数，并可按国家排除周末与法定节假日计算工作日。',
      [
        '内置 +15、+30、+60、+90 天快捷按钮，适合签证与合同期限。',
        '选择国家后，工作日模式会自动扣除当地法定假日。',
        '支持将结果日期导出为 .ics 日历文件。'
      ],
      [
        { q: '工作日计算会排除哪些日期？', a: '会排除设定的周末以及所选国家的官方公共假日。' },
        { q: '可以包含结束当天吗？', a: '可以，开启包含结束日开关即可。' }
      ]
    ),
    ja: g(
      '日付・営業日計算ツールについて',
      '2つの日付間の日数計算、日数の加減算、さらに週末と祝日を除いた営業日数の算出を行えます。',
      [
        '+15 / +30 / +60 / +90 日のプリセットで期限計算を素早く行えます。',
        '国を選択すると営業日計算で各国の祝日が自動除外されます。',
        '計算結果の日付を .ics 形式でカレンダーへ保存できます。'
      ],
      [
        { q: '営業日モードでは何が除外されますか？', a: '指定した週末と選択した国の祝日が自動的に除外されます。' },
        { q: '終了日を含めて計算できますか？', a: 'はい、終了日を含むオプションで切り替えられます。' }
      ]
    ),
    ar: g(
      'حول حاسبة التواريخ وأيام العمل',
      'احسب المدة الدقيقة بين تاريخين، أضف أو اطرح أيامًا، واحسب أيام العمل مع استبعاد عطلات نهاية الأسبوع والأعياد الرسمية.',
      [
        'اختصارات +15 و+30 و+60 و+90 يومًا للمواعيد القانونية والسفر.',
        'اختر الدولة في وضع أيام العمل لاستبعاد عطلها الرسمية تلقائيًا.',
        'صدّر التاريخ الناتج بصيغة .ics إلى تقويمك.'
      ],
      [
        { q: 'ما الذي يُستبعد في حساب أيام العمل؟', a: 'أيام عطلة نهاية الأسبوع المحددة والعطل الرسمية للدولة المختارة.' },
        { q: 'هل يمكن تضمين اليوم الأخير؟', a: 'نعم، يتوفر خيار لتضمين تاريخ الانتهاء في الحساب.' }
      ]
    ),
    hi: g(
      'तिथि और कार्य दिवस कैलकुलेटर के बारे में',
      'दो तिथियों के बीच सटीक अवधि गिनें, दिन जोड़ें या घटाएँ, और सप्ताहांत व राष्ट्रीय अवकाश छोड़कर कार्य दिवस निकालें।',
      [
        'कानूनी समयसीमा और यात्रा के लिए +15, +30, +60 या +90 दिन के त्वरित बटन उपयोग करें।',
        'कार्य दिवस मोड में देश चुनने पर सरकारी छुट्टियाँ स्वतः घट जाती हैं।',
        'परिणामी तिथि को .ics कैलेंडर के रूप में डाउनलोड करें।'
      ],
      [
        { q: 'कार्य दिवसों में क्या छोड़ा जाता है?', a: 'चुने गए सप्ताहांत और संबंधित देश की आधिकारिक छुट्टियाँ।' },
        { q: 'क्या अंतिम तिथि को शामिल किया जा सकता है?', a: 'हाँ, अंतिम तिथि शामिल करने का विकल्प उपलब्ध है।' }
      ]
    ),
    bn: g(
      'তারিখ ও কর্মদিবস ক্যালকুলেটর সম্পর্কে',
      'দুটি তারিখের মধ্যে সঠিক ব্যবধান বের করুন, দিন যোগ-বিয়োগ করুন এবং সাপ্তাহিক ও সরকারি ছুটি বাদ দিয়ে কর্মদিবস হিসাব করুন।',
      [
        'চুক্তি বা ভিসার হিসাবের জন্য +১৫, +৩০, +৬০ বা +৯০ দিনের শর্টকাট ব্যবহার করুন।',
        'কর্মদিবস মোডে দেশ নির্বাচন করলে সরকারি ছুটি স্বয়ংক্রিয়ভাবে বাদ যায়।',
        'ফলাফলের তারিখটি .ics ক্যালেন্ডার হিসেবে ডাউনলোড করুন।'
      ],
      [
        { q: 'কর্মদিবস হিসাবে কোন দিনগুলো বাদ যায়?', a: 'নির্ধারিত সাপ্তাহিক ছুটি এবং নির্বাচিত দেশের সরকারি ছুটি।' },
        { q: 'শেষ দিনটি কি হিসাবে ধরা যাবে?', a: 'হ্যাঁ, শেষ দিন অন্তর্ভুক্ত করার অপশন রয়েছে।' }
      ]
    )
  },
  calendar: {
    es: g(
      'Sobre el Calendario y Feriados Oficiales',
      'Explora el calendario mensual o anual con numeración oficial de semanas ISO, feriados nacionales por país y descarga directa en calendario.',
      [
        'Cambia de país y año para consultar rápidamente los días festivos y puentes.',
        'Usa la vista de impresión para obtener una copia limpia en papel o PDF.',
        'Descarga todo el año de feriados en un único archivo .ics.'
      ],
      [
        { q: '¿Qué son las semanas ISO?', a: 'Es el estándar internacional donde la semana comienza en lunes y la semana 1 contiene el primer jueves del año.' },
        { q: '¿Se incluyen feriados móviles como Semana Santa?', a: 'Sí, el motor calcula automáticamente Pascua y fechas móviles por país.' }
      ]
    ),
    en: g(
      'About the Calendar & Public Holidays',
      'Browse monthly or annual calendars with ISO week numbers, country-specific public holidays, print layout, and one-click calendar export.',
      [
        'Switch country and year to review national holidays and long weekends.',
        'Use Print mode for a clean paper or PDF reference.',
        'Export an entire year of holidays into a single .ics file.'
      ],
      [
        { q: 'What are ISO week numbers?', a: 'An international standard where weeks start on Monday and Week 1 contains the first Thursday of the year.' },
        { q: 'Are movable holidays included?', a: 'Yes, Easter and other movable observances are computed automatically per year.' }
      ]
    ),
    pt: g(
      'Sobre o Calendário e Feriados Oficiais',
      'Consulte calendários mensais ou anuais com semanas ISO, feriados por país, modo de impressão e exportação em .ics.',
      [
        'Altere país e ano para visualizar feriados nacionais e emendas.',
        'Imprima ou salve em PDF com layout limpo.',
        'Baixe todos os feriados do ano em um arquivo .ics.'
      ],
      [
        { q: 'O que são semanas ISO?', a: 'Padrão internacional em que a semana começa na segunda-feira.' },
        { q: 'Feriados móveis estão incluídos?', a: 'Sim, datas móveis como a Páscoa são calculadas automaticamente.' }
      ]
    ),
    fr: g(
      'À propos du Calendrier et Jours Fériés',
      'Parcourez le calendrier mensuel ou annuel avec numéros de semaine ISO, jours fériés par pays, impression et export .ics.',
      [
        'Changez de pays et d’année pour consulter les jours fériés officiels.',
        'Profitez du mode impression pour un PDF ou un tirage papier soigné.',
        'Exportez tous les jours fériés de l’année en un fichier .ics.'
      ],
      [
        { q: 'Que sont les semaines ISO ?', a: 'La norme internationale où la semaine débute le lundi et la semaine 1 inclut le premier jeudi.' },
        { q: 'Les fêtes mobiles sont-elles calculées ?', a: 'Oui, Pâques et les jours associés sont calculés automatiquement.' }
      ]
    ),
    ru: g(
      'О календаре и праздниках',
      'Месячный и годовой календарь с номерами недель ISO, государственными праздниками по странам, печатью и экспортом в .ics.',
      [
        'Выбирайте страну и год для просмотра официальных выходных.',
        'Режим печати позволяет аккуратно сохранить календарь в PDF.',
        'Выгружайте все праздники года одним файлом .ics.'
      ],
      [
        { q: 'Что такое недели ISO?', a: 'Международный стандарт, где неделя начинается с понедельника.' },
        { q: 'Учитываются ли переходящие праздники?', a: 'Да, подвижные даты вычисляются автоматически для каждого года.' }
      ]
    ),
    zh: g(
      '关于日历与公共假日',
      '查看带 ISO 周数的月历与年历，支持按国家查询法定假日、打印排版以及一键导出日历文件。',
      [
        '自由切换国家与年份，快速了解节假日安排。',
        '支持打印视图，方便保存为整洁的 PDF 或纸质版。',
        '可将全年假日打包导出为单个 .ics 文件。'
      ],
      [
        { q: '什么是 ISO 周数？', a: '国际标准周编号：每周从周一算起，包含当年第一个周四的那周为第 1 周。' },
        { q: '包含浮动日期的节日吗？', a: '包含，系统会按年份自动计算复活节等浮动节日。' }
      ]
    ),
    ja: g(
      'カレンダーと祝日について',
      'ISO 週番号付きの月間・年間カレンダー、国別祝日、印刷用レイアウト、.ics 一括出力に対応しています。',
      [
        '国と年を切り替えて祝日の日程をすぐ確認できます。',
        '印刷モードで紙や PDF にきれいに保存できます。',
        '1年分の祝日をまとめて .ics ファイルに出力できます。'
      ],
      [
        { q: 'ISO 週番号とは何ですか？', a: '月曜始まりで、その年の最初の木曜日を含む週を第1週とする国際規格です。' },
        { q: '移動祝日は自動計算されますか？', a: 'はい、年ごとに移動祝日も自動で算出されます。' }
      ]
    ),
    ar: g(
      'حول التقويم والعطل الرسمية',
      'تصفح التقويم الشهري والسنوي مع أرقام أسابيع ISO والعطل الرسمية لكل دولة وخيار الطباعة والتصدير.',
      [
        'بدّل الدولة والسنة لاستعراض الأعياد والعطل الوطنية.',
        'استخدم وضع الطباعة للحصول على نسخة ورقية أو PDF نظيفة.',
        'صدّر جميع عطل السنة في ملف .ics واحد.'
      ],
      [
        { q: 'ما هي أسابيع ISO؟', a: 'معيار دولي يبدأ فيه الأسبوع يوم الاثنين ويشمل الأسبوع الأول أول خميس في السنة.' },
        { q: 'هل تُحسب العطل المتنقلة؟', a: 'نعم، تُحسب التواريخ المتغيرة تلقائيًا لكل عام.' }
      ]
    ),
    hi: g(
      'कैलेंडर और सार्वजनिक अवकाश के बारे में',
      'ISO सप्ताह संख्या, देश के अनुसार सरकारी छुट्टियों, प्रिंट लेआउट और .ics निर्यात के साथ मासिक या वार्षिक कैलेंडर देखें।',
      [
        'राष्ट्रीय अवकाश देखने के लिए देश और वर्ष बदलें।',
        'साफ PDF या पेपर कॉपी के लिए प्रिंट मोड उपयोग करें।',
        'पूरे वर्ष की छुट्टियाँ एक .ics फाइल में डाउनलोड करें।'
      ],
      [
        { q: 'ISO सप्ताह संख्या क्या है?', a: 'अंतरराष्ट्रीय मानक जिसमें सप्ताह सोमवार से शुरू होता है।' },
        { q: 'क्या बदलती तिथियों वाले त्योहार शामिल हैं?', a: 'हाँ, हर वर्ष के अनुसार परिवर्तनशील अवकाश स्वतः गिने जाते हैं।' }
      ]
    ),
    bn: g(
      'ক্যালেন্ডার ও সরকারি ছুটি সম্পর্কে',
      'ISO সপ্তাহ সংখ্যা, দেশভিত্তিক সরকারি ছুটি, প্রিন্ট ভিউ এবং .ics এক্সপোর্টসহ মাসিক ও বার্ষিক ক্যালেন্ডার দেখুন।',
      [
        'জাতীয় ছুটির তালিকা দেখতে দেশ ও বছর পরিবর্তন করুন।',
        'পরিচ্ছন্ন PDF বা প্রিন্টের জন্য প্রিন্ট মোড ব্যবহার করুন।',
        'পুরো বছরের ছুটি একসাথে .ics ফাইলে ডাউনলোড করুন।'
      ],
      [
        { q: 'ISO সপ্তাহ সংখ্যা কী?', a: 'আন্তর্জাতিক মান যেখানে সপ্তাহ সোমবার থেকে শুরু হয়।' },
        { q: 'পরিবর্তনশীল তারিখের ছুটি কি অন্তর্ভুক্ত?', a: 'হ্যাঁ, প্রতি বছর অনুযায়ী পরিবর্তনশীল ছুটির দিনগুলো স্বয়ংক্রিয়ভাবে হিসাব হয়।' }
      ]
    )
  },
  age: {
    es: g(
      'Sobre la Calculadora de Edad Exacta',
      'Mide tu edad cronológica en años, meses, días y segundos en vivo, junto con la cuenta regresiva al próximo cumpleaños e hitos como 10,000 días.',
      [
        'Observa el contador en tiempo real y el total acumulado de semanas, horas y latidos aproximados.',
        'Descubre en qué día exacto alcanzas hitos redondos de días vividos.',
        'Copia el resumen para compartir tus hitos.'
      ],
      [
        { q: '¿Tiene en cuenta los años bisiestos?', a: 'Sí, calcula la duración exacta considerando cada 29 de febrero vivido.' },
        { q: '¿Los datos se guardan en algún servidor?', a: 'No, todo el cálculo se realiza localmente en tu navegador.' }
      ]
    ),
    en: g(
      'About the Exact Age Calculator',
      'Track your live chronological age in years, months, days, and ticking seconds, plus a birthday countdown and milestone dates like 10,000 days.',
      [
        'Watch live totals for weeks, hours, and lifetime milestones update in real time.',
        'Discover the exact calendar date for round-number day milestones.',
        'Copy a clean milestone summary with one click.'
      ],
      [
        { q: 'Does it account for leap years?', a: 'Yes, every leap year and February 29 is counted accurately.' },
        { q: 'Is my birth date stored on a server?', a: 'No, everything is computed privately in your browser.' }
      ]
    ),
    pt: g(
      'Sobre a Calculadora de Idade Exata',
      'Acompanhe sua idade em anos, meses, dias e segundos ao vivo, além da contagem para o próximo aniversário e marcos como 10.000 dias.',
      [
        'Veja o total acumulado de semanas e horas em tempo real.',
        'Descubra a data exata dos seus próximos marcos em dias.',
        'Copie um resumo pronto para compartilhar.'
      ],
      [
        { q: 'Anos bissextos são considerados?', a: 'Sim, todos os anos bissextos entram no cálculo exato.' },
        { q: 'Minha data é enviada para algum servidor?', a: 'Não, tudo é calculado localmente no navegador.' }
      ]
    ),
    fr: g(
      'À propos du Calculateur d’Âge Exact',
      'Affichez votre âge précis en années, mois, jours et secondes en direct, avec le compte à rebours d’anniversaire et les jalons comme 10 000 jours.',
      [
        'Consultez en direct le cumul de semaines, d’heures et de jours vécus.',
        'Repérez la date exacte de vos prochains grands caps.',
        'Copiez facilement le récapitulatif pour le partager.'
      ],
      [
        { q: 'Les années bissextiles sont-elles prises en compte ?', a: 'Oui, chaque 29 février est compté exactement.' },
        { q: 'Ma date de naissance est-elle enregistrée ?', a: 'Non, le calcul reste 100 % local dans votre navigateur.' }
      ]
    ),
    ru: g(
      'О калькуляторе точного возраста',
      'Точный расчёт возраста в годах, месяцах, днях и секундах в реальном времени, обратный отсчёт до дня рождения и юбилейные даты.',
      [
        'Следите за точным количеством прожитых недель и часов.',
        'Узнавайте даты круглых рубежей вроде 10 000 дней.',
        'Копируйте готовую сводку одним нажатием.'
      ],
      [
        { q: 'Учитываются ли високосные годы?', a: 'Да, все високосные годы рассчитываются точно.' },
        { q: 'Передаётся ли дата рождения на сервер?', a: 'Нет, расчёт выполняется локально в браузере.' }
      ]
    ),
    zh: g(
      '关于精确年龄计算器',
      '以年、月、日和实时跳动的秒数计算精确年龄，同时显示下次生日倒计时与人生第 10,000 天等里程碑。',
      [
        '实时查看累计周数、小时数及重要里程碑日期。',
        '一键查找整数天数纪念日的准确日期。',
        '支持快捷复制里程碑摘要。'
      ],
      [
        { q: '是否考虑闰年？', a: '是的，系统会精确计入每一个闰年与 2 月 29 日。' },
        { q: '出生日期会上传到服务器吗？', a: '不会，所有计算均在本地浏览器完成。' }
      ]
    ),
    ja: g(
      '正確年齢計算ツールについて',
      '年・月・日・秒単位のライブ年齢に加え、次の誕生日までのカウントダウンや生後10,000日などの節目を算出します。',
      [
        '経過週数・時間数や節目の日付をリアルタイムに表示します。',
        'キリの良い日数の記念日を簡単に確認できます。',
        'ワンクリックで概要をコピーして共有できます。'
      ],
      [
        { q: 'うるう年は考慮されますか？', a: 'はい、2月29日を含めて正確に計算します。' },
        { q: '生年月日はサーバーに保存されますか？', a: 'いいえ、すべてブラウザ内でローカルに計算されます。' }
      ]
    ),
    ar: g(
      'حول حاسبة العمر الدقيق',
      'احسب عمرك بالسنوات والأشهر والأيام والثواني مباشرة مع عد تنازلي لعيد ميلادك القادم ومحطات مثل 10,000 يوم.',
      [
        'تابع إجمالي الأسابيع والساعات والأيام في الوقت الفعلي.',
        'اكتشف التاريخ الدقيق لمحطاتك المئوية والألفية.',
        'انسخ ملخص المحطات لمشاركته بسهولة.'
      ],
      [
        { q: 'هل تُحسب السنوات الكبيسة؟', a: 'نعم، يُحتسب كل يوم 29 فبراير بدقة.' },
        { q: 'هل يُرسل تاريخ ميلادي إلى الخادم؟', a: 'لا، يتم الحساب محليًا بالكامل داخل متصفحك.' }
      ]
    ),
    hi: g(
      'सटीक आयु कैलकुलेटर के बारे में',
      'साल, महीने, दिन और लाइव सेकंड में अपनी सटीक आयु देखें, साथ ही अगले जन्मदिन की उलटी गिनती और 10,000 दिन जैसे पड़ाव जानें।',
      [
        'सप्ताहों, घंटों और जीवन के पड़ावों की लाइव गिनती देखें।',
        'विशेष दिनों के पड़ाव की सटीक तारीख जानें।',
        'एक क्लिक में सारांश कॉपी करें।'
      ],
      [
        { q: 'क्या लीप वर्ष गिने जाते हैं?', a: 'हाँ, हर लीप वर्ष और 29 फरवरी की सटीक गणना होती है।' },
        { q: 'क्या मेरी जन्मतिथि सर्वर पर जाती है?', a: 'नहीं, सारी गणना आपके ब्राउज़र में स्थानीय रूप से होती है।' }
      ]
    ),
    bn: g(
      'সঠিক বয়স ক্যালকুলেটর সম্পর্কে',
      'বছর, মাস, দিন ও লাইভ সেকেন্ডে আপনার সঠিক বয়স, পরবর্তী জন্মদিনের কাউন্টডাউন এবং ১০,০০০ দিনের মতো মাইলফলক দেখুন।',
      [
        'সপ্তাহ, ঘণ্টা ও মাইলফলকের লাইভ হিসাব দেখুন।',
        'বিশেষ দিনের মাইলফলকের সঠিক তারিখ জানুন।',
        'এক ক্লিকে সারসংক্ষেপ কপি করুন।'
      ],
      [
        { q: 'লিপ ইয়ার কি গণনায় ধরা হয়?', a: 'হ্যাঁ, প্রতিটি ২৯শে ফেব্রুয়ারি সঠিকভাবে গণনা করা হয়।' },
        { q: 'আমার জন্মতারিখ কি সার্ভারে পাঠানো হয়?', a: 'না, সব হিসাব আপনার ব্রাউজারেই স্থানীয়ভাবে হয়।' }
      ]
    )
  },
  'sun-moon': {
    es: g(
      'Sobre Sol, Hora Dorada y Fases Lunares',
      'Consulta los horarios astronómicos del día para cualquier ciudad: amanecer, mediodía solar, atardecer, crepúsculos, hora dorada fotográfica y fase lunar.',
      [
        'Calcula la hora dorada y hora azul de la mañana y la tarde con precisión NOAA.',
        'Revisa el porcentaje de iluminación lunar y los próximos cuartos y lunas llenas.',
        'Cambia de fecha o ciudad para planificar sesiones de fotografía o salidas.'
      ],
      [
        { q: '¿Qué es la hora dorada?', a: 'Es el intervalo cercano al amanecer y atardecer cuando el sol está bajo y produce luz cálida y sombras suaves.' },
        { q: '¿De dónde salen los cálculos?', a: 'Se calculan localmente mediante algoritmos solares NOAA sin depender de APIs externas.' }
      ]
    ),
    en: g(
      'About Sun, Golden Hour & Moon Phases',
      'Check solar and lunar telemetry for any city: sunrise, solar noon, sunset, twilight windows, photography golden/blue hour, and moon illumination.',
      [
        'Plan outdoor shoots with morning and evening golden-hour and blue-hour windows.',
        'Track current lunar illumination and upcoming new or full moon dates.',
        'Switch dates or cities to preview seasonal daylight shifts.'
      ],
      [
        { q: 'What is Golden Hour?', a: 'The period shortly after sunrise or before sunset when low sun angles create warm light and soft shadows.' },
        { q: 'How accurate are the solar times?', a: 'They use NOAA solar equations directly in the browser with sub-minute accuracy.' }
      ]
    ),
    pt: g(
      'Sobre Sol, Hora Dourada e Fases da Lua',
      'Consulte nascer e pôr do sol, meio-dia solar, crepúsculos, hora dourada para fotografia e iluminação lunar em qualquer cidade.',
      [
        'Planeje fotos com os horários da hora dourada e hora azul.',
        'Acompanhe a fase atual da Lua e as próximas luas cheias.',
        'Altere a data ou a cidade para comparar a duração do dia.'
      ],
      [
        { q: 'O que é a Hora Dourada?', a: 'É o período logo após o nascer ou antes do pôr do sol, com luz quente e sombras suaves.' },
        { q: 'Como os horários são calculados?', a: 'Com equações astronômicas NOAA executadas localmente no navegador.' }
      ]
    ),
    fr: g(
      'À propos du Soleil, Heure Dorée et Phases Lunaires',
      'Consultez lever et coucher du soleil, midi solaire, crépuscules, heure dorée photo et phase lunaire pour n’importe quelle ville.',
      [
        'Préparez vos prises de vue avec l’heure dorée et l’heure bleue.',
        'Suivez l’illumination lunaire et les prochaines phases.',
        'Changez de date pour observer l’évolution de la durée du jour.'
      ],
      [
        { q: 'Qu’est-ce que l’heure dorée ?', a: 'Le moment proche du lever ou du coucher du soleil offrant une lumière chaude et douce.' },
        { q: 'Quelle est la précision du calcul ?', a: 'Les algorithmes solaires NOAA tournent directement dans votre navigateur.' }
      ]
    ),
    ru: g(
      'О солнце, золотом часе и фазах Луны',
      'Восход, солнечный полдень, закат, сумерки, золотой час для съёмки и освещённость Луны для любого города.',
      [
        'Планируйте съёмку по утреннему и вечернему золотому и синему часу.',
        'Следите за фазой Луны и датами полнолуния и новолуния.',
        'Меняйте дату, чтобы увидеть сезонную длительность дня.'
      ],
      [
        { q: 'Что такое золотой час?', a: 'Время вскоре после восхода или перед закатом с мягким тёплым светом.' },
        { q: 'Насколько точны расчёты?', a: 'Используются астрономические формулы NOAA прямо в браузере.' }
      ]
    ),
    zh: g(
      '关于日出日落、黄金时段与月相',
      '查看任意城市的日出、太阳正午、日落、曙暮光、摄影黄金/蓝调时段与实时月相照明度。',
      [
        '结合早晚黄金时段与蓝调时段规划户外摄影。',
        '查看当前月相照明比例及下次满月、新月日期。',
        '切换日期或城市即可对比不同季节的昼长变化。'
      ],
      [
        { q: '什么是摄影黄金时段？', a: '指日出后或日落前太阳高度较低、光线柔和温暖的时段。' },
        { q: '计算精度如何？', a: '在浏览器本地使用 NOAA 天文公式实时计算，精确到分钟级。' }
      ]
    ),
    ja: g(
      '太陽・ゴールデンアワー・月齢について',
      '日の出、南中時刻、日の入り、薄明、写真撮影向けのゴールデン／ブルーアワー、月齢と輝面比を確認できます。',
      [
        '朝夕のゴールデンアワー・ブルーアワーで撮影計画を立てられます。',
        '現在の月相と次の満月・新月の日付を確認できます。',
        '日付や都市を切り替えて日照時間の季節変化を比較できます。'
      ],
      [
        { q: 'ゴールデンアワーとは何ですか？', a: '日の出直後や日没直前の、太陽が低く柔らかな暖色の光が差す時間帯です。' },
        { q: '計算はどのように行われますか？', a: 'NOAA の天文計算式を用いてブラウザ内で直接算出しています。' }
      ]
    ),
    ar: g(
      'حول الشمس والساعة الذهبية وأطوار القمر',
      'اطّلع على أوقات الشروق والزوال والغروب والشفق والساعة الذهبية للتصوير ونسبة إضاءة القمر لأي مدينة.',
      [
        'خطط للتصوير باستخدام نوافذ الساعة الذهبية والساعة الزرقاء.',
        'تابع طور القمر الحالي ومواعيد البدر والمحاق القادمة.',
        'بدّل التاريخ أو المدينة لمعاينة تغير طول النهار موسميًا.'
      ],
      [
        { q: 'ما هي الساعة الذهبية؟', a: 'الفترة القريبة من الشروق أو الغروب حيث تكون الشمس منخفضة والضوء دافئًا وناعمًا.' },
        { q: 'ما مدى دقة الحسابات؟', a: 'تعتمد على معادلات NOAA الفلكية مباشرة داخل المتصفح.' }
      ]
    ),
    hi: g(
      'सूर्य, गोल्डन ऑवर और चंद्र कलाओं के बारे में',
      'किसी भी शहर के लिए सूर्योदय, सौर दोपहर, सूर्यास्त, गोधूलि, फोटोग्राफी गोल्डन/ब्लू ऑवर और चंद्र प्रकाश देखें।',
      [
        'सुबह और शाम के गोल्डन व ब्लू ऑवर के साथ आउटडोर शूटिंग की योजना बनाएँ।',
        'वर्तमान चंद्र चरण और अगली पूर्णिमा/अमावस्या की तारीख देखें।',
        'दिन की लंबाई के मौसमी बदलाव देखने के लिए तारीख या शहर बदलें।'
      ],
      [
        { q: 'गोल्डन ऑवर क्या है?', a: 'सूर्योदय के तुरंत बाद या सूर्यास्त से ठीक पहले का समय जब रोशनी सुनहरी और नरम होती है।' },
        { q: 'ये गणनाएँ कितनी सटीक हैं?', a: 'ये ब्राउज़र में सीधे NOAA खगोलीय समीकरणों से गणना की जाती हैं।' }
      ]
    ),
    bn: g(
      'সূর্য, গোল্ডেন আওয়ার ও চন্দ্রকলা সম্পর্কে',
      'যেকোনো শহরের সূর্যোদয়, সৌর মধ্যাহ্ন, সূর্যাস্ত, গোধূলি, ফটোগ্রাফির গোল্ডেন/ব্লু আওয়ার এবং চাঁদের আলো দেখুন।',
      [
        'সকাল ও সন্ধ্যার গোল্ডেন ও ব্লু আওয়ার দেখে ছবির পরিকল্পনা করুন।',
        'বর্তমান চন্দ্রকলা ও পরবর্তী পূর্ণিমা-অমাবস্যার তারিখ দেখুন।',
        'দিনের দৈর্ঘ্যের পরিবর্তন দেখতে তারিখ বা শহর বদলান।'
      ],
      [
        { q: 'গোল্ডেন আওয়ার কী?', a: 'সূর্যোদয়ের পর বা সূর্যাস্তের আগের সময় যখন নরম ও সোনালি আলো পাওয়া যায়।' },
        { q: 'হিসাব কতটা নির্ভুল?', a: 'ব্রাউজারেই NOAA জ্যোতির্বৈজ্ঞানিক সূত্র ব্যবহার করে হিসাব করা হয়।' }
      ]
    )
  },
  stopwatch: {
    es: g(
      'Sobre el Cronómetro de Precisión',
      'Mide intervalos con centésimas de segundo y registro de vueltas sin saltos visuales gracias a la tipografía tabular monoespaciada.',
      [
        'Registra múltiples vueltas y compara parciales frente al tiempo total.',
        'El estado persiste si cambias de herramienta o pestaña.',
        'Atajos rápidos con teclado para iniciar, pausar y marcar vueltas.'
      ],
      [
        { q: '¿Sigue contando si cambio de vista?', a: 'Sí, el cronómetro guarda su marca de inicio para mantener el tiempo exacto al volver.' },
        { q: '¿Por qué los números no vibran al avanzar?', a: 'Usamos dígitos tabulares de ancho fijo para que cada cifra ocupe exactamente el mismo espacio.' }
      ]
    ),
    en: g(
      'About the Precision Stopwatch',
      'Measure elapsed time down to hundredths of a second with lap splits and zero visual jitter using tabular monospace digits.',
      [
        'Record unlimited laps and compare split times against total elapsed time.',
        'Elapsed time stays accurate even if you switch tabs inside the app.',
        'Designed for high-contrast readability on both desktop and mobile.'
      ],
      [
        { q: 'Does it keep running if I switch views?', a: 'Yes, it tracks the true start timestamp so elapsed time remains exact when you return.' },
        { q: 'Why do digits stay steady while counting?', a: 'Fixed-width tabular numerals keep every digit aligned without horizontal wobble.' }
      ]
    ),
    pt: g(
      'Sobre o Cronômetro de Precisão',
      'Meça intervalos com centésimos de segundo e registro de voltas usando dígitos tabulares sem trepidação visual.',
      [
        'Registre voltas e compare parciais com o tempo total.',
        'O tempo continua exato mesmo ao alternar de aba.',
        'Leitura nítida em tela cheia ou no celular.'
      ],
      [
        { q: 'Ele continua contando se eu sair da tela?', a: 'Sim, acompanha o instante real de início.' },
        { q: 'Por que os números não tremem?', a: 'A tipografia tabular mantém largura fixa para cada dígito.' }
      ]
    ),
    fr: g(
      'À propos du Chronomètre de Précision',
      'Mesurez le temps au centième de seconde avec tours intermédiaires et chiffres tabulaires parfaitement stables.',
      [
        'Enregistrez des tours et comparez temps partiels et temps total.',
        'Le décompte reste exact si vous changez d’onglet.',
        'Lisibilité optimale sur ordinateur et mobile.'
      ],
      [
        { q: 'Continue-t-il si je change de page ?', a: 'Oui, il s’appuie sur l’horodatage réel de départ.' },
        { q: 'Pourquoi les chiffres restent-ils fixes ?', a: 'Les chiffres tabulaires ont une largeur constante.' }
      ]
    ),
    ru: g(
      'О точном секундомере',
      'Измеряйте время с точностью до сотых долей секунды и фиксируйте круги без дрожания цифр.',
      [
        'Записывайте круги и сравнивайте отрезки с общим временем.',
        'Отсчёт сохраняет точность при переключении вкладок.',
        'Табулярный шрифт обеспечивает ровное отображение цифр.'
      ],
      [
        { q: 'Продолжает ли он идти при переходе?', a: 'Да, вычисление ведётся от точной метки старта.' },
        { q: 'Почему цифры не сдвигаются?', a: 'Используются моноширинные табличные цифры.' }
      ]
    ),
    zh: g(
      '关于精密秒表',
      '支持百分之一秒计时与分圈记录，采用等宽表格数字，高速跳动时画面依然稳固清晰。',
      [
        '可连续记录分段计圈并对比总耗时。',
        '切换页面或标签页后计时依然保持准确。',
        '高对比度排版适配桌面与手机屏幕。'
      ],
      [
        { q: '切换界面后还会继续计时吗？', a: '会的，系统基于起始时间戳持续计算。' },
        { q: '为什么数字跳动时不晃动？', a: '等宽数字确保每一位字符占据相同宽度。' }
      ]
    ),
    ja: g(
      '精密ストップウォッチについて',
      '1/100秒単位の計測とラップ記録に対応し、等幅数字によりカウント中も視認性が安定しています。',
      [
        'ラップタイムを記録して合計時間と比較できます。',
        '別のツールへ切り替えても計測は正確に維持されます。',
        'デスクトップとモバイルの両方で高い可読性を保ちます。'
      ],
      [
        { q: '画面を切り替えても計測は続きますか？', a: 'はい、開始時刻を基準に正確な経過時間を維持します。' },
        { q: '数字が左右に揺れないのはなぜですか？', a: '等幅の数字フォントを使用しているためです。' }
      ]
    ),
    ar: g(
      'حول ساعة الإيقاف الدقيقة',
      'قس الزمن بدقة جزء من مئة من الثانية مع تسجيل اللفات وأرقام ثابتة العرض دون اهتزاز بصري.',
      [
        'سجّل لفات متعددة وقارن أوقات المقاطع بالزمن الإجمالي.',
        'يبقى التوقيت دقيقًا حتى عند التنقل بين الصفحات.',
        'تصميم واضح ومقروء على سطح المكتب والهاتف.'
      ],
      [
        { q: 'هل تستمر بالعد عند تغيير التبويب؟', a: 'نعم، تحسب المدة انطلاقًا من وقت البدء الفعلي.' },
        { q: 'لماذا لا تهتز الأرقام؟', a: 'لأن الأرقام أحادية العرض تحافظ على محاذاة ثابتة.' }
      ]
    ),
    hi: g(
      'सटीक स्टॉपवॉच के बारे में',
      'टेबुलर अंकों के साथ सेकंड के सौवें हिस्से तक सटीक समय और लैप रिकॉर्ड मापें।',
      [
        'कई लैप रिकॉर्ड करें और कुल समय से तुलना करें।',
        'टैब बदलने पर भी बीता समय सटीक बना रहता है।',
        'डेस्कटॉप और मोबाइल दोनों पर स्पष्ट पठनीयता।'
      ],
      [
        { q: 'क्या टैब या स्क्रीन बदलने पर भी यह चलती रहती है?', a: 'हाँ, यह प्रारंभ के वास्तविक समय के आधार पर गिनती जारी रखती है।' },
        { q: 'गिनती के दौरान अंक हिलते क्यों नहीं हैं?', a: 'समान चौड़ाई वाले अंकों के उपयोग से हर अंक अपनी जगह पर स्थिर रहता है।' }
      ]
    ),
    bn: g(
      'সঠিক স্টপওয়াচ সম্পর্কে',
      'ট্যাবুলার সংখ্যার মাধ্যমে সেকেন্ডের শতাংশ পর্যন্ত নিখুঁত সময় ও ল্যাপ রেকর্ড পরিমাপ করুন।',
      [
        'একাধিক ল্যাপ সংরক্ষণ করে মোট সময়ের সাথে তুলনা করুন।',
        'অন্য ট্যাবে গেলেও সময় গণনা নির্ভুল থাকে।',
        'মোবাইল ও ডেস্কটপে স্পষ্টভাবে পড়ার উপযোগী।'
      ],
      [
        { q: 'ট্যাব পরিবর্তন করলে কি গণনা চলতে থাকে?', a: 'হ্যাঁ, শুরুর সঠিক সময় থেকে হিসাব রাখা হয়।' },
        { q: 'সংখ্যা নড়ে না কেন?', a: 'স্থির-প্রস্থের ট্যাবুলার ডিজিট ব্যবহারের কারণে।' }
      ]
    )
  },
  timer: {
    es: g(
      'Sobre el Temporizador de Cuenta Regresiva',
      'Programa cuentas regresivas rápidas con preajustes de un clic o duración personalizada y aviso sonoro al finalizar.',
      [
        'Elige tiempos listos (1, 5, 10, 15, 25 o 45 min) para estudio, cocina o enfoque.',
        'El temporizador sigue activo en segundo plano aunque navegues por otras secciones.',
        'Emite una señal acústica limpia cuando llega a cero.'
      ],
      [
        { q: '¿Funciona para sesiones Pomodoro?', a: 'Sí, incluye acceso rápido de 25 minutos para bloques de concentración.' },
        { q: '¿Se detiene si cambio de herramienta?', a: 'No, conserva la hora objetivo para no perder segundos.' }
      ]
    ),
    en: g(
      'About the Countdown Timer',
      'Set quick countdowns using one-click presets or custom durations, with an audible chime when time expires.',
      [
        'Start 1, 5, 10, 15, 25, or 45-minute presets instantly.',
        'Your countdown stays accurate in the background while you use other tools.',
        'Plays a clean completion chime when reaching zero.'
      ],
      [
        { q: 'Can I use it for Pomodoro focus blocks?', a: 'Yes, the 25-minute preset is ideal for standard Pomodoro intervals.' },
        { q: 'Does it pause if I switch tabs in the app?', a: 'No, it tracks the exact target timestamp so no time is lost.' }
      ]
    ),
    pt: g(
      'Sobre o Temporizador Regressivo',
      'Configure contagens regressivas com atalhos rápidos ou tempo personalizado e aviso sonoro ao zerar.',
      [
        'Atalhos prontos de 1, 5, 10, 15, 25 ou 45 minutos.',
        'Continua funcionando em segundo plano ao trocar de aba.',
        'Toca um alerta limpo quando o tempo termina.'
      ],
      [
        { q: 'Serve para técnica Pomodoro?', a: 'Sim, o atalho de 25 minutos atende blocos de foco.' },
        { q: 'Ele para se eu mudar de tela?', a: 'Não, mantém o horário final exato.' }
      ]
    ),
    fr: g(
      'À propos du Minuteur',
      'Lancez rapidement un compte à rebours prédéfini ou personnalisé avec signal sonore à l’échéance.',
      [
        'Raccourcis immédiats de 1, 5, 10, 15, 25 ou 45 minutes.',
        'Le décompte reste actif pendant que vous consultez d’autres outils.',
        'Un carillon discret retentit à la fin.'
      ],
      [
        { q: 'Convient-il à la méthode Pomodoro ?', a: 'Oui, le préréglage de 25 minutes est prévu à cet effet.' },
        { q: 'Le minuteur s’arrête-t-il en changeant de vue ?', a: 'Non, il conserve l’heure de fin exacte.' }
      ]
    ),
    ru: g(
      'О таймере обратного отсчёта',
      'Запускайте быстрые таймеры по готовым пресетам или задавайте своё время со звуковым сигналом по завершении.',
      [
        'Быстрый запуск на 1, 5, 10, 15, 25 или 45 минут.',
        'Продолжает точный отсчёт при переходе на другие разделы.',
        'Подаёт чистый звуковой сигнал по достижении нуля.'
      ],
      [
        { q: 'Подходит ли для Pomodoro?', a: 'Да, есть готовый пресет на 25 минут.' },
        { q: 'Сбивается ли отсчёт при смене вкладки?', a: 'Нет, таймер привязан к точному времени окончания.' }
      ]
    ),
    zh: g(
      '关于倒计时器',
      '通过一键预设或自定义时长快速开启倒计时，结束时自动发出清脆提示音。',
      [
        '提供 1、5、10、15、25、45 分钟常用快捷按钮。',
        '在应用内切换工具时，后台倒计时依然保持精确。',
        '归零时播放清晰的提示铃声。'
      ],
      [
        { q: '适合番茄工作法吗？', a: '是的，25 分钟预设专为专注时段设计。' },
        { q: '切换界面会暂停吗？', a: '不会，系统按目标结束时间持续计算。' }
      ]
    ),
    ja: g(
      'カウントダウンタイマーについて',
      'ワンクリックのプリセットまたは自由な時間でカウントダウンを開始し、終了時にチャイムでお知らせします。',
      [
        '1・5・10・15・25・45分のプリセットをすぐ開始できます。',
        '他のツールへ移動してもバックグラウンドで正確に動作します。',
        'ゼロになるとクリアな通知音が鳴ります。'
      ],
      [
        { q: 'ポモドーロタイマーとして使えますか？', a: 'はい、25分プリセットが集中作業に最適です。' },
        { q: '画面を切り替えると止まりますか？', a: 'いいえ、終了予定時刻を保持するため遅れません。' }
      ]
    ),
    ar: g(
      'حول مؤقت العد التنازلي',
      'اضبط مؤقتًا سريعًا عبر اختصارات جاهزة أو مدة مخصصة مع تنبيه صوتي عند انتهاء الوقت.',
      [
        'أزرار سريعة لمدة 1 و5 و10 و15 و25 و45 دقيقة.',
        'يواصل المؤقت العمل بدقة في الخلفية أثناء تنقلك في الموقع.',
        'يصدر رنينًا واضحًا عند الوصول إلى الصفر.'
      ],
      [
        { q: 'هل يناسب جلسات بومودورو؟', a: 'نعم، خيار 25 دقيقة مثالي لفترات التركيز.' },
        { q: 'هل يتوقف عند تغيير الصفحة؟', a: 'لا، يحتفظ بوقت الانتهاء الدقيق.' }
      ]
    ),
    hi: g(
      'काउंटडाउन टाइमर के बारे में',
      'एक-क्लिक प्रीसेट या कस्टम समय के साथ त्वरित उलटी गिनती शुरू करें और समाप्त होने पर ध्वनि अलर्ट पाएँ।',
      [
        '1, 5, 10, 15, 25 या 45 मिनट के प्रीसेट तुरंत चलाएँ।',
        'अन्य टूल उपयोग करते समय भी टाइमर पृष्ठभूमि में सटीक चलता है।',
        'शून्य पर पहुँचने पर स्पष्ट अलर्ट ध्वनि बजती है।'
      ],
      [
        { q: 'क्या यह पोमोडोरो सत्रों के लिए उपयोगी है?', a: 'हाँ, 25 मिनट का विकल्प एकाग्रता सत्रों के लिए आदर्श है।' },
        { q: 'क्या टैब बदलने पर यह रुक जाता है?', a: 'नहीं, यह सटीक लक्ष्य समय के अनुसार चलता रहता है।' }
      ]
    ),
    bn: g(
      'কাউন্টডাউন টাইমার সম্পর্কে',
      'এক ক্লিকের প্রিসেট বা কাস্টম সময়ে দ্রুত কাউন্টডাউন শুরু করুন এবং সময় শেষে শব্দ সংকেত পান।',
      [
        '১, ৫, ১০, ১৫, ২৫ বা ৪৫ মিনিটের প্রস্তুত বাটন ব্যবহার করুন।',
        'অন্য টুলে গেলেও টাইমার পেছনে সঠিকভাবে চলতে থাকে।',
        'সময় শেষ হলে পরিষ্কার অ্যালার্ম ধ্বনি বাজে।'
      ],
      [
        { q: 'এটি কি পোমোডোরো সেশনের জন্য উপযোগী?', a: 'হ্যাঁ, ২৫ মিনিটের প্রিসেট মনোযোগের জন্য আদর্শ।' },
        { q: 'অন্য ট্যাবে গেলে কি এটি থেমে যায়?', a: 'না, এটি নির্ধারিত শেষ সময় ধরে সঠিকভাবে চলতে থাকে।' }
      ]
    )
  },
  alarm: {
    es: g(
      'Sobre la Alarma Online',
      'Configura una alarma para una hora exacta del día con sonido continuo de aviso mientras la pestaña permanezca abierta.',
      [
        'Programa cualquier hora del día en formato 12h o 24h.',
        'Prueba el tono antes de activarla para confirmar el volumen de tu equipo.',
        'Se dispara usando el reloj calibrado del sistema.'
      ],
      [
        { q: '¿Necesito dejar la pestaña abierta?', a: 'Sí, al funcionar en el navegador la pestaña debe permanecer abierta para reproducir el audio.' },
        { q: '¿Funciona si silencio el navegador?', a: 'No, asegúrate de que el volumen del sistema y de la pestaña esté activo.' }
      ]
    ),
    en: g(
      'About the Online Alarm',
      'Set an alarm for an exact time of day with an audible alert while your browser tab remains open.',
      [
        'Schedule any target time in 12-hour or 24-hour format.',
        'Test the chime volume before arming the alarm.',
        'Triggers accurately against the calibrated system clock.'
      ],
      [
        { q: 'Do I need to keep the tab open?', a: 'Yes, browser alarms require the tab to remain open to play sound.' },
        { q: 'Will it ring if the device is muted?', a: 'No, keep system and browser audio unmuted so you can hear the chime.' }
      ]
    ),
    pt: g(
      'Sobre o Alarme Online',
      'Programe um alarme para um horário exato com aviso sonoro contínuo enquanto a aba estiver aberta.',
      [
        'Defina qualquer horário em formato 12h ou 24h.',
        'Teste o som antes de ativar o alarme.',
        'Dispara seguindo o relógio calibrado da plataforma.'
      ],
      [
        { q: 'Preciso deixar a aba aberta?', a: 'Sim, alarmes no navegador exigem que a aba permaneça aberta.' },
        { q: 'Toca com o som desligado?', a: 'Não, verifique se o áudio do sistema e da aba está ativo.' }
      ]
    ),
    fr: g(
      'À propos de l’Alarme en Ligne',
      'Programmez une alarme à l’heure exacte avec sonnerie audible tant que l’onglet du navigateur reste ouvert.',
      [
        'Réglez n’importe quelle heure en format 12h ou 24h.',
        'Testez le volume de la sonnerie avant activation.',
        'Déclenchement synchronisé sur l’horloge calibrée.'
      ],
      [
        { q: 'Faut-il garder l’onglet ouvert ?', a: 'Oui, un navigateur doit garder l’onglet ouvert pour jouer le son.' },
        { q: 'Sonne-t-elle en mode muet ?', a: 'Non, veillez à activer le son de l’appareil et de l’onglet.' }
      ]
    ),
    ru: g(
      'Об онлайн-будильнике',
      'Устанавливайте будильник на точное время дня со звуковым сигналом при открытой вкладке браузера.',
      [
        'Задайте любое время в 12- или 24-часовом формате.',
        'Проверьте громкость сигнала перед включением.',
        'Срабатывает по откалиброванным часам платформы.'
      ],
      [
        { q: 'Нужно ли оставлять вкладку открытой?', a: 'Да, для воспроизведения звука вкладка должна оставаться открытой.' },
        { q: 'Сработает ли сигнал без звука?', a: 'Нет, убедитесь, что звук на устройстве включён.' }
      ]
    ),
    zh: g(
      '关于在线闹钟',
      '设定一天中的精确时间，只要浏览器标签页保持打开，即可准时发出提醒铃声。',
      [
        '支持 12 小时或 24 小时制设定任意闹钟时间。',
        '启用前可先试听铃声确认音量合适。',
        '依据校准后的系统时间准时触发。'
      ],
      [
        { q: '需要保持标签页打开吗？', a: '是的，网页闹钟需要保持标签页处于打开状态才能播放声音。' },
        { q: '静音时会响吗？', a: '不会，请确保设备与浏览器未静音。' }
      ]
    ),
    ja: g(
      'オンライン目覚まし時計について',
      '指定した時刻に正確なアラーム音を鳴らせます（ブラウザのタブを開いた状態で動作します）。',
      [
        '12時間制・24時間制のどちらでも時刻を設定できます。',
        'セット前にテスト再生で音量を確認できます。',
        '補正済みのシステム時計に合わせて正確に鳴動します。'
      ],
      [
        { q: 'タブを開いたままにする必要がありますか？', a: 'はい、ブラウザ上で音を鳴らすためタブを閉じずにお使いください。' },
        { q: '消音状態でも鳴りますか？', a: 'いいえ、端末とブラウザのミュートを解除しておいてください。' }
      ]
    ),
    ar: g(
      'حول المنبه الإلكتروني',
      'اضبط منبهًا لوقت محدد من اليوم مع تنبيه صوتي مستمر ما دامت علامة التبويب مفتوحة.',
      [
        'اختر أي وقت بنظام 12 أو 24 ساعة.',
        'جرّب نغمة التنبيه قبل التفعيل للتحقق من مستوى الصوت.',
        'ينطلق بدقة وفق الساعة المتزامنة للنظام.'
      ],
      [
        { q: 'هل يجب إبقاء التبويب مفتوحًا؟', a: 'نعم، تتطلب منبهات المتصفح بقاء التبويب مفتوحًا لتشغيل الصوت.' },
        { q: 'هل يعمل إذا كان الصوت مكتومًا؟', a: 'لا، تأكد من تفعيل صوت الجهاز والمتصفح.' }
      ]
    ),
    hi: g(
      'ऑनलाइन अलार्म के बारे में',
      'दिन के किसी सटीक समय के लिए अलार्म सेट करें जो ब्राउज़र टैब खुला रहने पर ध्वनि अलर्ट बजाए।',
      [
        '12-घंटे या 24-घंटे प्रारूप में कोई भी समय चुनें।',
        'अलार्म चालू करने से पहले आवाज़ की जाँच करें।',
        'कैलिब्रेटेड सिस्टम घड़ी के अनुसार सटीक समय पर बजता है।'
      ],
      [
        { q: 'क्या टैब खुला रखना ज़रूरी है?', a: 'हाँ, ध्वनि बजाने के लिए ब्राउज़र टैब का खुला रहना आवश्यक है।' },
        { q: 'क्या म्यूट होने पर भी अलार्म बजेगा?', a: 'नहीं, कृपया डिवाइस और टैब का ऑडियो चालू रखें।' }
      ]
    ),
    bn: g(
      'অনলাইন অ্যালার্ম সম্পর্কে',
      'ব্রাউজার ট্যাব খোলা থাকলে দিনের নির্দিষ্ট সময়ে শব্দ সংকেতসহ অ্যালার্ম সেট করুন।',
      [
        '১২ বা ২৪ ঘণ্টার ফরম্যাটে যেকোনো সময় নির্ধারণ করুন।',
        'চালু করার আগে শব্দের মাত্রা পরীক্ষা করে নিন।',
        'ক্যালিব্রেটেড সিস্টেম ঘড়ি অনুযায়ী সঠিক সময়ে বাজে।'
      ],
      [
        { q: 'ট্যাব কি খোলা রাখতে হবে?', a: 'হ্যাঁ, শব্দ বাজাতে ব্রাউজার ট্যাব খোলা থাকা প্রয়োজন।' },
        { q: 'মিউট করা থাকলে কি বাজবে?', a: 'না, ডিভাইস ও ব্রাউজারের শব্দ চালু রাখুন।' }
      ]
    )
  }
};
