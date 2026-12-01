import { NavLink, Outlet } from 'react-router-dom'
import { useApp } from '../state/store'
import { useSwipeNav } from '../hooks/useSwipeNav'
import PlayerBar from './PlayerBar'
import ResumePosition from './ResumePosition'
import UserAvatar from './UserAvatar'
import { IconHome, IconSearch, IconRadio, IconHeart, IconHistory, IconSettings, IconList, IconLibrary, IconUser } from './icons'

export default function Layout() {
  const user = useApp((s) => s.user)
  const playlists = useApp((s) => s.playlists)
  useSwipeNav()

  const nav = [
    { to: '/', label: 'Главная', icon: IconHome, end: true },
    { to: '/search', label: 'Поиск', icon: IconSearch },
    { to: '/radio', label: 'Моя волна', icon: IconRadio, center: true },
    { to: '/likes', label: 'Библиотека', icon: IconLibrary },
    { to: '/settings', label: 'Профиль', icon: IconUser },
  ]

  return (
    <div className="app">
      <div className="body">
        <aside className="sidebar">
          <div className="sidebar-logo">
            <span className="logo-dot" />
            Muse
          </div>
          <nav className="nav" aria-label="Основная навигация">
            {nav.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
                <Icon size={20} />
                <span>{label}</span>
              </NavLink>
            ))}
            <NavLink to="/history" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
              <IconHistory size={20} />
              <span>История</span>
            </NavLink>
          </nav>
          <div className="sidebar-section">
            <div className="sidebar-section-title">
              <IconList size={16} /> Мои плейлисты
            </div>
            <div className="playlist-list">
              {Array.isArray(playlists) && playlists.slice(0, 30).map((pl) => (
                <NavLink key={pl.kind} to={`/playlist/${pl.kind}`} className="pl-link">
                  {pl.title || 'Без названия'}
                </NavLink>
              ))}
              {(!Array.isArray(playlists) || playlists.length === 0) && <span className="muted small">Пока пусто</span>}
            </div>
          </div>
          <div className="sidebar-bottom">
            <NavLink to="/settings" className="nav-link">
              <IconSettings size={20} />
              <span>Настройки</span>
            </NavLink>
            {user && (
              <div className="user-chip" title={String(user.login ?? user.uid ?? '')}>
                <UserAvatar user={user} />
                <span>{user.displayName ?? user.login ?? 'Аккаунт'}</span>
              </div>
            )}
          </div>
        </aside>
        <main className="content">
          <Outlet />
        </main>
      </div>
      <PlayerBar />
      <nav className="mobile-nav" aria-label="Мобильная навигация">
        {nav.map(({ to, label, icon: Icon, end, center }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '') + (center ? ' center' : '')}>
            <Icon size={center ? 24 : 20} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <ResumePosition />
    </div>
  )
}