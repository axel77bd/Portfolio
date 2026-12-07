import React, { useEffect, useRef, useState } from 'react';
import { FileText } from 'lucide-react';
import { loadPdfjs } from '../lib/pdf';

// Miniature de la 1re page d'un PDF, dessinée dans un canvas.
// La miniature n'est calculée que lorsqu'elle arrive à l'écran.
// ratio : proportions de la miniature ("1.414/1" = A4 à l'horizontale)
const PdfThumbnail = ({ url, alt, ratio = '1.414/1' }) => {
    const boxRef = useRef(null);
    const canvasRef = useRef(null);
    const [state, setState] = useState('attente'); // attente | pret | erreur

    useEffect(() => {
        let doc;
        let cancelled = false;

        const draw = async () => {
            try {
                const pdfjs = await loadPdfjs();
                doc = await pdfjs.getDocument({ url }).promise;
                const page = await doc.getPage(1);
                if (cancelled) return;

                const canvas = canvasRef.current;
                const width = boxRef.current.clientWidth;
                const base = page.getViewport({ scale: 1 });
                const ratio = window.devicePixelRatio || 1;
                const viewport = page.getViewport({ scale: (width / base.width) * ratio });
                canvas.width = viewport.width;
                canvas.height = viewport.height;

                await page.render({ canvas, canvasContext: canvas.getContext('2d'), viewport }).promise;
                if (!cancelled) setState('pret');
            } catch {
                if (!cancelled) setState('erreur');
            }
        };

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                observer.disconnect();
                draw();
            }
        }, { rootMargin: '200px' });
        observer.observe(boxRef.current);

        return () => {
            cancelled = true;
            observer.disconnect();
            doc?.destroy();
        };
    }, [url]);

    return (
        <div ref={boxRef} className="relative w-full bg-white overflow-hidden" style={{ aspectRatio: ratio }}>
            <canvas
                ref={canvasRef}
                role="img"
                aria-label={alt}
                className={`w-full h-full object-contain transition-opacity duration-500 ${state === 'pret' ? 'opacity-100' : 'opacity-0'}`}
            />
            {state !== 'pret' && (
                <div className="absolute inset-0 flex items-center justify-center bg-base-200">
                    {state === 'erreur'
                        ? <FileText className="w-10 h-10 text-base-content/30" />
                        : <span className="loading loading-spinner text-brand"></span>}
                </div>
            )}
        </div>
    );
};

export default PdfThumbnail;
