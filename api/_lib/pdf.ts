/** Extracts the text layer of a PDF (base64). Scanned PDFs (images only) return little or no text. */
export async function pdfToText(base64: string): Promise<string> {
  const { extractText, getDocumentProxy } = await import('unpdf');
  const bytes = new Uint8Array(Buffer.from(base64, 'base64'));
  const pdf = await getDocumentProxy(bytes);
  const { text } = await extractText(pdf, { mergePages: true });
  return (Array.isArray(text) ? text.join('\n') : text).replace(/\s+\n/g, '\n').trim();
}
