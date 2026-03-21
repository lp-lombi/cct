import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import "./modal.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";


type MouseModalProps = {
    id: number;
    position: { x: number; y: number };
    text: string;
    ms: number;
    onRemove: (id: number) => void;
};

function MouseModal({ id, position, text, ms, onRemove }: MouseModalProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const closeTimer = setTimeout(() => {
            ref.current?.classList.remove("open");
            ref.current?.classList.add("close");
        }, ms);

        const removeTimer = setTimeout(() => {
            onRemove(id);
        }, ms + 300);

        return () => {
            clearTimeout(closeTimer);
            clearTimeout(removeTimer);
        };
    }, [ms, id, onRemove]);

    return (
        <div
            ref={ref}
            className="mouse-modal open"
            style={{
                left: position.x + 10,
                top: position.y - 10,
            }}
        >
            <FontAwesomeIcon icon={faCheck} />
            <span> {text}</span>
        </div>
    );
}

type ModalContextType = {
    mouseModal(event: React.MouseEvent<HTMLButtonElement>, text: string): void;
};

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
    const modalIndex = useRef(0);
    const [modalsData, setModalsData] = useState<MouseModalProps[]>([]);

    const mouseModal = (event: React.MouseEvent<HTMLButtonElement>, text: string) => {
        const id = modalIndex.current++;
        setModalsData((prev) => [
            ...prev,
            { id, position: { x: event.clientX, y: event.clientY }, text, ms: 750, onRemove: removeModal },
        ]);
    };

    const removeModal = (id: number) => {
        setModalsData((prev) => prev.filter((m) => m.id !== id));
    };

    return (
        <ModalContext.Provider value={{ mouseModal }}>
            {children}
            {modalsData.map((modal) => (
                <MouseModal
                    key={modal.id}
                    id={modal.id}
                    position={modal.position}
                    text={modal.text}
                    ms={modal.ms}
                    onRemove={removeModal}
                />
            ))}
        </ModalContext.Provider>
    );
};

export const useModal = () => {
    const context = useContext(ModalContext);
    if (!context) {
        throw new Error("useModal must be used within a ModalProvider");
    }
    return context;
};
