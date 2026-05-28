import { cn } from "../../lib/utils";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  textColor?: string;
}

export function Logo({ className, size = 42, showText = true, textColor = "text-white" }: LogoProps) {
  return (
    <div className={cn("flex flex-col select-none", className)}>
      <span className={cn("font-display font-medium tracking-[0.15em] text-sm md:text-base leading-none transition-colors group-hover:text-gold-500 duration-500", textColor)}>
        FREITAS & SOUZA
      </span>
      <span className="font-sans text-[7.5px] uppercase tracking-[0.35em] text-gold-500 mt-1.5 font-semibold">
        Advogados Associados
      </span>
    </div>
  );
}
