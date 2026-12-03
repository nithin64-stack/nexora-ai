import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Command, Eye, EyeOff, LockKeyhole, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Auth({ mode = 'login' }) {
  const signup = mode === 'signup'
  const { login } = useApp()
  const navigate = useNavigate()
  const [visible, setVisible] = useState(false)
  const [formError, setFormError] = useState('')
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
  const submit = (values) => {
    try {
      login(values)
      navigate('/app')
    } catch (error) {
      setFormError(error.message)
    }
  }
  return <main className="auth-page">
    <div className="auth-decoration decor-top" /><div className="auth-decoration decor-bottom" />
    <Link to="/" className="auth-back"><ArrowLeft size={16} /> Back to home</Link>
    <div className="auth-wrap">
      <div className="auth-brand"><Link to="/" className="brand"><span className="brand-mark"><Command size={19} /></span><span>NEXORA<span className="brand-ai"> AI</span></span></Link></div>
      <section className="auth-card glass">
        <div className="auth-icon"><Sparkles size={20} /></div>
        <span className="eyebrow">{signup ? 'A NEW CHAPTER STARTS HERE' : 'WELCOME BACK'}</span>
        <h1>{signup ? 'Make your next move.' : 'Good to have you back.'}</h1>
        <p>{signup ? 'Create your free account and give your goals a home.' : 'Pick up where you left off. Your next step is waiting.'}</p>
        <div className="demo-auth-note"><LockKeyhole size={15} /><span><b>Demo authentication</b> — no real account is created. Your details stay in this browser.</span></div>
        <form className="auth-form" onSubmit={handleSubmit(submit)} noValidate>
          {signup && <label>Full name<input autoComplete="name" placeholder="Alex Morgan" {...register('name', { required: 'Please enter your name.' })} />{errors.name && <small className="field-error">{errors.name.message}</small>}</label>}
          <label>Email address<input type="email" autoComplete="email" placeholder="you@example.com" {...register('email', { required: 'Please enter your email.', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email address.' } })} />{errors.email && <small className="field-error">{errors.email.message}</small>}</label>
          <label>Password<div className="password-wrap"><input type={visible ? 'text' : 'password'} autoComplete={signup ? 'new-password' : 'current-password'} placeholder="At least 8 characters" {...register('password', { required: 'Please enter a password.', minLength: { value: 8, message: 'Use at least 8 characters.' } })} /><button type="button" className="password-toggle" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(!visible)}>{visible ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>{errors.password && <small className="field-error">{errors.password.message}</small>}</label>
          {signup && <label className="check-label"><input type="checkbox" required /> <span>I agree to the demo experience and understand data is stored locally.</span></label>}
          {formError && <p className="form-error">{formError}</p>}
          <button className="button button-primary auth-submit" disabled={isSubmitting}>{signup ? 'Create my account' : 'Continue to workspace'} <ArrowRight size={16} /></button>
        </form>
        <div className="auth-switch">{signup ? 'Already have a workspace?' : 'New to Nexora?'} <Link to={signup ? '/login' : '/signup'}>{signup ? 'Log in' : 'Create an account'}</Link></div>
        <div className="auth-reassure"><Check size={14} /> No API keys. No production auth. Just a portfolio demo.</div>
      </section>
      <div className="auth-foot">© 2025 NEXORA AI <span>·</span> YOUR INTELLIGENT CAREER COMPANION</div>
    </div>
  </main>
}
