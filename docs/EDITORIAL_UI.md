# Editorial Atlas — presentation experiment

This branch changes only Custom UI presentation: ivory paper, graphite navigation, signal red, Georgia display typography, system monospace, existing Lucide icons with hover/selection transformations, bounded staggered entrances, and a monochrome topology and chart palette. No dependency additions or resolver changes.

The graph keeps ELK layout, fixed node geometry, React Flow handles and explicit markers. The theme does not transform its viewport or graph ancestors. Reduced-motion preference disables decorative motion and existing edge animation.

Acceptance before deployment: run frontend npm ci --include=dev and npm run build; root npm test and forge lint. Check all 13 workspaces in the actual Forge iframe, desktop and narrow widths, both graph orientations and selected failure propagation, Rovo launch on the enabled demo site, chart tooltips, keyboard navigation and reduced-motion. Visual and runtime acceptance is not implied by this source commit.
