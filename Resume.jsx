import { useRef, useState } from 'react'
import { ArrowDownToLine, Check, FileSearch, FileText, Lightbulb, LoaderCircle, RotateCcw, Upload, X } from 'lucide-react'
import { PageTitle } from '../components/UI'

const keywords = ['communication', 'collaboration', 'leadership', 'problem solving', 'project', 'experience', 'results', 'skills']
async function extractPdf(file) {
  const pdfjs = await import('pdfjs-dist')
  pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString()
  const document = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise
  const pages = await Promise.all(Array.from({ length: document.numPages }, async (_, index) => {
    const page = await document.getPage(index + 1)
    const content = await page.getTextContent()
    return content.items.map((item) => item.str).join(' ')
  }))
  return pages.join('\n')
}
function analyze(text) {
  const found = keywords.filter((word) => text.toLowerCase().includes(word))
  const suggestions = []
  if (!/\b\d+%|\b\d+\+?\s*(users|customers|projects|hours|people|percent)\b/i.test(text)) suggestions.push('Add measurable outcomes where you can — numbers help bring your impact to life.')
  if (!/\b(experience|employment|internship)\b/i.test(text)) suggestions.push('Make your work or project experience easy to spot with a clear section heading.')
  if (!/\b(education|university|college|degree|bachelor)\b/i.test(text)) suggestions.push('Consider adding an education section with your degree and expected graduation date.')
  if (found.length < 4) suggestions.push('Try weaving in role-relevant skills and keywords from the opportunities you care about.')
  if (!suggestions.length) suggestions.push('Nice foundation. Tailor a few details to each role and ask someone you trust for feedback.')
  return { found, suggestions, score: Math.min(96, Math.max(42, 55 + found.length * 5 + (text.length > 1200 ? 8 : 0))) }
}
export default function Resume() {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const [fileName, setFileName] = useState('')
  const process = async (file) => {
    if (!file) return
    setError(''); setResult(null)
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) { setError('Please choose a PDF file.'); return }
    if (file.size > 10 * 1024 * 1024) { setError('That PDF is larger than 10 MB. Choose a smaller file and try again.'); return }
    setBusy(true); setFileName(file.name)
    try {
      const text = await extractPdf(file)
      if (!text.trim()) throw new Error('No readable text was found. If this is a scanned PDF, try an accessible text-based version.')
      setResult({ ...analyze(text), text })
    } catch (caught) {
      setError(caught.message || 'We could not read this PDF. Please try another file.')
    } finally { setBusy(false); if (inputRef.current) inputRef.current.value = '' }
  }
  const downloadReport = () => {
    const report = `NEXORA AI — Resume reflection (demo)\nFile: ${fileName}\nEstimated demo score: ${result.score}/100\nKeywords found: ${result.found.join(', ') || 'None of the sample keywords'}\n\nSuggestions:\n${result.suggestions.map((item) => `- ${item}`).join('\n')}\n\nThis is a transparent, rule-based demo — not AI analysis or hiring advice.`
    const url = URL.createObjectURL(new Blob([report], { type: 'text/plain' }))
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'nexora-resume-reflection.txt'; anchor.click(); URL.revokeObjectURL(url)
  }
  return <div className="resume-page"><PageTitle eyebrow="A THOUGHTFUL FIRST LOOK" title="Resume reflection." description="A few simple, transparent checks to help you see what’s already there." action={<span className="demo-chip"><i /> RULE-BASED DEMO</span>} />
    <div className="resume-disclaimer"><FileSearch size={16} /><span><b>No AI analysis is happening here.</b> This browser-based demo extracts PDF text and checks a small set of sample keywords. Your file is not sent to a server.</span></div>
    {!result && <div className={`glass upload-zone ${dragging ? 'is-dragging' : ''}`} onDragOver={(e) => { e.preventDefault(); setDragging(true) }} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); process(e.dataTransfer.files?.[0]) }}>
      <input ref={inputRef} type="file" accept="application/pdf,.pdf" className="file-input" aria-label="Choose a PDF resume" onChange={(e) => process(e.target.files?.[0])} />
      <div className="upload-illustration"><FileText size={26} /></div><h2>{busy ? 'Taking a look…' : 'Bring your resume along.'}</h2><p>{busy ? 'Extracting readable text from your PDF.' : 'Drop a PDF here, or choose one from your device.'}</p>
      <button className="button button-primary" disabled={busy} onClick={() => inputRef.current?.click()}>{busy ? <LoaderCircle className="spin" size={16} /> : <Upload size={16} />} {busy ? 'Reading PDF…' : 'Choose a PDF'}</button>
      <span className="file-limit">PDF only · Up to 10 MB · Text-based PDFs work best</span>
    </div>}
    {error && <div className="resume-error"><X size={15} />{error}<button onClick={() => setError('')} aria-label="Dismiss error"><X size={14} /></button></div>}
    {result && <div className="analysis-layout"><main className="analysis-main">
      <section className="glass analysis-score"><div><span className="eyebrow">YOUR RESUME REFLECTION</span><h2>A good place to build from.</h2><p>A simple estimate from sample keyword matches, not a measure of your potential.</p></div><div className="score-circle" style={{ '--score': `${result.score}%` }}><div><b>{result.score}</b><span>/100</span></div></div></section>
      <section className="glass analysis-block"><div className="panel-heading"><div><span className="eyebrow">THE WORDS THAT STOOD OUT</span><h2>Sample keywords</h2></div><span className="keyword-count">{result.found.length} found</span></div>{result.found.length ? <div className="tag-row detail-tags">{result.found.map((word) => <span className="tag keyword-found" key={word}><Check size={12} />{word}</span>)}</div> : <p className="muted-copy">None of the sample words were found. That’s not a problem — this is a tiny, generic list.</p>}</section>
      <section className="glass analysis-block"><div className="panel-heading"><div><span className="eyebrow">A FEW IDEAS TO CONSIDER</span><h2>Gentle suggestions</h2></div><Lightbulb size={18} className="muted-icon" /></div><div className="suggestion-list">{result.suggestions.map((suggestion, index) => <div className="resume-suggestion" key={suggestion}><span>{String(index + 1).padStart(2, '0')}</span><p>{suggestion}</p></div>)}</div></section>
      <section className="glass extracted-text"><div className="panel-heading"><div><span className="eyebrow">FROM YOUR DOCUMENT</span><h2>Extracted text</h2></div></div><div className="extracted-box">{result.text.slice(0, 3500)}{result.text.length > 3500 && '…'}</div></section>
    </main><aside className="analysis-aside glass"><span className="eyebrow">YOUR DOCUMENT</span><span className="upload-illustration small"><FileText size={20} /></span><b className="uploaded-name">{fileName}</b><span className="muted-copy">Text extracted locally in this browser.</span><button className="button button-glass full-button" onClick={downloadReport}><ArrowDownToLine size={15} /> Download reflection</button><button className="text-link reset-upload" onClick={() => { setResult(null); setFileName('') }}><RotateCcw size={14} /> Try another file</button><div className="aside-disclaimer">No file upload to a service. This result is an illustrative demo and does not provide employment advice.</div></aside></div>}
  </div>
}
