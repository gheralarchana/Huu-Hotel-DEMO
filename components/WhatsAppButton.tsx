import { WhatsAppIcon } from './ActionIcons';

export function WhatsAppButton({ className }: { className: string }) {
  return (
    <a
      className={className}
      href="https://wa.me/6281958248919"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Hu'u Beach Front Hotel on WhatsApp"
    >
      <WhatsAppIcon />
      WhatsApp
    </a>
  );
}
