// Pre-commit: stops a commit that changes a page's files while its sitemap date in src/lib/pages.ts is not today.
// For a change that does not deserve a new date (spacing, a typo): LEFTHOOK_EXCLUDE=sitemap-date git commit
import { execFileSync } from 'node:child_process'

const git = (...args: string[]) => execFileSync('git', args, { encoding: 'utf8' })

/** The files a page's content and links come from. */
const SOURCES: [RegExp, string][] = [
  [/^(src\/routes\/index\.tsx|messages\/.+\.json|src\/components\/(site|demo)\/|src\/lib\/site\.ts)/, '/'],
  [/^src\/(routes\/blog\/index|components\/blog\/(articles|blog-text))/, '/blog'],
  [/^src\/(routes\/blog\/how-to-stop-doomscrolling|components\/blog\/doomscrolling-text)/, '/blog/how-to-stop-doomscrolling'],
  [/^src\/(routes\/blog\/stop-scrolling-start-moving|components\/blog\/moving-text)/, '/blog/stop-scrolling-start-moving'],
  [/^src\/(routes\/blog\/how-to-focus-and-stop-scrolling|components\/blog\/focus-text)/, '/blog/how-to-focus-and-stop-scrolling'],
  [/^src\/(routes\/blog\/stop-scrolling-start-breathing|components\/blog\/breathing-text)/, '/blog/stop-scrolling-start-breathing'],
  [/^src\/(routes\/blog\/stop-scrolling-start-reading|components\/blog\/reading-)/, '/blog/stop-scrolling-start-reading'],
  [/^src\/(routes\/blog\/how-to-stop-scrolling-at-night|components\/blog\/night-)/, '/blog/how-to-stop-scrolling-at-night'],
  [/^src\/(routes\/earn-screen-time|components\/earn\/)/, '/earn-screen-time'],
  [/^src\/routes\/privacy\.tsx$/, '/privacy'],
  [/^src\/routes\/terms\.tsx$/, '/terms'],
]

const staged = git('diff', '--cached', '--name-only').split('\n').filter(Boolean)
// The dates as they will be committed, not as they are on disk.
const pages = git('show', ':src/lib/pages.ts')
const today = new Date().toLocaleDateString('sv') // YYYY-MM-DD in local time

const stale = SOURCES.flatMap(([files, path]) => {
  const changed = staged.filter((file) => files.test(file))
  if (!changed.length || pages.includes(`'${path}': '${today}'`)) return []
  return [`  '${path}': '${today}'   because of ${changed.join(', ')}`]
})

if (stale.length) {
  console.error(`Sitemap dates to move in PAGES (src/lib/pages.ts), then stage that file:\n${stale.join('\n')}`)
  console.error('No real change to the page? LEFTHOOK_EXCLUDE=sitemap-date git commit')
  process.exit(1)
}
