
export default function DashboardCards() {
  const cards = [
    ['Remessas', '128'],
    ['Liquidações', '96'],
    ['Pendências', '12'],
    ['Erros', '4'],
  ]
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {cards.map(([title, value]) => (
        <div key={title} className="bg-white rounded-2xl shadow p-4">
          <h2 className="text-sm text-gray-500">{title}</h2>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      ))}
    </div>
  )
}
