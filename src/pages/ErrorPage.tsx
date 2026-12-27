/** Shown when a page fails to load, most often because a new version was deployed while the tab was open. */
export function ErrorPage() {
  return (
    <main className="wrap page">
      <h1>This page did not load</h1>
      <p className="lede">Your connection may have dropped, or the site was just updated. Your progress is safe.</p>
      <p><button className="button button--main" onClick={() => location.reload()}>Reload the page</button></p>
    </main>
  )
}
