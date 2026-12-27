type SmoothMainProps = {
  children: React.ReactNode;
  className?: string;
};

/** Plain server markup: page text must be readable before any script loads. */
export function SmoothMain({ children, className }: SmoothMainProps) {
  return <main className={className}>{children}</main>;
}
