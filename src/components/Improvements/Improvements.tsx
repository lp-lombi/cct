import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import ToolSection from "../pure/ToolSection";
import "./Improvements.css";

const TEST_BOOKMARKLET = "javascript:alert('Bookmarklet de prueba')";

export default function Improvements() {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(TEST_BOOKMARKLET);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
    };

    // React blocks javascript: URLs passed as href props. This is a fixed,
    // local test bookmarklet, so set its URL directly on the rendered link.
    const setBookmarkletHref = (link: HTMLAnchorElement | null) => {
        link?.setAttribute("href", TEST_BOOKMARKLET);
    };

    return (
        <ToolSection title="Mejoras">
            <div className="improvements-content">
                <p>
                    Guardá el bookmarklet en marcadores arrastrando el enlace a
                    la barra de marcadores. También podés crear un marcador y
                    pegar el texto de abajo en el campo URL.
                </p>

                <div className="bookmarklet-example">
                    <a ref={setBookmarkletHref} className="bookmarklet-link">
                        Probar bookmarklet de ejemplo
                    </a>
                    <p>Al ejecutarlo, muestra un aviso para confirmar que funciona.</p>
                    <div className="bookmarklet-copy-row">
                        <code>{TEST_BOOKMARKLET}</code>
                        <button onClick={handleCopy} aria-label="Copiar bookmarklet">
                            <FontAwesomeIcon icon={faCopy} /> {copied ? "Copiado" : "Copiar"}
                        </button>
                    </div>
                </div>
            </div>
        </ToolSection>
    );
}
