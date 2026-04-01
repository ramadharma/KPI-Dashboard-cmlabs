export function NoticeBanner() {
  return (
    <section className="notice-banner">
      <div className="notice-banner__title">Data Source &amp; Usage Notice</div>
      <p className="notice-banner__text">
        All data is synchronized with the project management system at{' '}
        <a href="/" onClick={(event) => event.preventDefault()}>
          project.cmlabs.dev
        </a>{' '}
        and is used in collaboration with the evaluations of the team&apos;s daily
        activities.
      </p>
    </section>
  )
}
