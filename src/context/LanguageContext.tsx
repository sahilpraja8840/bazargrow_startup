import { createContext, useContext, useEffect, useState } from 'react';

export type AppLanguage = 'en' | 'hi';

const STORAGE_KEY = 'bazaargrow_lang';

const TRANSLATIONS = {
  en: {
    nav: {
      Home: 'Home',
      Services: 'Services',
      'About Us': 'About Us',
      'How It Works': 'How It Works',
      Contact: 'Contact',
      quoteCta: 'Get a Quote',
    },
    hero: {
      kicker: 'Complete Digital Growth Solutions',
      title: 'Your Business Deserves a Stronger Digital Presence.',
      subtitle:
        'From local visibility and professional websites to marketing and customer engagement, Bazaargrow brings the essential digital growth solutions for your business together.',
      primaryCta: 'Explore Our Services',
      secondaryCta: 'Let’s Talk',
      mobilePlaceholder: 'Enter Mobile No',
      mobileBtn: 'Get Started',
      mobileError: 'Please enter a valid 10-digit mobile number.',
      mobileNote: 'Quick enquiry — enter your number to continue to our quote form.',
      captionLeft: 'Designed for Indian retailers, SMEs, MSMEs & local businesses',
      captionRight: 'Bazaargrow.com',
    },
    banner: {
      eyebrow: 'Bazaargrow Growth Support',
      headline: 'Built to bring consistent local enquiries to your business.',
      subline:
        'Transparent setup, verified profile assistance, mobile-ready websites, and ongoing account coordination — without unrealistic guarantees.',
      cta: 'Request a Quote',
    },
    goals: {
      eyebrow: 'How Bazaargrow Helps You Succeed',
      title: 'Three clear outcomes our solutions support.',
      items: [
        {
          step: '01',
          title: 'Reach New Local Customers',
          description:
            'Present your business clearly on Google Search, Maps, and mobile devices so nearby customers can discover you first.',
        },
        {
          step: '02',
          title: 'Attract Enquiries & Walk-ins',
          description:
            'Combine genuine photography, accurate listings, positive feedback, and easy call paths to turn views into enquiries.',
        },
        {
          step: '03',
          title: 'Grow Your Business Consistently',
          description:
            'Stay top of mind with monthly promotional creatives, email updates, and one dedicated point of contact.',
        },
      ],
    },
    langCard: {
      title: 'Language Preference',
      subtitle: 'Experience in the language you are comfortable with.',
      enLabel: 'English',
      enSub: 'Continue in English',
      hiLabel: 'हिन्दी',
      hiSub: 'हिंदी में जारी रखें',
    },
    finder: {
      eyebrow: 'Solution Finder',
      title: 'Find the right Bazaargrow setup for your business.',
      description:
        'Choose your focus areas, business type, and preferred timeline to see a recommended package and matching services.',
      findBtn: 'Find Best Fit',
      clearBtn: 'Clear',
      resultEyebrow: 'Recommended Starting Point',
      quoteBtn: 'Request Quote for This Plan',
    },
    serving: 'Serving',
    servicesEyebrow: 'Our Services',
    servicesTitle: 'Nine essential services organized into three disciplines.',
    servicesLink: 'View full service directory',
  },
  hi: {
    nav: {
      Home: 'होम',
      Services: 'सेवाएँ',
      'About Us': 'हमारे बारे में',
      'How It Works': 'कार्य प्रक्रिया',
      Contact: 'संपर्क',
      quoteCta: 'कोटेशन लें',
    },
    hero: {
      kicker: 'संपूर्ण डिजिटल ग्रोथ समाधान',
      title: 'आपका व्यवसाय एक मज़बूत डिजिटल पहचान का हक़दार है।',
      subtitle:
        'लोकल विज़िबिलिटी और प्रोफेशनल वेबसाइट से लेकर मार्केटिंग और ग्राहक संवाद तक, बाज़ारग्रो आपके व्यवसाय के सभी ज़रूरी डिजिटल ग्रोथ समाधान एक साथ लाता है।',
      primaryCta: 'सेवाएँ देखें',
      secondaryCta: 'बात करें',
      mobilePlaceholder: 'मोबाइल नंबर दर्ज करें',
      mobileBtn: 'शुरू करें',
      mobileError: 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
      mobileNote: 'त्वरित पूछताछ — कोटेशन फॉर्म पर आगे बढ़ने के लिए नंबर दर्ज करें।',
      captionLeft: 'भारतीय रिटेलर्स, SMEs, MSMEs और लोकल बिज़नेस के लिए',
      captionRight: 'Bazaargrow.com',
    },
    banner: {
      eyebrow: 'बाज़ारग्रो ग्रोथ सपोर्ट',
      headline: 'आपके व्यवसाय के लिए लगातार स्थानीय पूछताछ बढ़ाने में सहायक।',
      subline:
        'पारदर्शी सेटअप, Google प्रोफाइल सहायता, मोबाइल-फ्रेंडली वेबसाइट और समर्पित अकाउंट सपोर्ट — बिना झूठे दावों के।',
      cta: 'कोटेशन का अनुरोध करें',
    },
    goals: {
      eyebrow: 'बाज़ारग्रो कैसे मदद करता है',
      title: 'तीन स्पष्ट लक्ष्य जिन्हें हमारे समाधान मजबूत करते हैं।',
      items: [
        {
          step: '01',
          title: 'नए स्थानीय ग्राहकों तक पहुँचें',
          description:
            'Google Search, Maps और मोबाइल पर अपने व्यवसाय की सही जानकारी रखें ताकि आस-पास के ग्राहक आपको आसानी से खोज सकें।',
        },
        {
          step: '02',
          title: 'ज़्यादा पूछताछ और वॉक-इन पाएँ',
          description:
            'असली बिज़नेस फ़ोटोज़, सटीक विवरण, रिव्यू मैनेजमेंट और आसान कॉल विकल्प से विज़िटर्स को ग्राहक में बदलें।',
        },
        {
          step: '03',
          title: 'व्यवसाय को निरंतर आगे बढ़ाएँ',
          description:
            'मासिक प्रमोशनल क्रिएटिव, ईमेल अपडेट और एक समर्पित अकाउंट मैनेजर के साथ लगातार संपर्क बनाए रखें।',
        },
      ],
    },
    langCard: {
      title: 'भाषा चुनें',
      subtitle: 'उस भाषा में अनुभव लें जिसमें आप सहज हैं।',
      enLabel: 'English',
      enSub: 'Continue in English',
      hiLabel: 'हिन्दी',
      hiSub: 'हिंदी में जारी रखें',
    },
    finder: {
      eyebrow: 'सही समाधान खोजें',
      title: 'अपने व्यवसाय के लिए उपयुक्त बाज़ारग्रो प्लान चुनें।',
      description:
        'अपनी ज़रूरत की सेवाएँ, व्यवसाय का प्रकार और समय-सीमा चुनें और तुरंत उपयुक्त पैकेज सुझाव देखें।',
      findBtn: 'उपयुक्त प्लान देखें',
      clearBtn: 'रीसेट करें',
      resultEyebrow: 'अनुशंसित शुरुआती प्लान',
      quoteBtn: 'इस प्लान का कोटेशन लें',
    },
    serving: 'उपयुक्त',
    servicesEyebrow: 'हमारी सेवाएँ',
    servicesTitle: 'तीन मुख्य वर्गों में व्यवस्थित नौ प्रमुख डिजिटल सेवाएँ।',
    servicesLink: 'सभी सेवाएँ विस्तार से देखें',
  },
} as const;

interface LanguageContextValue {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  t: (typeof TRANSLATIONS)['en'] | (typeof TRANSLATIONS)['hi'];
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    if (typeof window === 'undefined') return 'en';
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === 'hi' ? 'hi' : 'en';
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: AppLanguage) => setLanguageState(lang);

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: TRANSLATIONS[language] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
