import React from 'react'
import Papa from 'papaparse'
import Uploader from './components/Uploader'
import StatCards from './components/StatCards'
import ColumnSummary, { ColumnProfile } from './components/ColumnSummary'
import DataPreview from './components/DataPreview'
import { Histogram, BarTop, Heatmap } from './components/Charts'
import { inferType, summarizeNumeric, histogram, topCategories, pearson, ColumnType } from './lib/stats'

type Row = Record<string, string>
type Dataset = { rows: Row[]; columns: string[] }

export default function App(){
  const [dataset, setDataset] = React.useState<Dataset | null>(null)
  const [profiles, setProfiles] = React.useState<ColumnProfile[]>([])
  const [numericNames, setNumericNames] = React.useState<string[]>([])
  const [corr, setCorr] = React.useState<number[][]>([])
  const fileInputRef = React.useRef<HTMLInputElement>(null)
  const [fileName, setFileName] = React.useState<string>('')

  const onFiles = (files: FileList) => {
    const file = files[0]
    if (!file) return
    setFileName(file.name)
    Papa.parse<Row>(file, {
      header: true,
      dynamicTyping: false,
      skipEmptyLines: true,
      complete: (res)=>{
        const rows = res.data.filter(r => Object.keys(r).length > 0)
        const columns = res.meta.fields || Object.keys(rows[0] || {})
        setDataset({ rows, columns })
      },
      error: (err)=>{
        alert('Failed to parse CSV: ' + err.message)
      }
    })
  }

  React.useEffect(()=>{
    if (!dataset) return
    const { rows, columns } = dataset
    const colProfiles: ColumnProfile[] = []
    const numericCols: string[] = []

    // Collect column arrays and infer types
    const colVals: Record<string, (string | null | undefined)[]> = {}
    for (const c of columns) colVals[c] = rows.map(r => r[c])

    for (const c of columns){
      const values = colVals[c]
      const missing = values.filter(v => v === null || v === undefined || String(v).trim() === '').length
      const present = values.length - missing
      const distinct = new Set(values.filter(v => v !== null && v !== undefined && String(v).trim() !== '').map(v => String(v))).size
      const type: ColumnType = inferType(values)

      const profile: ColumnProfile = { name: c, type, missing, distinct }
      if (type === 'numeric'){
        numericCols.push(c)
        const nums = values
          .map(v => String(v ?? '').replace(/,/g,''))
          .map(v => Number(v))
          .filter(v => Number.isFinite(v))
        const stats = summarizeNumeric(nums)
        profile.stats = stats
        profile.hist = histogram(nums, 20)
      } else if (type === 'categorical' || type === 'boolean' || type === 'text'){
        const cats = values
          .filter(v => v !== null && v !== undefined && String(v).trim() !== '')
          .map(v => String(v))
        profile.topCats = topCategories(cats, 20)
      }
      colProfiles.push(profile)
    }

    // Correlation matrix for numeric columns
    const matrices: number[][] = []
    const arrays: number[][] = numericCols.map(name =>
      colVals[name]
        .map(v => Number(String(v ?? '').replace(/,/g,'')))
        .filter(v => Number.isFinite(v))
    )
    for (let i=0;i<numericCols.length;i++){
      const row: number[] = []
      for (let j=0;j<numericCols.length;j++){
        const n = Math.min(arrays[i].length, arrays[j].length)
        const xi = arrays[i].slice(0, n)
        const yj = arrays[j].slice(0, n)
        row.push(pearson(xi, yj))
      }
      matrices.push(row)
    }

    setProfiles(colProfiles)
    setNumericNames(numericCols)
    setCorr(matrices)
  }, [dataset])

  const rowCount = dataset?.rows.length || 0
  const colCount = dataset?.columns.length || 0
  const missingCells = profiles.reduce((a,p)=> a + p.missing, 0)
  const distinctCells = profiles.reduce((a,p)=> a + p.distinct, 0)

  const exportReport = () => {
    window.print()
  }

  return (
    <div className="container">
      <header>
        <div>
          <h1>CSV Profiler</h1>
          <div className="sub">Private, local-first profiling in your browser</div>
        </div>
        <div className="row">
          <button className="btn" onClick={()=> fileInputRef.current?.click()}>Open CSV</button>
          <button className="btn primary" onClick={exportReport} disabled={!dataset}>Export Report</button>
          <input ref={fileInputRef} type="file" accept=".csv,text/csv" style={{display:'none'}}
            onChange={(e)=> e.target.files && onFiles(e.target.files)} />
        </div>
      </header>

      {!dataset ? (
        <div className="panel">
          <Uploader onFiles={onFiles} />
        </div>
      ) : (
        <div className="grid" style={{gap:16}}>
          <div className="panel">
            <div className="row" style={{justifyContent:'space-between'}}>
              <div>
                <div style={{fontWeight:600}}>{fileName}</div>
                <div className="sub">Rows: {rowCount.toLocaleString()} • Columns: {colCount.toLocaleString()}</div>
              </div>
              <div className="row">
                <button className="btn" onClick={()=> setDataset(null)}>Clear</button>
              </div>
            </div>
            <div className="spacer"></div>
            <StatCards rowCount={rowCount} colCount={colCount} missing={missingCells} distinctCells={distinctCells} />
          </div>

          <div className="panel">
            <h2 style={{marginTop:0}}>Distributions</h2>
            <div className="grid cols-2">
              {profiles.filter(p=>p.type==='numeric' && p.hist && p.hist.counts.some(c=>c>0)).slice(0,4).map(p=>(
                <div key={p.name}>
                  <div className="muted" style={{marginBottom:8}}>{p.name} (histogram)</div>
                  <Histogram bins={p.hist!.bins} counts={p.hist!.counts} />
                </div>
              ))}
              {profiles.filter(p=>p.type!=='numeric' && p.topCats && p.topCats.length>0).slice(0,4).map(p=>(
                <div key={p.name}>
                  <div className="muted" style={{marginBottom:8}}>{p.name} (top categories)</div>
                  <BarTop items={p.topCats!.slice(0,8)} />
                </div>
              ))}
            </div>
          </div>

          {numericNames.length > 1 && (
            <div className="panel">
              <Heatmap matrix={corr} labels={numericNames} />
            </div>
          )}

          <ColumnSummary profiles={profiles} />
          <DataPreview rows={dataset.rows} columns={dataset.columns} />
        </div>
      )}
    </div>
  )
}