/*
 * Bộ icon STEM EDU – cùng phong cách với robot mascot:
 * viền xanh navy dày, bo tròn, nền màu tươi, có "mắt cười" nhỏ và ăng-ten chấm tròn.
 */

import type { ComponentType, ReactNode } from 'react'

const NAVY = '#1B3FA0'

export type IconProps = { size?: number }
export type IconComponent = ComponentType<IconProps>

function Face({
  x = 0,
  y = 0,
  s = 1,
  color = '#fff',
}: {
  x?: number
  y?: number
  s?: number
  color?: string
}) {
  // mắt cười + miệng nhỏ, dùng chung cho nhiều icon
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round">
      <path d="M-6 0q2.5-4 5 0M1 0q2.5-4 5 0" />
      <path d="M-3 4q3 3.5 6 0" />
    </g>
  )
}

function Base({
  size = 28,
  children,
  label,
}: {
  size?: number
  children: ReactNode
  label?: string
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {children}
    </svg>
  )
}

/* Robot mascot thu nhỏ – dùng làm avatar, thương hiệu nhỏ, trạng thái trống */
export function RobotHead({
  size = 40,
  wink = false,
  color = '#fff',
}: IconProps & { wink?: boolean; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" strokeLinejoin="round" strokeLinecap="round">
      <circle cx="32" cy="7" r="4.5" fill="#FFC22E" />
      <rect x="30" y="10" width="4" height="9" rx="2" fill={NAVY} />
      <rect x="3" y="30" width="9" height="16" rx="4.5" fill="#2F8CF5" />
      <rect x="52" y="30" width="9" height="16" rx="4.5" fill="#2F8CF5" />
      <rect x="9" y="17" width="46" height="42" rx="18" fill={color} stroke={NAVY} strokeWidth="3" />
      <rect x="15" y="25" width="34" height="26" rx="12" fill="#14275F" />
      {wink ? (
        <>
          <path d="M20 38l6-3M20 38l6 3" fill="none" stroke="#5CD0FF" strokeWidth="3" />
          <path d="M36 37q3-5 6 0" fill="none" stroke="#5CD0FF" strokeWidth="3" />
        </>
      ) : (
        <path d="M22 37q3-5 6 0M36 37q3-5 6 0" fill="none" stroke="#5CD0FF" strokeWidth="3" />
      )}
      <path d="M26 43q6 6 12 0" fill="none" stroke="#5CD0FF" strokeWidth="3" />
    </svg>
  )
}

/* Tổng quan: robot nhỏ */
export function IconDashboard({ size }: IconProps) {
  return (
    <Base size={size}>
      <circle cx="16" cy="4" r="2" fill="#FFC22E" />
      <path d="M16 6v3" stroke={NAVY} strokeWidth="2" />
      <rect x="4" y="9" width="24" height="19" rx="8" fill="#2F8CF5" stroke={NAVY} strokeWidth="2" />
      <rect x="8" y="13" width="16" height="11" rx="5" fill="#14275F" />
      <Face x={16} y={19} s={0.8} color="#5CD0FF" />
    </Base>
  )
}

/* Khóa học: quyển sách có ăng-ten */
export function IconCourses({ size }: IconProps) {
  return (
    <Base size={size}>
      <circle cx="16" cy="4" r="2" fill="#FFC22E" />
      <path d="M16 6v5" stroke={NAVY} strokeWidth="2" />
      <path d="M3 12q6-2 13 1 7-3 13-1v15q-6-2-13 1-7-3-13-1z" fill="#FFC22E" stroke={NAVY} strokeWidth="2" />
      <path d="M16 13v15" stroke={NAVY} strokeWidth="2" />
      <Face x={9.5} y={20} s={0.55} color={NAVY} />
      <Face x={22.5} y={20} s={0.55} color={NAVY} />
    </Base>
  )
}

/* Lộ trình: đường đi có ngôi sao */
export function IconPath({ size }: IconProps) {
  return (
    <Base size={size}>
      <path d="M5 27q0-7 8-7t8-6 4-8" fill="none" stroke={NAVY} strokeWidth="6" />
      <path d="M5 27q0-7 8-7t8-6 4-8" fill="none" stroke="#5BC236" strokeWidth="3" strokeDasharray="1 5" />
      <circle cx="5" cy="27" r="3" fill="#2F8CF5" stroke={NAVY} strokeWidth="2" />
      <path d="M25 3l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z" fill="#FFC22E" stroke={NAVY} strokeWidth="1.6" />
    </Base>
  )
}

/* Bài tập: cây bút chì mặt cười */
export function IconAssignments({ size }: IconProps) {
  return (
    <Base size={size}>
      <path d="M6 26l2-7 14-14 5 5-14 14z" fill="#FF7A00" stroke={NAVY} strokeWidth="2" />
      <path d="M20 7l5 5" stroke={NAVY} strokeWidth="2" />
      <path d="M6 26l2-7 5 5z" fill="#FFE3B0" stroke={NAVY} strokeWidth="2" />
      <Face x={16} y={16} s={0.5} color="#fff" />
    </Base>
  )
}

/* Lịch học: lịch có hai ăng-ten tròn */
export function IconSchedule({ size }: IconProps) {
  return (
    <Base size={size}>
      <circle cx="10" cy="4" r="2" fill="#FFC22E" />
      <circle cx="22" cy="4" r="2" fill="#FFC22E" />
      <path d="M10 6v4M22 6v4" stroke={NAVY} strokeWidth="2" />
      <rect x="4" y="9" width="24" height="19" rx="6" fill="#fff" stroke={NAVY} strokeWidth="2" />
      <path d="M4 15h24" stroke={NAVY} strokeWidth="2" />
      <rect x="4" y="9" width="24" height="6" rx="3" fill="#9B30D0" stroke={NAVY} strokeWidth="2" />
      <Face x={16} y={22} s={0.65} color={NAVY} />
    </Base>
  )
}

/* Danh mục: la bàn / compa (giống icon Toán trong logo) */
export function IconCatalog({ size }: IconProps) {
  return (
    <Base size={size}>
      <circle cx="16" cy="16" r="12.5" fill="#9B30D0" stroke={NAVY} strokeWidth="2" />
      <path d="M16 6l-5 18M16 6l5 18M12.5 18h7" fill="none" stroke="#fff" strokeWidth="2.2" />
      <circle cx="16" cy="6" r="2" fill="#FFC22E" stroke={NAVY} strokeWidth="1.4" />
    </Base>
  )
}

/* 4 icon ngành STEM – bám theo 4 vòng tròn trong logo */
function Bubble({
  size,
  fill,
  children,
}: {
  size?: number
  fill: string
  children: ReactNode
}) {
  return (
    <Base size={size}>
      <circle cx="16" cy="16" r="13.5" fill={fill} stroke="#fff" strokeWidth="2.5" />
      <circle cx="16" cy="16" r="14.5" fill="none" stroke={NAVY} strokeWidth="1.2" opacity=".35" />
      {children}
    </Base>
  )
}

export function IconScience({ size }: IconProps) {
  return (
    <Bubble size={size} fill="#2F8CF5">
      <g fill="none" stroke="#fff" strokeWidth="1.8">
        <ellipse cx="16" cy="16" rx="9" ry="3.8" />
        <ellipse cx="16" cy="16" rx="9" ry="3.8" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="9" ry="3.8" transform="rotate(120 16 16)" />
      </g>
      <circle cx="16" cy="16" r="2.4" fill="#fff" />
    </Bubble>
  )
}

export function IconAI({ size }: IconProps) {
  return (
    <Bubble size={size} fill="#5BC236">
      <rect x="9" y="9" width="14" height="14" rx="4" fill="none" stroke="#fff" strokeWidth="1.8" />
      <path d="M12 6v3M16 6v3M20 6v3M12 23v3M16 23v3M20 23v3M6 12h3M6 16h3M6 20h3M23 12h3M23 16h3M23 20h3" stroke="#fff" strokeWidth="1.5" />
      <text x="16" y="19.4" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#fff" fontFamily="Nunito, Arial">AI</text>
    </Bubble>
  )
}

export function IconEngineering({ size }: IconProps) {
  return (
    <Bubble size={size} fill="#FF9A1F">
      <g fill="#fff">
        <circle cx="13" cy="14" r="5" />
        <circle cx="21" cy="21" r="3.4" />
      </g>
      <g fill="none" stroke="#fff" strokeWidth="2.2">
        <path d="M13 7.5v2M13 18.5v2M6.5 14h2M17.5 14h2M8.4 9.4l1.4 1.4M16.2 17.2l1.4 1.4M17.6 9.4l-1.4 1.4M8.4 18.6l1.4-1.4" />
        <path d="M21 16.6v1.2M21 24.2v1.2M16.6 21h1.2M24.2 21h1.2" />
      </g>
      <circle cx="13" cy="14" r="2" fill="#FF9A1F" />
      <circle cx="21" cy="21" r="1.2" fill="#FF9A1F" />
    </Bubble>
  )
}

export function IconMath({ size }: IconProps) {
  return (
    <Bubble size={size} fill="#9B30D0">
      <circle cx="16" cy="8.5" r="1.8" fill="#fff" />
      <path d="M16 10L9.5 25M16 10l6.5 15M11.5 20.5h9" fill="none" stroke="#fff" strokeWidth="2" />
    </Bubble>
  )
}

export const stemIcons: Record<'science' | 'ai' | 'engineering' | 'math', IconComponent> = {
  science: IconScience,
  ai: IconAI,
  engineering: IconEngineering,
  math: IconMath,
}
