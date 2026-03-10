"use client"
import { Clipboard } from "lucide-react"

interface Assignment {
  id: number
  name: string
  subject: string
  dueDate: string
  status: "in-progress" | "pending" | "submitted" | "overdue"
}

interface AssignmentsProjectsProps {
  assignments: Assignment[]
  onViewAssignment?: (id: number) => void
}

export function AssignmentsProjects({ assignments, onViewAssignment }: AssignmentsProjectsProps) {
  const getStatusBadge = (status: string) => {
    const statusConfig = {
      "in-progress": { bg: "bg-blue-100", text: "text-blue-800", label: "In Progress" },
      pending: { bg: "bg-yellow-100", text: "text-yellow-800", label: "Pending" },
      submitted: { bg: "bg-green-100", text: "text-green-800", label: "Submitted" },
      overdue: { bg: "bg-red-100", text: "text-red-800", label: "Overdue" },
    }
    const config = statusConfig[status as keyof typeof statusConfig]
    return config
  }

  const getButtonStyle = (status: string) => {
    return status === "in-progress" || status === "overdue"
      ? "bg-blue-600 hover:bg-blue-700 text-white"
      : "bg-slate-200 text-slate-700 hover:bg-slate-300"
  }

  const getButtonLabel = (status: string) => {
    switch (status) {
      case "in-progress":
        return "Continue"
      case "pending":
        return "Start"
      case "submitted":
        return "Review"
      case "overdue":
        return "Submit"
      default:
        return "View"
    }
  }

  return (
    <div className="bg-slate-50 p-6 rounded-2xl space-y-4">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-red-100 rounded-full">
{/* +          <Clipboard className="w-5 h-5 text-red-600" /> */}
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Assignments & Projects</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="sr-only sm:not-sr-only">
            <tr className="text-sm font-semibold text-slate-500">
              <th className="py-2 px-3">Task Name</th>
              <th className="py-2 px-3">Subject</th>
              <th className="py-2 px-3">Due Date</th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {assignments.map((assignment) => {
              const statusConfig = getStatusBadge(assignment.status)
              return (
                <tr key={assignment.id} className="text-sm">
                  <td className="py-4 px-3 font-medium text-slate-800">{assignment.name}</td>
                  <td className="py-4 px-3 text-slate-600">{assignment.subject}</td>
                  <td className="py-4 px-3 text-slate-600">{assignment.dueDate}</td>
                  <td className="py-4 px-3">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusConfig.bg} ${statusConfig.text}`}>
                      {statusConfig.label}
                    </span>
                  </td>
                  <td className="py-4 px-3">
                    <button
                      onClick={() => onViewAssignment?.(assignment.id)}
                      className={`px-3 py-1 text-sm font-medium rounded-lg transition-colors ${getButtonStyle(assignment.status)}`}
                    >
                      {getButtonLabel(assignment.status)}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
