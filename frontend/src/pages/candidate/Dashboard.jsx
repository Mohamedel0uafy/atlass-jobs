import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Briefcase, FileText, User, LogOut } from 'lucide-react'
import Navbar from '../../components/ui/Navbar'
import { useAuthStore } from '../../store/authStore'
import { useLanguageStore } from '../../store/languageStore'
import { authAPI } from '../../api/auth'
import api from '../../api/axios'

export default function CandidateDashboard() {
  const { user, logout } = useAuthStore()
  const { t } = useLanguageStore()
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    applications: 0,
    savedJobs: 0,
    profileComplete: 0,
    availableJobs: 0,
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const [profileRes, appsRes, jobsRes] = await Promise.allSettled([
      api.get('/candidate/profile'),
      api.get('/candidate/applications'),
      api.get('/jobs'),
    ])

    const hasProfile = profileRes.status === 'fulfilled'
    const appCount = appsRes.status === 'fulfilled'
      ? (appsRes.value.data.total ?? appsRes.value.data.data?.length ?? 0)
      : 0
    const jobCount = jobsRes.status === 'fulfilled'
      ? (jobsRes.value.data.total ?? jobsRes.value.data.data?.length ?? 0)
      : 0

    setStats({
      applications: appCount,
      savedJobs: 0,
      profileComplete: hasProfile ? 100 : 30,
      availableJobs: jobCount,
    })
  }

  const handleLogout = async () => {
    try { await authAPI.logout() } catch { /* ignore */ }
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-bg dark:bg-gray-900">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-navy dark:text-white mb-2">
            {t('welcome')}, {user?.name}! 👋
          </h1>
          <p className="text-text-muted dark:text-gray-400">{t('dashboard')}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-blue-primary/10 dark:bg-blue-primary/20 flex items-center justify-center">
                <FileText className="w-6 h-6 text-blue-primary" />
              </div>
              <span className="text-3xl font-bold text-navy dark:text-white">{stats.applications}</span>
            </div>
            <p className="text-text-muted dark:text-gray-400">{t('applications')}</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-teal/10 dark:bg-teal/20 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-teal" />
              </div>
              <span className="text-3xl font-bold text-navy dark:text-white">{stats.savedJobs}</span>
            </div>
            <p className="text-text-muted dark:text-gray-400">{t('savedJobs')}</p>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-success/10 dark:bg-success/20 flex items-center justify-center">
                <User className="w-6 h-6 text-success" />
              </div>
              <span className="text-3xl font-bold text-navy dark:text-white">{stats.profileComplete}%</span>
            </div>
            <p className="text-text-muted dark:text-gray-400">{t('profileComplete')}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="card p-6">
              <h2 className="text-xl font-bold text-navy dark:text-white mb-6">{t('quickActions')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link to="/profile/setup" className="p-4 border-2 border-border dark:border-gray-700 rounded-lg hover:border-teal dark:hover:border-teal transition-colors">
                  <User className="w-8 h-8 text-teal mb-2" />
                  <h3 className="font-semibold text-navy dark:text-white mb-1">{t('completeProfile')}</h3>
                  <p className="text-sm text-text-muted dark:text-gray-400">{stats.profileComplete}% {t('profileComplete').toLowerCase()}</p>
                </Link>

                <Link to="/jobs" className="p-4 border-2 border-border dark:border-gray-700 rounded-lg hover:border-teal dark:hover:border-teal transition-colors">
                  <Briefcase className="w-8 h-8 text-teal mb-2" />
                  <h3 className="font-semibold text-navy dark:text-white mb-1">{t('searchJobs')}</h3>
                  <p className="text-sm text-text-muted dark:text-gray-400">
                    {stats.availableJobs} {t('availableJobs')}
                  </p>
                </Link>

                <Link to="/applications" className="p-4 border-2 border-border dark:border-gray-700 rounded-lg hover:border-teal dark:hover:border-teal transition-colors">
                  <FileText className="w-8 h-8 text-teal mb-2" />
                  <h3 className="font-semibold text-navy dark:text-white mb-1">{t('viewApplications')}</h3>
                  <p className="text-sm text-text-muted dark:text-gray-400">{stats.applications} {t('applications').toLowerCase()}</p>
                </Link>

                <button onClick={handleLogout} className="p-4 border-2 border-border dark:border-gray-700 rounded-lg hover:border-error dark:hover:border-error transition-colors text-left">
                  <LogOut className="w-8 h-8 text-error mb-2" />
                  <h3 className="font-semibold text-navy dark:text-white mb-1">{t('logout')}</h3>
                  <p className="text-sm text-text-muted dark:text-gray-400">{t('logout')}</p>
                </button>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-xl font-bold text-navy dark:text-white mb-6">{t('recentActivity')}</h2>
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-text-muted dark:text-gray-600 mx-auto mb-3" />
              <p className="text-text-muted dark:text-gray-400">{t('noActivity')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
