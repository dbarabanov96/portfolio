/**
 * EDIT ME: replace hrefs below with your real profile / channel links,
 * and swap reel items' href + thumbnail with your actual project videos.
 */
const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/", icon: "instagram" },
  { label: "Telegram", href: "https://t.me/", icon: "telegram" },
  { label: "Email", href: "mailto:hello@example.com", icon: "mail" },
  { label: "Vimeo", href: "https://vimeo.com/", icon: "vimeo" },
] as const;

const REEL = [
  {
    title: "Все сервисы в приложении Бренда 2026",
    tag: "AI Motion / App concept",
    duration: "01:12",
    href: "https://youtube.com/",
  },
  {
    title: "Lumina",
    tag: "3D / Product film",
    duration: "00:48",
    href: "https://vimeo.com/",
  },
  {
    title: "Neon Reel — AI VFX",
    tag: "AI / Compositing",
    duration: "01:35",
    href: "#",
  },
  {
    title: "Showcase — Cinema 4D",
    tag: "3D / Render",
    duration: "00:52",
    href: "#",
  },
];

function Icon({ name }: { name: string }) {
  switch (name) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "telegram":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M21 4L2.5 11.2c-.9.36-.9 1.64.02 1.98l4.6 1.66 1.78 5.4c.28.86 1.4 1.06 1.98.36l2.6-3.1 4.6 3.4c.78.58 1.9.16 2.1-.8L21.9 4.9c.2-.98-.78-1.76-1.9-.9z" />
          <path d="M8.6 14.4l9.8-8.2-11.5 6.9" />
        </svg>
      );
    case "mail":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
          <path d="M4.5 7l7.5 6 7.5-6" />
        </svg>
      );
    case "vimeo":
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M21 7.4c-.08 1.7-1.27 4.03-3.55 6.98C15.1 17.4 13 19.1 11.4 19.1c-1 0-1.84-.92-2.53-2.76L7.4 11.4c-.5-1.84-1.04-2.76-1.62-2.76-.13 0-.57.27-1.33.8L3.6 8.3c.83-.73 1.65-1.46 2.46-2.2C7.1 4.98 8.06 4.36 8.7 4.3c1.48-.14 2.4.87 2.73 3.03.36 2.32.6 3.77.74 4.33.4 1.86.85 2.79 1.34 2.79.38 0 .95-.6 1.7-1.8.76-1.2 1.16-2.11 1.22-2.74.11-1.04-.3-1.56-1.22-1.56-.44 0-.9.1-1.36.3.9-2.96 2.62-4.4 5.16-4.32 1.88.06 2.77 1.28 2.7 3.05z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Home() {
  return (
    <main className="page">
      <div className="grainOverlay" />

      <section className="hero">
        <div className="vignette" />

        <span className="eyebrow">
          <span className="recDot" />
          Showreel / 2026
        </span>

        <div className="frame">
          <span className="frameCorner tl" />
          <span className="frameCorner tr" />
          <span className="frameCorner bl" />
          <span className="frameCorner br" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/avatar.jpg" alt="Dmitrii Barabanov" />
        </div>

        <h1 className="name">Dmitrii Barabanov</h1>
        <p className="role">AI Motion Designer / 3D &amp; Motion Artist</p>

        <p className="bio">
          Motion Designer with 8 years of experience in 2D/3D animation and video
          production. I create commercials, branding and VFX content using After
          Effects, Cinema 4D, Blender and AI tools. Always looking for new
          creative challenges and opportunities to grow.
        </p>

        <div className="socials">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="socialLink"
              aria-label={s.label}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name={s.icon} />
            </a>
          ))}
        </div>

        <a className="contactBtn" href="mailto:hello@example.com">
          Contact
        </a>

        <div className="scrub">
          <div className="scrubTrack">
            <div className="scrubFill" />
            <div className="scrubTicks">
              {Array.from({ length: 24 }).map((_, i) => (
                <span key={i} className="scrubTick" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="reel">
        <div className="sectionHead">
          <div>
            <div className="sectionEyebrow">Selected work</div>
            <h2 className="sectionTitle">Reel</h2>
          </div>
          <span className="reelCount">
            {String(REEL.length).padStart(2, "0")} clips
          </span>
        </div>

        <div className="reelList">
          {REEL.map((item, i) => (
            <a
              key={item.title}
              href={item.href}
              className="reelItem"
              target="_blank"
              rel="noreferrer"
            >
              <span className="reelIndex">
                {String(i + 1).padStart(2, "0")}:00
              </span>
              <span className="reelThumb">
                <span className="playDot">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5.5v13l11-6.5-11-6.5z" />
                  </svg>
                </span>
              </span>
              <span className="reelInfo">
                <p className="reelTitle">{item.title}</p>
                <span className="reelTag">{item.tag}</span>
              </span>
              <span className="reelDuration">{item.duration}</span>
            </a>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>© 2026 Dmitrii Barabanov</span>
        <a className="footerLink" href="mailto:hello@example.com">
          hello@example.com
        </a>
      </footer>
    </main>
  );
}
