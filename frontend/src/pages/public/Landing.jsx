import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, MapPin, Briefcase, Building2, Users, CheckCircle, Star, ArrowRight, Phone, Mail, Globe } from 'lucide-react'
import Navbar from '../../components/ui/Navbar'
import JobCard from '../../components/ui/JobCard'
import { useLanguageStore } from '../../store/languageStore'
import api from '../../api/axios'

export default function Landing() {
  const { t } = useLanguageStore()
  const [featuredJobs, setFeaturedJobs] = useState([])
  const [stats, setStats] = useState({ jobs: 0, employers: 0, candidates: 0 })
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    api.get('/jobs?per_page=3').then(r => {
      const data = r.data.data || []
      setFeaturedJobs(data.slice(0, 3))
      setStats(s => ({ ...s, jobs: r.data.total || data.length }))
    }).catch(() => {})
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    window.location.href = `/jobs${searchTerm ? `?search=${encodeURIComponent(searchTerm)}` : ''}`
  }

  const sectors = [
    { name: 'Informatique', icon: '💻', count: '12 offres' },
    { name: 'Agriculture', icon: '🌿', count: '8 offres' },
    { name: 'Ingénierie', icon: '⚙️', count: '10 offres' },
    { name: 'Commerce', icon: '📊', count: '15 offres' },
    { name: 'Finance', icon: '💰', count: '6 offres' },
    { name: 'Marketing', icon: '📣', count: '9 offres' },
  ]

  const steps = [
    { num: '01', title: 'Créez votre profil', desc: 'Inscrivez-vous gratuitement et complétez votre profil avec vos compétences, formations et expériences.' },
    { num: '02', title: 'Explorez les offres', desc: 'Parcourez les offres d\'emploi des entreprises de la région Souss-Massa et filtrez selon vos critères.' },
    { num: '03', title: 'Postulez en un clic', desc: 'Envoyez votre candidature directement aux recruteurs avec votre CV et lettre de motivation.' },
    { num: '04', title: 'Décrochez votre emploi', desc: 'Suivez vos candidatures, passez vos entretiens et rejoignez l\'entreprise de vos rêves.' },
  ]

  const testimonials = [
    {
      name: 'Youssef Ait Brahim',
      role: 'Développeur Full Stack',
      company: 'Taroudant Tech Solutions',
      text: 'Grâce à Atlass-jobs, j\'ai trouvé mon poste en moins de 3 semaines. La plateforme est simple et les offres sont vraiment locales.',
      city: 'Agadir',
    },
    {
      name: 'Fatima Zahra Benali',
      role: 'Chargée Marketing',
      company: 'Souss Agro Export',
      text: 'Excellent outil pour les jeunes diplômés de la région. J\'ai pu postuler à plusieurs offres et obtenir des entretiens rapidement.',
      city: 'Taroudant',
    },
    {
      name: 'Omar Tachfine',
      role: 'Responsable Commercial',
      company: 'Massa Pêche Industries',
      text: 'La qualité des offres sur Atlass-jobs est remarquable. Des entreprises sérieuses de notre région avec de vraies opportunités.',
      city: 'Tiznit',
    },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <Navbar />

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="bg-bg-hero dark:bg-gray-800 relative overflow-hidden transition-colors">
        <div className="absolute inset-0 opacity-30 dark:opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1" fill="#B0C4DE" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="container mx-auto px-4 py-12 md:py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-10">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-blue-mid to-teal-light flex items-center justify-center">
                <svg className="w-10 h-10 md:w-12 md:h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy dark:text-white mb-4">
              Atlass Jobs
            </h1>
            <p className="text-xl md:text-2xl text-blue-primary dark:text-teal-light font-semibold mb-2">
              La plateforme emploi du Souss-Massa
            </p>
            <p className="text-lg text-text-muted dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Connectez les talents locaux aux meilleures entreprises de la région Agadir, Taroudant, Tiznit et Inezgane.
            </p>

            <form onSubmit={handleSearch} className="bg-white dark:bg-gray-700 rounded-xl shadow-card p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-2xl mx-auto">
              <div className="flex items-center flex-1">
                <Search className="w-5 h-5 text-text-muted dark:text-gray-400 ml-3" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  placeholder={t('searchPlaceholder')}
                  className="flex-1 px-4 py-3 focus:outline-none bg-transparent text-text dark:text-white placeholder-text-muted dark:placeholder-gray-400"
                />
              </div>
              <button type="submit" className="btn-primary whitespace-nowrap w-full sm:w-auto">
                {t('search')}
              </button>
            </form>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
            <div className="text-center p-5 bg-white dark:bg-gray-700 rounded-xl shadow-sm">
              <MapPin className="w-8 h-8 text-teal mx-auto mb-2" />
              <p className="text-lg font-bold text-navy dark:text-white">Souss-Massa</p>
              <p className="text-sm text-text-muted dark:text-gray-400">Région ciblée</p>
            </div>
            <div className="text-center p-5 bg-white dark:bg-gray-700 rounded-xl shadow-sm">
              <Briefcase className="w-8 h-8 text-teal mx-auto mb-2" />
              <p className="text-2xl font-bold text-navy dark:text-white">{stats.jobs || '8'}+</p>
              <p className="text-sm text-text-muted dark:text-gray-400">{t('activeJobs')}</p>
            </div>
            <div className="text-center p-5 bg-white dark:bg-gray-700 rounded-xl shadow-sm">
              <Building2 className="w-8 h-8 text-teal mx-auto mb-2" />
              <p className="text-2xl font-bold text-navy dark:text-white">4+</p>
              <p className="text-sm text-text-muted dark:text-gray-400">{t('localEmployers')}</p>
            </div>
          </div>

          {/* Featured Jobs */}
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-navy dark:text-white mb-6 text-center">
              {t('featuredJobs')}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {featuredJobs.length > 0 ? featuredJobs.map(job => (
                <JobCard
                  key={job.id}
                  id={job.id}
                  letter={job.title?.[0]?.toUpperCase()}
                  title={job.title}
                  company={job.company?.company_name || 'Entreprise'}
                  city={job.city}
                  type={job.type}
                  deadline={job.deadline ? new Date(job.deadline).toLocaleDateString('fr-FR') : null}
                />
              )) : (
                <>
                  <JobCard letter="T" title="Technicien Qualité Agroalimentaire" company="Souss Agro Export" city="Agadir" type="CDI" />
                  <JobCard letter="D" title="Développeur Full Stack React/Node.js" company="Taroudant Tech Solutions" city="Taroudant" type="CDI" />
                  <JobCard letter="R" title="Responsable RH & Paie" company="Inezgane Logistics" city="Inezgane" type="CDI" />
                </>
              )}
            </div>
            <div className="text-center mt-8">
              <Link to="/jobs" className="btn-primary inline-flex items-center gap-2">
                {t('viewAllJobs')} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Sectors ──────────────────────────────────────────────────── */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-navy dark:text-white mb-3">Explorez par secteur</h2>
            <p className="text-text-muted dark:text-gray-400 max-w-xl mx-auto">
              Des opportunités dans tous les secteurs clés de l'économie régionale
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {sectors.map((sector) => (
              <Link
                key={sector.name}
                to={`/jobs?search=${encodeURIComponent(sector.name)}`}
                className="card p-4 text-center hover:border-teal hover:shadow-md transition-all group"
              >
                <div className="text-3xl mb-2">{sector.icon}</div>
                <p className="font-semibold text-navy dark:text-white text-sm group-hover:text-teal transition-colors">{sector.name}</p>
                <p className="text-xs text-text-muted dark:text-gray-400 mt-1">{sector.count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <section className="py-16 bg-bg dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy dark:text-white mb-3">Comment ça marche ?</h2>
            <p className="text-text-muted dark:text-gray-400 max-w-xl mx-auto">
              Trouvez votre emploi en 4 étapes simples
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div key={step.num} className="relative">
                <div className="card p-6 h-full">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-mid to-teal-light flex items-center justify-center mb-4">
                    <span className="text-white font-bold text-lg">{step.num}</span>
                  </div>
                  <h3 className="font-bold text-navy dark:text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-text-muted dark:text-gray-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/register" className="btn-primary inline-flex items-center gap-2">
              Commencer maintenant <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── About ────────────────────────────────────────────────────── */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-teal font-semibold text-sm uppercase tracking-wider">À propos de nous</span>
              <h2 className="text-3xl font-bold text-navy dark:text-white mt-2 mb-4">
                La première plateforme emploi dédiée au Souss-Massa
              </h2>
              <p className="text-text-muted dark:text-gray-400 mb-4 leading-relaxed">
                Atlass-jobs est née d'un constat simple : les talents de la région Souss-Massa méritent une plateforme qui comprend leurs réalités locales. Fondée à Agadir, notre mission est de connecter les jeunes diplômés et professionnels marocains aux entreprises qui recrutent dans leur région.
              </p>
              <p className="text-text-muted dark:text-gray-400 mb-6 leading-relaxed">
                Nous couvrons les provinces d'Agadir-Ida Ou Tanane, Taroudant, Tiznit, Chtouka Aït Baha et Inezgane-Aït Melloul — le cœur économique du Sud marocain.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Entreprises partenaires', value: '20+' },
                  { label: 'Candidats inscrits', value: '500+' },
                  { label: 'Offres publiées', value: '150+' },
                  { label: 'Recrutements réussis', value: '80+' },
                ].map(stat => (
                  <div key={stat.label} className="bg-bg dark:bg-gray-800 rounded-lg p-4">
                    <p className="text-2xl font-bold text-teal">{stat.value}</p>
                    <p className="text-sm text-text-muted dark:text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              {[
                { icon: CheckCircle, title: 'Offres vérifiées', desc: 'Chaque offre est validée par notre équipe avant publication pour garantir sa fiabilité.' },
                { icon: Users, title: 'Communauté locale', desc: 'Un réseau de professionnels et d\'entreprises ancrés dans la réalité économique du Souss-Massa.' },
                { icon: Star, title: 'Gratuit pour les candidats', desc: 'L\'inscription et la candidature sont entièrement gratuites pour tous les chercheurs d\'emploi.' },
                { icon: Globe, title: 'Bilingue Français / Arabe', desc: 'Notre plateforme est disponible en français et en arabe pour toucher tous les profils.' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4 p-4 card">
                  <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-teal" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy dark:text-white mb-1">{title}</h3>
                    <p className="text-sm text-text-muted dark:text-gray-400">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────── */}
      <section className="py-16 bg-bg dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-navy dark:text-white mb-3">Ils ont trouvé leur emploi</h2>
            <p className="text-text-muted dark:text-gray-400">Témoignages de candidats de la région</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-text dark:text-gray-300 italic mb-4 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-mid to-teal-light flex items-center justify-center">
                    <span className="text-white font-bold">{t.name[0]}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-navy dark:text-white text-sm">{t.name}</p>
                    <p className="text-xs text-text-muted dark:text-gray-400">{t.role} · {t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="py-16 bg-gradient-to-br from-navy to-blue-primary dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Prêt à lancer votre carrière ?</h2>
          <p className="text-blue-100 dark:text-gray-300 mb-8 max-w-xl mx-auto">
            Rejoignez des centaines de professionnels du Souss-Massa qui ont trouvé leur emploi grâce à Atlass-jobs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="bg-white text-navy font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
              Créer mon compte <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/jobs" className="border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors">
              Voir les offres
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="bg-navy dark:bg-gray-950 text-white py-10 transition-colors">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-mid to-teal-light flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                <span className="font-bold text-lg">Atlass-jobs</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                La plateforme emploi de référence pour la région Souss-Massa, Maroc.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Navigation</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/" className="hover:text-white transition-colors">Accueil</Link></li>
                <li><Link to="/jobs" className="hover:text-white transition-colors">Offres d'emploi</Link></li>
                <li><Link to="/register" className="hover:text-white transition-colors">S'inscrire</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Secteurs</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Agriculture & Agroalimentaire</li>
                <li>Technologies de l'Information</li>
                <li>Commerce & Export</li>
                <li>Ingénierie & BTP</li>
                <li>Finance & Comptabilité</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-teal flex-shrink-0" />
                  Avenue Mohammed V, Agadir 80000
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-teal flex-shrink-0" />
                  +212 528 XX XX XX
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-teal flex-shrink-0" />
                  contact@atlass-jobs.ma
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
            {t('copyright')}
          </div>
        </div>
      </footer>
    </div>
  )
}
