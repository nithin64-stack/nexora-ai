import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Activity, Bell, Bookmark, BriefcaseBusiness, ChevronDown, Command, FileUser, GraduationCap, LayoutDashboard, LogOut, Menu, MessageCircle, Search, Settings2, Sparkles, X } from 'lucide-react'
import { useApp } from '../context/AppContext'

const links = [
  { to: '/app', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/app/internships', label: 'Explore jobs', icon: Search },
  { to: '/app/tracker', label: 'Applications', icon: BriefcaseBusiness, badge: 'tracker' },
  { to: '/app/resume', label: 'Resume analyzer', icon: FileUser },
  { to: '/app/assistant', label: 'Career assistant', icon: MessageCircle },
  { to: '/app/skills', label: 'My skills', icon: GraduationCap },
]
export function AppLayout() {
  const { user, logout, applications } = useApp()
  const [open, setOpen] = useState(false)
  const [profileMenu, setProfileMenu] = useState(false)
  const [mobileSearch, setMobileSearch] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const searchRef = useRef(null)
  useEffect(() => {
    const handleShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
      }
      if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        event.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])
  const title = links.find((item) => item.to === location.pathname)?.label || (location.pathname.startsWith('/app/internships/') ? 'Opportunity details' : 'Settings')
  return <div className="app-shell">
    {open && <button className="sidebar-scrim" aria-label="Close navigation" onClick={() => setOpen(false)} />}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <NavLink to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark"><Command size={19} /></span><span>NEXORA<span className="brand-ai"> AI</span></span></NavLink>
      <div className="workspace-label">WORKSPACE</div>
      <div className="workspace-pill"><span className="workspace-avatar">{user?.avatar ? <img src={user.avatar} alt="" /> : (user?.name?.[0]?.toUpperCase() || 'A')}</span><span><b>My workspace</b><small>Free plan</small></span></div>
      <nav className="side-nav" aria-label="Main navigation">
        <span className="nav-caption">MENU</span>
        {links.map(({ to, label, icon: Icon, end, badge }) => <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Icon size={17} /><span>{label}</span>{badge && applications.length > 0 && <span className="nav-count">{applications.length}</span>}
        </NavLink>)}
        <span className="nav-caption nav-caption-spaced">ACCOUNT</span>
        <NavLink to="/app/settings" onClick={() => setOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><Settings2 size={17} /><span>Settings</span></NavLink>
      </nav>
      <div className="sidebar-bottom">
        <div className="upgrade-card"><span className="upgrade-icon"><Sparkles size={16} /></span><b>Your next move starts here.</b><p>Build momentum, one smart step at a time.</p><NavLink to="/app/skills">Explore your skills <span>↗</span></NavLink></div>
        <div className="user-profile">
          <div className="avatar">{user?.avatar ? <img src={user.avatar} alt="" /> : (user?.name?.[0]?.toUpperCase() || 'A')}</div><div className="user-meta"><b>{user?.name || 'Alex Morgan'}</b><span>{user?.email || 'alex@example.com'}</span></div>
          <div className="profile-menu-wrap"><button className="icon-button profile-trigger" aria-label="Account options" onClick={() => setProfileMenu(!profileMenu)}><ChevronDown size={16} /></button>
            {profileMenu && <div className="profile-popover"><button onClick={() => { navigate('/app/settings'); setProfileMenu(false) }}><Settings2 size={15} /> Settings</button><button onClick={() => { logout(); navigate('/') }}><LogOut size={15} /> Sign out</button></div>}
          </div>
        </div>
      </div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="topbar-title"><button className="mobile-menu icon-button" aria-label="Open navigation" onClick={() => setOpen(true)}><Menu size={20} /></button><span>Workspace</span><i>/</i><b>{title}</b></div>
        <div className="topbar-actions"><div className={`top-search ${mobileSearch ? 'mobile-search-open' : ''}`}><button type="button" className="search-trigger" aria-label="Open opportunity search" onClick={() => { if (window.matchMedia('(max-width: 700px)').matches) { setMobileSearch(true); window.setTimeout(() => searchRef.current?.focus(), 0) } else searchRef.current?.focus() }}><Search size={15} /></button><input ref={searchRef} placeholder="Search anything..." aria-label="Search opportunities" onKeyDown={(e) => { if (e.key === 'Escape') { setMobileSearch(false); e.currentTarget.blur() } if (e.key === 'Enter' && e.currentTarget.value.trim()) { navigate(`/app/internships?q=${encodeURIComponent(e.currentTarget.value.trim())}`); setMobileSearch(false) } }} /><kbd>Ctrl K</kbd>{mobileSearch && <button type="button" className="search-close" aria-label="Close search" onClick={() => { setMobileSearch(false); searchRef.current?.blur() }}><X size={15} /></button>}</div><Link to="/app/tracker" className="icon-button notification-button" aria-label="View application updates"><Bell size={18} /><i /></Link><span className="topbar-avatar">{user?.avatar ? <img src={user.avatar} alt="" /> : (user?.name?.[0]?.toUpperCase() || 'A')}</span></div></header>
      <div className="page-content"><Outlet /></div>
      <div className="app-footer"><span><Activity size={13} /> NEXORA AI <i>·</i> Your Intelligent Career Companion</span><span>Demo workspace <i>·</i> All data stays in this browser</span></div>
    </main>
  </div>
}
