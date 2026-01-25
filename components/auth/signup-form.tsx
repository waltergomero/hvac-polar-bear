'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff, AlertCircle } from 'lucide-react'
import { SignUpUserData } from '@/actions/userAuthActions'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify';
import Logo from '../polar-bear-logo';

const SignUpForm = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: ''
  })
    const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    errorMessage: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
     setIsSubmitting(true);
    
    try {
      const result = await SignUpUserData(formData)
      
      if (result.isValid) {
        // Handle successful form submission
        console.log('Form is valid! Form data:', formData)
        toast.success('Account created successfully!')
        router.push('/signin'); // Redirect to signin page
      } else {
        // Set validation errors from the SignUpUserData function
        setErrors({
          first_name: result.errors.first_name || '',
          last_name: result.errors.last_name || '',
          email: result.errors.email || '',
          password: result.errors.password || '',
          errorMessage: ('error' in result.errors ? result.errors.error : '') || ''
        })
        toast.error('Please fix the errors in the form')
      }
    } catch (error) {
      toast.error('An unexpected error occurred. Please try again.')
    }
     finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white rounded-sm shadow-xl p-6 w-full max-w-md">
         <div className="flex justify-center mb-4">
          <Logo />
        </div>
        <p className="text-center text-gray-600 mb-4">Sign up to get started</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="first_name" className="block text-sm font-medium text-gray-700 mb-2">
              First Name:
            </label>
            <input
              type="text"
              id="first_name"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              className={`w-full px-4 py-3 border ${errors.first_name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-transparent outline-none transition`}
              placeholder="Enter your first name"
              {...(errors.first_name && { 'aria-invalid': 'true' as const })}
              aria-describedby={errors.first_name ? 'first_name-error' : undefined}
            />
            {errors.first_name && (
              <div id="first_name-error" className="flex items-start gap-2 mt-2 p-3 bg-red-50 border border-red-200 rounded-lg" role="alert">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-red-700 text-sm font-medium">{errors.first_name}</p>
              </div>
            )}
          </div>

          <div>
            <label htmlFor="last_name" className="block text-sm font-medium text-gray-700 mb-2">
              Last Name:
            </label>
            <input
              type="text"
              id="last_name"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              className={`w-full px-4 py-3 border ${errors.last_name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-transparent outline-none transition`}
              placeholder="Enter your last name"
              {...(errors.last_name && { 'aria-invalid': 'true' as const })}
              aria-describedby={errors.last_name ? 'last_name-error' : undefined}
            />
            {errors.last_name && (
              <div id="last_name-error" className="flex items-start gap-2 mt-2 p-3 bg-red-50 border border-red-200 rounded-lg" role="alert">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-red-700 text-sm font-medium">{errors.last_name}</p>
              </div>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address:
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-transparent outline-none transition`}
              placeholder="Enter your email address"
              {...(errors.email && { 'aria-invalid': 'true' as const })}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && (
              <div id="email-error" className="flex items-start gap-2 mt-2 p-3 bg-red-50 border border-red-200 rounded-lg" role="alert">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-red-700 text-sm font-medium">{errors.email}</p>
              </div>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password:
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-3 pr-12 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-300 focus:border-transparent outline-none transition`}
                placeholder="Enter your password"
                {...(errors.password && { 'aria-invalid': 'true' as const })}
                aria-describedby={errors.password ? 'password-error' : undefined}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.password && (
              <div id="password-error" className="flex items-start gap-2 mt-2 p-3 bg-red-50 border border-red-200 rounded-lg" role="alert">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-red-700 text-sm font-medium">{errors.password}</p>
              </div>
            )}
          </div>

          {errors.errorMessage && (
            <div className="flex items-start gap-2 mt-2 p-3 bg-red-50 border border-red-200 rounded-lg" role="alert">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-red-700 text-sm font-medium">{errors.errorMessage}</p>
            </div>
          )}

          <div className="flex justify-center">
            <button type="submit" className="bg-blue-700 text-white font-semibold py-2 px-8 rounded-lg hover:bg-blue-900 transition duration-200 shadow-lg">
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link href="/signin" className="text-blue-600 hover:text-blue-700 font-semibold">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  )
}

export default SignUpForm