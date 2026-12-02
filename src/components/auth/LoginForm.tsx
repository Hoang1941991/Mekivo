'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import type { FormEvent } from 'react'

import {
  DEMO_ACCOUNT,
  detectIdentifierType,
  login,
  saveSession,
} from '@/lib/mockAuth'
import type { IdentifierType } from '@/lib/mockAuth'

const TYPE_LABEL: Record<IdentifierType, string> = {
  username: 'Đăng nhập bằng tên tài khoản (học sinh)',
  phone: 'Đăng nhập bằng số điện thoại (phụ huynh, giáo viên)',
  email: 'Đăng nhập bằng email (phụ huynh, giáo viên)',
}

type FormError = { field: 'identifier' | 'password'; message: string } | null

export default function LoginForm() {
  const router = useRouter()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<FormError>(null)
  const [loading, setLoading] = useState(false)

  const type = detectIdentifierType(identifier)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (loading) return
    setError(null)
    setLoading(true)

    const result = await login(identifier, password)
    setLoading(false)

    if (!result.ok) {
      setError({ field: result.field, message: result.message })
      return
    }
    saveSession(result.user)
    router.push('/dashboard')
  }

  function fillDemo() {
    setIdentifier(DEMO_ACCOUNT.username)
    setPassword(DEMO_ACCOUNT.password)
    setError(null)
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Đăng nhập</h1>
        <p className="auth-subtitle">Tiếp tục học tại Mekivo Academy.</p>

        {error && (
          <div className="auth-alert" role="alert">
            {error.message}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="auth-field">
            <label className="auth-label" htmlFor="identifier">
              Tên tài khoản, số điện thoại hoặc email
            </label>
            <input
              id="identifier"
              className={`auth-input ${error?.field === 'identifier' ? 'is-invalid' : ''}`}
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value)
                setError(null)
              }}
              autoComplete="username"
              autoCapitalize="none"
              placeholder="Ví dụ: Hoangvv"
              aria-invalid={error?.field === 'identifier'}
            />
            {type && <span className="auth-hint">{TYPE_LABEL[type]}</span>}
          </div>

          <div className="auth-field">
            <label className="auth-label" htmlFor="password">
              Mật khẩu
            </label>
            <div className="auth-password">
              <input
                id="password"
                className={`auth-input ${error?.field === 'password' ? 'is-invalid' : ''}`}
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError(null)
                }}
                autoComplete="current-password"
                placeholder="Nhập mật khẩu"
                aria-invalid={error?.field === 'password'}
              />
              <button
                type="button"
                className="auth-toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
              >
                {showPassword ? 'Ẩn' : 'Hiện'}
              </button>
            </div>
          </div>

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>
        </form>

        <div className="auth-demo">
          <span>
            Tài khoản thử: <strong>{DEMO_ACCOUNT.username}</strong> / <strong>{DEMO_ACCOUNT.password}</strong>
          </span>
          <button type="button" className="auth-link-button" onClick={fillDemo}>
            Điền sẵn
          </button>
        </div>

        <p className="auth-switch">
          Chưa có tài khoản? <Link href="/dang-ky">Đăng ký</Link>
        </p>
      </div>
    </div>
  )
}
