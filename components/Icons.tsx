type Props = { className?: string };

/** Brand marks that Lucide does not ship. */
export const WhatsAppIcon = ({ className = "size-5" }: Props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12.04 2A9.9 9.9 0 0 0 3.5 16.9L2 22l5.25-1.38A9.93 9.93 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.21 8.21 0 1 1 6.98 3.86Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.13-.17.24-.64.8-.78.96-.14.17-.29.19-.53.06a6.72 6.72 0 0 1-3.36-2.93c-.25-.44.25-.4.72-1.35.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.17 0-.43.06-.65.31-.23.25-.86.84-.86 2.05 0 1.2.88 2.37 1 2.53.12.17 1.73 2.64 4.19 3.7 1.56.68 2.17.73 2.95.62.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.18-.06-.1-.23-.16-.47-.28Z" />
  </svg>
);

export const InstagramIcon = ({ className = "size-5" }: Props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={className}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" stroke="none" />
  </svg>
);

export const FacebookIcon = ({ className = "size-5" }: Props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M14 8.5V6.6c0-.9.2-1.4 1.5-1.4H17V2.2C16.3 2.1 15.400 2 14.500 2 11.700 2 10 3.700 10 6.300v2.200H7V12h3v10h4V12h2.800l.5-3.500H14Z" />
  </svg>
);
