import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { BriefcaseBusiness, CalendarDays, Check, ChevronDown, CirclePlus, Edit3, MoreHorizontal, Search, Trash2 } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Button, Modal, PageTitle } from '../components/UI'

const statuses = ['Applied', 'Under Review', 'Interview', 'Selected', 'Rejected']
const statusClass = (status) => status.toLowerCase().replaceAll(' ', '-')
export default function Tracker() {
  const { applications, saveApplication, deleteApplication } = useApp()
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All statuses')
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [formError, setFormError] = useState('')
  const { register, handleSubmit, reset, formState: { errors } } = useForm()
  const filtered = useMemo(() => applications.filter((app) =>
    `${app.company} ${app.role}`.toLowerCase().includes(query.toLowerCase()) &&
    (statusFilter === 'All statuses' || statusFilter === app.status)), [applications, query, statusFilter])
  const openForm = (app = null) => {
    setEditing(app)
    setFormError('')
    reset(app || { company: '', role: '', status: 'Applied', date: new Date().toISOString().slice(0, 10), note: '' })
    setModal(true)
  }
  const submit = (values) => {
    try { saveApplication({ ...values, id: editing?.id }); setModal(false) } catch (error) { setFormError(error.message) }
  }
  const changeStatus = (app, status) => saveApplication({ ...app, status })
  const dragStart = (event, appId) => event.dataTransfer.setData('applicationId', String(appId))
  const dropCard = (event, status) => {
    event.preventDefault()
    const app = applications.find((item) => item.id === Number(event.dataTransfer.getData('applicationId')))
    if (app && app.status !== status) changeStatus(app, status)
  }
  return <div className="tracker-page"><PageTitle eyebrow="KEEP YOUR NEXT STEPS CLOSE" title="Application tracker." description="A clear view of where every opportunity stands." action={<Button onClick={() => openForm()}><CirclePlus size={16} /> Add application</Button>} />
    <div className="tracker-toolbar"><label className="finder-search"><Search size={16} /><input placeholder="Search company or role..." value={query} onChange={(e) => setQuery(e.target.value)} /></label><select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filter by status"><option>All statuses</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select><span className="tracker-total"><BriefcaseBusiness size={15} /> {filtered.length} applications</span></div>
    <div className="kanban-board">{statuses.map((status) => {
      const cards = filtered.filter((app) => app.status === status)
      return <section className="kanban-column" key={status} onDragOver={(e) => e.preventDefault()} onDrop={(e) => dropCard(e, status)}>
        <div className="kanban-head"><span className={`kanban-indicator ${statusClass(status)}`} /><b>{status}</b><span className="kanban-count">{cards.length}</span><button className="icon-button kanban-add" aria-label={`Add ${status} application`} onClick={() => { openForm(); reset({ company: '', role: '', status, date: new Date().toISOString().slice(0, 10), note: '' }) }}><CirclePlus size={16} /></button></div>
        <div className="kanban-cards">{cards.map((app) => <article className="glass application-card" key={app.id} draggable onDragStart={(e) => dragStart(e, app.id)}>
          <div className="application-card-head"><span className="company-avatar">{app.company[0]?.toUpperCase()}</span><button className="icon-button" aria-label="Application options" onClick={() => openForm(app)}><MoreHorizontal size={17} /></button></div>
          <h3>{app.role}</h3><span className="application-company">{app.company}</span>
          <div className="application-date"><CalendarDays size={13} /> {app.date || 'Date not set'}</div>
          {app.note && <p className="application-note">{app.note}</p>}
          <div className="application-card-footer"><label className={`status-select status-${statusClass(app.status)}`}><select value={app.status} onChange={(e) => changeStatus(app, e.target.value)} aria-label={`Change ${app.company} application status`}>{statuses.map((value) => <option key={value}>{value}</option>)}</select><ChevronDown size={12} /></label><div className="application-tools"><button aria-label={`Edit ${app.company} application`} onClick={() => openForm(app)}><Edit3 size={14} /></button><button aria-label={`Delete ${app.company} application`} onClick={() => deleteApplication(app.id)}><Trash2 size={14} /></button></div></div>
        </article>)}
          {cards.length === 0 && <div className="kanban-empty">{filtered.length ? 'Drop an application here' : 'No applications yet'}</div>}
        </div>
      </section>
    })}</div>
    {applications.length === 0 && <div className="glass empty-state tracker-empty"><span className="empty-icon"><BriefcaseBusiness size={21} /></span><h3>Your next opportunity belongs here</h3><p>Add an application to start keeping track of your career journey.</p><Button onClick={() => openForm()}><CirclePlus size={16} /> Add your first application</Button></div>}
    {modal && <Modal title={editing ? 'Edit application' : 'Add an application'} onClose={() => setModal(false)}><form className="modal-form" onSubmit={handleSubmit(submit)} noValidate>
      <label>Company name<input placeholder="e.g. Acme Studio" {...register('company', { required: 'Company name is required.' })} />{errors.company && <small className="field-error">{errors.company.message}</small>}</label>
      <label>Role title<input placeholder="e.g. Product Design Intern" {...register('role', { required: 'Role title is required.' })} />{errors.role && <small className="field-error">{errors.role.message}</small>}</label>
      <div className="form-grid-two"><label>Status<select {...register('status', { required: true })}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label><label>Applied on<input type="date" {...register('date')} /></label></div>
      <label>Notes <span className="optional-label">Optional</span><textarea rows="3" placeholder="A detail you want to remember..." {...register('note')} /></label>
      {formError && <p className="form-error">{formError}</p>}
      <div className="modal-actions"><Button type="button" variant="glass" onClick={() => setModal(false)}>Cancel</Button><Button type="submit">{editing ? 'Save changes' : 'Add application'} <Check size={15} /></Button></div>
    </form></Modal>}
  </div>
}
