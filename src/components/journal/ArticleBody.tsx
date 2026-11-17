import { Plate } from '@/components/ui/Plate'
import type { ArticleBlock } from '@/data/types'
import { ratioFor } from '@/lib/content'

/** Renders an article's typed blocks in a calm reading column (about 65 characters per line). */
export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="max-w-[65ch]">
      {blocks.map((block, i) => {
        if (block.type === 'h2') {
          return (
            <h2 key={i} className="mt-14 text-title first:mt-0">
              {block.text}
            </h2>
          )
        }
        if (block.type === 'image') {
          return (
            <Plate
              key={i}
              reveal
              image={block.image}
              ratio={ratioFor(block.image)}
              sizes="(width >= 64rem) 50vw, 100vw"
              caption={block.caption}
              className="my-12"
              frameClassName="max-h-[70svh]"
            />
          )
        }
        return (
          <p key={i} className="mt-6 text-[1.0625rem] leading-[1.75] text-ink first:mt-0">
            {block.text}
          </p>
        )
      })}
    </div>
  )
}
