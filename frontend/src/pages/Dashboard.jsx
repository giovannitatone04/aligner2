import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function Dashboard() {
  const data = Array.from({ length: 20 }, (_, i) => ({ x: i, y: Math.random() * 10 }))

  return (
    <div>
      <h2>Dashboard</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="x" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="y" stroke="#38bdf8" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}