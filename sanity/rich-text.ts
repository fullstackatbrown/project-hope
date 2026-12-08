import type { PortableTextBlock } from 'next-sanity';

export type RichText = PortableTextBlock[];

// Writes rich text by hand, with **two asterisks** around anything bold
export function richText(...paragraphs: string[]): RichText {
  return paragraphs.map((paragraph, index) => ({
    _key: `paragraph-${index + 1}`,
    _type: 'block',
    style: 'normal',
    markDefs: [],
    children: paragraph
      .split('**')
      .map((text, part) => ({
        _key: `text-${part + 1}`,
        _type: 'span',
        text,
        marks: part % 2 ? ['strong'] : [],
      }))
      .filter(({ text }) => text),
  }));
}
