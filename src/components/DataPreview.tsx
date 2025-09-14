import React from 'react'

export default function DataPreview({ rows, columns }:{ rows:any[]; columns:string[] }){
  const head = rows.slice(0, 50)
  return (
    <div className="panel">
      <h2 style={{marginTop:0}}>Preview</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>{columns.map((c)=><th key={c}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {head.map((r,idx)=>(
              <tr key={idx}>
                {columns.map((c)=><td key={c}>{String(r[c] ?? '')}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}