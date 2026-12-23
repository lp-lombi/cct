import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import ToolSection from "../pure/ToolSection";
import "./Improvements.css";

export default function ImprovementsBookmarklets() {
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const bookmarklets = {
        example: {
            linkLabel: "Casos Scroll",
            description:
                "Cambia el tamaño de las pestañas de los casos y permite scrollear cuando hay muchos",
            code: 'javascript:(function(){const r=window.top.frames[1].document,s=window.top.frames[7].document;function o(){if(window.location.hash!="#/inbox"){alert("Clicke\xE1 el bot\xF3n INBOX primero");return}const e=r.querySelector("ul.flex-item-container"),t=s.querySelector("ul.flex-item-container");if(!e||!t){console.log("[WM] No se pudieron encontrar las pesta\xF1as. Recargar y ejecutar el script desde Inbox");return}const n={display:"flex",flexWrap:"wrap",overflowY:"auto",scrollbarWidth:"thin"};Object.assign(e.style,n),Object.assign(t.style,n),e.parentElement.style.width="100%",t.parentElement.style.width="100%"}typeof o=="function"&&o()})();',
        },
        // Agregá nuevos bookmarklets como propiedades con una clave única.
    };

    const handleCopy = async (id: string, code: string) => {
        await navigator.clipboard.writeText(code);
        setCopiedId(id);
        window.setTimeout(() => {
            setCopiedId((currentId) => (currentId === id ? null : currentId));
        }, 1800);
    };

    // React bloquea los href javascript: declarados como props; por eso se
    // asigna directamente el código fijo de cada bookmarklet.
    const setBookmarkletHref = (
        link: HTMLAnchorElement | null,
        code: string,
    ) => {
        link?.setAttribute("href", code);
    };

    return (
        <ToolSection title="Mejoras" defaultExpanded={false}>
            <div className="improvements-content">
                <p>
                    Guardá los links (bookmarklets) en marcadores arrastrando el
                    enlace a la barra de marcadores. También podés crear un
                    marcador y pegar el texto de abajo en el campo URL.

                    Para abrir la barra de marcadores en Chrome, CTRL + SHIFT + B
                </p>

                {Object.entries(bookmarklets).map(([id, bookmarklet]) => (
                    <div className="improvements-bookmarklet-card" key={id}>
                        <a
                            ref={(link) =>
                                setBookmarkletHref(link, bookmarklet.code)
                            }
                            className="improvements-bookmarklet-link"
                        >
                            {bookmarklet.linkLabel}
                        </a>
                        <p className="improvements-bookmarklet-description">
                            {bookmarklet.description}
                        </p>
                        <div className="improvements-bookmarklet-code-row">
                            <code>{bookmarklet.code}</code>
                            <button
                                onClick={() => handleCopy(id, bookmarklet.code)}
                                aria-label="Copiar bookmarklet"
                            >
                                <FontAwesomeIcon icon={faCopy} />{" "}
                                {copiedId === id ? "Copiado" : "Copiar"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </ToolSection>
    );
}
