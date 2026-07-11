export default function StatsCard({
  label,
  value,
  color = 'blue',
}: {
  label: string
  value: string | number
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple'
}) {
  const colorClasses = {
    blue: 'border-blue-500/30 bg-blue-500/10',
    green: 'border-green-500/30 bg-green-500/10',
    yellow: 'border-yellow-500/30 bg-yellow-500/10',
    red: 'border-red-500/30 bg-red-500/10',
    purple: 'border-purple-500/30 bg-purple-500/10',
  }

  const textClasses = {
    blue: 'text-blue-400',
    green: 'text-green-400',
    yellow: 'text-yellow-400',
    red: 'text-red-400',
    purple: 'text-purple-400',
  }

  return (
    <div className={`rounded-lg border px-6 py-4 ${colorClasses[color]}`}>
      <p className="text-sm text-slate-300">{label}</p>
      <p className={`text-2xl font-bold ${textClasses[color]}`}>{value}</p>
    </div>
  )
}
