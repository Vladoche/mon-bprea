/** Counts text in the authored reading body only. Headings, navigation,
 * repeated summaries and decorative markup are outside the measurement. */
export function countCourseWords(html) {
  const reading = html
    .replace(/<!--[^]*?-->/g, ' ')
    .replace(/<(h[1-6]|script|style|svg|nav|template)\b[^>]*>[^]*?<\/\1>/gi, ' ')
    .replace(/<\w+\b[^>]*\bdata-volume-exclude(?:\s|=|>)[^>]*>[^]*?<\/[^>]+>/gi, ' ')
    .replace(/<\/?(?:strong|em|b|i|span|sub|sup|small|abbr)\b[^>]*>/gi, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(?:\w+|#\w+);/g, ' ');
  return (reading.match(/[\p{L}\p{N}]+(?:['’.,-][\p{L}\p{N}]+)*/gu) ?? []).length;
}
