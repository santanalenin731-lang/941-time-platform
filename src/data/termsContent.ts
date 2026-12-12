import { SITE_LEGAL_CONFIG } from '../config/siteLegal';
import { LanguageCode } from '../lib/i18n';

export interface TermsSection {
  heading: string;
  paragraphs: string[];
  callout?: string;
}

export interface TermsLocaleContent {
  title: string;
  subtitle: string;
  intro: string;
  sections: TermsSection[];
  ctaPrivacy: string;
  ctaContact: string;
  ctaAbout: string;
}

export const TERMS_CONTENT: Record<LanguageCode, TermsLocaleContent> = {
  es: {
    title: 'Términos y Condiciones de Uso',
    subtitle: `Última actualización: ${SITE_LEGAL_CONFIG.lastUpdated.es} · ${SITE_LEGAL_CONFIG.brandName}`,
    intro: `Al acceder, navegar o utilizar cualquiera de las herramientas, relojes, mapas de husos horarios, calculadoras solares o guías informativas de ${SITE_LEGAL_CONFIG.brandName} (${SITE_LEGAL_CONFIG.domain}), aceptas quedar sujeto a los presentes Términos y Condiciones de Uso. Si no estás de acuerdo con alguna de estas disposiciones, te recomendamos no utilizar la plataforma.`,
    sections: [
      {
        heading: '1. Naturaleza del Servicio y Propósito Informativo',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} es una plataforma web gratuita de información horaria global, conversión de husos horarios, cálculos astronómicos solares y lunares, calendarios y herramientas de medición del tiempo (alarma, temporizador y cronómetro).`,
          'Todos los contenidos y herramientas tienen un carácter estrictamente informativo, educativo y de productividad personal o profesional general.'
        ]
      },
      {
        heading: '2. Exención de Afiliación Oficial o Gubernamental',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} es una iniciativa tecnológica independiente.`
        ],
        callout:
          'Descargo Oficial: Time 941 no forma parte, no representa, no está patrocinada ni mantiene vinculación oficial con la Internet Assigned Numbers Authority (IANA), el Bureau International des Poids et Mesures (BIPM), el National Institute of Standards and Technology (NIST), Apple Inc. ni con ningún organismo gubernamental o de metrología nacional o internacional.'
      },
      {
        heading: '3. Ausencia de Garantía para Usos Críticos o Vinculantes',
        paragraphs: [
          'Aunque aplicamos sincronización de alta precisión y algoritmos astronómicos estándar, la exactitud mostrada depende de la latencia de red, la configuración del dispositivo del usuario y las actualizaciones de las bases de datos de zonas horarias (IANA tzdb).',
          'En consecuencia, Time 941 no debe utilizarse como única referencia en sistemas críticos de seguridad, aviación, navegación marítima, equipos médicos, transacciones financieras de alta frecuencia, sellado de tiempo legal (marcado temporal forense) o procesos industriales donde un desfase horario pueda causar daños.'
        ]
      },
      {
        heading: '4. Procesamiento Local de Datos y Privacidad',
        paragraphs: [
          'Las conversiones horarias, listas de ciudades, alarmas, temporizadores y preferencias se ejecutan directamente en tu navegador mediante JavaScript y se almacenan de forma local (localStorage).',
          'No recopilamos ni almacenamos en servidores propios los datos que introduces en las herramientas. Para más detalles sobre analíticas, almacenamiento local y publicidad, consulta nuestra Política de Privacidad.'
        ]
      },
      {
        heading: '5. Uso Aceptable de la Plataforma',
        paragraphs: [
          'El usuario se compromete a utilizar Time 941 de manera lícita y respetuosa. Queda expresamente prohibido: (a) intentar vulnerar la seguridad, realizar ingeniería inversa abusiva o interferir con la disponibilidad del sitio; (b) emplear bots, scrapers automatizados o solicitudes masivas que sobrecarguen los recursos; y (c) clonar, redistribuir comercialmente o republicar íntegramente el código fuente, diseño o artículos del blog sin autorización previa por escrito.'
        ]
      },
      {
        heading: '6. Actualización de Husos Horarios, DST y Feriados',
        paragraphs: [
          'Las reglas de horario de verano (DST), zonas horarias y calendarios de días festivos pueden cambiar por decisión legislativa o gubernamental en cada país. Realizamos esfuerzos razonables para mantener los datos actualizados, pero no garantizamos que cambios normativos recientes se reflejen de forma instantánea en todas las jurisdicciones.'
        ]
      },
      {
        heading: '7. Publicidad Digital y Google AdSense',
        paragraphs: [
          `Para mantener el acceso 100% gratuito y sin registro a todas las herramientas de ${SITE_LEGAL_CONFIG.brandName}, la plataforma puede mostrar anuncios digitales automatizados gestionados a través de Google AdSense y socios publicitarios certificados.`,
          'La presencia de publicidad no condiciona ni altera la exactitud técnica ni la independencia editorial de nuestras herramientas y guías. Puedes gestionar tus preferencias publicitarias según se detalla en nuestra Política de Privacidad.'
        ]
      },
      {
        heading: '8. Limitación de Responsabilidad y Ley Aplicable',
        paragraphs: [
          'El servicio se ofrece "tal cual" y "según disponibilidad". En la máxima medida permitida por la ley, los operadores de Time 941 no serán responsables por daños directos, indirectos, incidentales, pérdida de oportunidades, errores en reuniones programadas o pérdidas económicas derivadas del uso o imposibilidad de uso de la plataforma.',
          'Estos términos se rigen por las leyes aplicables de la República Dominicana, sin perjuicio de las normas imperativas de protección al consumidor que correspondan según la jurisdicción del usuario.'
        ]
      },
      {
        heading: '9. Propiedad Intelectual',
        paragraphs: [
          `El diseño, la arquitectura de interfaz, el código fuente, los textos editoriales y las guías publicadas en ${SITE_LEGAL_CONFIG.brandName} están protegidos por las leyes de propiedad intelectual y derechos de autor aplicables.`,
          'La referencia histórica a la hora "9:41 AM" constituye un homenaje cultural al diseño tecnológico y no implica asociación, patrocinio ni respaldo comercial por parte de terceros titulares de marcas.'
        ]
      },
      {
        heading: '10. Modificaciones a los Términos',
        paragraphs: [
          'Nos reservamos el derecho de actualizar o modificar estos Términos y Condiciones en cualquier momento para reflejar mejoras técnicas, cambios legales o ajustes operativos. La fecha de la última revisión figurará siempre en la parte superior de esta página.'
        ]
      },
      {
        heading: '11. Contacto Directo',
        paragraphs: [
          `Si tienes preguntas sobre estos Términos y Condiciones o deseas reportar un error en los datos horarios, puedes escribirnos a través de nuestra página de Contacto Directo o enviar un correo electrónico a ${SITE_LEGAL_CONFIG.contactEmail}.`
        ]
      }
    ],
    ctaPrivacy: 'Ver Política de Privacidad',
    ctaContact: 'Ir a Contacto Directo',
    ctaAbout: 'Sobre Nosotros'
  },
  en: {
    title: 'Terms and Conditions of Use',
    subtitle: `Last updated: ${SITE_LEGAL_CONFIG.lastUpdated.en} · ${SITE_LEGAL_CONFIG.brandName}`,
    intro: `By accessing, browsing, or using any of the clocks, time zone maps, solar calculators, tools, or editorial guides on ${SITE_LEGAL_CONFIG.brandName} (${SITE_LEGAL_CONFIG.domain}), you agree to be bound by these Terms and Conditions of Use. If you do not agree with any provision herein, please discontinue using the platform.`,
    sections: [
      {
        heading: '1. Nature of the Service and Informational Purpose',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} is a free web platform providing global timekeeping information, time zone conversions, solar and lunar astronomical calculations, holiday calendars, and time-management utilities (alarm, timer, and stopwatch).`,
          'All tools and editorial guides are provided strictly for informational, educational, and general personal or professional productivity purposes.'
        ]
      },
      {
        heading: '2. Disclaimer of Official or Governmental Affiliation',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} is an independent technology initiative.`
        ],
        callout:
          'Official Disclaimer: Time 941 is not affiliated with, sponsored by, endorsed by, or officially connected to the Internet Assigned Numbers Authority (IANA), the Bureau International des Poids et Mesures (BIPM), the National Institute of Standards and Technology (NIST), Apple Inc., or any national or international government timekeeping agency.'
      },
      {
        heading: '3. No Warranty for Safety-Critical or Binding Uses',
        paragraphs: [
          'While we apply high-precision network time synchronization and standard astronomical equations, displayed accuracy depends on network latency, your device clock behavior, and updates to the IANA Time Zone Database (tzdb).',
          'Accordingly, Time 941 must not be relied upon as the sole reference for safety-critical systems, aviation, maritime navigation, medical devices, high-frequency financial trading, forensic legal timestamping, or industrial operations where timing discrepancies could cause harm or loss.'
        ]
      },
      {
        heading: '4. Local Data Processing and Privacy',
        paragraphs: [
          'Time zone conversions, saved cities, alarms, timers, and display preferences execute directly in your browser using JavaScript and are stored locally (localStorage).',
          'We do not collect or store your tool inputs on our own servers. For full details regarding analytics, local storage, and advertising, please review our Privacy Policy.'
        ]
      },
      {
        heading: '5. Acceptable Use of the Platform',
        paragraphs: [
          'You agree to use Time 941 lawfully and responsibly. You are strictly prohibited from: (a) attempting to breach security, abusively reverse-engineer, or disrupt platform availability; (b) deploying automated bots, mass scrapers, or excessive requests that degrade service performance; and (c) cloning, commercially redistributing, or republishing our source code, UI design, or blog articles without prior written consent.'
        ]
      },
      {
        heading: '6. Time Zone, DST, and Holiday Updates',
        paragraphs: [
          'Daylight Saving Time (DST) rules, time zone boundaries, and public holiday calendars may change due to legislative or governmental decisions. We make reasonable efforts to keep our reference data current, but cannot guarantee instantaneous reflection of recent regulatory changes across every jurisdiction.'
        ]
      },
      {
        heading: '7. Digital Advertising and Google AdSense',
        paragraphs: [
          `To keep all ${SITE_LEGAL_CONFIG.brandName} tools 100% free and accessible without registration, the platform may display automated digital advertisements served through Google AdSense and certified advertising partners.`,
          'Advertising never influences the technical accuracy or editorial independence of our tools and guides. You may manage your ad preferences as outlined in our Privacy Policy.'
        ]
      },
      {
        heading: '8. Limitation of Liability and Governing Law',
        paragraphs: [
          'The service is provided "as is" and "as available." To the fullest extent permitted by law, the operators of Time 941 shall not be liable for any direct, indirect, incidental, or consequential damages, missed meetings, or financial losses arising from the use or inability to use the platform.',
          'These terms are governed by the applicable laws of the Dominican Republic, without prejudice to mandatory consumer protection rules in your jurisdiction.'
        ]
      },
      {
        heading: '9. Intellectual Property',
        paragraphs: [
          `All interface designs, source code, original texts, and guides published on ${SITE_LEGAL_CONFIG.brandName} are protected by applicable copyright and intellectual property laws.`,
          'The historical reference to "9:41 AM" is a cultural tribute to technology design and does not imply association, sponsorship, or commercial endorsement by third-party trademark holders.'
        ]
      },
      {
        heading: '10. Changes to These Terms',
        paragraphs: [
          'We reserve the right to update or modify these Terms and Conditions at any time to reflect technical improvements, legal updates, or operational changes. The latest revision date is always displayed at the top of this page.'
        ]
      },
      {
        heading: '11. Direct Contact',
        paragraphs: [
          `If you have questions about these Terms and Conditions or wish to report a time data discrepancy, please reach out through our Direct Contact page or email us at ${SITE_LEGAL_CONFIG.contactEmail}.`
        ]
      }
    ],
    ctaPrivacy: 'View Privacy Policy',
    ctaContact: 'Go to Direct Contact',
    ctaAbout: 'About Us'
  },
  zh: {
    title: '使用条款与条件',
    subtitle: `最后更新：${SITE_LEGAL_CONFIG.lastUpdated.zh} · ${SITE_LEGAL_CONFIG.brandName}`,
    intro: `访问、浏览或使用 ${SITE_LEGAL_CONFIG.brandName}（${SITE_LEGAL_CONFIG.domain}）上的任何时钟、时区地图、太阳天文计算器、工具或信息指南，即表示您同意受本使用条款与条件的约束。如果您不同意其中任何条款，建议您停止使用本平台。`,
    sections: [
      {
        heading: '1. 服务性质与信息用途',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} 是一个免费的网页平台，提供全球精确时间查询、时区转换、太阳与月亮天文计算、公共假日日历以及时间管理工具（闹钟、倒计时器与秒表）。`,
          '所有内容和工具均严格用于信息参考、教育普及以及一般性的个人或专业效率提升用途。'
        ]
      },
      {
        heading: '2. 非官方或政府机构关联声明',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} 是一项独立的技术项目。`
        ],
        callout:
          '官方免责声明：Time 941 并非互联网号码分配机构（IANA）、国际计量局（BIPM）、美国国家标准与技术研究院（NIST）、Apple Inc. 或任何国家或国际政府计量机构的成员、代表、赞助方或官方关联单位。'
      },
      {
        heading: '3. 不适用于安全关键型或法律约束用途',
        paragraphs: [
          '尽管我们采用高精度网络时间同步与标准天文算法，但显示精度仍取决于网络延迟、用户设备时钟状况以及 IANA 时区数据库（tzdb）的更新进度。',
          '因此，Time 941 不得作为唯一参考用于安全关键系统、航空、航海导航、医疗设备、高频金融交易、司法取证时间戳或任何因时间偏差而可能造成损失的工业流程。'
        ]
      },
      {
        heading: '4. 本地数据处理与隐私保护',
        paragraphs: [
          '时区转换、城市列表、闹钟、倒计时与显示偏好均通过 JavaScript 直接在您的浏览器中运行，并仅保存于本地（localStorage）。',
          '我们不会在自有服务器上收集或存储您在工具中输入的数据。有关分析、本地存储和广告的详情，请参阅我们的《隐私政策》。'
        ]
      },
      {
        heading: '5. 平台合理使用规范',
        paragraphs: [
          '用户承诺合法、负责任地使用 Time 941。严禁以下行为：(a) 企图破坏系统安全、恶意逆向工程或干扰网站正常运行；(b) 使用自动化机器人、批量爬虫或高频请求过度消耗平台资源；(c) 未经事先书面许可，克隆、商业再分发或全文转载本平台的源代码、界面设计或博客文章。'
        ]
      },
      {
        heading: '6. 时区、夏令时（DST）与假日更新',
        paragraphs: [
          '各国的夏令时（DST）规则、时区边界及公共假日安排可能因立法或政府决议而调整。我们将尽合理努力保持参考数据最新，但无法保证所有司法管辖区的最新法规变动都能即时反映。'
        ]
      },
      {
        heading: '7. 数字广告与 Google AdSense',
        paragraphs: [
          `为确保 ${SITE_LEGAL_CONFIG.brandName} 的全部工具保持 100% 免费且无需注册即可访问，本平台可能会展示通过 Google AdSense 及其认证广告合作伙伴提供的自动化数字广告。`,
          '广告展示绝不会影响或改变我们工具与指南的技术准确性和编辑独立性。您可按照《隐私政策》中的说明管理广告偏好。'
        ]
      },
      {
        heading: '8. 责任限制与适用法律',
        paragraphs: [
          '本服务按“现状”及“可用状态”提供。在法律允许的最大范围内，Time 941 运营方不对因使用或无法使用本平台而产生的任何直接、间接、附带或后果性损害、会议错失或经济损失承担责任。',
          '本条款受多米尼加共和国适用法律管辖，但不影响用户所在司法管辖区内强制性消费者保护法规的适用。'
        ]
      },
      {
        heading: '9. 知识产权',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} 上发布的界面设计、源代码、原创文本及操作指南均受适用的版权法与知识产权法保护。`,
          '对历史时刻“9:41 AM”的提及仅作为科技设计文化的致敬，并不意味着与任何第三方商标持有人存在关联、赞助或商业背书关系。'
        ]
      },
      {
        heading: '10. 条款修订',
        paragraphs: [
          '我们保留随时更新或修改本《使用条款与条件》的权利，以反映技术改进、法律变更或运营调整。最新修订日期将始终显示于本页面顶部。'
        ]
      },
      {
        heading: '11. 直接联系我们',
        paragraphs: [
          `如果您对本《使用条款与条件》有任何疑问，或希望反馈时间数据偏差，请通过我们的“直接联系”页面提交信息，或发送电子邮件至 ${SITE_LEGAL_CONFIG.contactEmail}。`
        ]
      }
    ],
    ctaPrivacy: '查看隐私政策',
    ctaContact: '前往直接联系',
    ctaAbout: '关于我们'
  },
  hi: {
    title: 'उपयोग के नियम और शर्तें',
    subtitle: `अंतिम अपडेट: ${SITE_LEGAL_CONFIG.lastUpdated.hi} · ${SITE_LEGAL_CONFIG.brandName}`,
    intro: `${SITE_LEGAL_CONFIG.brandName} (${SITE_LEGAL_CONFIG.domain}) की किसी भी घड़ी, समय क्षेत्र मानचित्र, सौर कैलकुलेटर, टूल या सूचनात्मक मार्गदर्शिका का उपयोग करने पर आप इन उपयोग के नियमों और शर्तों से बंधे होने के लिए सहमत होते हैं। यदि आप इनमें से किसी प्रावधान से सहमत नहीं हैं, तो कृपया इस प्लेटफॉर्म का उपयोग न करें।`,
    sections: [
      {
        heading: '1. सेवा की प्रकृति और सूचनात्मक उद्देश्य',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} एक निःशुल्क वेब प्लेटफॉर्म है जो वैश्विक समय जानकारी, समय क्षेत्र रूपांतरण, सौर और चंद्र खगोलीय गणना, अवकाश कैलेंडर और समय प्रबंधन उपकरण (अलार्म, टाइमर और स्टॉपवॉच) प्रदान करता है।`,
          'सभी उपकरण और संपादकीय मार्गदर्शिकाएँ केवल सूचनात्मक, शैक्षिक तथा सामान्य व्यक्तिगत या व्यावसायिक उत्पादकता के उद्देश्य से प्रदान की जाती हैं।'
        ]
      },
      {
        heading: '2. आधिकारिक या सरकारी संबद्धता का अस्वीकरण',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} एक स्वतंत्र तकनीकी पहल है।`
        ],
        callout:
          'आधिकारिक अस्वीकरण: Time 941 इंटरनेट असाइंड नंबर्स अथॉरिटी (IANA), ब्यूरो इंटरनेशनल डेस पॉइड्स एट मेज़र्स (BIPM), नेशनल इंस्टीट्यूट ऑफ स्टैंडर्ड्स एंड टेक्नोलॉजी (NIST), Apple Inc. या किसी भी राष्ट्रीय या अंतर्राष्ट्रीय सरकारी समय-मापन संस्था से संबद्ध, प्रायोजित या आधिकारिक रूप से जुड़ा नहीं है।'
      },
      {
        heading: '3. सुरक्षा-संवेदनशील या बाध्यकारी उपयोग के लिए कोई वारंटी नहीं',
        paragraphs: [
          'यद्यपि हम उच्च-सटीकता नेटवर्क समय सिंक्रोनाइज़ेशन और मानक खगोलीय गणनाओं का उपयोग करते हैं, फिर भी प्रदर्शित सटीकता नेटवर्क विलंब, आपके डिवाइस की घड़ी और IANA समय क्षेत्र डेटाबेस (tzdb) के अपडेट पर निर्भर करती है।',
          'अतः Time 941 का उपयोग सुरक्षा-संवेदनशील प्रणालियों, विमानन, समुद्री नेविगेशन, चिकित्सा उपकरणों, उच्च-आवृत्ति वित्तीय लेनदेन, फोरेंसिक कानूनी टाइमस्टैम्पिंग या ऐसी औद्योगिक प्रक्रियाओं के एकमात्र संदर्भ के रूप में नहीं किया जाना चाहिए जहाँ समय के अंतर से नुकसान हो सकता हो।'
        ]
      },
      {
        heading: '4. स्थानीय डेटा प्रसंस्करण और गोपनीयता',
        paragraphs: [
          'समय क्षेत्र रूपांतरण, सहेजे गए शहर, अलार्म, टाइमर और प्रदर्शन प्राथमिकताएँ JavaScript के माध्यम से सीधे आपके ब्राउज़र में चलती हैं और स्थानीय रूप से (localStorage) सहेजी जाती हैं।',
          'हम आपके द्वारा टूल में दर्ज किए गए डेटा को अपने सर्वर पर एकत्र या संग्रहीत नहीं करते हैं। एनालिटिक्स, स्थानीय संग्रहण और विज्ञापन से संबंधित जानकारी के लिए कृपया हमारी गोपनीयता नीति देखें।'
        ]
      },
      {
        heading: '5. प्लेटफॉर्म का स्वीकार्य उपयोग',
        paragraphs: [
          'आप Time 941 का उपयोग कानूनसम्मत और जिम्मेदार तरीके से करने के लिए सहमत हैं। निम्नलिखित गतिविधियाँ सख्त वर्जित हैं: (a) सुरक्षा भंग करने, दुरुपयोगपूर्ण रिवर्स-इंजीनियरिंग करने या प्लेटफॉर्म की उपलब्धता बाधित करने का प्रयास करना; (b) स्वचालित बॉट्स, बड़े पैमाने पर स्क्रैपर या अत्यधिक अनुरोध चलाना जो सेवा को प्रभावित करें; और (c) पूर्व लिखित अनुमति के बिना हमारे सोर्स कोड, यूआई डिज़ाइन या ब्लॉग लेखों की नकल, व्यावसायिक पुनर्वितरण या पुनर्प्रकाशन करना।'
        ]
      },
      {
        heading: '6. समय क्षेत्र, DST और अवकाश अपडेट',
        paragraphs: [
          'डेलाइट सेविंग टाइम (DST) नियम, समय क्षेत्र सीमाएँ और सार्वजनिक अवकाश कैलेंडर विधायी या सरकारी निर्णयों के कारण बदल सकते हैं। हम संदर्भ डेटा को अद्यतन रखने का उचित प्रयास करते हैं, लेकिन हर क्षेत्र में हालिया नियामक बदलावों के तुरंत दिखने की गारंटी नहीं दे सकते।'
        ]
      },
      {
        heading: '7. डिजिटल विज्ञापन और Google AdSense',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} के सभी उपकरणों को बिना पंजीकरण 100% निःशुल्क रखने के लिए, प्लेटफॉर्म Google AdSense और प्रमाणित विज्ञापन भागीदारों के माध्यम से स्वचालित डिजिटल विज्ञापन प्रदर्शित कर सकता है।`,
          'विज्ञापन कभी भी हमारे उपकरणों और मार्गदर्शिकाओं की तकनीकी सटीकता या संपादकीय स्वतंत्रता को प्रभावित नहीं करते। आप हमारी गोपनीयता नीति के अनुसार अपनी विज्ञापन प्राथमिकताएँ प्रबंधित कर सकते हैं।'
        ]
      },
      {
        heading: '8. दायित्व की सीमा और लागू कानून',
        paragraphs: [
          'यह सेवा "जैसी है" और "उपलब्धता के आधार पर" प्रदान की जाती है। कानून द्वारा अनुमत अधिकतम सीमा तक, Time 941 के संचालक प्लेटफॉर्म के उपयोग या उपयोग न कर पाने से उत्पन्न किसी भी प्रत्यक्ष, अप्रत्यक्ष, आकस्मिक या परिणामी नुकसान, छूटी हुई बैठकों या वित्तीय हानि के लिए उत्तरदायी नहीं होंगे।',
          'ये शर्तें डोमिनिकन गणराज्य के लागू कानूनों द्वारा शासित होती हैं, जो आपके क्षेत्र के अनिवार्य उपभोक्ता संरक्षण नियमों को प्रभावित किए बिना लागू होंगी।'
        ]
      },
      {
        heading: '9. बौद्धिक संपदा',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} पर प्रकाशित सभी इंटरफ़ेस डिज़ाइन, सोर्स कोड, मूल पाठ और मार्गदर्शिकाएँ लागू कॉपीराइट और बौद्धिक संपदा कानूनों द्वारा सुरक्षित हैं।`,
          '"9:41 AM" समय का ऐतिहासिक संदर्भ प्रौद्योगिकी डिज़ाइन के प्रति एक सांस्कृतिक श्रद्धांजलि है और यह तीसरे पक्ष के ट्रेडमार्क धारकों के साथ किसी जुड़ाव, प्रायोजन या व्यावसायिक समर्थन का संकेत नहीं देता।'
        ]
      },
      {
        heading: '10. शर्तों में संशोधन',
        paragraphs: [
          'तकनीकी सुधारों, कानूनी अद्यतनों या परिचालन बदलावों को दर्शाने के लिए हम किसी भी समय इन नियमों और शर्तों को अद्यतन या संशोधित करने का अधिकार सुरक्षित रखते हैं। नवीनतम संशोधन की तिथि हमेशा इस पृष्ठ के शीर्ष पर प्रदर्शित रहेगी।'
        ]
      },
      {
        heading: '11. सीधा संपर्क',
        paragraphs: [
          `यदि इन नियमों और शर्तों के बारे में आपका कोई प्रश्न है या आप किसी समय डेटा में त्रुटि की सूचना देना चाहते हैं, तो कृपया हमारे सीधे संपर्क पृष्ठ के माध्यम से लिखें या ${SITE_LEGAL_CONFIG.contactEmail} पर ईमेल भेजें।`
        ]
      }
    ],
    ctaPrivacy: 'गोपनीयता नीति देखें',
    ctaContact: 'सीधे संपर्क पर जाएँ',
    ctaAbout: 'हमारे बारे में'
  },
  ar: {
    title: 'شروط وأحكام الاستخدام',
    subtitle: `آخر تحديث: ${SITE_LEGAL_CONFIG.lastUpdated.ar} · ${SITE_LEGAL_CONFIG.brandName}`,
    intro: `من خلال الوصول إلى أو تصفح أو استخدام أي من الساعات أو خرائط المناطق الزمنية أو حاسبات الشمس أو الأدوات أو الأدلة المعلوماتية على منصة ${SITE_LEGAL_CONFIG.brandName} (${SITE_LEGAL_CONFIG.domain})، فإنك توافق على الالتزام بشروط وأحكام الاستخدام هذه. إذا كنت لا توافق على أي من هذه الأحكام، يُرجى التوقف عن استخدام المنصة.`,
    sections: [
      {
        heading: '1. طبيعة الخدمة والغرض المعلوماتي',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} هي منصة ويب مجانية توفر معلومات التوقيت العالمي، وتحويل المناطق الزمنية، والحسابات الفلكية للشمس والقمر، وتقاويم العطل الرسمية، وأدوات إدارة الوقت (المنبه، المؤقت، وساعة الإيقاف).`,
          'جميع الأدوات والأدلة التحريرية مقدمة لأغراض إعلامية وتعليمية وللإنتاجية الشخصية أو المهنية العامة فقط.'
        ]
      },
      {
        heading: '2. إخلاء المسؤولية عن أي ارتباط رسمي أو حكومي',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} هي مبادرة تقنية مستقلة.`
        ],
        callout:
          'إخلاء مسؤولية رسمي: منصة Time 941 ليست تابعة ولا ممولة ولا مدعومة ولا مرتبطة رسميًا بهيئة تخصيص أرقام الإنترنت (IANA)، ولا المكتب الدولي للأوزان والمقاييس (BIPM)، ولا المعهد الوطني للمعايير والتكنولوجيا (NIST)، ولا شركة Apple Inc.، ولا بأي هيئة حكومية وطنية أو دولية للقياس الزمني.'
      },
      {
        heading: '3. عدم وجود ضمان للاستخدامات الحرجة أو الملزمة',
        paragraphs: [
          'على الرغم من تطبيقنا لمزامنة الوقت عالية الدقة والمعادلات الفلكية القياسية، فإن الدقة المعروضة تعتمد على زمن استجابة الشبكة، وسلوك ساعة جهازك، وتحديثات قاعدة بيانات المناطق الزمنية IANA (tzdb).',
          'وبناءً على ذلك، لا يجوز الاعتماد على Time 941 كمرجع وحيد في الأنظمة الحساسة للسلامة، أو الطيران، أو الملاحة البحرية، أو الأجهزة الطبية، أو التداول المالي عالي التردد، أو الختم الزمني القانوني الجنائي، أو العمليات الصناعية التي قد يسبب فيها فارق التوقيت أضرارًا.'
        ]
      },
      {
        heading: '4. المعالجة المحلية للبيانات والخصوصية',
        paragraphs: [
          'تُنفَّذ تحويلات المناطق الزمنية وقوائم المدن المحفوظة والمنبهات والمؤقتات وتفضيلات العرض مباشرة داخل متصفحك باستخدام JavaScript وتُخزَّن محليًا (localStorage).',
          'نحن لا نجمع ولا نخزن مدخلاتك في الأدوات على خوادمنا الخاصة. لمزيد من التفاصيل حول التحليلات والتخزين المحلي والإعلانات، يُرجى مراجعة سياسة الخصوصية الخاصة بنا.'
        ]
      },
      {
        heading: '5. الاستخدام المقبول للمنصة',
        paragraphs: [
          'توافق على استخدام Time 941 بطريقة قانونية ومسؤولة. يُحظر تمامًا: (أ) محاولة اختراق الأمان أو إجراء هندسة عكسية مسيئة أو تعطيل توفر المنصة؛ (ب) تشغيل برامج آلية أو أدوات سحب بيانات جماعية أو طلبات مفرطة تضعف أداء الخدمة؛ و(ج) استنساخ الشفرة المصدرية أو تصميم الواجهة أو مقالات المدونة أو إعادة توزيعها تجاريًا أو إعادة نشرها دون إذن كتابي مسبق.'
        ]
      },
      {
        heading: '6. تحديثات المناطق الزمنية والتوقيت الصيفي (DST) والعطل',
        paragraphs: [
          'قد تتغير قواعد التوقيت الصيفي (DST) وحدود المناطق الزمنية وتقاويم العطل الرسمية بقرارات تشريعية أو حكومية. نبذل جهودًا معقولة لإبقاء بياناتنا المرجعية محدثة، لكننا لا نضمن انعكاس التغييرات التنظيمية الحديثة فورًا في جميع الولايات القضائية.'
        ]
      },
      {
        heading: '7. الإعلانات الرقمية وGoogle AdSense',
        paragraphs: [
          `لإبقاء جميع أدوات ${SITE_LEGAL_CONFIG.brandName} مجانية 100% ومتاحة دون تسجيل، قد تعرض المنصة إعلانات رقمية مؤتمتة تُدار عبر Google AdSense وشركاء إعلان معتمدين.`,
          'لا تؤثر الإعلانات أبدًا على الدقة التقنية أو الاستقلالية التحريرية لأدواتنا وأدلتنا. يمكنك إدارة تفضيلات الإعلانات وفق ما هو موضح في سياسة الخصوصية.'
        ]
      },
      {
        heading: '8. حدود المسؤولية والقانون الواجب التطبيق',
        paragraphs: [
          'تُقدَّم الخدمة "كما هي" و"حسب التوفر". وإلى أقصى حد يسمح به القانون، لا يتحمل مشغلو Time 941 أي مسؤولية عن أي أضرار مباشرة أو غير مباشرة أو عرضية أو تبعية، أو فوات اجتماعات، أو خسائر مالية ناتجة عن استخدام المنصة أو تعذر استخدامها.',
          'تخضع هذه الشروط للقوانين المعمول بها في جمهورية الدومينيكان، دون الإخلال بقواعد حماية المستهلك الإلزامية المعمول بها في نطاق اختصاص المستخدم.'
        ]
      },
      {
        heading: '9. الملكية الفكرية',
        paragraphs: [
          `جميع تصاميم الواجهة والشفرة المصدرية والنصوص الأصلية والأدلة المنشورة على ${SITE_LEGAL_CONFIG.brandName} محمية بموجب قوانين حقوق النشر والملكية الفكرية المعمول بها.`,
          'تمثل الإشارة التاريخية إلى الساعة "9:41 AM" تكريمًا ثقافيًا لتصميم التكنولوجيا ولا تعني أي ارتباط أو رعاية أو اعتماد تجاري من قِبل مالكي العلامات التجارية من الأطراف الثالثة.'
        ]
      },
      {
        heading: '10. التعديلات على هذه الشروط',
        paragraphs: [
          'نحتفظ بالحق في تحديث أو تعديل شروط وأحكام الاستخدام هذه في أي وقت لتعكس التحسينات التقنية أو التحديثات القانونية أو التغييرات التشغيلية. يظهر تاريخ آخر مراجعة دائمًا في أعلى هذه الصفحة.'
        ]
      },
      {
        heading: '11. الاتصال المباشر',
        paragraphs: [
          `إذا كانت لديك أسئلة حول شروط وأحكام الاستخدام هذه أو رغبت في الإبلاغ عن خطأ في بيانات التوقيت، فيمكنك التواصل معنا عبر صفحة الاتصال المباشر أو إرسال بريد إلكتروني إلى ${SITE_LEGAL_CONFIG.contactEmail}.`
        ]
      }
    ],
    ctaPrivacy: 'عرض سياسة الخصوصية',
    ctaContact: 'الانتقال إلى الاتصال المباشر',
    ctaAbout: 'عن المنصة'
  },
  fr: {
    title: 'Conditions Générales d’Utilisation',
    subtitle: `Dernière mise à jour : ${SITE_LEGAL_CONFIG.lastUpdated.fr} · ${SITE_LEGAL_CONFIG.brandName}`,
    intro: `En accédant, en naviguant ou en utilisant l’un des outils, horloges, cartes de fuseaux horaires, calculateurs solaires ou guides informatifs de ${SITE_LEGAL_CONFIG.brandName} (${SITE_LEGAL_CONFIG.domain}), vous acceptez d’être lié par les présentes Conditions Générales d’Utilisation. Si vous n’acceptez pas l’une de ces dispositions, nous vous recommandons de ne pas utiliser la plateforme.`,
    sections: [
      {
        heading: '1. Nature du service et finalité informative',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} est une plateforme web gratuite dédiée à l’information horaire mondiale, à la conversion de fuseaux horaires, aux calculs astronomiques solaires et lunaires, aux calendriers et aux utilitaires de mesure du temps (alarme, minuteur et chronomètre).`,
          'Tous les contenus et outils ont un caractère strictement informatif, éducatif et de productivité personnelle ou professionnelle générale.'
        ]
      },
      {
        heading: '2. Exclusion d’affiliation officielle ou gouvernementale',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} est une initiative technologique indépendante.`
        ],
        callout:
          'Avertissement officiel : Time 941 ne fait pas partie, ne représente pas, n’est pas parrainée et n’entretient aucun lien officiel avec l’Internet Assigned Numbers Authority (IANA), le Bureau International des Poids et Mesures (BIPM), le National Institute of Standards and Technology (NIST), Apple Inc., ni avec aucun organisme gouvernemental ou de métrologie national ou international.'
      },
      {
        heading: '3. Absence de garantie pour les usages critiques ou contraignants',
        paragraphs: [
          'Bien que nous appliquions une synchronisation haute précision et des algorithmes astronomiques standard, l’exactitude affichée dépend de la latence réseau, de l’horloge de votre appareil et des mises à jour des bases de données de fuseaux horaires (IANA tzdb).',
          'En conséquence, Time 941 ne doit pas être utilisée comme référence unique dans les systèmes critiques de sécurité, l’aviation, la navigation maritime, les équipements médicaux, les transactions financières à haute fréquence, l’horodatage juridique probant ou les procédés industriels où un décalage horaire pourrait causer des dommages.'
        ]
      },
      {
        heading: '4. Traitement local des données et confidentialité',
        paragraphs: [
          'Les conversions horaires, listes de villes, alarmes, minuteurs et préférences s’exécutent directement dans votre navigateur via JavaScript et sont stockés localement (localStorage).',
          'Nous ne collectons ni ne stockons sur nos serveurs les données que vous saisissez dans les outils. Pour plus de détails sur les statistiques d’audience, le stockage local et la publicité, consultez notre Politique de Confidentialité.'
        ]
      },
      {
        heading: '5. Utilisation acceptable de la plateforme',
        paragraphs: [
          'L’utilisateur s’engage à utiliser Time 941 de manière licite et respectueuse. Sont expressément interdits : (a) toute tentative d’intrusion, de rétro-ingénierie abusive ou de perturbation de la disponibilité du site ; (b) l’emploi de robots, de systèmes de collecte automatisée (scrapers) ou de requêtes massives surchargeant les ressources ; et (c) le clonage, la redistribution commerciale ou la republication intégrale du code source, du design ou des articles du blog sans autorisation écrite préalable.'
        ]
      },
      {
        heading: '6. Mise à jour des fuseaux horaires, de l’heure d’été (DST) et des jours fériés',
        paragraphs: [
          'Les règles de passage à l’heure d’été (DST), les limites de fuseaux horaires et les calendriers de jours fériés peuvent évoluer par décision législative ou gouvernementale. Nous déployons des efforts raisonnables pour maintenir nos données à jour, sans toutefois garantir la prise en compte instantanée de changements réglementaires récents dans chaque juridiction.'
        ]
      },
      {
        heading: '7. Publicité numérique et Google AdSense',
        paragraphs: [
          `Pour maintenir l’accès 100 % gratuit et sans inscription à l’ensemble des outils de ${SITE_LEGAL_CONFIG.brandName}, la plateforme peut afficher des annonces numériques automatisées diffusées via Google AdSense et des partenaires publicitaires certifiés.`,
          'La présence de publicité n’influence ni l’exactitude technique ni l’indépendance éditoriale de nos outils et guides. Vous pouvez gérer vos préférences publicitaires comme indiqué dans notre Politique de Confidentialité.'
        ]
      },
      {
        heading: '8. Limitation de responsabilité et droit applicable',
        paragraphs: [
          'Le service est fourni « en l’état » et « selon disponibilité ». Dans toute la mesure permise par la loi, les exploitants de Time 941 déclinent toute responsabilité pour les dommages directs, indirects, accessoires ou consécutifs, pertes d’opportunités, réunions manquées ou pertes financières découlant de l’utilisation ou de l’impossibilité d’utiliser la plateforme.',
          'Les présentes conditions sont régies par les lois applicables de la République dominicaine, sans préjudice des dispositions impératives de protection des consommateurs propres à votre juridiction.'
        ]
      },
      {
        heading: '9. Propriété intellectuelle',
        paragraphs: [
          `Le design, l’architecture d’interface, le code source, les textes éditoriaux et les guides publiés sur ${SITE_LEGAL_CONFIG.brandName} sont protégés par les lois applicables sur le droit d’auteur et la propriété intellectuelle.`,
          'La référence historique à l’heure « 9:41 AM » constitue un hommage culturel au design technologique et n’implique aucune association, parrainage ni approbation commerciale de la part de tiers titulaires de marques.'
        ]
      },
      {
        heading: '10. Modifications des conditions',
        paragraphs: [
          'Nous nous réservons le droit de mettre à jour ou de modifier ces Conditions Générales d’Utilisation à tout moment afin de refléter des améliorations techniques, des évolutions juridiques ou des ajustements opérationnels. La date de dernière révision figure toujours en haut de cette page.'
        ]
      },
      {
        heading: '11. Contact direct',
        paragraphs: [
          `Pour toute question concernant ces Conditions Générales d’Utilisation ou pour signaler une erreur dans les données horaires, vous pouvez nous écrire via notre page de Contact Direct ou par e-mail à ${SITE_LEGAL_CONFIG.contactEmail}.`
        ]
      }
    ],
    ctaPrivacy: 'Voir la Politique de Confidentialité',
    ctaContact: 'Aller au Contact Direct',
    ctaAbout: 'À propos de nous'
  },
  bn: {
    title: 'ব্যবহারের শর্তাবলি',
    subtitle: `সর্বশেষ হালনাগাদ: ${SITE_LEGAL_CONFIG.lastUpdated.bn} · ${SITE_LEGAL_CONFIG.brandName}`,
    intro: `${SITE_LEGAL_CONFIG.brandName} (${SITE_LEGAL_CONFIG.domain})-এর যেকোনো ঘড়ি, সময় অঞ্চল মানচিত্র, সৌর ক্যালকুলেটর, টুল বা তথ্যমূলক নির্দেশিকা ব্যবহার করলে আপনি এই ব্যবহারের শর্তাবলি মেনে চলতে সম্মত হন। আপনি যদি এর কোনো শর্তের সাথে একমত না হন, তবে অনুগ্রহ করে প্ল্যাটফর্মটি ব্যবহার করা থেকে বিরত থাকুন।`,
    sections: [
      {
        heading: '১. সেবার প্রকৃতি এবং তথ্যমূলক উদ্দেশ্য',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} একটি বিনামূল্যের ওয়েব প্ল্যাটফর্ম যা বৈশ্বিক সময় তথ্য, সময় অঞ্চল রূপান্তর, সৌর ও চান্দ্র জ্যোতির্বৈজ্ঞানিক হিসাব, সরকারি ছুটির ক্যালেন্ডার এবং সময় পরিমাপের টুল (অ্যালার্ম, টাইমার ও স্টপওয়াচ) প্রদান করে।`,
          'সকল টুল এবং সম্পাদকীয় নির্দেশিকা শুধুমাত্র তথ্যমূলক, শিক্ষামূলক এবং সাধারণ ব্যক্তিগত বা পেশাগত উৎপাদনশীলতার উদ্দেশ্যে প্রদান করা হয়।'
        ]
      },
      {
        heading: '২. প্রাতিষ্ঠানিক বা সরকারি সংযোগের দায়মুক্তি',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} একটি স্বাধীন প্রযুক্তিগত উদ্যোগ।`
        ],
        callout:
          'প্রাতিষ্ঠানিক দায়মুক্তি: Time 941 ইন্টারনেট অ্যাসাইন্ড নাম্বারস অথরিটি (IANA), ব্যুরো ইন্টারন্যাশনাল দে পোয়া এ মেজুর (BIPM), ন্যাশনাল ইনস্টিটিউট অব স্ট্যান্ডার্ডস অ্যান্ড টেকনোলজি (NIST), Apple Inc. কিংবা কোনো জাতীয় বা আন্তর্জাতিক সরকারি সময়-পরিমাপ সংস্থার সাথে যুক্ত, পৃষ্ঠপোষিত বা প্রাতিষ্ঠানিকভাবে সংশ্লিষ্ট নয়।'
      },
      {
        heading: '৩. নিরাপত্তা-সংবেদনশীল বা আইনি বাধ্যতামূলক ব্যবহারের জন্য কোনো নিশ্চয়তা নেই',
        paragraphs: [
          'যদিও আমরা উচ্চ-নির্ভুল নেটওয়ার্ক সময় সমন্বয় এবং প্রমিত জ্যোতির্বৈজ্ঞানিক সূত্র ব্যবহার করি, প্রদর্শিত নির্ভুলতা নেটওয়ার্ক বিলম্ব, আপনার ডিভাইসের ঘড়ি এবং IANA সময় অঞ্চল ডেটাবেস (tzdb)-এর হালনাগাদের ওপর নির্ভর করে।',
          'ফলে নিরাপত্তা-সংবেদনশীল ব্যবস্থা, বিমান চলাচল, নৌ-চলাচল, চিকিৎসা যন্ত্রপাতি, উচ্চ-গতির আর্থিক লেনদেন, ফরেনসিক আইনি টাইমস্ট্যাম্পিং বা এমন কোনো শিল্প প্রক্রিয়ায় একক নির্ভরযোগ্য উৎস হিসেবে Time 941 ব্যবহার করা উচিত নয় যেখানে সময়ের ব্যবধানে ক্ষতি হতে পারে।'
        ]
      },
      {
        heading: '৪. স্থানীয় ডেটা প্রক্রিয়াকরণ ও গোপনীয়তা',
        paragraphs: [
          'সময় অঞ্চল রূপান্তর, সংরক্ষিত শহর, অ্যালার্ম, টাইমার এবং প্রদর্শনের পছন্দসমূহ JavaScript-এর মাধ্যমে সরাসরি আপনার ব্রাউজারে পরিচালিত হয় এবং স্থানীয়ভাবে (localStorage) সংরক্ষিত থাকে।',
          'টুলগুলোতে আপনার দেওয়া কোনো তথ্য আমরা আমাদের নিজস্ব সার্ভারে সংগ্রহ বা সংরক্ষণ করি না। অ্যানালিটিক্স, স্থানীয় স্টোরেজ ও বিজ্ঞাপন সম্পর্কিত বিস্তারিত তথ্যের জন্য অনুগ্রহ করে আমাদের গোপনীয়তা নীতিমালা দেখুন।'
        ]
      },
      {
        heading: '৫. প্ল্যাটফর্মের গ্রহণযোগ্য ব্যবহার',
        paragraphs: [
          'ব্যবহারকারী বৈধ ও দায়িত্বশীলভাবে Time 941 ব্যবহার করতে সম্মত হন। কঠোরভাবে নিষিদ্ধ কার্যক্রমসমূহ: (ক) নিরাপত্তা লঙ্ঘনের চেষ্টা, অপব্যবহারমূলক রিভার্স-ইঞ্জিনিয়ারিং বা সাইটের প্রাপ্যতায় বিঘ্ন ঘটানো; (খ) স্বয়ংক্রিয় বট, গণ-স্ক্র্যাপার বা অতিরিক্ত অনুরোধ পাঠিয়ে সেবার মান ব্যাহত করা; এবং (গ) পূর্ব লিখিত অনুমতি ছাড়া সোর্স কোড, ইউআই নকশা বা ব্লগ নিবন্ধ হুবহু নকল, বাণিজ্যিক পুনর্বণ্টন বা পুনঃপ্রকাশ করা।'
        ]
      },
      {
        heading: '৬. সময় অঞ্চল, DST ও সরকারি ছুটির হালনাগাদ',
        paragraphs: [
          'ডে-লাইট সেভিং টাইম (DST) নিয়ম, সময় অঞ্চলের সীমা এবং সরকারি ছুটির তালিকা আইনগত বা সরকারি সিদ্ধান্তের কারণে পরিবর্তিত হতে পারে। আমরা রেফারেন্স ডেটা হালনাগাদ রাখতে যথাসাধ্য চেষ্টা করি, তবে প্রতিটি অঞ্চলের সাম্প্রতিক নীতিগত পরিবর্তন তাৎক্ষণিকভাবে প্রতিফলিত হওয়ার নিশ্চয়তা দিই না।'
        ]
      },
      {
        heading: '৭. ডিজিটাল বিজ্ঞাপন এবং Google AdSense',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName}-এর সকল টুল নিবন্ধন ছাড়াই ১০০% বিনামূল্যে সবার জন্য উন্মুক্ত রাখতে, প্ল্যাটফর্মটি Google AdSense এবং অনুমোদিত বিজ্ঞাপন অংশীদারদের মাধ্যমে স্বয়ংক্রিয় ডিজিটাল বিজ্ঞাপন প্রদর্শন করতে পারে।`,
          'বিজ্ঞাপনের উপস্থিতি কখনোই আমাদের টুল ও নির্দেশিকার কারিগরি নির্ভুলতা বা সম্পাদকীয় স্বাধীনতাকে প্রভাবিত করে না। আমাদের গোপনীয়তা নীতিমালা অনুযায়ী আপনি বিজ্ঞাপনের পছন্দ নিয়ন্ত্রণ করতে পারবেন।'
        ]
      },
      {
        heading: '৮. দায়বদ্ধতার সীমা এবং প্রযোজ্য আইন',
        paragraphs: [
          'সেবাটি "যেমন আছে" এবং "প্রাপ্যতা অনুযায়ী" প্রদান করা হয়। আইন দ্বারা অনুমোদিত সর্বোচ্চ সীমা পর্যন্ত, প্ল্যাটফর্ম ব্যবহার বা ব্যবহারে অক্ষমতার ফলে সৃষ্ট কোনো প্রত্যক্ষ, পরোক্ষ, আনুষঙ্গিক বা পরিণতিমূলক ক্ষতি, মিটিং মিস হওয়া বা আর্থিক ক্ষতির জন্য Time 941-এর পরিচালকরা দায়ী থাকবেন না।',
          'ব্যবহারকারীর নিজস্ব এখতিয়ারের বাধ্যতামূলক ভোক্তা সুরক্ষা বিধান অক্ষুণ্ণ রেখে, এই শর্তাবলি ডোমিনিকান প্রজাতন্ত্রের প্রযোজ্য আইন দ্বারা পরিচালিত হবে।'
        ]
      },
      {
        heading: '৯. মেধাস্বত্ব',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName}-এ প্রকাশিত সকল ইন্টারফেস নকশা, সোর্স কোড, মৌলিক লেখা এবং নির্দেশিকা প্রযোজ্য কপিরাইট ও মেধাস্বত্ব আইন দ্বারা সুরক্ষিত।`,
          'ঐতিহাসিক সময় "9:41 AM"-এর উল্লেখ প্রযুক্তি নকশার প্রতি একটি সাংস্কৃতিক শ্রদ্ধাঞ্জলি এবং এটি তৃতীয় পক্ষের কোনো ট্রেডমার্ক স্বত্বাধিকারীর সাথে সংযোগ, পৃষ্ঠপোষকতা বা বাণিজ্যিক অনুমোদন নির্দেশ করে না।'
        ]
      },
      {
        heading: '১০. শর্তাবলির পরিবর্তন',
        paragraphs: [
          'কারিগরি উন্নয়ন, আইনি হালনাগাদ বা পরিচালনগত পরিবর্তন প্রতিফলিত করতে আমরা যেকোনো সময় এই ব্যবহারের শর্তাবলি হালনাগাদ বা সংশোধন করার অধিকার সংরক্ষণ করি। সর্বশেষ সংশোধনের তারিখ সর্বদা এই পৃষ্ঠার শীর্ষে প্রদর্শিত হবে।'
        ]
      },
      {
        heading: '১১. সরাসরি যোগাযোগ',
        paragraphs: [
          `এই ব্যবহারের শর্তাবলি সম্পর্কে আপনার কোনো প্রশ্ন থাকলে অথবা সময় তথ্যের কোনো ত্রুটি জানাতে চাইলে আমাদের সরাসরি যোগাযোগ পৃষ্ঠার মাধ্যমে লিখুন বা ${SITE_LEGAL_CONFIG.contactEmail} ঠিকানায় ইমেইল পাঠান।`
        ]
      }
    ],
    ctaPrivacy: 'গোপনীয়তা নীতিমালা দেখুন',
    ctaContact: 'সরাসরি যোগাযোগে যান',
    ctaAbout: 'আমাদের সম্পর্কে'
  },
  pt: {
    title: 'Termos e Condições de Uso',
    subtitle: `Última atualização: ${SITE_LEGAL_CONFIG.lastUpdated.pt} · ${SITE_LEGAL_CONFIG.brandName}`,
    intro: `Ao acessar, navegar ou utilizar qualquer uma das ferramentas, relógios, mapas de fusos horários, calculadoras solares ou guias informativos do ${SITE_LEGAL_CONFIG.brandName} (${SITE_LEGAL_CONFIG.domain}), você concorda em ficar vinculado a estes Termos e Condições de Uso. Caso não concorde com alguma destas disposições, recomendamos não utilizar a plataforma.`,
    sections: [
      {
        heading: '1. Natureza do Serviço e Finalidade Informativa',
        paragraphs: [
          `O ${SITE_LEGAL_CONFIG.brandName} é uma plataforma web gratuita de informação horária global, conversão de fusos horários, cálculos astronômicos solares e lunares, calendários e utilitários de medição do tempo (alarme, temporizador e cronômetro).`,
          'Todos os conteúdos e ferramentas têm caráter estritamente informativo, educacional e de produtividade pessoal ou profissional geral.'
        ]
      },
      {
        heading: '2. Isenção de Afiliação Oficial ou Governamental',
        paragraphs: [
          `O ${SITE_LEGAL_CONFIG.brandName} é uma iniciativa tecnológica independente.`
        ],
        callout:
          'Aviso Oficial: O Time 941 não faz parte, não representa, não é patrocinado nem mantém vínculo oficial com a Internet Assigned Numbers Authority (IANA), o Bureau International des Poids et Mesures (BIPM), o National Institute of Standards and Technology (NIST), a Apple Inc. ou qualquer organismo governamental ou de metrologia nacional ou internacional.'
      },
      {
        heading: '3. Ausência de Garantia para Usos Críticos ou Vinculantes',
        paragraphs: [
          'Embora apliquemos sincronização de alta precisão e algoritmos astronômicos padrão, a exatidão exibida depende da latência de rede, da configuração do dispositivo do usuário e das atualizações das bases de dados de fusos horários (IANA tzdb).',
          'Consequentemente, o Time 941 não deve ser utilizado como única referência em sistemas críticos de segurança, aviação, navegação marítima, equipamentos médicos, transações financeiras de alta frequência, carimbo de tempo legal (marcação temporal forense) ou processos industriais nos quais uma defasagem horária possa causar danos.'
        ]
      },
      {
        heading: '4. Processamento Local de Dados e Privacidade',
        paragraphs: [
          'As conversões horárias, listas de cidades, alarmes, temporizadores e preferências são executados diretamente no seu navegador por meio de JavaScript e armazenados localmente (localStorage).',
          'Não coletamos nem armazenamos em servidores próprios os dados que você insere nas ferramentas. Para mais detalhes sobre análises, armazenamento local e publicidade, consulte nossa Política de Privacidade.'
        ]
      },
      {
        heading: '5. Uso Aceitável da Plataforma',
        paragraphs: [
          'O usuário compromete-se a utilizar o Time 941 de forma lícita e respeitosa. É expressamente proibido: (a) tentar violar a segurança, realizar engenharia reversa abusiva ou interferir na disponibilidade do site; (b) empregar bots, scrapers automatizados ou requisições em massa que sobrecarreguem os recursos; e (c) clonar, redistribuir comercialmente ou republicar integralmente o código-fonte, o design ou os artigos do blog sem autorização prévia por escrito.'
        ]
      },
      {
        heading: '6. Atualização de Fusos Horários, DST e Feriados',
        paragraphs: [
          'As regras de horário de verão (DST), os fusos horários e os calendários de feriados podem mudar por decisão legislativa ou governamental em cada país. Empregamos esforços razoáveis para manter os dados atualizados, mas não garantimos que alterações normativas recentes sejam refletidas instantaneamente em todas as jurisdições.'
        ]
      },
      {
        heading: '7. Publicidade Digital e Google AdSense',
        paragraphs: [
          `Para manter o acesso 100% gratuito e sem registro a todas as ferramentas do ${SITE_LEGAL_CONFIG.brandName}, a plataforma pode exibir anúncios digitais automatizados gerenciados por meio do Google AdSense e parceiros publicitários certificados.`,
          'A presença de publicidade não condiciona nem altera a precisão técnica nem a independência editorial de nossas ferramentas e guias. Você pode gerenciar suas preferências de publicidade conforme detalhado em nossa Política de Privacidade.'
        ]
      },
      {
        heading: '8. Limitação de Responsabilidade e Lei Aplicável',
        paragraphs: [
          'O serviço é oferecido "no estado em que se encontra" e "conforme disponibilidade". Na máxima extensão permitida por lei, os operadores do Time 941 não serão responsáveis por danos diretos, indiretos, incidentais, perda de oportunidades, erros em reuniões agendadas ou prejuízos econômicos decorrentes do uso ou da impossibilidade de uso da plataforma.',
          'Estes termos são regidos pelas leis aplicáveis da República Dominicana, sem prejuízo das normas obrigatórias de proteção ao consumidor correspondentes à jurisdição do usuário.'
        ]
      },
      {
        heading: '9. Propriedade Intelectual',
        paragraphs: [
          `O design, a arquitetura de interface, o código-fonte, os textos editoriais e os guias publicados no ${SITE_LEGAL_CONFIG.brandName} são protegidos pelas leis de propriedade intelectual e direitos autorais aplicáveis.`,
          'A referência histórica à hora "9:41 AM" constitui uma homenagem cultural ao design tecnológico e não implica associação, patrocínio nem endosso comercial por parte de terceiros titulares de marcas.'
        ]
      },
      {
        heading: '10. Modificações nos Termos',
        paragraphs: [
          'Reservamo-nos o direito de atualizar ou modificar estes Termos e Condições a qualquer momento para refletir melhorias técnicas, alterações legais ou ajustes operacionais. A data da última revisão constará sempre no topo desta página.'
        ]
      },
      {
        heading: '11. Contato Direto',
        paragraphs: [
          `Se você tiver dúvidas sobre estes Termos e Condições ou desejar reportar um erro nos dados horários, pode escrever-nos através da página de Contato Direto ou enviar um e-mail para ${SITE_LEGAL_CONFIG.contactEmail}.`
        ]
      }
    ],
    ctaPrivacy: 'Ver Política de Privacidade',
    ctaContact: 'Ir para Contato Direto',
    ctaAbout: 'Sobre Nós'
  },
  ru: {
    title: 'Условия использования',
    subtitle: `Последнее обновление: ${SITE_LEGAL_CONFIG.lastUpdated.ru} · ${SITE_LEGAL_CONFIG.brandName}`,
    intro: `Получая доступ, просматривая или используя любые часы, карты часовых поясов, солнечные калькуляторы, инструменты или справочные руководства на платформе ${SITE_LEGAL_CONFIG.brandName} (${SITE_LEGAL_CONFIG.domain}), вы соглашаетесь соблюдать настоящие Условия использования. Если вы не согласны с каким-либо из этих положений, пожалуйста, прекратите использование платформы.`,
    sections: [
      {
        heading: '1. Характер сервиса и информационное назначение',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} — бесплатная веб-платформа для получения информации о мировом времени, конвертации часовых поясов, расчёта солнечных и лунных астрономических событий, просмотра производственных и праздничных календарей, а также работы с инструментами измерения времени (будильник, таймер и секундомер).`,
          'Все материалы и инструменты предоставляются исключительно в информационных, образовательных целях и для общей личной или профессиональной продуктивности.'
        ]
      },
      {
        heading: '2. Отказ от официальной или государственной аффилированности',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} является независимой технологической инициативой.`
        ],
        callout:
          'Официальное уведомление: Time 941 не входит в состав, не представляет интересы, не спонсируется и не имеет официальной связи с Internet Assigned Numbers Authority (IANA), Международным бюро мер и весов (BIPM), Национальным институтом стандартов и технологий США (NIST), Apple Inc. или любым государственным либо международным органом метрологии и учёта времени.'
      },
      {
        heading: '3. Отсутствие гарантий для критически важных систем',
        paragraphs: [
          'Несмотря на применение высокоточной сетевой синхронизации и стандартных астрономических алгоритмов, отображаемая точность зависит от задержки сети, работы часов вашего устройства и обновлений базы данных часовых поясов IANA (tzdb).',
          'Соответственно, Time 941 не должна использоваться в качестве единственного источника времени для систем критической безопасности, авиации, морской навигации, медицинского оборудования, высокочастотных финансовых операций, юридически значимого криминалистического проставления меток времени или промышленных процессов, где расхождение во времени может причинить ущерб.'
        ]
      },
      {
        heading: '4. Локальная обработка данных и конфиденциальность',
        paragraphs: [
          'Конвертация часовых поясов, списки сохранённых городов, будильники, таймеры и настройки отображения выполняются непосредственно в вашем браузере с помощью JavaScript и сохраняются локально (localStorage).',
          'Мы не собираем и не храним на собственных серверах данные, которые вы вводите в инструменты. Подробная информация об аналитике, локальном хранилище и рекламе представлена в нашей Политике конфиденциальности.'
        ]
      },
      {
        heading: '5. Допустимое использование платформы',
        paragraphs: [
          'Вы обязуетесь использовать Time 941 законно и добросовестно. Строго запрещается: (а) пытаться нарушить защиту, проводить недобросовестный реверс-инжиниринг или нарушать доступность платформы; (б) применять автоматических ботов, массовые скраперы или избыточные запросы, снижающие производительность сервиса; и (в) клонировать, коммерчески распространять или повторно публиковать исходный код, дизайн интерфейса или статьи блога без предварительного письменного разрешения.'
        ]
      },
      {
        heading: '6. Обновление часовых поясов, летнего времени (DST) и праздников',
        paragraphs: [
          'Правила перехода на летнее время (DST), границы часовых поясов и календари государственных праздников могут меняться в результате законодательных или правительственных решений. Мы прилагаем разумные усилия для поддержания актуальности справочных данных, но не гарантируем мгновенного отражения недавних изменений во всех юрисдикциях.'
        ]
      },
      {
        heading: '7. Цифровая реклама и Google AdSense',
        paragraphs: [
          `Чтобы все инструменты ${SITE_LEGAL_CONFIG.brandName} оставались на 100% бесплатными и доступными без регистрации, на платформе могут отображаться автоматизированные цифровые объявления, размещаемые через Google AdSense и сертифицированных рекламных партнёров.`,
          'Наличие рекламы никогда не влияет на техническую точность или редакционную независимость наших инструментов и руководств. Вы можете управлять настройками рекламы так, как описано в Политике конфиденциальности.'
        ]
      },
      {
        heading: '8. Ограничение ответственности и применимое право',
        paragraphs: [
          'Сервис предоставляется «как есть» и «по мере доступности». В максимальной степени, допустимой законом, операторы Time 941 не несут ответственности за любые прямые, косвенные, случайные или сопутствующие убытки, пропущенные встречи или финансовые потери, возникшие в результате использования или невозможности использования платформы.',
          'Настоящие условия регулируются применимым законодательством Доминиканской Республики без ущерба для обязательных норм защиты прав потребителей, действующих в юрисдикции пользователя.'
        ]
      },
      {
        heading: '9. Интеллектуальная собственность',
        paragraphs: [
          `Дизайн интерфейса, исходный код, оригинальные тексты и руководства, опубликованные на ${SITE_LEGAL_CONFIG.brandName}, защищены применимым законодательством об авторском праве и интеллектуальной собственности.`,
          'Историческое упоминание времени «9:41 AM» является культурной данью уважения технологическому дизайну и не подразумевает связи, спонсорства или коммерческого одобрения со стороны третьих лиц — правообладателей товарных знаков.'
        ]
      },
      {
        heading: '10. Изменение условий',
        paragraphs: [
          'Мы оставляем за собой право обновлять или изменять настоящие Условия использования в любое время для отражения технических улучшений, правовых обновлений или операционных изменений. Дата последнего пересмотра всегда указывается в верхней части этой страницы.'
        ]
      },
      {
        heading: '11. Прямая связь',
        paragraphs: [
          `Если у вас возникли вопросы по настоящим Условиям использования или вы хотите сообщить об ошибке в данных о времени, свяжитесь с нами через страницу прямой связи или напишите на ${SITE_LEGAL_CONFIG.contactEmail}.`
        ]
      }
    ],
    ctaPrivacy: 'Политика конфиденциальности',
    ctaContact: 'Перейти к обратной связи',
    ctaAbout: 'О проекте'
  },
  ja: {
    title: '利用規約',
    subtitle: `最終更新日：${SITE_LEGAL_CONFIG.lastUpdated.ja} · ${SITE_LEGAL_CONFIG.brandName}`,
    intro: `${SITE_LEGAL_CONFIG.brandName}（${SITE_LEGAL_CONFIG.domain}）の各種時計、タイムゾーンマップ、太陽計算ツール、ユーティリティ、または情報ガイドにアクセス・閲覧・利用することにより、お客様は本利用規約に拘束されることに同意したものとみなされます。本規約のいずれかの条項に同意いただけない場合は、本プラットフォームのご利用をお控えください。`,
    sections: [
      {
        heading: '1. サービスの性質および情報提供の目的',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} は、世界時刻情報、タイムゾーン変換、太陽・月の天体計算、祝日カレンダー、および時間計測ユーティリティ（アラーム、タイマー、ストップウォッチ）を提供する無料の Web プラットフォームです。`,
          'すべてのツールおよび解説ガイドは、純粋に情報提供、教育、ならびに一般的な個人または業務上の生産性向上を目的として提供されています。'
        ]
      },
      {
        heading: '2. 公式機関・政府機関との非提携に関する免責',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} は独立した技術プロジェクトです。`
        ],
        callout:
          '公式免責事項：Time 941 は、Internet Assigned Numbers Authority（IANA）、国際度量衡局（BIPM）、米国国立標準技術研究所（NIST）、Apple Inc.、または国内外のいかなる政府・標準時計量機関とも提携、後援、承認、または公式な関係を有するものではありません。'
      },
      {
        heading: '3. 安全性が重要な用途・法的拘束力のある用途に対する無保証',
        paragraphs: [
          '当社は高精度なネットワーク時刻同期および標準的な天体計算アルゴリズムを採用していますが、表示される精度はネットワーク遅延、ご利用端末の時計の動作、および IANA タイムゾーンデータベース（tzdb）の更新状況に依存します。',
          'したがって、Time 941 は、安全確保が最優先されるシステム、航空、航海、医療機器、高頻度金融取引、法廷証拠用タイムスタンプ、その他時刻のずれが損害をもたらす産業プロセスにおける唯一の基準として使用してはなりません。'
        ]
      },
      {
        heading: '4. ローカルデータ処理とプライバシー',
        paragraphs: [
          'タイムゾーン変換、保存した都市一覧、アラーム、タイマー、および表示設定は、JavaScript を用いてブラウザ内で直接実行され、ローカル（localStorage）に保存されます。',
          'お客様がツールに入力したデータを当社のサーバーで収集・保存することはありません。アクセス解析、ローカル保存、および広告に関する詳細は、プライバシーポリシーをご参照ください。'
        ]
      },
      {
        heading: '5. プラットフォームの適正利用',
        paragraphs: [
          'お客様は、Time 941 を適法かつ責任ある方法で利用することに同意するものとします。次の行為は厳禁とします：(a) セキュリティの侵害、不正なリバースエンジニアリング、またはプラットフォームの可用性を妨害する試み；(b) 自動ボット、大量スクレイパー、またはサービスの負荷を高める過剰なリクエストの実行；(c) 事前の書面による許可なく、ソースコード、UI デザイン、またはブログ記事を複製、商業的に再配布、または再公開すること。'
        ]
      },
      {
        heading: '6. タイムゾーン・夏時間（DST）・祝日の更新',
        paragraphs: [
          '夏時間（DST）の規則、タイムゾーンの境界、および国民の祝日カレンダーは、各国の立法または政府決定により変更される場合があります。当社は参照データを最新に保つよう合理的な努力を行いますが、すべての管轄区域における最新の制度変更が即時に反映されることは保証いたしかねます。'
        ]
      },
      {
        heading: '7. デジタル広告および Google AdSense',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} のすべてのツールを登録不要で 100% 無料のまま提供するため、本プラットフォームでは Google AdSense および認定広告パートナーを通じて配信される自動デジタル広告を表示する場合があります。`,
          '広告の掲載が、当社のツールおよびガイドの技術的正確性や編集上の独立性に影響を与えることは一切ありません。広告設定はプライバシーポリシーの記載に従って管理できます。'
        ]
      },
      {
        heading: '8. 責任の制限および準拠法',
        paragraphs: [
          '本サービスは「現状有姿」かつ「提供可能な範囲」で提供されます。法律で認められる最大限の範囲において、Time 941 の運営者は、本プラットフォームの利用または利用不能から生じる直接的、間接的、付随的、または派生的損害、会議の機会損失、経済的損失について一切の責任を負いません。',
          '本規約はドミニカ共和国の適用法に準拠するものとしますが、お客様の居住地域における強行的な消費者保護法規の適用を妨げるものではありません。'
        ]
      },
      {
        heading: '9. 知的財産権',
        paragraphs: [
          `${SITE_LEGAL_CONFIG.brandName} に掲載されているインターフェースデザイン、ソースコード、オリジナルテキスト、およびガイドは、適用される著作権法および知的財産権法により保護されています。`,
          '歴史的な時刻「9:41 AM」への言及は、テクノロジーデザインへの文化的オマージュであり、第三者の商標権者との提携、後援、または商業的推奨を意味するものではありません。'
        ]
      },
      {
        heading: '10. 本規約の変更',
        paragraphs: [
          '当社は、技術的な改善、法改正、または運営上の変更を反映するため、本利用規約をいつでも更新・改定する権利を留保します。最新の改定日は常に本ページの上部に表示されます。'
        ]
      },
      {
        heading: '11. 直接のお問い合わせ',
        paragraphs: [
          `本利用規約に関するご質問がある場合、または時刻データの誤りを報告される場合は、お問い合わせページよりご連絡いただくか、${SITE_LEGAL_CONFIG.contactEmail} までメールをお送りください。`
        ]
      }
    ],
    ctaPrivacy: 'プライバシーポリシーを見る',
    ctaContact: 'お問い合わせへ',
    ctaAbout: '当サイトについて'
  }
};
