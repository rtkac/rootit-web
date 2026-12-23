import { Link, type LinkProps } from '@tanstack/react-router'

/** A sentence of an article, where [words](/path) becomes a link in the reader's language. */
export function Linked({ text }: { text: string }) {
  // Splitting on the two captured parts gives text, words, path, text and so on.
  const parts = text.split(/\[([^\]]+)\]\(([^)]+)\)/)
  return parts.map((part, i) => {
    if (i % 3 === 2) return null
    if (i % 3 === 0) return part
    return (
      <Link key={parts[i + 1]} to={parts[i + 1] as LinkProps['to']} className="text-forest underline underline-offset-4">
        {part}
      </Link>
    )
  })
}
