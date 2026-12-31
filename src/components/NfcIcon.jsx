export default function NfcIcon({ name, className = "w-7 h-7" }) {
  const paths = {
    tap: <><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2M3 7a7 7 0 0 0 0 10m18-10a7 7 0 0 1 0 10"/></>,
    bolt: <path d="m13 2-9 12h7l-1 8 10-12h-8l1-8Z"/>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c4 4 4 14 0 18-4-4-4-14 0-18Z"/></>,
    link: <><path d="m10 13 4-4m-6 7-2 2a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m6 0 2-2a4 4 0 0 1 6 6l-4 4a4 4 0 0 1-6 0" transform="translate(1 0) scale(.92)"/></>,
    edit: <><path d="M12 20H4V4h12v7M15 19l6-6-3-3-6 6v3h3Z"/><path d="M7 8h5M7 12h3"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/></>,
    nfc: <><path d="M5 7a7 7 0 0 1 0 10M9 4a11 11 0 0 1 0 16M13 1a15 15 0 0 1 0 22"/></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  };
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
