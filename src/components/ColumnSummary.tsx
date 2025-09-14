import React from 'react'
import { ColumnType } from '@/lib/stats'

export type ColumnProfile = {
  name: string
  type: ColumnType
  missing: number
  distinct: number
  stats?: { min:number; max:number; mean:number; median:number; std:number }
  hist?: { bins:number[]; counts:number[] }
  topCats?: [string, number][]
}

export default function ColumnSummary({ profiles }: { profiles: ColumnProfile[] }) {
  return (
    <div className="panel">
      <h2 style={{marginTop:0}}>Columns</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Name</th><th>Type</th><th>Missing</th><th>Distinct</th><th>Summary</th>
            </tr>
          </thead>
          <tbody>
            {profiles.map((p)=>{
              const summary = p.type==='numeric' && p.stats
                ? `min ${fmt(p.stats.min)}, mean ${fmt(p.stats.mean)}, median ${fmt(p.stats.median)}, max ${fmt(p.stats.max)}`
                : p.type==='categorical' && p.topCats
                  ? p.topCats.slice(0,3).map(([k,v])=>`${k} (${v})`).join(', ')
                  : '—'
              return (
                <tr key={p.name}>
                  <td>{p.name}</td>
                  <td><span className="badge">{p.type}</span></td>
                  <td>{p.missing.toLocaleString()}</td>
                  <td>{p.distinct.toLocaleString()}</td>
                  <td className="muted">{summary}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function fmt(n:number){ return Number.isFinite(n) ? n.toFixed(2) : '—' }