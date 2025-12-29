"use client";

export default function ImageFullscreen({ open, image, onClose, getImageSrc }) {
    if (!open || !image) return null;
    return (
        <div
            className="fixed inset-0 z-9999 bg-black/90 flex items-center justify-center overflow-hidden"
            onClick={onClose}

        >
            <img
                src={getImageSrc(image)}
                alt="fullscreen"
                draggable={false}
                className={"select-none max-w-screen max-h-screen"}
            />

            {/* دکمه بستن */}
            <button
                onClick={onClose}
                className="absolute top-6 right-6 text-white text-3xl font-bold"
            >
                ✕
            </button>
        </div>
    );
}
