import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { ArrowRight, ArrowUpRight, Bookmark, BriefcaseBusiness, CalendarDays, Check, CircleHelp, GraduationCap, Sparkles, Target, TrendingUp } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { chartData, internships } from '../data/demo'
import { PageTitle, StatCard } from '../components/UI'

const deadlines = [
  { day: '18', month: 'MAR', company: 'Linear', role: 'Frontend Engineering Intern', tone: 'purple', state: 'Interview' },
  { day: '21', month: 'MAR', company: 'Vercel', role: 'Software Engineer Intern', tone: 'blue', state: 'Application follow-up' },
]
export default function Dashboard() {
  const { user, applications, saved, skills, activities } = useApp()
  const name = user?.name?.split(' ')[0] || 'Alex'
  const inProgress = applications.filter((app) => !['Rejected', 'Selected'].includes(app.status)).length
  const suggestions = useMemo(() => internships.filter((item) => !saved.includes(item.id)).slice(0, 2), [saved])
  const skillList = skills || [{ name: 'JavaScript', value: 78 }, { name: 'React', value: 64 }, { name: 'Python', value: 52 }]
  return <div className="dashboard-page">
    <PageTitle eyebrow="MONDAY, MAY 12, 2025" title={`Your next chapter, ${name}.`} description="Small steps add up. Here’s where you’re headed." action={<Link className="button button-glass" to="/app/settings">Edit profile <ArrowUpRight size={15} /></Link>} />
    <div className="dashboard-stats">
      <StatCard icon={BriefcaseBusiness} label="Active applications" value={String(inProgress).padStart(2, '0')} change="Keep your momentum going" />
      <StatCard icon={Bookmark} label="Saved opportunities" value={String(saved.length).padStart(2, '0')} change="Roles for your next chapter" tone="blue" />
      <StatCard icon={Target} label="Profile strength" value="72%" change="Estimated demo score · +12% this month" tone="pink" />
      <StatCard icon={TrendingUp} label="Skills in progress" value={String(skillList.length).padStart(2, '0')} change="Every bit of progress counts" tone="green" />
    </div>
    <div className="dashboard-main-grid">
      <section className="glass dashboard-panel progress-panel"><div className="panel-heading"><div><span className="eyebrow">YOUR JOURNEY</span><h2>Career momentum</h2></div><span className="select-pill">Last 8 weeks</span></div>
        <div className="chart-stat"><b>76<span>%</span></b><small><span className="trend-up">↑ 18%</span> vs. last month</small></div>
        <div className="career-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{ top: 8, right: 8, left: -28, bottom: 0 }}><defs><linearGradient id="careerFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#9b7aff" stopOpacity={0.28} /><stop offset="100%" stopColor="#9b7aff" stopOpacity={0} /></linearGradient></defs><CartesianGrid stroke="#292936" strokeDasharray="3 5" vertical={false} /><XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: '#858597', fontSize: 11 }} dy={8} /><Area type="monotone" dataKey="progress" stroke="#a78bfa" strokeWidth={2.5} fill="url(#careerFill)" activeDot={{ r: 4, fill: '#c4b5fd', stroke: '#171521', strokeWidth: 3 }} /></AreaChart></ResponsiveContainer></div>
      </section>
      <section className="glass dashboard-panel skill-panel"><div className="panel-heading"><div><span className="eyebrow">GETTING BETTER, DAILY</span><h2>Skills in focus</h2></div><Link to="/app/skills" className="subtle-link">View all <ArrowUpRight size={14} /></Link></div>
        <div className="skill-bars">{skillList.slice(0, 4).map((skill) => <div className="skill-bar-row" key={skill.name}><div><span>{skill.name}</span><b>{skill.value}%</b></div><div className="progress-track"><span style={{ width: `${skill.value}%` }} /></div></div>)}</div>
        <Link to="/app/skills" className="skill-cta"><span className="skill-cta-icon"><GraduationCap size={16} /></span><span><b>A little practice goes a long way</b><small>Explore your learning milestones</small></span><ArrowRight size={15} /></Link>
      </section>
    </div>
    <div className="dashboard-lower-grid">
      <section className="glass dashboard-panel"><div className="panel-heading"><div><span className="eyebrow">A GENTLE NUDGE</span><h2>Coming up next</h2></div><CalendarDays className="muted-icon" size={18} /></div>
        <div className="deadline-list">{deadlines.map((deadline) => <div className="deadline-row" key={deadline.company}><div className={`deadline-date ${deadline.tone}`}><b>{deadline.day}</b><span>{deadline.month}</span></div><div className="deadline-info"><b>{deadline.role}</b><span>{deadline.company} <i>·</i> {deadline.state}</span></div><Link className="icon-button" to="/app/tracker" aria-label={`View ${deadline.company} application`}><ArrowUpRight size={16} /></Link></div>)}</div>
        <Link to="/app/tracker" className="panel-bottom-link">See your application tracker <ArrowRight size={14} /></Link>
      </section>
      <section className="glass dashboard-panel activity-panel"><div className="panel-heading"><div><span className="eyebrow">THE LITTLE WINS</span><h2>Recent activity</h2></div><Sparkles className="muted-icon" size={18} /></div>
        <div className="activity-list">{activities.slice(0, 4).map((activity, index) => <div className="activity-row" key={`${activity}-${index}`}><span className="activity-dot"><Check size={11} /></span><span>{activity}</span><small>{index === 0 ? 'Just now' : `${index * 2}d ago`}</small></div>)}</div>
      </section>
    </div>
    <section className="suggestion-section"><div className="panel-heading"><div><span className="eyebrow">A FEW PLACES TO START</span><h2>Picked for your next move</h2></div><Link className="subtle-link" to="/app/internships">Explore all opportunities <ArrowRight size={14} /></Link></div>
      <div className="suggestion-grid">{suggestions.map((job) => <Link className="suggestion-card glass" key={job.id} to={`/app/internships/${job.id}`}><span className="company-mark" style={{ '--mark': job.color }}>{job.logo}</span><span><b>{job.role}</b><small>{job.company} · {job.type}</small></span><ArrowUpRight size={16} /></Link>)}{suggestions.length === 0 && <div className="empty-mini"><Check size={16} /> You’ve saved all of these. <Link to="/app/internships">Find more <ArrowRight size={13} /></Link></div>}</div>
    </section>
    <div className="demo-hint"><CircleHelp size={14} /> Demo data is illustrative. Your profile-strength figure is an estimated demo score, not a real resume analysis.</div>
  </div>
}
