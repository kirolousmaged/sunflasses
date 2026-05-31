import type { ProductSize } from '@/lib/types'

interface SizeTableProps {
  sizes: ProductSize[]
}

export default function SizeTable({ sizes }: SizeTableProps) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-boutiq-gray8">
            {['Size', 'Lens Width', 'Bridge Width', 'Temple Length'].map((header) => (
              <th
                key={header}
                className="text-left py-4 px-3 font-urbanist font-medium text-[12px] uppercase tracking-wider text-boutiq-gray30"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sizes.map((row, i) => (
            <tr
              key={row.size}
              className={`border-b border-boutiq-gray8 ${i % 2 === 0 ? 'bg-boutiq-gray5' : 'bg-white'}`}
            >
              <td className="py-3 px-3 font-urbanist font-medium text-sm text-boutiq-black">
                {row.size}
              </td>
              <td className="py-3 px-3 font-urbanist text-sm text-boutiq-gray60">{row.lensWidth}</td>
              <td className="py-3 px-3 font-urbanist text-sm text-boutiq-gray60">{row.bridgeWidth}</td>
              <td className="py-3 px-3 font-urbanist text-sm text-boutiq-gray60">{row.templeLength}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
