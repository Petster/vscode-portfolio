import { useEffect, useRef, useState } from "react";

export default function WorkCard({name, desc, url, img}) {
    const dialogRef = useRef(null);
    const [open, setOpen] = useState(false);
    const pressedBackdrop = useRef(false);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
        if (!open) return;
        // Lock page scroll while the dialog is open.
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = prev; };
    }, [open]);

    const onCardClick = (e) => {
        // Let links inside the description work normally.
        if (e.target.closest("a")) return;
        setOpen(true);
    };

    const onDialogClick = (e) => {
        // Close only if the press also started on the backdrop.
        if (e.target === dialogRef.current && pressedBackdrop.current) setOpen(false);
    };

    return (
        <div className="break-inside">
            <div className="bg-white shadow-md border-black border-2 mb-1 cursor-pointer" onClick={onCardClick}>
                <button type="button" className="block w-full" aria-haspopup="dialog" title={`Open ${name}`}>
                    <span className="sr-only">Open details for {name}</span><img alt={name} src={img} />
                </button>
                <div className="p-5">
                    <h5 className="text-gray-900 font-bold text-2xl tracking-tight mb-2">{name}</h5>
                    <p className="font-normal text-gray-700 mb-3" dangerouslySetInnerHTML={{ __html: desc}}></p>
                </div>
            </div>
            <dialog
                ref={dialogRef}
                aria-label={name}
                onMouseDown={(e) => { pressedBackdrop.current = e.target === dialogRef.current; }}
                onClick={onDialogClick}
                onClose={() => setOpen(false)}
                className="p-0 m-auto w-[min(72rem,95vw)] max-h-[90vh] bg-white border-2 border-black shadow-md backdrop:bg-black/70"
            >
                {open && (
                    <div className="relative flex flex-col md:flex-row">
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            title="Close"
                            className="absolute top-2 right-2 z-10 w-9 h-9 flex items-center justify-center bg-white border-2 border-black text-black text-xl font-bold leading-none hover:bg-gray-200"
                        >
                            <span aria-hidden="true">&times;</span>
                            <span className="sr-only">Close</span>
                        </button>
                        <div className="md:w-3/5 bg-gray-100 flex items-center justify-center border-b-2 md:border-b-0 md:border-r-2 border-black">
                            <img alt={name} src={img} className="w-full h-auto max-h-[45vh] md:max-h-[90vh] object-contain" />
                        </div>
                        <div className="md:w-2/5 p-5 md:pt-12 overflow-y-auto md:max-h-[90vh]">
                            <h5 className="text-gray-900 font-bold text-2xl tracking-tight mb-2 pr-10">{name}</h5>
                            <p className="font-normal text-gray-700 mb-3" dangerouslySetInnerHTML={{ __html: desc}}></p>
                            {url !== "" && (
                                <a rel="noreferrer" target="_blank" href={url} className="inline-block mt-2 px-4 py-2 border-2 border-black text-gray-900 font-bold hover:bg-gray-200">
                                    Visit site<span className="sr-only"> for {name}</span>
                                </a>
                            )}
                        </div>
                    </div>
                )}
            </dialog>
        </div>
    )
}
