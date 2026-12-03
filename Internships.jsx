import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, BriefcaseBusiness, Check, Clock3, ExternalLink, MapPin, Search, Sparkles, Bookmark } from 'lucide-react'
import { internships } from '../data/demo'
import { useApp } from '../context/AppContext'
import { Button, OpportunityCard, PageTitle } from '../components/UI'

export function InternshipFinder() {
  const { saved, toggleSaved } = useApp()
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [type, setType] = useState('All types')
  const [sort, setSort] = useState('Recommended')
  useEffect(() => { setQuery(searchParams.get('q') || '') }, [searchParams])
  const filtered = useMemo(() => internships.filter((job) => {
    const text = `${job.role} ${job.company} ${job.skills.join(' ')} ${job.location}`.toLowerCase()
    return text.includes(query.toLowerCase()) && (type === 'All types' || job.type === type)
  }).sort((a, b) => sort === 'Company A–Z' ? a.company.localeCompare(b.company) : a.id - b.id), [query, type, sort])
  const navigate = useNavigate()
  return <div className="internship-page"><PageTitle eyebrow="OPPORTUNITIES, WITH ROOM TO GROW" title="Find your next move." description="A few thoughtful places to start your search." action={<span className="demo-chip"><i /> DEMO LISTINGS</span>} />
    <div className="finder-toolbar"><label className="finder-search"><Search size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Role, company, or skill..." /><kbd>/</kbd></label><div className="finder-filters"><select value={type} onChange={(e) => setType(e.target.value)} aria-label="Filter by work type"><option>All types</option><option>Remote</option><option>Hybrid</option><option>Onsite</option></select><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort opportunities"><option>Recommended</option><option>Company A–Z</option></select></div></div>
    <div className="result-count">{filtered.length} opportunities <span>·</span> Demo listings for illustration only</div>
    {filtered.length ? <div className="opportunity-grid">{filtered.map((job) => <OpportunityCard key={job.id} job={job} saved={saved.includes(job.id)} onSave={toggleSaved} onOpen={(item) => navigate(`/app/internships/${item.id}`)} />)}</div> : <div className="glass empty-state"><span className="empty-icon"><Search size={21} /></span><h3>No opportunities found</h3><p>Try a different search, or clear your filters and take another look.</p><Button variant="glass" onClick={() => { setQuery(''); setType('All types') }}>Clear filters</Button></div>}
  </div>
}

export function InternshipDetail() {
  const { id } = useParams()
  const job = internships.find((item) => item.id === Number(id))
  const { saved, toggleSaved, saveApplication } = useApp()
  const [added, setAdded] = useState(false)
  const navigate = useNavigate()
  if (!job) return <div className="not-found"><h2>Opportunity not found</h2><Link to="/app/internships">Back to opportunities</Link></div>
  const apply = () => {
    saveApplication({ company: job.company, role: job.role, status: 'Applied', date: new Date().toISOString().slice(0, 10), note: 'Added from demo opportunity' })
    setAdded(true)
  }
  return <div className="detail-page"><button className="back-link" onClick={() => navigate(-1)}><ArrowLeft size={15} /> Back to opportunities</button>
    <div className="detail-layout"><main><section className="glass detail-hero"><div className="detail-company-row"><span className="company-mark large-mark" style={{ '--mark': job.color }}>{job.logo}</span><span><b>{job.company}</b><small>Demo opportunity <i>·</i> Posted {job.posted}</small></span><button className={`icon-button detail-save ${saved.includes(job.id) ? 'is-saved' : ''}`} aria-label={saved.includes(job.id) ? 'Remove bookmark' : 'Save opportunity'} onClick={() => toggleSaved(job.id)}><Bookmark size={18} fill={saved.includes(job.id) ? 'currentColor' : 'none'} /></button></div><span className="eyebrow">INTERNSHIP</span><h1>{job.role}</h1><div className="detail-meta"><span><MapPin size={15} />{job.location}</span><span><BriefcaseBusiness size={15} />{job.type}</span><span><Clock3 size={15} />{job.stipend}</span></div><div className="detail-actions"><Button onClick={apply}>{added ? <><Check size={16} /> Added to tracker</> : <>Add to application tracker <ArrowUpRight size={16} /></>}</Button><span className="detail-hint">This demo listing has no external application link.</span></div></section>
      <section className="glass detail-section"><span className="eyebrow">THE OPPORTUNITY</span><h2>About this role</h2><p>{job.description}</p><p>Work alongside a kind, curious team. Bring questions, an eagerness to learn, and your own perspective. This listing is sample content for the NEXORA AI portfolio demo.</p></section>
      <section className="glass detail-section"><span className="eyebrow">A PLACE TO BEGIN</span><h2>Skills they’re looking for</h2><div className="tag-row detail-tags">{job.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div><div className="detail-note"><Sparkles size={15} /> <span>Not a perfect match yet? That’s okay. Explore <Link to="/app/skills">skills to build next</Link> at your own pace.</span></div></section></main>
      <aside className="glass detail-aside"><span className="eyebrow">QUICK LOOK</span><div className="aside-fact"><span>Company</span><b>{job.company}</b></div><div className="aside-fact"><span>Location</span><b>{job.location}</b></div><div className="aside-fact"><span>Work style</span><b>{job.type}</b></div><div className="aside-fact"><span>Monthly stipend</span><b>{job.stipend}</b></div><div className="demo-listing-note"><i /> Demo listing · not a real vacancy</div></aside></div>
  </div>
}
