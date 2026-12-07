// pdf.js est chargé seulement quand on affiche un PDF (le site reste léger).
// Le "worker" fait le décodage du PDF en arrière-plan.
export const loadPdfjs = async () => {
    const pdfjs = await import('pdfjs-dist');
    const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
    pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
    return pdfjs;
};
