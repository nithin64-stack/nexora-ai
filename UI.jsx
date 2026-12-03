import { motion } from 'framer-motion'
import { ArrowUpRight, Bookmark, MapPin, X } from 'lucide-react'

export function Button({ children, variant = 'primary', className = '', ...props }) {
  return <button className={`button button-${variant} ${className}`} {...props}>{children}</button>
}

export function PageTitle({ eyebrow, title, description, action }) {
  return <div className="page-title"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{description && <p>{description}</p>}</div>{action}</div>
}

export function StatCard({ icon: Icon, label, value, change, tone = 'purple' }) {
  return <motion.div className="glass stat-card" whileHover={{ y: -3 }}>
    <div className={`stat-icon ${tone}`}>{Icon && <Icon size={18} />}</div>
    <span className="stat-label">{label}</span><strong>{value}</strong><span className="stat-change">{change}</span>
  </motion.div>
}

export function Modal({ title, onClose, children }) {
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <motion.div className="modal glass" initial={{ opacity: 0, y: 12, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
      <div className="modal-head"><h2>{title}</h2><button className="icon-button" aria-label="Close dialog" onClick={onClose}><X size={18} /></button></div>{children}
    </motion.div>
  </div>
}

export function OpportunityCard({ job, saved, onSave, onOpen }) {
  return <motion.article className="glass opportunity-card" whileHover={{ y: -4 }}>
    <div className="job-head"><div className="company-mark" style={{ '--mark': job.color }}>{job.logo}</div><div className="job-copy"><h3>{job.role}</h3><span>{job.company} <i>·</i> {job.posted}</span></div>
      <button className={`icon-button ${saved ? 'is-saved' : ''}`} aria-label={saved ? 'Remove bookmark' : 'Save internship'} onClick={() => onSave(job.id)}><Bookmark size={18} fill={saved ? 'currentColor' : 'none'} /></button>
    </div>
    <p className="job-description">{job.description}</p>
    <div className="job-meta"><span><MapPin size={14} />{job.location}</span><span>{job.type}</span><span>{job.stipend}</span></div>
    <div className="tag-row">{job.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
    <button className="text-link job-action" onClick={() => onOpen(job)}>View details <ArrowUpRight size={15} /></button>
  </motion.article>
}
