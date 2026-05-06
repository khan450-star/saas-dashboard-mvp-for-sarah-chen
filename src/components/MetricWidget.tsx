interface MetricWidgetProps {
  title: string
  value: string
  change?: string
  changeType?: 'positive' | 'negative' | 'neutral'
}

export default function MetricWidget({ title, value, change, changeType = 'neutral' }: MetricWidgetProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-sm font-medium text-gray-500 mb-2">{title}</h3>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      {change && (
        <div className={`text-sm mt-2 ${
          changeType === 'positive' ? 'text-green-600' :
          changeType === 'negative' ? 'text-red-600' : 'text-gray-500'
        }`}>
          {change}
        </div>
      )}
    </div>
  )
}