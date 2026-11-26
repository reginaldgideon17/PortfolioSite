const socialProfiles = [
  {
    name: 'GitHub',
    url: 'https://github.com/reginaldgideon17',
    label: 'GH',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/gideon-reginald-sowah-25b103365',
    label: 'in',
  },
]

export default function SocialLinks() {
  return (
    <div className="social-block">
      <span className="social-heading">FIND ME ELSEWHERE</span>
      <div className="social-links">
        {socialProfiles.map((profile) => (
          <a
            className="social-link"
            href={profile.url}
            key={profile.name}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit my ${profile.name} profile (opens in a new tab)`}
          >
            <span className={`social-icon social-icon-${profile.name.toLowerCase()}`} aria-hidden="true">
              {profile.label}
            </span>
            <span>{profile.name}</span>
            <span className="social-external" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </div>
  )
}
