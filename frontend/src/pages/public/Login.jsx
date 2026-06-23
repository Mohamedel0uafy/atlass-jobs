import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { authAPI } from '../../api/auth'
import { useAuthStore } from '../../store/authStore'
import { useLanguageStore } from '../../store/languageStore'

const loginSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(1, 'Mot de passe requis'),
})

export default function Login() {
  const navigate = useNavigate()
  const setUser = useAuthStore((state) => state.setUser)
  const { t } = useLanguageStore()
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data) => {
    setIsLoading(true)
    try {
      const response = await authAPI.login(data)
      setUser(response.data.user, response.data.token)
      toast.success(t('welcomeBack') + ' !')
      const role = response.data.user.role
      if (role === 'admin') navigate('/admin')
      else if (role === 'staff') navigate('/staff/dashboard')
      else if (role === 'enterprise') navigate('/enterprise/dashboard')
      else navigate('/dashboard')
    } catch (error) {
      toast.error(error.response?.data?.message || t('error'))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg dark:bg-gray-900 flex items-center justify-center px-4">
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
          <h1 className="text-3xl font-bold text-navy dark:text-white mb-2">{t('welcomeBack')}</h1>
          <p className="text-text-muted">{t('signIn')}</p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">{t('emailAddress')}</label>
              <input type="email" {...register('email')} className="input" placeholder="vous@exemple.com" />
              {errors?.email && <p className="text-error text-sm mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">{t('password')}</label>
              <input type="password" {...register('password')} className="input" placeholder="••••••••" />
              {errors?.password && <p className="text-error text-sm mt-1">{errors.password.message}</p>}
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm text-text dark:text-gray-300">{t('rememberMe')}</span>
              </label>
              <Link to="/forgot-password" className="text-sm text-teal hover:underline">{t('forgotPassword')}</Link>
            </div>
            <button type="submit" disabled={isLoading} className="btn-primary w-full">
              {isLoading ? t('signingIn') : t('signIn')}
            </button>
          </form>
          <div className="mt-6 text-center">
            <p className="text-sm text-text-muted">
              {t('noAccount')}{' '}
              <Link to="/register" className="text-teal font-medium hover:underline">{t('registerHere')}</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
