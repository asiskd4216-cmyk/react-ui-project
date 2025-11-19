import React from 'react'

export default function InfoCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="card info">
      <p className="muted">{title}</p>
      <p className="big">{value}</p>
    </div>
  )
}
