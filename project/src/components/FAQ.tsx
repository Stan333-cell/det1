import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Ce servicii oferă 4DETAILING?',
      answer: 'Oferim detailing interior/exterior complet, polish exterior în 2 pași, polish faruri, retapițare plafon, spălătorie interior/exterior, ceramică pe piele și caroserie, revopsit scaun șofer și polish trimuri interioare.'
    },
    {
      question: 'Unde vă aflați și cum pot programa?',
      answer: 'Ne găsești pe Str. Someș Nr. 2C, București. Pentru programare, sună la 0757063376 sau trimite DM. Suntem ușor accesibili din toată capitala.'
    },
    {
      question: 'Ce înseamnă "de la zgârieturi la WOW"?',
      answer: 'Transformăm imperfecțiunile în perfecțiune! Prin polish-ul nostru în 2 pași și aplicarea ceramicii, eliminăm zgârieturile și imperfecțiunile, oferind un luciu impecabil care te va uimi.'
    },
    {
      question: 'Cât costă serviciile și cât durează?',
      answer: 'Pachetele noastre încep de la 150 RON (Bronze - 2-3 ore), 250 RON (Silver - 4-5 ore) și 400 RON (Gold - 6-8 ore). Toate includ rezultat garantat și atenție maximă la detalii.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
              Întrebări <span className="text-yellow-400">frecvente</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-300 px-2">
              Găsește răspunsurile la cele mai comune întrebări legate de serviciile și procesul nostru de detailing.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-black/50 backdrop-blur-sm border border-gray-800 rounded-2xl overflow-hidden hover:border-yellow-500/50 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6 text-left flex items-center justify-between hover:bg-gray-800/30 transition-colors"
                >
                  <h3 className="text-base sm:text-lg font-semibold text-white pr-3 sm:pr-4">
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-4 sm:px-6 lg:px-8 pb-4 sm:pb-5 lg:pb-6">
                    <div className="border-t border-gray-800 pt-4 sm:pt-5 lg:pt-6">
                      <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-12">
            <p className="text-gray-400 mb-4 text-sm sm:text-base">Mai ai si alte intrebari?</p>
            <button className="text-yellow-400 hover:text-yellow-300 font-semibold underline transition-colors">
            Sună la 0757063376
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;