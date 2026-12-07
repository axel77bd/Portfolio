import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { loadPdfjs } from '../lib/pdf';


// Affiche un PDF page par page, comme un carrousel :
// flèches, points, flèches du clavier et glissement du doigt sur mobile.
const PdfCarousel = ({ url, nom }) => {
    const canvasRef = useRef(null);
    const boxRef = useRef(null);
    const renderTask = useRef(null);
    const touchX = useRef(null);
    const [pdf, setPdf] = useState(null);
    const [page, setPage] = useState(1);
    const [error, setError] = useState(null);

    // 1) Chargement du document
    useEffect(() => {
        let doc;
        let cancelled = false;
        loadPdfjs()
            .then((pdfjs) => pdfjs.getDocument({ url }).promise)
            .then((d) => {
                doc = d;
                if (!cancelled) setPdf(d);
            })
            .catch((e) => !cancelled && setError(e.message));
        return () => {
            cancelled = true;
            doc?.destroy();
        };
    }, [url]);

    // 2) Dessin de la page courante dans le canvas, à la largeur de la fenêtre
    useEffect(() => {
        if (!pdf) return;
        let cancelled = false;
        pdf.getPage(page).then((p) => {
            if (cancelled) return;
            const canvas = canvasRef.current;
            const width = boxRef.current.clientWidth;
            const base = p.getViewport({ scale: 1 });
            const ratio = window.devicePixelRatio || 1;
            const viewport = p.getViewport({ scale: (width / base.width) * ratio });

            canvas.width = viewport.width;
            canvas.height = viewport.height;
            canvas.style.width = `${width}px`;

            renderTask.current?.cancel(); // on arrête le dessin de la page précédente
            renderTask.current = p.render({ canvas, canvasContext: canvas.getContext('2d'), viewport });
            renderTask.current.promise.catch(() => {}); // une annulation n'est pas une erreur
        });
        return () => {
            cancelled = true;
        };
    }, [pdf, page]);

    const total = pdf?.numPages ?? 0;
    const go = useCallback((n) => setPage((cur) => Math.min(Math.max(cur + n, 1), total || 1)), [total]);

    // Flèches du clavier
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'ArrowLeft') go(-1);
            if (e.key === 'ArrowRight') go(1);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [go]);

    if (error) {
        return <p className="text-error text-sm">Impossible d'afficher le PDF : {error}</p>;
    }

    const arrow = 'btn btn-circle btn-sm md:btn-md absolute top-1/2 -translate-y-1/2 bg-base-100/90 border-base-300 shadow-md disabled:opacity-0';

    return (
        <div className="flex flex-col gap-4">
            <div
                ref={boxRef}
                className="relative w-full bg-base-200 rounded-xl overflow-hidden"
                onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
                onTouchEnd={(e) => {
                    const dx = e.changedTouches[0].clientX - touchX.current;
                    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
                }}
            >
                {!pdf && (
                    <div className="flex justify-center items-center h-96">
                        <span className="loading loading-spinner loading-lg text-brand"></span>
                    </div>
                )}
                <canvas ref={canvasRef} className={`block mx-auto shadow ${pdf ? '' : 'hidden'}`} />

                <button type="button" className={`${arrow} left-2`} onClick={() => go(-1)} disabled={page <= 1} aria-label="Page précédente">
                    <ChevronLeft className="w-5 h-5" />
                </button>
                <button type="button" className={`${arrow} right-2`} onClick={() => go(1)} disabled={page >= total} aria-label="Page suivante">
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>

            {total > 0 && (
                <div className="flex flex-col items-center gap-3">
                    {/* Un point par page (s'il n'y en a pas trop), sinon juste le compteur */}
                    {total <= 20 && (
                        <div className="flex flex-wrap justify-center gap-2">
                            {Array.from({ length: total }, (_, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={() => setPage(i + 1)}
                                    aria-label={`Page ${i + 1}`}
                                    className={`h-2.5 rounded-full transition-all ${page === i + 1 ? 'w-6 bg-brand' : 'w-2.5 bg-base-300 hover:bg-brand-soft'}`}
                                />
                            ))}
                        </div>
                    )}
                    <div className="flex items-center gap-4 text-sm">
                        <span className="font-semibold">Page {page} / {total}</span>
                        <a href={`${url}?download=${encodeURIComponent(nom)}`} className="btn btn-xs btn-outline rounded-full gap-1">
                            <Download className="w-3 h-3" /> Télécharger
                        </a>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PdfCarousel;
