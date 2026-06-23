import { Link, useNavigate } from 'react-router-dom'
import { Bell, User, Menu, X, Moon, Sun, Globe, LogOut, CheckCheck } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'
import { useAuthStore } from '../../store/authStore'
import { useThemeStore } from '../../store/themeStore'
import { useLanguageStore } from '../../store/languageStore'
import api from '../../api/axios'

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuthStore()
  const { isDark, toggleTheme } = useThemeStore()
  const { language, setLanguage, t } = useLanguageStore()
  const navigate = useNavigate()

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false)
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)
  const [isNotifOpen, setIsNotifOpen] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)

  const profileRef = useRef(null)
  const notifRef = useRef(null)

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setIsProfileMenuOpen(false)
      if (notifRef.current && !notifRef.current.contains(e.target)) setIsNotifOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Fetch notifications when authenticated
  useEffect(() => {
    if (!isAuthenticated) return
    fetchNotifications()
    const interval = setInterval(fetchNotifications, 30000) // poll every 30s
    return () => clearInterval(interval)
  }, [isAuthenticated])

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications')
      setNotifications(res.data.notifications || [])
      setUnreadCount(res.data.unread_count || 0)
    } catch {
      // silently fail
    }
  }

  const markAsRead = async (id) => {
    try {
      await api.post(`/notifications/${id}/read`)
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n))
      setUnreadCount(prev => Math.max(0, prev - 1))
    } catch {}
  }

  const handleNotifClick = async (notif) => {
    await markAsRead(notif.id)
    setIsNotifOpen(false)
    if (notif.link) navigate(notif.link)
  }

  const markAllRead = async () => {
    try {
      await api.post('/notifications/read-all')
      setNotifications(prev => prev.map(n => ({ ...n, is_read: true })))
      setUnreadCount(0)
    } catch {}
  }

  const handleLogout = () => {
    logout()
    setIsMenuOpen(false)
    navigate('/login')
  }

  const getDashboardPath = () => {
    if (user?.role === 'admin') return '/admin'
    if (user?.role === 'staff') return '/staff/dashboard'
    if (user?.role === 'enterprise') return '/enterprise/dashboard'
    return '/dashboard'
  }

  const getNotifIcon = (type) => {
    const icons = { application: '📄', interview: '📅', company: '🏢', candidate: '👤' }
    return icons[type] || '🔔'
  }

  const languages = [
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'ar', label: 'العربية', flag: '🇲🇦' },
  ]

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-sm sticky top-0 z-50 transition-colors">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-mid to-teal-light flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
            </div>
            <span className="text-xl font-extrabold text-navy dark:text-white">Atlass-jobs</span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-text dark:text-gray-300 hover:text-blue-primary dark:hover:text-teal transition-colors font-medium">{t('home')}</Link>
            <Link to="/jobs" className="text-text dark:text-gray-300 hover:text-blue-primary dark:hover:text-teal transition-colors font-medium">{t('jobOffers')}</Link>
            <Link to="/contact" className="text-text dark:text-gray-300 hover:text-blue-primary dark:hover:text-teal transition-colors font-medium">{t('contact')}</Link>
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme */}
            <button onClick={toggleTheme} className="p-2 hover:bg-bg dark:hover:bg-gray-800 rounded-full transition-all hover:scale-110"
              aria-label="Toggle theme">
              {isDark ? <Sun className="w-5 h-5 text-yellow-400 animate-pulse" /> : <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />}
            </button>

            {/* Language */}
            <div className="relative">
              <button onClick={() => { setIsLangMenuOpen(!isLangMenuOpen); setIsNotifOpen(false); setIsProfileMenuOpen(false) }}
                className="flex items-center gap-2 p-2 hover:bg-bg dark:hover:bg-gray-800 rounded-lg transition-colors">
                <Globe className="w-5 h-5 text-text dark:text-gray-300" />
                <span className="text-sm font-medium text-text dark:text-gray-300">
                  {languages.find(l => l.code === language)?.flag}
                </span>
              </button>
              {isLangMenuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-2 border border-border dark:border-gray-700 z-50">
                  {languages.map(lang => (
                    <button key={lang.code} onClick={() => { setLanguage(lang.code); setIsLangMenuOpen(false) }}
                      className={`w-full text-left px-4 py-2 hover:bg-bg dark:hover:bg-gray-700 transition-colors flex items-center gap-2 ${language === lang.code ? 'bg-bg dark:bg-gray-700' : ''}`}>
                      <span>{lang.flag}</span>
                      <span className="text-sm text-text dark:text-gray-300">{lang.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {isAuthenticated ? (
              <>
                {/* Notifications */}
                <div className="relative" ref={notifRef}>
                  <button
                    onClick={() => { setIsNotifOpen(!isNotifOpen); setIsProfileMenuOpen(false); setIsLangMenuOpen(false) }}
                    className="relative p-2 hover:bg-bg dark:hover:bg-gray-800 rounded-full transition-colors"
                    aria-label="Notifications"
                  >
                    <Bell className="w-5 h-5 text-text dark:text-gray-300" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-error text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </button>

                  {isNotifOpen && (
                    <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-border dark:border-gray-700 z-50 overflow-hidden">
                      {/* Header */}
                      <div className="flex items-center justify-between px-4 py-3 border-b border-border dark:border-gray-700">
                        <h3 className="font-semibold text-navy dark:text-white text-sm">Notifications</h3>
                        {unreadCount > 0 && (
                          <button onClick={markAllRead}
                            className="flex items-center gap-1 text-xs text-teal hover:text-teal/80 transition-colors">
                            <CheckCheck className="w-3.5 h-3.5" /> Tout marquer lu
                          </button>
                        )}
                      </div>

                      {/* List */}
                      <div className="max-h-80 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="py-8 text-center">
                            <Bell className="w-8 h-8 text-text-muted dark:text-gray-600 mx-auto mb-2" />
                            <p className="text-sm text-text-muted dark:text-gray-400">Aucune notification</p>
                          </div>
                        ) : (
                          notifications.map(notif => (
                            <button
                              key={notif.id}
                              onClick={() => handleNotifClick(notif)}
                              className={`w-full text-left px-4 py-3 hover:bg-bg dark:hover:bg-gray-700 transition-colors border-b border-border/50 dark:border-gray-700/50 last:border-0 ${
                                !notif.is_read ? 'bg-blue-50 dark:bg-blue-900/10' : ''
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <span className="text-lg flex-shrink-0 mt-0.5">{getNotifIcon(notif.type)}</span>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center justify-between gap-2">
                                    <p className={`text-sm font-medium truncate ${!notif.is_read ? 'text-navy dark:text-white' : 'text-text dark:text-gray-300'}`}>
                                      {notif.title}
                                    </p>
                                    {!notif.is_read && <span className="w-2 h-2 bg-blue-primary rounded-full flex-shrink-0" />}
                                  </div>
                                  <p className="text-xs text-text-muted dark:text-gray-400 mt-0.5 line-clamp-2">{notif.message}</p>
                                  <p className="text-xs text-text-muted dark:text-gray-500 mt-1">
                                    {new Date(notif.created_at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                                  </p>
                                </div>
                              </div>
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Profile dropdown */}
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => { setIsProfileMenuOpen(!isProfileMenuOpen); setIsNotifOpen(false); setIsLangMenuOpen(false) }}
                    className="flex items-center gap-2 hover:bg-bg dark:hover:bg-gray-800 px-3 py-2 rounded-lg transition-colors"
                  >
                    <User className="w-5 h-5 text-text dark:text-gray-300" />
                    <span className="text-sm font-medium text-text dark:text-gray-300">{user?.name}</span>
                  </button>
                  {isProfileMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg py-2 border border-border dark:border-gray-700 z-50">
                      <Link to={getDashboardPath()} onClick={() => setIsProfileMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-text dark:text-gray-300 hover:bg-bg dark:hover:bg-gray-700 transition-colors">
                        <User className="w-4 h-4" /> Mon tableau de bord
                      </Link>
                      <hr className="my-1 border-border dark:border-gray-700" />
                      <button onClick={() => { setIsProfileMenuOpen(false); handleLogout() }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                        <LogOut className="w-4 h-4" /> Déconnexion
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-text dark:text-gray-300 hover:text-blue-primary dark:hover:text-teal transition-colors font-medium">{t('login')}</Link>
                <Link to="/register" className="btn-primary">{t('register')}</Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button onClick={toggleTheme} className="p-2 hover:bg-bg dark:hover:bg-gray-800 rounded-full transition-all hover:scale-110">
              {isDark ? <Sun className="w-5 h-5 text-yellow-400 animate-pulse" /> : <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />}
            </button>
            {isAuthenticated && (
              <button onClick={() => setIsNotifOpen(!isNotifOpen)} className="relative p-2 hover:bg-bg dark:hover:bg-gray-800 rounded-full transition-colors">
                <Bell className="w-5 h-5 text-text dark:text-gray-300" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-error text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>
            )}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 hover:bg-bg dark:hover:bg-gray-800 rounded-lg transition-colors">
              {isMenuOpen ? <X className="w-6 h-6 text-text dark:text-gray-300" /> : <Menu className="w-6 h-6 text-text dark:text-gray-300" />}
            </button>
          </div>
        </div>

        {/* Mobile notification panel */}
        {isNotifOpen && isAuthenticated && (
          <div className="md:hidden border-t border-border dark:border-gray-700 py-2">
            <div className="flex items-center justify-between px-2 py-2">
              <span className="font-semibold text-navy dark:text-white text-sm">Notifications</span>
              {unreadCount > 0 && (
                <button onClick={markAllRead} className="text-xs text-teal">Tout marquer lu</button>
              )}
            </div>
            <div className="max-h-60 overflow-y-auto">
              {notifications.length === 0 ? (
                <p className="text-sm text-text-muted text-center py-4">Aucune notification</p>
              ) : notifications.map(notif => (
                <button key={notif.id} onClick={() => handleNotifClick(notif)}
                  className={`w-full text-left px-3 py-2 hover:bg-bg dark:hover:bg-gray-700 transition-colors ${!notif.is_read ? 'bg-blue-50 dark:bg-blue-900/10' : ''}`}>
                  <div className="flex items-start gap-2">
                    <span className="text-base">{getNotifIcon(notif.type)}</span>
                    <div>
                      <p className="text-sm font-medium text-navy dark:text-white">{notif.title}</p>
                      <p className="text-xs text-text-muted dark:text-gray-400">{notif.message}</p>
                    </div>
                    {!notif.is_read && <span className="w-2 h-2 bg-blue-primary rounded-full flex-shrink-0 mt-1.5 ml-auto" />}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border dark:border-gray-700">
            <div className="flex flex-col gap-4">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-text dark:text-gray-300 hover:text-blue-primary font-medium">{t('home')}</Link>
              <Link to="/jobs" onClick={() => setIsMenuOpen(false)} className="text-text dark:text-gray-300 hover:text-blue-primary font-medium">{t('jobOffers')}</Link>
              <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="text-text dark:text-gray-300 hover:text-blue-primary font-medium">{t('contact')}</Link>

              <div className="pt-2 border-t border-border dark:border-gray-700">
                <p className="text-xs text-text-muted dark:text-gray-400 mb-2">Langue / اللغة</p>
                <div className="flex gap-2">
                  {languages.map(lang => (
                    <button key={lang.code} onClick={() => { setLanguage(lang.code); setIsMenuOpen(false) }}
                      className={`flex-1 px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-2 ${language === lang.code ? 'bg-blue-primary text-white' : 'bg-bg dark:bg-gray-800 text-text dark:text-gray-300'}`}>
                      <span>{lang.flag}</span>
                      <span className="text-sm">{lang.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {isAuthenticated ? (
                <div className="pt-2 border-t border-border dark:border-gray-700">
                  <Link to={getDashboardPath()} onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-2 text-text dark:text-gray-300 hover:text-blue-primary font-medium">
                    <User className="w-5 h-5" /><span>{user?.name}</span>
                  </Link>
                  <button onClick={handleLogout} className="mt-3 flex items-center gap-2 text-red-500 font-medium">
                    <LogOut className="w-5 h-5" /><span>Déconnexion</span>
                  </button>
                </div>
              ) : (
                <div className="pt-2 border-t border-border dark:border-gray-700 flex flex-col gap-2">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)} className="text-center py-2 text-text dark:text-gray-300 hover:text-blue-primary font-medium">{t('login')}</Link>
                  <Link to="/register" onClick={() => setIsMenuOpen(false)} className="btn-primary text-center">{t('register')}</Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
