import React from 'react'
type Props = {
  rowCount: number; colCount: number; missing: number; distinctCells: number
}
export default function StatCards({ rowCount, colCount, missing, distinctCells }: Props){
  const items = [
    { label: 'Rows', value: rowCount.toLocaleString() },
    { label: 'Columns', value: colCount.toLocaleString() },
    { label: 'Missing Cells', value: missing.toLocaleString() },
    { label: 'Distinct Cells', value: distinctCells.toLocaleString() },
  ]
  return (
    <div className="grid cols-4">
      {items.map((it,idx)=>(
        <div key={idx} className="stat">
          <div className="label">{it.label}</div>
          <div className="value">{it.value}</div>
        </div>
      ))}
    </div>
  )
}