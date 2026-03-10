import { Card } from "@/components/ui/card"
import { Lightbulb } from "lucide-react"

export function InsightCard() {
  return (
    <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 mb-6">
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          <Lightbulb className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-foreground mb-1">Insight of the Day</h3>
          <p className="text-sm text-muted-foreground">
            SS 2-A is leading in task completion this week with 87% completion rate. Consider implementing similar
            strategies in other classes to boost engagement.
          </p>
        </div>
      </div>
    </Card>
  )
}
