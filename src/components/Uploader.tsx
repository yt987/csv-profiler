import React from 'react'

type Props = { onFiles: (files: FileList) => void }

export default function Uploader({ onFiles }: Props) {
  const [drag, setDrag] = React.useState(false)
  const onDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDrag(false)
    if (e.dataTransfer.files?.length) onFiles(e.dataTransfer.files)
  }
  return (
    <div
      className={`uploader ${drag ? 'drag' : ''}`}
      onDragOver={(e)=>{e.preventDefault(); setDrag(true)}}
      onDragLeave={()=>setDrag(false)}
      onDrop={onDrop}
    >
      <div>Drop a CSV here or <label style={{textDecoration:'underline', cursor:'pointer'}}>
        <input type="file" accept=".csv,text/csv" style={{display:'none'}}
          onChange={(e)=> e.target.files && onFiles(e.target.files)} />
        browse
      </label></div>
      <div className="small">Files never leave your browser.</div>
    </div>
  )
}