// =====================================================
// DỮ LIỆU GIẢ LẬP - chỉ dùng khi chưa có database.
// Khi có Supabase: thay các mảng bên dưới bằng truy vấn
// bảng profiles và dùng Supabase Auth (mật khẩu KHÔNG
// được lưu dạng chữ thường như ở đây).
// =====================================================

export type Role = 'student' | 'parent' | 'teacher'

export type AccountRecord = {
  id: string
  role: Role
  fullName: string
  password: string
  username?: string
  phone?: string
  email?: string
}

export type SessionUser = Omit<AccountRecord, 'password'>

export type LoginResult =
  | { ok: true; user: SessionUser }
  | { ok: false; field: 'identifier' | 'password'; message: string }

export type IdentifierType = 'username' | 'phone' | 'email'

const SESSION_KEY = 'mekivo_session'

// Bảng học sinh: đăng nhập bằng tên tài khoản
const students: AccountRecord[] = [
  {
    id: 'stu-demo-001',
    username: 'Hoangvv',
    password: '123456',
    fullName: 'Hoàng',
    role: 'student',
  },
]

// Bảng phụ huynh và giáo viên: đăng nhập bằng SĐT hoặc email
const parents: AccountRecord[] = []
const teachers: AccountRecord[] = []

export const DEMO_ACCOUNT = { username: 'Hoangvv', password: '123456' }

/* ---------- Kiểm tra định dạng ---------- */

export const isEmail = (value: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

export const normalizePhone = (value: string): string => {
  const s = value.replace(/[\s.\-()]/g, '')
  return s.startsWith('+84') ? '0' + s.slice(3) : s
}

// Di động Việt Nam: 10 số, đầu 03, 05, 07, 08, 09
export const isPhone = (value: string): boolean => /^0[35789]\d{8}$/.test(normalizePhone(value))

export const detectIdentifierType = (value: string): IdentifierType | null => {
  const text = value.trim()
  if (!text) return null
  if (text.includes('@')) return 'email'
  if (/^[+\d][\d\s.\-()]*$/.test(text)) return 'phone'
  return 'username'
}

export const isUsernameTaken = (username: string): boolean => {
  const key = username.trim().toLowerCase()
  const staff = [...parents, ...teachers]
  return (
    students.some((u) => u.username?.toLowerCase() === key) ||
    staff.some((u) => u.username?.toLowerCase() === key)
  )
}

/* ---------- Đăng nhập ---------- */

function toSessionUser(account: AccountRecord): SessionUser {
  const { password: _password, ...rest } = account // eslint-disable-line @typescript-eslint/no-unused-vars
  return rest
}

const fail = (field: 'identifier' | 'password', message: string): LoginResult => ({ ok: false, field, message })
const success = (account: AccountRecord): LoginResult => ({ ok: true, user: toSessionUser(account) })

export async function login(identifier: string, password: string): Promise<LoginResult> {
  await new Promise((resolve) => setTimeout(resolve, 500)) // giả lập chờ máy chủ

  const id = identifier.trim()
  if (!id) return fail('identifier', 'Vui lòng nhập tên tài khoản, số điện thoại hoặc email.')
  if (!password) return fail('password', 'Vui lòng nhập mật khẩu.')

  const type = detectIdentifierType(id)
  const staff = [...parents, ...teachers]

  // 1. Email / SĐT: chỉ tìm ở bảng phụ huynh và giáo viên
  if (type === 'email' || type === 'phone') {
    const found = staff.find((u) =>
      type === 'email'
        ? u.email?.toLowerCase() === id.toLowerCase()
        : u.phone !== undefined && normalizePhone(u.phone) === normalizePhone(id)
    )
    if (!found) {
      return fail(
        'identifier',
        (type === 'email' ? 'Email' : 'Số điện thoại') +
          ' này chưa đăng ký cho phụ huynh hoặc giáo viên. Học sinh vui lòng đăng nhập bằng tên tài khoản.'
      )
    }
    if (found.password !== password) return fail('password', 'Mật khẩu không đúng. Vui lòng kiểm tra lại.')
    return success(found)
  }

  // 2. Tên tài khoản: học sinh trước, sai mật khẩu thì xét phụ huynh/giáo viên
  const key = id.toLowerCase()
  const student = students.find((u) => u.username?.toLowerCase() === key)
  if (student && student.password === password) return success(student)

  const staffUser = staff.find((u) => u.username?.toLowerCase() === key)
  if (staffUser && staffUser.password === password) return success(staffUser)

  if (student || staffUser) return fail('password', 'Mật khẩu không đúng. Vui lòng kiểm tra lại.')
  return fail('identifier', 'Tên tài khoản không tồn tại. Hãy kiểm tra lại chữ hoa, chữ thường hoặc đăng ký tài khoản mới.')
}

/* ---------- Phiên đăng nhập (tạm, lưu trình duyệt) ---------- */

export function saveSession(user: SessionUser): void {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  } catch {
    /* trình duyệt chặn lưu trữ: bỏ qua */
  }
}

export function getSession(): SessionUser | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? (JSON.parse(raw) as SessionUser) : null
  } catch {
    return null
  }
}

export function clearSession(): void {
  try {
    localStorage.removeItem(SESSION_KEY)
  } catch {
    /* bỏ qua */
  }
}
