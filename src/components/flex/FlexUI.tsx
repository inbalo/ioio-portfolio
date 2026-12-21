import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const FlexLogo = () => (
  <span className="flex-logo" aria-label="Flex">
    <span aria-hidden="true" />
    flēx
  </span>
);

export const BrowserFrame = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn("flex-browser", className)}>
    <div className="flex-browser-bar" aria-hidden="true">
      <i /><i /><i />
      <span>flexstorage.com/book</span>
    </div>
    {children}
  </div>
);

export const PhoneFrame = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cn("flex-phone-frame", className)}>
    <div className="flex-phone-screen">{children}</div>
  </div>
);

export const FlexTopBar = ({ step, showStepLabel = true }: { step: number; showStepLabel?: boolean }) => (
  <div className="flex-topbar">
    <FlexLogo />
    <div className="flex-progress" aria-label={`Step ${step} of 7`}>
      {showStepLabel && <span className="flex-step-label">Step {step} of 7</span>}
      <span className="flex-progress-segments" aria-hidden="true">
        {Array.from({ length: 7 }, (_, index) => (
          <i key={index} className={index < step ? "is-complete" : undefined} />
        ))}
      </span>
    </div>
  </div>
);

export const PricePill = ({ children, from = false }: { children: ReactNode; from?: boolean }) => (
  <span className="flex-price-pill">
    {from && <span>from </span>}
    <strong>{children}</strong>
  </span>
);

export const OptionCard = ({
  icon,
  title,
  subtitle,
  price,
  selected = false,
  badge,
}: {
  icon?: ReactNode;
  title: string;
  subtitle: string;
  price: ReactNode;
  selected?: boolean;
  badge?: string;
}) => (
  <div className={cn("flex-option-card", selected && "is-selected")}>
    {badge && <span className="flex-option-badge">{badge}</span>}
    {icon && <div className="flex-option-icon">{icon}</div>}
    <p className="flex-option-title">{title}</p>
    <p>{subtitle}</p>
    {price}
  </div>
);

export const OptionRow = ({
  title,
  subtitle,
  price,
  selected = false,
  badge,
  end,
}: {
  title: ReactNode;
  subtitle?: string;
  price?: ReactNode;
  selected?: boolean;
  badge?: string;
  end?: ReactNode;
}) => (
  <div className={cn("flex-option-row", selected && "is-selected")}>
    <div>
      <p className="flex-option-title">{title}{badge && <span className="flex-inline-badge">{badge}</span>}</p>
      {subtitle && <p>{subtitle}</p>}
    </div>
    {price}
    {end}
  </div>
);

export const HintBox = ({ children }: { children: ReactNode }) => <p className="flex-hint-box">{children}</p>;

/** Visual product control, intentionally not an interactive portfolio button. */
export const PrimaryButton = ({ children, fullWidth = false }: { children: ReactNode; fullWidth?: boolean }) => (
  <span className={cn("flex-primary-button", fullWidth && "is-full")}>{children}</span>
);

/** Visual product control, intentionally not an interactive portfolio link. */
export const SkipLink = ({ children }: { children: ReactNode }) => <span className="flex-skip-link">{children}</span>;

export const TrailerDrawing = ({ size = "medium" }: { size?: "small" | "medium" | "large" }) => (
  <svg className={cn("flex-trailer", `is-${size}`)} viewBox="0 0 200 76" aria-hidden="true">
    <rect x="38" y="10" width="116" height="48" rx="5" fill="hsl(var(--flex-navy))" />
    <rect x="137" y="17" width="9" height="34" rx="2" fill="hsl(var(--flex-yellow))" />
    <line x1="40" y1="34" x2="133" y2="34" stroke="hsl(var(--flex-navy-detail))" strokeWidth="1.5" />
    <circle cx="73" cy="61" r="8" fill="hsl(var(--flex-device))" />
    <circle cx="73" cy="61" r="3" fill="hsl(var(--flex-line))" />
    <circle cx="96" cy="61" r="8" fill="hsl(var(--flex-device))" />
    <circle cx="96" cy="61" r="3" fill="hsl(var(--flex-line))" />
    <line x1="20" y1="55" x2="40" y2="55" stroke="hsl(var(--flex-navy))" strokeWidth="4" />
  </svg>
);

const summaryRows: [string, string, boolean?][] = [
  ["Size", "7′ × 14′"],
  ["Period", "Next step", true],
  ["Location", "—", true],
  ["Add-ons", "—", true],
];

export const SummaryPanel = () => (
  <aside className="flex-summary-panel" aria-label="Your Flex summary">
    <p className="flex-summary-title">Your Flex</p>
    {summaryRows.map(([label, value, dimmed]) => (
      <div className={cn("flex-summary-row", dimmed && "is-dimmed")} key={label}>
        <span>{label}</span><strong>{value}</strong>
      </div>
    ))}
    <div className="flex-summary-total"><span>From<small>per month</small></span><strong>$200</strong></div>
  </aside>
);

export const MiniCalendar = () => (
  <div className="flex-calendar-wrap">
    <div className="flex-calendar" aria-label="Delivery date: the 18th is selected">
      {Array.from({ length: 30 }, (_, index) => index + 1).map((day) => (
        <span key={day} className={cn(day < 18 && "is-unavailable", day === 18 && "is-selected")} aria-current={day === 18 ? "date" : undefined}>{day}</span>
      ))}
    </div>
    <div className="flex-time-slots" aria-label="Arrival window: 9:30 to 11:00 is selected">
      <span>7:30–9:00</span><span className="is-selected">9:30–11:00</span><span>12:30–14:00</span>
    </div>
  </div>
);

export const FormField = ({ children, prefilled = false, multiline = false }: { children: ReactNode; prefilled?: boolean; multiline?: boolean }) => (
  <div className={cn("flex-form-field", prefilled && "is-prefilled", multiline && "is-multiline")}>
    <span>{children}</span>{prefilled && <Check aria-hidden="true" />}
  </div>
);
