import { cn } from "@/lib/utils";

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  className?: string;
}

/**
 * Adapted from React Bits ShinyText (TS-TW).
 */
export const ShinyText = ({ text, disabled = false, className }: ShinyTextProps) => {
  return (
    <span
      className={cn(
        "inline-block bg-clip-text text-transparent bg-[linear-gradient(120deg,hsl(var(--muted-foreground))_38%,hsl(var(--foreground))_50%,hsl(var(--muted-foreground))_62%)] bg-[length:220%_100%]",
        !disabled && "animate-shine",
        className
      )}
    >
      {text}
    </span>
  );
};

export default ShinyText;
