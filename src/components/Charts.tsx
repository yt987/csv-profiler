import React from 'react'

export function Histogram({ bins, counts }: { bins:number[]; counts:number[] }){
  const padding = 24, width=500, height=220
  const maxC = Math.max(1, ...counts)
  const bw = (width - 2*padding) / counts.length
  return (
    <svg className="chart" viewBox={`0 0 ${width} ${height}`}>
      {counts.map((c,i)=>{
        const h = (c / maxC) * (height - 2*padding)
        return <rect key={i} x={padding + i*bw} y={height - padding - h} width={Math.max(1,bw-2)} height={h} fill="#2f89ff" />
      })}
      <line x1={padding} y1={height-padding} x2={width-padding} y2={height-padding} stroke="#3a435d" />
    </svg>
  )
}

export function BarTop({ items }: { items: [string, number][] }){
  const padding = 24, width=500, height=220
  const maxC = Math.max(1, ...items.map(i=>i[1]))
  const bw = (height - 2*padding) / items.length
  return (
    <svg className="chart" viewBox={`0 0 ${width} ${height}`}>
      {items.map(([k,v],i)=>{
        const w = (v / maxC) * (width - 2*padding)
        return (
          <g key={i}>
            <rect x={padding} y={padding + i*bw} width={w} height={Math.max(1,bw-4)} fill="#2f89ff" />
            <text x={padding + 4} y={padding + i*bw + bw/2 + 4} fontSize="12" fill="#eaeaf2">{k} ({v})</text>
          </g>
        )
      })}
      <line x1={padding} y1={height-padding} x2={width-padding} y2={height-padding} stroke="#3a435d" />
    </svg>
  )
}

export function Heatmap({ matrix, labels }:{ matrix:number[][]; labels:string[] }){
  const n = labels.length
  const flat = matrix.flat().map(Math.abs)
  const max = Math.max(0.01, ...flat)
  return (
    <div>
      <div className="muted" style={{marginBottom:8}}>Correlation (Pearson r)</div>
      <div style={{overflow:'auto'}}>
        <table>
          <thead>
            <tr>
              <th></th>
              {labels.map((l,i)=><th key={i}>{l}</th>)}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row,i)=>(
              <tr key={i}>
                <th style={{position:'sticky', left:0, background:'#141821'}}>{labels[i]}</th>
                {row.map((v,j)=>{
                  const intensity = Math.min(1, Math.abs(v)/max)
                  const red = v>0? Math.round(255*intensity) : 0
                  const blue = v<0? Math.round(255*intensity) : 0
                  const bg = `rgba(${red},0,${blue},0.5)`
                  return <td key={j} style={{background:bg, textAlign:'center'}}>{v.toFixed(2)}</td>
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}