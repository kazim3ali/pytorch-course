import { useState } from 'react'
import { Choice, Demo, range } from './kit'

const views = {
  original: { rows: 3, cols: 4, at: (i: number) => i, note: 'x has shape (3, 4). Rows sit one after another in memory.', code: 'x = torch.arange(12).reshape(3, 4)' },
  reshape: { rows: 4, cols: 3, at: (i: number) => i, note: 'reshape keeps the reading order 0, 1, 2… and only moves the line breaks. Rows of x are cut up.', code: 'x.reshape(4, 3)' },
  transpose: { rows: 4, cols: 3, at: (i: number) => (i % 3) * 4 + Math.floor(i / 3), note: 'Transpose swaps the axes, so each old row becomes a column. Same shape as the reshape, different contents.', code: 'x.T' },
}

export default function ReshapeTranspose() {
  const [view, setView] = useState<keyof typeof views>('original')
  const v = views[view]
  return (
    <Demo title="Reshape is not transpose" hint="Both give shape (4, 3). Follow the shaded first row to see why they are not the same.">
      <Choice label="Show" value={view} onChange={setView} options={[['original', 'Original'], ['reshape', 'Reshape'], ['transpose', 'Transpose']]} />
      <p><code>{v.code}</code></p>
      <div className="cells" style={{ gridTemplateColumns: `repeat(${v.cols}, 3rem)` }} role="img" aria-label={`Grid with ${v.rows} rows: ${range(v.rows).map((r) => range(v.cols).map((c) => v.at(r * v.cols + c)).join(' ')).join('; ')}`}>
        {range(12).map((i) => <span key={i} className={v.at(i) < 4 ? 'cell is-hot' : 'cell'}>{v.at(i)}</span>)}
      </div>
      <p className="verdict" role="status">{v.note}</p>
    </Demo>
  )
}
