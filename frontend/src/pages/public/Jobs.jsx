import { useState, useEffect } from 'react'
import { Search, MapPin, Briefcase, Filter } from 'lucide-react'
import Navbar from '../../components/ui/Navbar'
import JobCard from '../../components/ui/JobCard'
import { useLanguageStore } from '../../store/languageStore'
import api from '../../api/axios'

export default function Jobs() {
  const { t, language } = useLanguageStore()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCity, setSelectedCity] = useState('')
  const [selectedType, setSelectedType] = useState('')

  const cities = ['Agadir', 'Taroudant', 'Sidi Melloul', 'Tiznit', 'Inezgane']
  const jobTypes = ['CDI', 'CDD', 'Stage']

  useEffect(() => {
    fetchJobs()
  }, [selectedCity, selectedType])

  const fetchJobs = async () => {
    try {
      setLoading(true)
      const params = {}
      if (selectedCity) params.city = selectedCity
      if (selectedType) params.type = selectedType
      if (searchTerm) params.search = searchTerm

      const response = await api.get('/jobs', { params })
      setJobs(response.data.data || [])
    } catch (error) {
      console.error('Error fetching jobs:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    fetchJobs()
  }

  const getJobLetter = (title) => {
    return title.charAt(0).toUpperCase()
  }

  return (
    <div className="min-h-screen bg-bg dark:bg-gray-900">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-navy dark:text-white mb-2">
            {language === 'ar' ? 'تصفح الوظائف' : 'Parcourir les offres'}
          </h1>
          <p className="text-text-muted dark:text-gray-400">
            {language === 'ar' 
              ? `${jobs.length} وظيفة متاحة`
              : `${jobs.length} offres disponibles`
            }
          </p>
        </div>

        {/* Search and Filters */}
        <div className="card p-6 mb-8">
          <form onSubmit={handleSearch} className="space-y-4">
            {/* Search Bar */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted dark:text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={language === 'ar' ? 'ابحث عن وظيفة...' : 'Rechercher une offre...'}
                  className="input pl-10"
                />
              </div>
              <button type="submit" className="btn-primary whitespace-nowrap">
                {t('search')}
              </button>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  {language === 'ar' ? 'المدينة' : 'Ville'}
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="input"
                >
                  <option value="">{language === 'ar' ? 'كل المدن' : 'Toutes les villes'}</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">
                  <Briefcase className="w-4 h-4 inline mr-1" />
                  {language === 'ar' ? 'نوع العقد' : 'Type de contrat'}
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="input"
                >
                  <option value="">{language === 'ar' ? 'كل الأنواع' : 'Tous les types'}</option>
                  {jobTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('')
                    setSelectedCity('')
                    setSelectedType('')
                  }}
                  className="btn-outline w-full"
                >
                  <Filter className="w-4 h-4 inline mr-2" />
                  {language === 'ar' ? 'إعادة تعيين' : 'Réinitialiser'}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Job Listings */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-teal"></div>
            <p className="mt-4 text-text-muted dark:text-gray-400">
              {language === 'ar' ? 'جاري التحميل...' : 'Chargement...'}
            </p>
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-12 card">
            <p className="text-text-muted dark:text-gray-400 text-lg">
              {language === 'ar' 
                ? 'لا توجد وظائف متاحة حالياً'
                : 'Aucune offre disponible pour le moment'
              }
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <JobCard
                key={job.id}
                id={job.id}
                letter={getJobLetter(job.title)}
                title={job.title}
                company={job.company?.company_name || 'Company'}
                city={job.city}
                type={job.type}
                deadline={new Date(job.deadline).toLocaleDateString(language === 'ar' ? 'ar-MA' : 'fr-FR')}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-navy dark:bg-gray-950 text-white py-6 md:py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs md:text-sm">
            {t('copyright')}
          </p>
        </div>
      </footer>
    </div>
  )
}
