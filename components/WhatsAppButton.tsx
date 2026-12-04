import { WhatsAppIcon } from './ActionIcons';

export function WhatsAppButton({ className }: { className: string }) {
  return (
    <a
      className={className}
      href="https://wa.me/6281234567890"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Hu'u Beach Front Hotel on WhatsApp"
    >
      <WhatsAppIcon />
      WhatsApp
    </a>
  );
}
