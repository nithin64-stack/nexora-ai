import { useState } from 'react'
import { BookOpen, Check, ChevronDown, ChevronUp, Code2, Flame, GitBranch, GraduationCap, Plus, Rocket, Sparkles } from 'lucide-react'
import { initialSkills } from '../data/demo'
import { useApp } from '../context/AppContext'
import { PageTitle } from '../components/UI'

const milestones = [
  { title: 'Build something small', detail: 'Practice by making a project you can finish this week.', icon: Rocket },
  { title: 'Show your work', detail: 'Share a project with a friend and ask for one piece of feedback.', icon: GitBranch },
  { title: 'Keep a learning note', detail: 'Write down what surprised you and what you want to try next.', icon: BookOpen },
]
export default function Skills() {
  const { skills: storedSkills, updateSkills, addActivity } = useApp()
  const [selected, setSelected] = useState(null)
  const skills = storedSkills || initialSkills
  const change = (name, amount) => {
    const next = skills.map((skill) => skill.name === name ? { ...skill, value: Math.max(0, Math.min(100, skill.value + amount)) } : skill)
    updateSkills(next)
    addActivity(`Updated ${name} learning progress`)
  }
  return <div className="skills-page"><PageTitle eyebrow="YOUR CURIOSITY, IN PROGRESS" title="Skills for the road ahead." description="A few ways to see what you’re learning and where you might go next." action={<span className="demo-chip"><i /> SELF-REPORTED DEMO</span>} />
    <div className="skills-overview"><div className="glass skill-overview-card"><div className="skill-overview-icon"><GraduationCap size={19} /></div><div><span>Skills you’re exploring</span><b>{skills.length}<small> skills</small></b></div></div><div className="glass skill-overview-card"><div className="skill-overview-icon blue"><Flame size={19} /></div><div><span>Learning momentum</span><b>One step <small>at a time</small></b></div></div><div className="glass skill-overview-card"><div className="skill-overview-icon green"><Check size={19} /></div><div><span>Remember</span><b>Progress isn’t <small>a straight line</small></b></div></div></div>
    <div className="skills-content-grid"><section className="glass skills-list-panel"><div className="panel-heading"><div><span className="eyebrow">THE THINGS YOU’RE LEARNING</span><h2>Your skill map</h2></div><span className="self-report-note">Adjust to match your own sense of progress</span></div>
      <div className="skill-detail-list">{skills.map((skill) => <div className="skill-detail" key={skill.name}><span className="skill-detail-icon" style={{ '--skill-color': skill.color }}>{skill.icon}</span><div className="skill-detail-main"><div className="skill-detail-title"><b>{skill.name}</b><span>{skill.value}%</span></div><div className="progress-track"><span style={{ width: `${skill.value}%`, background: skill.color }} /></div><span className="skill-level">{skill.value >= 75 ? 'Feeling confident' : skill.value >= 50 ? 'Finding your rhythm' : 'Just getting started'}</span></div><div className="skill-adjust"><button onClick={() => change(skill.name, -5)} aria-label={`Decrease ${skill.name} progress`}><ChevronDown size={15} /></button><button onClick={() => change(skill.name, 5)} aria-label={`Increase ${skill.name} progress`}><ChevronUp size={15} /></button></div></div>)}</div>
    </section><aside className="glass learning-panel"><span className="eyebrow">ONE THING TO TRY</span><h2>Learn by making.</h2><p>Skills feel more tangible when you get to use them. Here are a few friendly reminders.</p><div className="milestone-list">{milestones.map(({ title, detail, icon: Icon }, index) => <button key={title} className={`milestone ${selected === index ? 'milestone-open' : ''}`} onClick={() => setSelected(selected === index ? null : index)}><span className="milestone-icon"><Icon size={16} /></span><span className="milestone-content"><b>{title}</b>{selected === index && <small>{detail}</small>}</span><Plus size={15} className="milestone-plus" /></button>)}</div><div className="skills-gentle-note"><Sparkles size={15} /><span>Your progress is self-reported for this demo. No tests or AI grading here — just a gentle way to reflect.</span></div></aside></div>
    <div className="skills-footer-note"><Code2 size={14} /> Your skills list is saved locally. This is a personal reflection tool, not a certification or assessment.</div>
  </div>
}
