// Redactionele placeholders uit Portable Text halen, gedeeld door cases (getProjects) en
// insights-posts (getPosts). Een placeholder is alles tussen vierkante haken: "[X]%",
// "[CONCEPT – naam invullen]", "[Placeholder: voorbeeldpagina …]" (hasPlaceholder in
// src/lib/case-view.ts). Die mogen nooit op een pagina komen.
import { type PortableTextBlock } from '@sanity/types';
import { hasPlaceholder, isEmptyBlock, isTextBlock, plainText } from '@/lib/case-view';

// Een tekstblok (alinea, kop of één lijstitem) met een placeholder gaat er in zijn geheel
// uit; half ingevulde zinnen lezen slechter dan een ontbrekende. Daarnaast:
// - textSection: weg als de titel een placeholder heeft of als er na het filter geen tekst
//   overblijft (anders staat er een losse kop);
// - callout en knop: weg als de tekst, het label of de link een placeholder heeft;
// - afbeelding: blijft staan, maar een alt-tekst met een placeholder wordt leeggemaakt.
export function withoutPlaceholderBlocks(blocks: PortableTextBlock[]): PortableTextBlock[] {
  return blocks.flatMap((block): PortableTextBlock[] => {
    if (isTextBlock(block)) return hasPlaceholder(plainText(block)) ? [] : [block];
    const fields = block as Record<string, unknown>;
    const text = (key: string) => (typeof fields[key] === 'string' ? (fields[key] as string) : undefined);
    switch (block._type) {
      case 'textSection': {
        if (hasPlaceholder(text('title'))) return [];
        const body = Array.isArray(fields.body) ? withoutPlaceholderBlocks(fields.body as PortableTextBlock[]) : [];
        return hasContent(body) ? [{ ...block, body }] : [];
      }
      case 'callout':
        return [text('text'), text('label')].some(hasPlaceholder) ? [] : [block];
      case 'button':
        return [text('label'), text('href')].some(hasPlaceholder) ? [] : [block];
      case 'image':
        return hasPlaceholder(text('alt')) ? [{ ...block, alt: undefined }] : [block];
      default:
        return [block];
    }
  });
}

// Lege alinea's tellen niet als inhoud, een afbeelding of embed wel.
export function hasContent(blocks: PortableTextBlock[]): boolean {
  return blocks.some((block) => !isEmptyBlock(block));
}
