'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { ChangeEvent, FormEvent, ReactNode } from 'react'

import { isEmail, isPhone, isUsernameTaken } from '@/lib/mockAuth'
import type { Role } from '@/lib/mockAuth'

const ROLES: { key: Role; label: string; icon: string }[] = [
  { key: 'student', label: 'Học sinh', icon: '🎓' },
  { key: 'parent', label: 'Phụ huynh', icon: '👨‍👩‍👧' },
  { key: 'teacher', label: 'Giáo viên', icon: '🧑‍🏫' },
]

const STEP_LABELS: Record<Role, string[]> = {
  student: ['Thông tin', 'Phụ huynh', 'Hoàn tất'],
  parent: ['Thông tin', 'Xác minh', 'Hoàn tất'],
  teacher: ['Thông tin', 'Xác minh', 'Hoàn tất'],
}

type FormState = {
  fullName: string
  username: string
  birthYear: string
  phone: string
  email: string
  password: string
  confirm: string
  agree: boolean
}

type Errors = Partial<Record<string, string>>

const EMPTY_FORM: FormState = {
  fullName: '',
  username: '',
  birthYear: '',
  phone: '',
  email: '',
  password: '',
  confirm: '',
  agree: false,
}

/* ---------- Kiểm tra dữ liệu ---------- */

function validateInfo(role: Role, f: FormState): Errors {
  const errors: Errors = {}
  if (f.fullName.trim().length < 2) errors.fullName = 'Vui lòng nhập họ và tên.'

  if (role === 'student') {
    const name = f.username.trim()
    if (!/^[a-zA-Z0-9._]{4,20}$/.test(name)) {
      errors.username = 'Tên tài khoản gồm 4 đến 20 ký tự: chữ không dấu, số, dấu chấm hoặc gạch dưới.'
    } else if (!/[a-zA-Z]/.test(name)) {
      errors.username = 'Tên tài khoản cần có ít nhất một chữ cái.'
    } else if (isUsernameTaken(name)) {
      errors.username = 'Tên tài khoản này đã có người dùng. Hãy chọn tên khác.'
    }
    if (!f.birthYear) errors.birthYear = 'Vui lòng chọn năm sinh.'
  } else {
    if (!isPhone(f.phone)) errors.phone = 'Số điện thoại chưa đúng. Ví dụ: 0912345678.'
    if (!isEmail(f.email)) errors.email = 'Email chưa đúng. Ví dụ: ten@gmail.com.'
  }

  if (f.password.length < 6) errors.password = 'Mật khẩu cần ít nhất 6 ký tự.'
  if (f.confirm !== f.password) errors.confirm = 'Mật khẩu nhập lại chưa khớp.'
  if (!f.agree) errors.agree = 'Bạn cần đồng ý với điều khoản để tiếp tục.'
  return errors
}

/* ---------- Thành phần nhỏ dùng lại ---------- */

type FieldProps = {
  id: string
  label: string
  error?: string
  hint?: string
  children: ReactNode
}

function Field({ id, label, error, hint, children }: FieldProps) {
  return (
    <div className="auth-field">
      <label className="auth-label" htmlFor={id}>
        {label}
      </label>
      {children}
      {error ? (
        <span className="auth-error" role="alert">
          {error}
        </span>
      ) : hint ? (
        <span className="auth-hint">{hint}</span>
      ) : null}
    </div>
  )
}

type PasswordInputProps = {
  id: string
  value: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  invalid: boolean
  show: boolean
  onToggle: () => void
  placeholder: string
  autoComplete: string
}

function PasswordInput({ id, value, onChange, invalid, show, onToggle, placeholder, autoComplete }: PasswordInputProps) {
  return (
    <div className="auth-password">
      <input
        id={id}
        className={`auth-input ${invalid ? 'is-invalid' : ''}`}
        type={show ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={invalid}
      />
      <button
        type="button"
        className="auth-toggle"
        onClick={onToggle}
        aria-label={show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
      >
        {show ? 'Ẩn' : 'Hiện'}
      </button>
    </div>
  )
}

function Stepper({ labels, current }: { labels: string[]; current: number }) {
  return (
    <ol className="auth-steps" aria-label="Các bước đăng ký">
      {labels.map((label, index) => {
        const n = index + 1
        const state = n < current ? 'done' : n === current ? 'current' : ''
        return (
          <li key={label} className={`auth-step ${state}`} aria-current={n === current ? 'step' : undefined}>
            <span className="auth-step-dot">{n < current ? '✓' : n}</span>
            <span className="auth-step-label">{label}</span>
          </li>
        )
      })}
    </ol>
  )
}

/* ---------- Form đăng ký ---------- */

export default function RegisterForm() {
  const [role, setRole] = useState<Role>('student')
  const [step, setStep] = useState(1)
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [parent, setParent] = useState({ name: '', phone: '' })
  const [otp, setOtp] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [showPassword, setShowPassword] = useState(false)
  const [notice, setNotice] = useState('')

  const isStudent = role === 'student'

  // Năm hiện tại: chỉ đọc ở trình duyệt (sau khi trang hiện) để không bị "đóng băng" lúc build
  const [thisYear, setThisYear] = useState<number | null>(null)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setThisYear(new Date().getFullYear())
  }, [])
  const birthYears = thisYear ? Array.from({ length: 14 }, (_, i) => thisYear - 5 - i) : [] // 5 đến 18 tuổi
  const age = thisYear && form.birthYear ? thisYear - Number(form.birthYear) : null

  function goTo(nextStep: number) {
    setStep(nextStep)
    setErrors({})
    setNotice('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function chooseRole(key: Role) {
    setRole(key)
    setErrors({})
  }

  function submitInfo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validateInfo(role, form)
    setErrors(found)
    if (Object.keys(found).length === 0) goTo(2)
  }

  function submitSecondStep(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found: Errors = {}
    if (isStudent) {
      if (parent.name.trim().length < 2) found.parentName = 'Vui lòng nhập họ tên phụ huynh.'
      if (!isPhone(parent.phone)) found.parentPhone = 'Số điện thoại phụ huynh chưa đúng. Ví dụ: 0912345678.'
    } else if (!/^\d{6}$/.test(otp)) {
      found.otp = 'Mã xác nhận gồm 6 chữ số.'
    }
    setErrors(found)
    if (Object.keys(found).length === 0) goTo(3)
  }

  return (
    <div className="auth-page">
      <div className="auth-card auth-card-wide">
        <h1 className="auth-title">Tham gia Mekivo Academy</h1>
        <p className="auth-subtitle">Tạo tài khoản để bắt đầu học và theo dõi tiến độ.</p>

        <Stepper labels={STEP_LABELS[role]} current={step} />

        {/* ===== BƯỚC 1: THÔNG TIN ===== */}
        {step === 1 && (
          <form onSubmit={submitInfo} noValidate>
            <div className="auth-field">
              <span className="auth-label" id="role-label">
                Bạn là ai?
              </span>
              <div className="auth-roles" role="radiogroup" aria-labelledby="role-label">
                {ROLES.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    role="radio"
                    aria-checked={role === item.key}
                    className={`auth-role ${role === item.key ? 'is-active' : ''}`}
                    onClick={() => chooseRole(item.key)}
                  >
                    <span className="auth-role-icon" aria-hidden="true">
                      {item.icon}
                    </span>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <Field id="fullName" label="Họ và tên" error={errors.fullName}>
              <input
                id="fullName"
                className={`auth-input ${errors.fullName ? 'is-invalid' : ''}`}
                value={form.fullName}
                onChange={(e) => update('fullName', e.target.value)}
                autoComplete="name"
                placeholder="Nhập họ và tên"
              />
            </Field>

            {isStudent ? (
              <>
                <Field
                  id="username"
                  label="Tên tài khoản"
                  error={errors.username}
                  hint="Dùng để đăng nhập. Chữ không dấu, số, dấu chấm hoặc gạch dưới."
                >
                  <input
                    id="username"
                    className={`auth-input ${errors.username ? 'is-invalid' : ''}`}
                    value={form.username}
                    onChange={(e) => update('username', e.target.value)}
                    autoComplete="username"
                    autoCapitalize="none"
                    placeholder="Ví dụ: minh.an2015"
                  />
                </Field>

                <Field
                  id="birthYear"
                  label="Năm sinh"
                  error={errors.birthYear}
                  hint={age ? `Khoảng ${age} tuổi` : undefined}
                >
                  <select
                    id="birthYear"
                    className={`auth-input ${errors.birthYear ? 'is-invalid' : ''}`}
                    value={form.birthYear}
                    onChange={(e) => update('birthYear', e.target.value)}
                  >
                    <option value="">Chọn năm sinh</option>
                    {birthYears.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </Field>
              </>
            ) : (
              <>
                <Field id="phone" label="Số điện thoại" error={errors.phone} hint="Mã xác nhận sẽ gửi đến số này.">
                  <input
                    id="phone"
                    className={`auth-input ${errors.phone ? 'is-invalid' : ''}`}
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="Nhập số điện thoại"
                  />
                </Field>

                <Field id="email" label="Email" error={errors.email}>
                  <input
                    id="email"
                    className={`auth-input ${errors.email ? 'is-invalid' : ''}`}
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    autoComplete="email"
                    autoCapitalize="none"
                    placeholder="Nhập email"
                  />
                </Field>
              </>
            )}

            <div className="auth-row">
              <Field id="password" label="Mật khẩu" error={errors.password}>
                <PasswordInput
                  id="password"
                  value={form.password}
                  onChange={(e) => update('password', e.target.value)}
                  invalid={Boolean(errors.password)}
                  show={showPassword}
                  onToggle={() => setShowPassword((v) => !v)}
                  placeholder="Ít nhất 6 ký tự"
                  autoComplete="new-password"
                />
              </Field>
              <Field id="confirm" label="Nhập lại mật khẩu" error={errors.confirm}>
                <PasswordInput
                  id="confirm"
                  value={form.confirm}
                  onChange={(e) => update('confirm', e.target.value)}
                  invalid={Boolean(errors.confirm)}
                  show={showPassword}
                  onToggle={() => setShowPassword((v) => !v)}
                  placeholder="Nhập lại mật khẩu"
                  autoComplete="new-password"
                />
              </Field>
            </div>

            <div className="auth-field">
              <label className="auth-check">
                <input type="checkbox" checked={form.agree} onChange={(e) => update('agree', e.target.checked)} />
                <span>Tôi đồng ý với điều khoản sử dụng và chính sách bảo mật của Mekivo Academy.</span>
              </label>
              {errors.agree && (
                <span className="auth-error" role="alert">
                  {errors.agree}
                </span>
              )}
            </div>

            <button className="auth-submit" type="submit">
              Tiếp tục
            </button>
          </form>
        )}

        {/* ===== BƯỚC 2 ===== */}
        {step === 2 && (
          <form onSubmit={submitSecondStep} noValidate>
            {isStudent ? (
              <>
                <h2 className="auth-step-title">Liên kết với phụ huynh</h2>
                <p className="auth-step-text">
                  Nhập thông tin phụ huynh để liên kết. Chúng tôi sẽ gửi lời mời xác nhận đến số điện thoại này.
                </p>

                <Field id="parentName" label="Họ tên phụ huynh" error={errors.parentName}>
                  <input
                    id="parentName"
                    className={`auth-input ${errors.parentName ? 'is-invalid' : ''}`}
                    value={parent.name}
                    onChange={(e) => {
                      setParent((p) => ({ ...p, name: e.target.value }))
                      setErrors((p) => ({ ...p, parentName: undefined }))
                    }}
                    placeholder="Nhập họ tên phụ huynh"
                  />
                </Field>

                <Field id="parentPhone" label="Số điện thoại phụ huynh" error={errors.parentPhone}>
                  <input
                    id="parentPhone"
                    className={`auth-input ${errors.parentPhone ? 'is-invalid' : ''}`}
                    value={parent.phone}
                    onChange={(e) => {
                      setParent((p) => ({ ...p, phone: e.target.value }))
                      setErrors((p) => ({ ...p, parentPhone: undefined }))
                    }}
                    inputMode="tel"
                    placeholder="Nhập số điện thoại phụ huynh"
                  />
                </Field>
              </>
            ) : (
              <>
                <h2 className="auth-step-title">Xác minh số điện thoại</h2>
                <p className="auth-step-text">
                  Nhập mã 6 chữ số đã gửi đến <strong>{form.phone}</strong>. (Bản demo: nhập bất kỳ 6 số.)
                </p>

                <Field id="otp" label="Mã xác nhận" error={errors.otp}>
                  <input
                    id="otp"
                    className={`auth-input auth-otp ${errors.otp ? 'is-invalid' : ''}`}
                    value={otp}
                    onChange={(e) => {
                      setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
                      setErrors({})
                    }}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="000000"
                  />
                </Field>

                <button type="button" className="auth-link-button" onClick={() => setNotice('Đã gửi lại mã xác nhận.')}>
                  Gửi lại mã
                </button>
                {notice && <span className="auth-hint"> {notice}</span>}
              </>
            )}

            <div className="auth-actions">
              <button type="button" className="auth-secondary" onClick={() => goTo(1)}>
                Quay lại
              </button>
              <button className="auth-submit" type="submit">
                {isStudent ? 'Gửi lời mời' : 'Xác minh'}
              </button>
            </div>
          </form>
        )}

        {/* ===== BƯỚC 3: HOÀN TẤT ===== */}
        {step === 3 && (
          <div className="auth-done">
            <div className="auth-done-icon" aria-hidden="true">
              ✓
            </div>
            <h2 className="auth-step-title">Đăng ký thành công</h2>

            {isStudent && (
              <p className="auth-step-text">
                Tài khoản <strong>{form.username}</strong> đã được tạo. Chúng tôi đã gửi lời mời đến phụ huynh{' '}
                <strong>{parent.name}</strong> ({parent.phone}). Khi phụ huynh xác nhận, bạn có thể tham gia lớp học
                và đăng ký khóa học.
              </p>
            )}
            {role === 'parent' && (
              <p className="auth-step-text">
                Tài khoản phụ huynh của <strong>{form.fullName}</strong> đã sẵn sàng. Bạn có thể đăng nhập bằng số
                điện thoại hoặc email, rồi thêm tài khoản cho con.
              </p>
            )}
            {role === 'teacher' && (
              <p className="auth-step-text">
                Tài khoản giáo viên đang chờ quản trị viên duyệt. Sau khi được duyệt, bạn có thể tạo lớp và cấp tài
                khoản cho học sinh.
              </p>
            )}

            <Link className="auth-submit auth-submit-link" href="/dang-nhap">
              Đến trang đăng nhập
            </Link>
          </div>
        )}

        {step < 3 && (
          <p className="auth-switch">
            Đã có tài khoản? <Link href="/dang-nhap">Đăng nhập</Link>
          </p>
        )}
      </div>
    </div>
  )
}
