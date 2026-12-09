interface BotanicalMarkProps { className?: string; }
export function BotanicalMark({className='w-5 h-5'}: BotanicalMarkProps) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <path d="M11 6.5a6 6 0 1 0 0 11M13 6.5a6 6 0 1 1 0 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M8 12h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>;
}
