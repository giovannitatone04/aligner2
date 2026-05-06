import { useState } from 'react'

export default function Analysis() {
  const [value, setValue] = useState(50)

  return (
    <div>
      <h2>Analysis</h2>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <p>Score: {value}</p>
    </div>
  )
}