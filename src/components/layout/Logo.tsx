import { cn } from "../../lib/utils";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
  textColor?: string;
}

export function Logo({ className, size = 42, showText = true, textColor = "text-white" }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3 select-none", className)}>
      <img
        src="/logo.avif"
        alt="Freitas e Souza Advogados Logo"
        style={{ height: `${size}px` }}
        className="w-auto object-contain shrink-0 rounded-sm"
      />
      {showText && (
        <div className="flex flex-col">
          <span className={cn("font-display font-medium tracking-[0.15em] text-sm md:text-base leading-none transition-colors group-hover:text-gold-500 duration-500", textColor)}>
            FREITAS & SOUZA
          </span>
          <span className="font-sans text-[7.5px] uppercase tracking-[0.3em] text-gold-500 mt-1.5 font-semibold">
            Advogados Associados
          </span>
        </div>
      )}
    </div>
  );
}
