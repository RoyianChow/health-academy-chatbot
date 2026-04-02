declare module "pdf-parse/lib/pdf-parse" {
  type PdfParseResult = {
    numpages: number;
    numrender: number;
    info?: unknown;
    metadata?: unknown;
    version?: string;
    text: string;
  };

  export default function pdfParse(
    dataBuffer: Buffer | Uint8Array
  ): Promise<PdfParseResult>;
}
