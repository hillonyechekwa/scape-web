import { Wallet, AlertCircle } from "lucide-react"

interface FinancialStatus {
  session: string
  outstanding: number
  paid: number
  total: number
  status: "paid" | "partially-paid" | "unpaid"
}

interface FinancialStatusCardProps {
  financial: FinancialStatus
  guardianEmail: string
}

export function FinancialStatusCard({ financial, guardianEmail }: FinancialStatusCardProps) {
  const statusConfig = {
    paid: { label: "Fully Paid", bg: "bg-emerald-100", text: "text-emerald-700" },
    "partially-paid": { label: "Partially Paid", bg: "bg-yellow-100", text: "text-yellow-700" },
    unpaid: { label: "Unpaid", bg: "bg-red-100", text: "text-red-700" },
  }

  const paymentProgress = (financial.paid / financial.total) * 100

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
      <div className="flex items-center gap-2 mb-4">
        <Wallet className="w-5 h-5 text-teal-500" />
        <h3 className="font-bold text-gray-900 text-base">Financial Status</h3>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-xs text-gray-500 mb-1">Session: {financial.session}</p>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-600">Payment Progress</span>
            <span className="text-xs font-bold text-gray-900">{paymentProgress.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-teal-500 h-2 rounded-full" style={{ width: `${paymentProgress}%` }}></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Total Fee</p>
            <p className="text-lg font-bold text-gray-900">₦{financial.total.toLocaleString()}</p>
          </div>
          <div className="bg-emerald-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Paid</p>
            <p className="text-lg font-bold text-emerald-600">₦{financial.paid.toLocaleString()}</p>
          </div>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-bold text-red-900">Outstanding Balance</p>
            <p className="text-lg font-bold text-red-600">₦{financial.outstanding.toLocaleString()}</p>
          </div>
        </div>

        <div
          className={`${statusConfig[financial.status].bg} ${statusConfig[financial.status].text} px-3 py-2 rounded-lg text-xs font-bold text-center`}
        >
          {statusConfig[financial.status].label}
        </div>

        <a
          href={`mailto:${guardianEmail}?subject=Payment Reminder - ${financial.session}&body=Dear Parent, This is a reminder regarding the outstanding school fees.`}
          className="block w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-bold rounded-lg transition-colors text-center"
        >
          Send Payment Reminder
        </a>
      </div>
    </div>
  )
}
