"use client"

import React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/src/lib/utils"

const assessmentTagVariants = cva("text-xs font-semibold py-1 px-3 rounded-full inline-flex items-center", {
  variants: {
    variant: {
      science: "bg-blue-100 text-blue-800",
      art: "bg-amber-100 text-amber-800",
      math: "bg-emerald-100 text-emerald-800",
      personality: "bg-rose-100 text-rose-800",
      technology: "bg-cyan-100 text-cyan-800",
      nature: "bg-lime-100 text-lime-800",
      logic: "bg-indigo-100 text-indigo-800",
      social: "bg-fuchsia-100 text-fuchsia-800",
    },
  },
  defaultVariants: {
    variant: "science",
  },
})

interface AssessmentTagProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof assessmentTagVariants> {
  label: string
}

const AssessmentTag = React.forwardRef<HTMLSpanElement, AssessmentTagProps>(
  ({ className, variant, label, ...props }, ref) => (
    <span ref={ref} className={cn(assessmentTagVariants({ variant, className }))} {...props}>
      {label}
    </span>
  ),
)

AssessmentTag.displayName = "AssessmentTag"

export { AssessmentTag, assessmentTagVariants }
