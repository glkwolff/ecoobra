import { statusClasses } from '../lib/conditions'
import type { StatusRetirada } from '../types'

export default function StatusBadge({ status }: { status: StatusRetirada }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ${statusClasses(status)}`}
    >
      {status}
    </span>
  )
}
