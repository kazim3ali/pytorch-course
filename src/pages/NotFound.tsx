import { Link } from 'react-router'
import { useTitle } from '@/lib/useTitle'

export function NotFoundPage() {
  useTitle('Page not found')
  return (
    <div className="wrap page">
      <h1>Page not found</h1>
      <p className="lede">There is nothing at this address. The link may be old or mistyped.</p>
      <p><Link className="button button--main" to="/lessons">See all lessons</Link></p>
    </div>
  )
}
