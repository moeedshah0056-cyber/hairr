import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A77B55] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3ED] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#201D19] text-[#F7F3ED] hover:bg-[#A77B55] hover:text-[#F7F3ED] border border-[#201D19] hover:border-[#A77B55]",
        bronze:
          "bg-[#A77B55] text-[#F7F3ED] hover:bg-[#8E6542] border border-[#A77B55] hover:border-[#8E6542]",
        outlineLight:
          "bg-transparent text-[#F7F3ED] border border-[#F7F3ED]/40 hover:border-[#A77B55] hover:bg-[#A77B55]/15",
        outlineDark:
          "bg-transparent text-[#201D19] border border-[#DED5C9] hover:border-[#201D19] hover:bg-[#201D19] hover:text-[#F7F3ED]",
        ghost:
          "bg-transparent text-[#201D19] hover:text-[#A77B55] px-0 tracking-[0.18em]",
      },
      size: {
        default: "h-12 px-7 py-3",
        sm: "h-10 px-5 py-2 text-[11px]",
        lg: "h-14 px-8 py-4",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);
