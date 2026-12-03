import { createContext, useContext, useMemo, useState } from 'react'
import { initialApplications, internships } from '../data/demo'
import { readStorage, writeStorage } from '../utils/storage'

const AppContext = createContext(null)
export function AppProvider({ children }) {
  const [user, setUser] = useState(() => readStorage('nexora-user', null))
  const [applications, setApplications] = useState(() => readStorage('nexora-applications', initialApplications))
  const [saved, setSaved] = useState(() => readStorage('nexora-saved', []))
  const [skills, setSkills] = useState(() => readStorage('nexora-skills', null))
  const [dark, setDark] = useState(() => readStorage('nexora-dark', true))
  const [activities, setActivities] = useState(() => readStorage('nexora-activities', ['Profile created', 'Explored internship opportunities']))

  const persist = (key, value, setter) => { writeStorage(key, value); setter(value) }
  const login = (details) => {
    const next = { name: details.name || details.email.split('@')[0], email: details.email }
    persist('nexora-user', next, setUser)
  }
  const logout = () => { localStorage.removeItem('nexora-user'); setUser(null) }
  const addActivity = (label) => {
    const next = [label, ...activities].slice(0, 8)
    persist('nexora-activities', next, setActivities)
  }
  const toggleSaved = (id) => {
    const next = saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id]
    persist('nexora-saved', next, setSaved)
    addActivity(saved.includes(id) ? 'Removed a saved opportunity' : 'Saved an internship opportunity')
  }
  const saveApplication = (application) => {
    const exists = applications.some((item) => item.id === application.id)
    const next = exists
      ? applications.map((item) => item.id === application.id ? application : item)
      : [{ ...application, id: Date.now() }, ...applications]
    persist('nexora-applications', next, setApplications)
    addActivity(exists ? 'Updated an application' : `Added ${application.company} to your tracker`)
  }
  const deleteApplication = (id) => {
    persist('nexora-applications', applications.filter((item) => item.id !== id), setApplications)
    addActivity('Removed an application')
  }
  const updateUser = (details) => {
    const next = { ...user, ...details }
    persist('nexora-user', next, setUser)
    addActivity('Updated your profile')
  }
  const updateSkills = (next) => persist('nexora-skills', next, setSkills)
  const toggleTheme = () => persist('nexora-dark', !dark, setDark)
  const value = useMemo(() => ({
    user, login, logout, applications, saveApplication, deleteApplication, saved, toggleSaved,
    internships, skills, updateSkills, dark, toggleTheme, activities, addActivity, updateUser,
  }), [user, applications, saved, skills, dark, activities])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
export const useApp = () => useContext(AppContext)
