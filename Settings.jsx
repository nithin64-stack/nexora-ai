import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Check, Moon, Palette, Save, Sun, UserRound } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Button, PageTitle } from '../components/UI'

export default function Settings() {
  const { user, updateUser, dark, toggleTheme } = useApp()
  const photoInput = useRef(null)
  const [savedNotice, setSavedNotice] = useState(false)
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { name: user?.name || 'Alex Morgan', email: user?.email || 'alex@example.com', education: user?.education || '', location: user?.location || '', headline: user?.headline || '' } })
  const submit = (values) => {
    try { updateUser(values); setError(''); setSavedNotice(true); window.setTimeout(() => setSavedNotice(false), 2500) } catch (caught) { setError(caught.message) }
  }
  const uploadPhoto = (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) { setError('Choose an image file to update your profile photo.'); return }
    if (file.size > 1024 * 1024) { setError('Choose an image smaller than 1 MB so it can be stored in this browser.'); return }
    const reader = new FileReader()
    reader.onload = () => {
      try { updateUser({ avatar: reader.result }); setError(''); setSavedNotice(true); window.setTimeout(() => setSavedNotice(false), 2500) } catch (caught) { setError(caught.message) }
    }
    reader.onerror = () => setError('We could not read this image. Please try another file.')
    reader.readAsDataURL(file)
  }
  const removePhoto = () => {
    try { updateUser({ avatar: '' }); setError(''); setSavedNotice(true); window.setTimeout(() => setSavedNotice(false), 2500) } catch (caught) { setError(caught.message) }
  }
  return <div className="settings-page"><PageTitle eyebrow="MAKE THIS SPACE YOURS" title="Your settings." description="The details that help your workspace feel like you." />
    <form className="settings-layout" onSubmit={handleSubmit(submit)} noValidate>
      <div className="settings-main">
        <section className="glass settings-panel"><div className="settings-panel-heading"><span className="settings-icon"><UserRound size={18} /></span><span><b>Your profile</b><small>The basics, for your own reference</small></span></div>
          <div className="profile-photo-row"><div className="profile-photo">{user?.avatar ? <img src={user.avatar} alt="Your profile" /> : (user?.name?.[0]?.toUpperCase() || 'A')}</div><div className="photo-actions"><b>Your profile photo</b><p>Stored in this browser only. Image files up to 1 MB.</p><input ref={photoInput} type="file" accept="image/*" className="file-input" aria-label="Choose profile photo" onChange={uploadPhoto} /><button type="button" className="text-link" onClick={() => photoInput.current?.click()}>{user?.avatar ? 'Change photo' : 'Upload photo'}</button>{user?.avatar && <button type="button" className="text-link remove-photo" onClick={removePhoto}>Remove</button>}</div></div>
          <div className="settings-form-grid"><label>Full name<input {...register('name', { required: 'Name is required.' })} />{errors.name && <small className="field-error">{errors.name.message}</small>}</label><label>Email address<input type="email" {...register('email', { required: 'Email is required.', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address.' } })} />{errors.email && <small className="field-error">{errors.email.message}</small>}</label><label>Education<input placeholder="e.g. B.S. Computer Science" {...register('education')} /></label><label>Location<input placeholder="e.g. Austin, TX" {...register('location')} /></label><label className="settings-full">A little about you<input placeholder="e.g. Curious builder exploring frontend engineering" {...register('headline')} /></label></div>
        </section>
        <section className="glass settings-panel theme-panel"><div className="settings-panel-heading"><span className="settings-icon"><Palette size={18} /></span><span><b>Appearance</b><small>A calmer workspace, your way</small></span></div><div className="theme-control"><div><b>Dark workspace</b><p>Switch between the dark and light interface.</p></div><button type="button" role="switch" aria-checked={dark} className={`theme-switch ${dark ? 'switch-on' : ''}`} onClick={toggleTheme}><span>{dark ? <Moon size={13} /> : <Sun size={13} />}</span></button></div></section>
        {error && <p className="form-error">{error}</p>}
        <div className="settings-save-row"><span>{savedNotice && <span className="saved-toast"><Check size={15} /> Changes saved to this browser</span>}</span><Button type="submit"><Save size={15} /> Save changes</Button></div>
      </div>
      <aside className="glass settings-aside"><span className="eyebrow">A NOTE ON YOUR DATA</span><h3>This space is yours.</h3><p>Your profile and demo activity live in your browser’s local storage. This portfolio demo doesn’t send your personal information to a server.</p><div className="settings-data-tag"><Check size={14} /> Stored locally</div><div className="settings-data-tag"><Check size={14} /> Demo authentication</div><div className="settings-data-tag"><Check size={14} /> No external AI connected</div></aside>
    </form>
  </div>
}
