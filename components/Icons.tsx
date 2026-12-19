export const SoundIcon = ({ on }: { on: boolean }) => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" stroke="none" />
    {on ? <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" /> : <path d="M16.5 9.5l5 5M21.5 9.5l-5 5" />}
  </svg>
);

const TikTokIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="currentColor"
      stroke="none"
      d="M16.6 3c.4 2.1 1.8 3.6 3.9 3.8v3a7.3 7.3 0 0 1-3.9-1.2v6.3a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v3.1a2.6 2.6 0 1 0 1.7 2.4V3z"
    />
  </svg>
);

const InstagramIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

export const SocialLinks = () => (
  <>
    <a className="square" href="https://www.tiktok.com/@budakkantor.ai" target="_blank" rel="noreferrer" aria-label="TikTok" data-track="sosmed_tiktok">
      <TikTokIcon />
    </a>
    <a className="square" href="https://www.instagram.com/budakkantor.ai" target="_blank" rel="noreferrer" aria-label="Instagram" data-track="sosmed_instagram">
      <InstagramIcon />
    </a>
  </>
);
