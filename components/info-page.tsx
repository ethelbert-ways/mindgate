import type { ReactNode } from 'react'
import { SiteFooter, SiteHeader } from '@/components/mindgate-shell'

export function InfoPage({ eyebrow, title, lead, children }: { eyebrow: string; title: ReactNode; lead: string; children: ReactNode }) {
  return <><SiteHeader /><main className="interior-main"><p className="eyebrow"><span className="eyebrow-rule" />{eyebrow}</p><h1>{title}</h1><p className="interior-lead">{lead}</p><div className="interior-prose">{children}</div></main><SiteFooter /></>
}
