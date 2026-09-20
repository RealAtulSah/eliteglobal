import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-bold tracking-wide ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[#E86C14] text-white hover:bg-[#D45F0F] border border-white/20 shadow-[0_4px_14px_0_rgba(232,108,20,0.39)] hover:shadow-[0_6px_20px_rgba(232,108,20,0.23)] hover:-translate-y-0.5",
        destructive:
          "bg-red-500 text-white hover:bg-red-500/90",
        outline:
          "border border-[#E86C14] text-[#E86C14] hover:bg-[#E86C14] hover:text-white",
        secondary:
          "bg-secondary text-white hover:bg-secondary/80",
        ghost: "hover:bg-[#E86C14]/10 hover:text-[#E86C14]",
        link: "text-[#E86C14] underline-offset-4 hover:underline",
        accent: "bg-[#E86C14] text-white hover:bg-[#D45F0F]",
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
