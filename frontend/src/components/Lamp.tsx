import { useRef, useState } from "react";
import type { PointerEvent } from "react";

interface LampProps {
    isOn: boolean;
    onToggle: () => void;
}

export default function Lamp({
    isOn,
    onToggle
}: LampProps) {

    const [pull, setPull] = useState(0);
    const startY = useRef<number | null>(null);

    const handlePointerDown = (
        e: PointerEvent<HTMLButtonElement>
    ) => {
        startY.current = e.clientY;
        e.currentTarget.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (
        e: PointerEvent<HTMLButtonElement>
    ) => {
        if (startY.current === null) return;

        const distance = e.clientY - startY.current;

        setPull(Math.max(0, Math.min(distance, 70)));
    };

    const handlePointerUp = (
        e: PointerEvent<HTMLButtonElement>
    ) => {
        if (
            startY.current !== null &&
            e.clientY - startY.current >= 30
        ) {
            onToggle();
        }

        startY.current = null;
        setPull(0);
    };

    return (
        <div className={`lamp ${isOn ? "on" : ""}`}>

            <div className="lamp-wire" />

            <div className="lamp-shade" />

            <div className="lamp-bulb" />

            <div className="lamp-glow" />

            <button
                type="button"
                className="lamp-cord"
                aria-label="Toggle lamp"
                aria-pressed={isOn}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={() => {
                    startY.current = null;
                    setPull(0);
                }}
                onClick={(e) => {
                    if (e.detail === 0) onToggle();
                }}
                style={{
                    height: `${55 + pull}px`
                }}
            >
                <span className="cord-knob" />
            </button>

        </div>
    );
}