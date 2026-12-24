interface IconProps {
  size?: number;
}

function Stroke({
  size = 20,
  width = 2,
  round = false,
  children,
}: IconProps & { width?: number; round?: boolean; children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap={round ? 'round' : undefined}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function PlayIcon({ size = 15 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7 4v16l13-8z" />
    </svg>
  );
}

/** The larger play symbol shown over the game art. */
export function PlayArtIcon({ size = 30 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 4.5v15l12-7.5z" />
    </svg>
  );
}

export function ArrowIcon({ size = 18 }: IconProps) {
  return (
    <Stroke size={size} width={2.2}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Stroke>
  );
}

export function DownIcon({ size = 18 }: IconProps) {
  return (
    <Stroke size={size}>
      <path d="M6 9l6 6 6-6" />
    </Stroke>
  );
}

export function MailIcon({ size = 20 }: IconProps) {
  return (
    <Stroke size={size}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </Stroke>
  );
}

export function MenuIcon({ size = 22 }: IconProps) {
  return (
    <Stroke size={size} round>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Stroke>
  );
}

export function CloseIcon({
  size = 16,
  width = 2.2,
}: IconProps & { width?: number }) {
  return (
    <Stroke size={size} width={width} round>
      <path d="M6 6l12 12M18 6L6 18" />
    </Stroke>
  );
}

export function ExpandIcon({ size = 16 }: IconProps) {
  return (
    <Stroke size={size} width={2.2} round>
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </Stroke>
  );
}

export function InstagramIcon({ size = 21 }: IconProps) {
  return (
    <Stroke size={size}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </Stroke>
  );
}

export function LinkedInIcon({ size = 21 }: IconProps) {
  return (
    <Stroke size={size}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V17M8 7.2v.2M12 17v-6.5M12 13.5c0-1.8 1-2.9 2.4-2.9 1.5 0 2.1 1 2.1 2.7V17" />
    </Stroke>
  );
}

export function XIcon({ size = 19 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
