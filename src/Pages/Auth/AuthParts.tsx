import type { ReactNode } from "react";

/* ---------- Icons ---------- */
const svgProps = {
  width: 17,
  height: 17,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const MailIcon = () => (
  <svg {...svgProps}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-10 6L2 7" />
  </svg>
);
export const LockIcon = () => (
  <svg {...svgProps}>
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);
export const UserIcon = () => (
  <svg {...svgProps}>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
export const CalendarIcon = () => (
  <svg {...svgProps}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);
export const UsersIcon = () => (
  <svg {...svgProps}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
export const EyeIcon = () => (
  <svg {...svgProps}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
export const EyeOffIcon = () => (
  <svg {...svgProps}>
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.5 18.5 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22" />
    <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
  </svg>
);
export const ChevronIcon = () => (
  <svg {...svgProps} width={15} height={15}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
export const LoginIcon = () => (
  <svg {...svgProps} width={22} height={22}>
    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
    <path d="m10 17 5-5-5-5" />
    <path d="M15 12H3" />
  </svg>
);
export const AddUserIcon = () => (
  <svg {...svgProps} width={22} height={22}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M19 8v6M22 11h-6" />
  </svg>
);

/* ---------- Field ---------- */
type FieldProps = {
  id: string;
  label: string;
  icon: ReactNode;
  error?: string;
  trailing?: ReactNode;
  children: ReactNode;
};

export function Field({ id, label, icon, error, trailing, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink-2">
        {label}
      </label>
      <div className="group relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted transition-colors group-focus-within:text-accent">
          {icon}
        </span>
        {children}
        {trailing}
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

// text-base keeps the input at 16px, so iPhones don't zoom in when you tap it
export const inputClass = (hasError: boolean, extra = "pr-3") =>
  [
    "w-full min-h-12 rounded-xl border bg-sunken py-3 pl-11 text-base text-ink placeholder:text-muted/70 outline-none transition-colors focus:bg-surface focus:ring-4",
    hasError
      ? "border-danger/60 focus:border-danger focus:ring-danger/15"
      : "border-line hover:border-line-strong focus:border-accent focus:ring-accent/15",
    extra,
  ].join(" ");

export const toggleClass =
  "absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg p-2.5 text-muted transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-accent";

export const submitClass =
  "mt-1 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-base font-semibold text-on-accent transition-colors hover:bg-accent-strong focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/25 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50";

/* ---------- Page shell: brand statement on the left, form card on the right ---------- */
export function AuthShell({
  title,
  icon,
  wide = false,
  footer,
  children,
}: {
  title: string;
  icon: ReactNode;
  wide?: boolean;
  footer: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      className={`mx-auto grid min-h-[calc(100dvh-8rem)] w-full max-w-5xl items-center gap-10 py-2 lg:gap-16 ${
        wide
          ? "lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]"
          : "lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)]"
      }`}
    >
      {/* Desktop only: the three circles echo the dots in the logo */}
      <div className="hidden lg:block">
        <p
          className={`font-semibold leading-[1.08] tracking-tight text-ink ${
            wide ? "text-4xl" : "text-5xl xl:text-6xl"
          }`}
        >
          More friends.
          <br />
          More moments.
        </p>
        <p className="mt-5 max-w-sm text-lg text-muted">
          Share what&apos;s on your mind with the people who matter to you.
        </p>
        <div className="mt-10 flex -space-x-3" aria-hidden="true">
          <span className="h-14 w-14 rounded-full bg-accent ring-4 ring-canvas" />
          <span className="h-14 w-14 rounded-full bg-accent/35 ring-4 ring-canvas" />
          <span className="h-14 w-14 rounded-full bg-sunken-2 ring-4 ring-canvas" />
        </div>
      </div>

      <div className="w-full rounded-3xl border border-line bg-surface p-6 shadow-xl sm:p-8">
        <div className="mb-6">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
            {icon}
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-ink">{title}</h1>
        </div>

        {children}

        <div className="mt-6 flex items-center gap-3 text-xs text-muted">
          <span className="h-px flex-1 bg-line" />
          or
          <span className="h-px flex-1 bg-line" />
        </div>
        <p className="mt-4 text-center text-sm text-muted sm:text-base">{footer}</p>
      </div>
    </div>
  );
}

export function LoadingOverlay() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-surface/80 backdrop-blur-sm"
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-line-strong border-t-accent" />
    </div>
  );
}
