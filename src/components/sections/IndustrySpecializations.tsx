import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { AspectRatio } from '@/components/ui/aspect-ratio';

interface IndustryCardProps {
  imageSrc: string;
  title: string;
  description: string;
}

const IndustryCard = ({ imageSrc, title, description }: IndustryCardProps) => {
  return (
    <Card className="border-none shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-6">
        <div className="mb-4">
          <AspectRatio ratio={16/9} className="bg-gray-100 rounded overflow-hidden">
            <img 
              src={imageSrc} 
              alt={title}
              className="w-full h-full object-cover"
            />
          </AspectRatio>
        </div>
        <h3 className="text-xl font-semibold mb-3">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </CardContent>
    </Card>
  );
};

const IndustrySpecializations = () => {
  const { t, language } = useLanguage();
  
  const industries = language === 'en' ? [
    {
      imageSrc: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=500&h=350&auto=format&fit=crop",
      title: "Banking & Finance",
      description: "I design intuitive banking and financial applications that simplify complex processes. I help financial institutions deliver transparent and secure digital experiences for customers."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=500&h=350&auto=format&fit=crop",
      title: "E-commerce & Retail",
      description: "I create engaging B2B and B2C shopping platforms that increase conversion and customer loyalty. By streamlining purchasing paths and management processes, I help increase revenue."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&h=350&auto=format&fit=crop",
      title: "Healthcare",
      description: "I design medical systems and health applications that improve the experiences of patients and medical staff. My solutions streamline information flow and care coordination."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&h=350&auto=format&fit=crop",
      title: "Fintech",
      description: "I create modern fintech solutions that combine innovation with security. I help startups and financial companies bring breakthrough digital products to market."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&h=350&auto=format&fit=crop", 
      title: "SaaS & B2B Platforms",
      description: "I design complex B2B systems and partner portals that increase business collaboration efficiency. My solutions optimize processes and improve user experiences."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&h=350&auto=format&fit=crop",
      title: "Startups & Innovation",
      description: "I help startups define and validate their products. Through rapid prototyping and iterative testing, I support the development of innovative solutions and acquiring first users."
    }
  ] : language === 'de' ? [
    {
      imageSrc: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=500&h=350&auto=format&fit=crop",
      title: "Banking & Finanzen",
      description: "Ich gestalte intuitive Bank- und Finanzanwendungen, die komplexe Prozesse vereinfachen. Ich helfe Finanzinstituten, transparente und sichere digitale Erlebnisse für Kunden bereitzustellen."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=500&h=350&auto=format&fit=crop",
      title: "E-Commerce & Einzelhandel",
      description: "Ich erstelle ansprechende B2B- und B2C-Einkaufsplattformen, die Konversionen und Kundenbindung steigern. Durch die Optimierung von Kaufpfaden und Managementprozessen helfe ich, den Umsatz zu steigern."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&h=350&auto=format&fit=crop",
      title: "Gesundheitswesen",
      description: "Ich gestalte medizinische Systeme und Gesundheitsanwendungen, die die Erfahrungen von Patienten und medizinischem Personal verbessern. Meine Lösungen optimieren den Informationsfluss und die Koordination der Pflege."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&h=350&auto=format&fit=crop",
      title: "Fintech",
      description: "Ich erstelle moderne Fintech-Lösungen, die Innovation mit Sicherheit verbinden. Ich helfe Startups und Finanzunternehmen, bahnbrechende digitale Produkte auf den Markt zu bringen."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&h=350&auto=format&fit=crop",
      title: "SaaS & B2B-Plattformen",
      description: "Ich gestalte komplexe B2B-Systeme und Partnerportale, die die Effizienz der Geschäftszusammenarbeit steigern. Meine Lösungen optimieren Prozesse und verbessern Benutzererfahrungen."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&h=350&auto=format&fit=crop",
      title: "Startups & Innovation",
      description: "Ich helfe Startups, ihre Produkte zu definieren und zu validieren. Durch schnelles Prototyping und iteratives Testen unterstütze ich die Entwicklung innovativer Lösungen und die Gewinnung erster Benutzer."
    }
  ] : language === 'ar' ? [
    {
      imageSrc: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=500&h=350&auto=format&fit=crop",
      title: "الخدمات المصرفية والمالية",
      description: "أصمم تطبيقات مصرفية ومالية بديهية تبسط العمليات المعقدة. أساعد المؤسسات المالية على تقديم تجارب رقمية شفافة وآمنة للعملاء."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=500&h=350&auto=format&fit=crop",
      title: "التجارة الإلكترونية والتجزئة",
      description: "أقوم بإنشاء منصات تسوق B2B و B2C جذابة تزيد من التحويل وولاء العملاء. من خلال تبسيط مسارات الشراء وعمليات الإدارة، أساعد في زيادة الإيرادات."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&h=350&auto=format&fit=crop",
      title: "الرعاية الصحية",
      description: "أصمم أنظمة طبية وتطبيقات صحية تعمل على تحسين تجارب المرضى والطاقم الطبي. تعمل حلولي على تبسيط تدفق المعلومات وتنسيق الرعاية."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&h=350&auto=format&fit=crop",
      title: "التكنولوجيا المالية (Fintech)",
      description: "أقوم بإنشاء حلول تكنولوجيا مالية حديثة تجمع بين الابتكار والأمان. أساعد الشركات الناشئة والشركات المالية على طرح منتجات رقمية مبتكرة في السوق."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&h=350&auto=format&fit=crop", 
      title: "SaaS ومنصات B2B",
      description: "أصمم أنظمة B2B معقدة وبوابات شركاء تزيد من كفاءة التعاون التجاري. تعمل حلولي على تحسين العمليات وتحسين تجارب المستخدمين."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&h=350&auto=format&fit=crop",
      title: "الشركات الناشئة والابتكار",
      description: "أساعد الشركات الناشئة على تحديد منتجاتها والتحقق من صحتها. من خلال النماذج الأولية السريعة والاختبار التكراري، أدعم تطوير حلول مبتكرة واكتساب المستخدمين الأوائل."
    }
  ] : [
    {
      imageSrc: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=500&h=350&auto=format&fit=crop",
      title: "Bankowość i Finanse",
      description: "Projektuję intuicyjne aplikacje bankowe i finansowe, które upraszczają złożone procesy. Pomagam instytucjom finansowym dostarczać przejrzyste i bezpieczne doświadczenia cyfrowe dla klientów."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=500&h=350&auto=format&fit=crop",
      title: "E-commerce i Retail",
      description: "Tworzę angażujące platformy zakupowe B2B i B2C, które zwiększają konwersję i lojalność klientów. Usprawniając ścieżki zakupowe i procesy zarządzania, pomagam zwiększać przychody."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&h=350&auto=format&fit=crop",
      title: "Ochrona Zdrowia",
      description: "Projektuję systemy medyczne i aplikacje zdrowotne, które poprawiają doświadczenia pacjentów i personelu medycznego. Moje rozwiązania usprawniają przepływ informacji i koordynację opieki."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&h=350&auto=format&fit=crop",
      title: "Fintech",
      description: "Tworzę nowoczesne rozwiązania fintech, które łączą innowacyjność z bezpieczeństwem. Pomagam startupom i firmom finansowym wprowadzać na rynek przełomowe produkty cyfrowe."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&h=350&auto=format&fit=crop",
      title: "SaaS i Platformy B2B",
      description: "Projektuję złożone systemy B2B i portale partnerskie, które zwiększają efektywność współpracy biznesowej. Moje rozwiązania optymalizują procesy i poprawiają doświadczenia użytkowników."
    },
    {
      imageSrc: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=500&h=350&auto=format&fit=crop",
      title: "Startupy i Innowacje",
      description: "Pomagam startupom definiować i walidować ich produkty. Poprzez szybkie prototypowanie i iteracyjne testowanie, wspieram rozwój innowacyjnych rozwiązań i zdobywanie pierwszych użytkowników."
    }
  ];

  return (
    <section id="specjalizacje" className="section py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="section-title text-3xl font-bold mb-12 relative after:content-[''] after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[3px] after:bg-purple-600">
          {t('industry.title')}
        </h2>
        <p className="text-lg mb-10 max-w-3xl">
          {language === 'en'
            ? "I have experience designing products for various industries. Each has its unique challenges and requirements that I understand. Here's how I can help in specific sectors:"
            : language === 'de'
              ? "Ich habe Erfahrung in der Gestaltung von Produkten für verschiedene Branchen. Jede hat ihre eigenen einzigartigen Herausforderungen und Anforderungen, die ich verstehe. So kann ich in bestimmten Sektoren helfen:"
              : language === 'ar'
                ? "لدي خبرة في تصميم المنتجات لمختلف الصناعات. لكل منها تحدياتها ومتطلباتها الفريدة التي أفهمها. إليك كيف يمكنني المساعدة في قطاعات محددة:"
                : "Mam doświadczenie w projektowaniu produktów dla różnych branż. Każda z nich ma swoje unikalne wyzwania i wymagania, które znam i rozumiem. Oto jak mogę pomóc w konkretnych sektorach:"}
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <IndustryCard
              key={index}
              imageSrc={industry.imageSrc}
              title={industry.title}
              description={industry.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustrySpecializations;
