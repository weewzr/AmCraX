import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'

vi.mock('../data/DataContext', () => ({
  useData: () => ({
    phase: 'ready',
    mode: 'SNAPSHOT',
    manifest: { exported_utc: '2026-04-01T00:00:00Z' },
    cases: [],
  }),
}))

const { SiteLayout } = await import('./SiteLayout')
const { NAV_GROUPS } = await import('./routes')

describe('SiteLayout public frame', () => {
  it('renders all 5 nav groups, search button, and theme toggle without removed chrome', () => {
    const html = renderToStaticMarkup(
      <MemoryRouter initialEntries={['/']}>
        <SiteLayout />
      </MemoryRouter>,
    )

    for (const g of NAV_GROUPS) {
      expect(html).toContain(g.label)
    }
    expect(NAV_GROUPS).toHaveLength(5)
    expect(html).toContain('Search')
    expect(html).toContain('Switch to light theme')

    expect(html).not.toContain('Open the platform')
    expect(html).not.toContain('Published results - static site')
    expect(html).not.toContain('static-notice')
    expect(html).not.toContain('basis-strip')
  })
})
