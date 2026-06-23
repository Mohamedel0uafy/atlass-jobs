import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { authAPI } from '../../api/auth'
import { useAuthStore } from '../../store/authStore'
import { useLanguageStore } from '../../store/languageStore'

export default function Register() {
  const navigate = useNavigate()
  const setUser = useAuthStore((state) => state.setUser)
  const { t } = useLanguageStore()
  const [role, setRole] = useState('candidate')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const password = formData.get('password')
    const passwordConfirmation = formData.get('password_confirmation')

    if (password !== passwordConfirmation) { toast.error('Les mots de passe ne correspondent pas'); return }
    if (password.length < 8) { toast.error('Le mot de passe doit contenir au moins 8 caractères'); return }

    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      password,
      password_confirmation: passwordConfirmation,
      role,
    }

    setIsLoading(true)
    try {
      const response = await authAPI.register(data)
      setUser(response.data.user, response.data.token)
      toast.success(t('success') + ' !')
      navigate(role === 'candidate' ? '/dashboard' : '/enterprise/dashboard')
    } catch (error) {
      const errors = error.response?.data?.errors
      if (errors) Object.values(errors).flat().forEach(err => toast.error(err))
      else toast.error(error.response?.data?.message || t('error'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg dark:bg-gray-900 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-mid to-teal-light flex items-center justify-center">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
            </div>
            <span className="text-2xl font-extrabold text-navy dark:text-white">Atlass-jobs</span>
          </Link>
          <h1 className="text-3xl font-bold text-navy dark:text-white mb-2">{t('createAccount')}</h1>
          <p className="text-text-muted">{t('joinUs')}</p>
        </div>

        <div className="card p-8">
          <div className="flex gap-2 mb-6">
            <button type="button" onClick={() => setRole('candidate')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${role === 'candidate' ? 'bg-teal text-white' : 'bg-bg dark:bg-gray-800 text-text dark:text-gray-300'}`}>
              {t('candidate')}
            </button>
            <button type="button" onClick={() => setRole('enterprise')}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${role === 'enterprise' ? 'bg-teal text-white' : 'bg-bg dark:bg-gray-800 text-text dark:text-gray-300'}`}>
              {t('enterprise')}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">
                {role === 'candidate' ? t('fullName') : t('companyName')}
              </label>
              <input name="name" type="text" required className="input" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">{t('emailAddress')}</label>
              <input name="email" type="email" required className="input" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">{t('password')}</label>
              <input name="password" type="password" required className="input" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">{t('confirmPassword')}</label>
              <input name="password_confirmation" type="password" required className="input" />
            </div>
            <button type="submit" disabled={isLoading} className="btn-primary w-full">
              {isLoading ? t('creatingAccount') : t('createAccount')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-text-muted">
              {t('alreadyAccount')}{' '}
              <Link to="/login" className="text-teal font-medium hover:underline">{t('signInHere')}</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
