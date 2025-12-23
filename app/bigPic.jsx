"use client";
import { useState } from "react";

export default function ImageFullscreen({ open, image, onClose, getImageSrc }) {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [dragging, setDragging] = useState(false);
    const [startPos, setStartPos] = useState({ x: 0, y: 0 });

    if (!open || !image) return null;

    const handleMouseDown = (e) => {
        setDragging(true);
        setStartPos({ x: e.clientX - position.x, y: e.clientY - position.y });
    };

    const handleMouseMove = (e) => {
        if (!dragging) return;
        setPosition({ x: e.clientX - startPos.x, y: e.clientY - startPos.y });
    };

    const handleMouseUp = () => setDragging(false);

    return (
        <div
            className="fixed inset-0 z-[9999] bg-black/90 flex items-center justify-center overflow-hidden"
            onClick={onClose}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
        >
            <img
                src={getImageSrc(image)}
                alt="fullscreen"
                draggable={false}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={handleMouseDown}
                className={`select-none max-w-screen max-h-screen ${
                    dragging ? "cursor-grabbing" : "cursor-grab"
                }`}
                style={{
                    transform: `translate(${position.x}px, ${position.y}px)`,
                    transition: dragging ? "none" : "transform 0.15s ease-out",
                }}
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
