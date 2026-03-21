import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import "./modal.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

type ToastState = {
    text: string;
    visible: boolean;
};

type ModalContextType = {
    mouseModal(event: React.MouseEvent<HTMLButtonElement>, text: string): void;
};

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
    const [toast, setToast] = useState<ToastState>({ text: "", visible: false });
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const mouseModal = (_event: React.MouseEvent<HTMLButtonElement>, text: string) => {
        if (timerRef.current) clearTimeout(timerRef.current);

        setToast({ text, visible: true });

        timerRef.current = setTimeout(() => {
            setToast((prev) => ({ ...prev, visible: false }));
        }, 1500);
    };

    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    return (
        <ModalContext.Provider value={{ mouseModal }}>
            {children}
            <div className={`toast ${toast.visible ? "toast-visible" : "toast-hidden"}`}>
                <FontAwesomeIcon icon={faCheck} />
                <span> {toast.text}</span>
            </div>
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
