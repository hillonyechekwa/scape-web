interface StudyHoursData {
  day: string
  hours: number
  active: boolean
}

interface StudyHoursChartProps {
  data: StudyHoursData[]
}

export function StudyHoursChart({ data }: StudyHoursChartProps) {
  return (
    <div className="bg-card rounded-3xl p-6 shadow-lg border border-border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-foreground">Study Hours Activity</h3>
      </div>

      <div className="h-56 flex items-end justify-between gap-2 md:gap-6 px-2">
        {data.map((item, index) => (
          <div key={index} className="flex flex-col items-center gap-2 group w-full">
            <div className="w-full bg-muted rounded-t-lg relative h-full flex items-end overflow-hidden">
              <div
                className={`w-3 mx-auto ${
                  item.active
                    ? "bg-[#21a193] shadow-lg shadow-[#21a193]/20"
                    : "bg-[#21a193]/40 group-hover:bg-[#21a193]"
                } rounded-t-lg relative transition-all duration-500 ease-out`}
                style={{ height: `${item.hours}%` }}
              ></div>
            </div>
            <span
              className={`text-xs font-medium ${item.active ? "text-[#21a193] font-bold" : "text-muted-foreground"}`}
            >
              {item.day}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
