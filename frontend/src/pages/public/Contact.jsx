import { Mail, Phone, MapPin } from 'lucide-react'
import Navbar from '../../components/ui/Navbar'
import { useLanguageStore } from '../../store/languageStore'

export default function Contact() {
  const { language } = useLanguageStore()

  const content = {
    fr: {
      title: 'Contactez-nous',
      subtitle: 'Nous sommes là pour vous aider',
      name: 'Nom complet',
      email: 'Email',
      subject: 'Sujet',
      message: 'Message',
      send: 'Envoyer',
      info: 'Informations de contact',
      address: 'Agadir-Ida Ou Tanane, Souss-Massa, Maroc',
    },
    ar: {
      title: 'اتصل بنا',
      subtitle: 'نحن هنا لمساعدتك',
      name: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      subject: 'الموضوع',
      message: 'الرسالة',
      send: 'إرسال',
      info: 'معلومات الاتصال',
      address: 'أكادير-إداوتنان، سوس-ماسة، المغرب',
    },
  }

  const t = content[language] || content.fr

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-navy dark:text-white mb-4">
              {t.title}
            </h1>
            <p className="text-lg text-text-muted dark:text-gray-400">
              {t.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="card p-6 md:p-8">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">
                    {t.name}
                  </label>
                  <input type="text" className="input" required />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">
                    {t.email}
                  </label>
                  <input type="email" className="input" required />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">
                    {t.subject}
                  </label>
                  <input type="text" className="input" required />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">
                    {t.message}
                  </label>
                  <textarea className="input min-h-[150px]" required></textarea>
                </div>

                <button type="submit" className="btn-primary w-full">
                  {t.send}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="text-xl font-bold text-navy dark:text-white mb-6">
                  {t.info}
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-teal/10 dark:bg-teal/20 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-teal dark:text-teal-light" />
                    </div>
                    <div>
                      <p className="font-medium text-text dark:text-gray-300">Email</p>
                      <p className="text-sm text-text-muted dark:text-gray-400">
                        contact@atlass-jobs.ma
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-teal/10 dark:bg-teal/20 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-teal dark:text-teal-light" />
                    </div>
                    <div>
                      <p className="font-medium text-text dark:text-gray-300">
                        {language === 'ar' ? 'الهاتف' : 'Téléphone'}
                      </p>
                      <p className="text-sm text-text-muted dark:text-gray-400">
                        +212 5XX-XXXXXX
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-teal/10 dark:bg-teal/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-teal dark:text-teal-light" />
                    </div>
                    <div>
                      <p className="font-medium text-text dark:text-gray-300">
                        {language === 'ar' ? 'العنوان' : 'Adresse'}
                      </p>
                      <p className="text-sm text-text-muted dark:text-gray-400">
                        {t.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card p-6 bg-gradient-to-br from-blue-mid to-teal-light text-white">
                <h3 className="text-xl font-bold mb-2">
                  {language === 'ar' ? 'ساعات العمل' : 'Heures d\'ouverture'}
                </h3>
                <p className="text-sm opacity-90">
                  {language === 'ar' 
                    ? 'الإثنين - الجمعة: 9:00 - 18:00'
                    : 'Lundi - Vendredi: 9h00 - 18h00'
                  }
                </p>
                <p className="text-sm opacity-90">
                  {language === 'ar' 
                    ? 'السبت - الأحد: مغلق'
                    : 'Samedi - Dimanche: Fermé'
                  }
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-navy dark:bg-gray-950 text-white py-6 md:py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs md:text-sm">
            Copyright © 2022 - Atlass-jobs — Coormorium Info. {language === 'ar' ? 'جميع الحقوق محفوظة' : 'Tous droits réservés'}.
          </p>
        </div>
      </footer>
    </div>
  )
}
