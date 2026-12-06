import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-bold tracking-wide ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0768C7] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[#0768C7] text-white hover:bg-[#0553A1] border border-[#0768C7]/20 shadow-[0_4px_14px_0_rgba(7,104,199,0.28)] hover:shadow-[0_6px_20px_rgba(7,104,199,0.38)] hover:-translate-y-0.5",
        destructive:
          "bg-red-600 text-white hover:bg-red-700",
        outline:
          "border border-[#0768C7] text-[#0768C7] hover:bg-[#0768C7] hover:text-white",
        secondary:
          "bg-[#0D2547] text-white hover:bg-[#0D2547]/90",
        ghost: "hover:bg-[#0768C7]/10 hover:text-[#0768C7]",
        link: "text-[#0768C7] underline-offset-4 hover:underline",
        accent: "bg-[#0768C7] text-white hover:bg-[#0553A1]",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 px-4",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
