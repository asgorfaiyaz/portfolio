import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SOCIAL_LINKS, type SocialLink } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const ICONS: Record<
  SocialLink["icon"],
  React.ComponentType<{ className?: string }>
> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  x: FaXTwitter,
  youtube: FaYoutube,
};

interface SocialLinksProps {
  variant?: "pills" | "icons";
  className?: string;
}

export function SocialLinks({ variant = "pills", className }: SocialLinksProps) {
  if (variant === "icons") {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        {SOCIAL_LINKS.map((link) => {
          const Icon = ICONS[link.icon];
          return (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} profile`}
              title={link.label}
              className="flex size-8 items-center justify-center rounded-lg border border-border bg-surface-raised/60 text-foreground-muted transition-colors hover:border-border-hover hover:text-foreground"
            >
              <Icon className="size-3.5" />
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {SOCIAL_LINKS.map((link) => {
        const Icon = ICONS[link.icon];
        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label}: ${link.handle}`}
            className="group inline-flex items-center gap-2 rounded-lg border border-border/80 bg-surface-raised/50 px-3 py-2 text-xs font-medium text-foreground-muted transition-colors hover:border-border-hover hover:bg-surface-overlay hover:text-foreground"
          >
            <Icon className="size-3.5" />
            <span>{link.label}</span>
            <ArrowUpRight className="size-3 opacity-50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        );
      })}
    </div>
  );
}
