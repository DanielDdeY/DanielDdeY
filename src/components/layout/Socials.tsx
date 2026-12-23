import { profile } from '../../data/profile'
export function Socials() {
  return (
    <>
      <a href={profile.github} target="_blank" rel="noreferrer">
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.25.8-.56V20.6c-3.3.72-4-1.38-4-1.38-.54-1.36-1.31-1.72-1.31-1.72-1.08-.74.08-.73.08-.73 1.19.1 1.82 1.23 1.82 1.23 1.06 1.8 2.78 1.28 3.45.98.11-.77.41-1.29.75-1.59-2.63-.3-5.4-1.32-5.4-5.86 0-1.3.46-2.36 1.22-3.2-.12-.3-.53-1.51.12-3.15 0 0 1-.31 3.25 1.22a11.3 11.3 0 0 1 5.92 0c2.26-1.53 3.26-1.22 3.26-1.22.64 1.64.24 2.85.12 3.15a4.63 4.63 0 0 1 1.22 3.2c0 4.55-2.77 5.55-5.42 5.85.43.37.81 1.1.81 2.22v3.24c0 .31.22.67.82.56A11.7 11.7 0 0 0 12 .6Z" />
        </svg>
        GitHub
      </a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer">
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <rect width="24" height="24" rx="3" fill="currentColor" />
          <path
            fill="var(--background)"
            d="M4 9h3.3v11H4zM9.7 9h3.15v1.5h.05c.51-.93 1.61-1.79 3.28-1.79 3.43 0 4.05 2.22 4.05 5.12V20h-3.32v-5.47c0-1.3-.03-2.99-1.84-2.99-1.84 0-2.06 1.4-2.06 2.91V20H9.7Z"
          />
          <circle cx="5.65" cy="5.6" r="1.95" fill="var(--background)" />
        </svg>
        LinkedIn
      </a>
    </>
  )
}
