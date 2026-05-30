export default function Footer() {
  return (
    <footer className="py-12 px-8 sm:px-12 lg:px-20 border-t border-ink/5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="font-heading text-sm text-ink-muted">
            Built with intention by{' '}
            <span className="font-semibold text-ink">Chukwuma Miracle</span>
          </p>
          <p className="annotation text-lg text-ink-muted mt-1">
            proof of work &mdash; not proof of talk
          </p>
        </div>
        <p className="font-heading text-xs text-ink-muted tracking-wider uppercase">
          &copy; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
