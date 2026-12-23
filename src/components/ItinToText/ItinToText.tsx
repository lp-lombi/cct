import { useState } from "react";
import "./ItinToText.css";
import { parseItinerary } from "../../utils/parse-itin";
import type { FlightDateTime, ItinFlight } from "../../types";
import { Airports } from "../../utils/airports";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCopy } from "@fortawesome/free-solid-svg-icons";
import { useModal } from "../../modal/ModalProvider";
import "../pure/ChoiceButtonGroup.css";
import ToolSection from "../pure/ToolSection";

type Language = "es" | "en" | "pt";

const MonthNumber: Record<string, string> = {
    JAN: "01",
    FEB: "02",
    MAR: "03",
    APR: "04",
    MAY: "05",
    JUN: "06",
    JUL: "07",
    AUG: "08",
    SEP: "09",
    OCT: "10",
    NOV: "11",
    DEC: "12",
};

export default function ItinToText() {
    const [language, setLanguage] = useState<Language>("es");
    const [segments, setSegments] = useState<ItinFlight[]>([]);
    const { mouseModal } = useModal();

    const handleInputChange = (
        event: React.ChangeEvent<HTMLTextAreaElement>,
    ) => {
        const textarea = event.target;

        textarea.value = textarea.value.trim();

        textarea.style.height = "auto";
        textarea.style.height = `${textarea.scrollHeight}px`;
        setSegments(parseItinerary(textarea.value));
    };

    const parseDateTimeToText = (
        date: FlightDateTime,
        includeDate: boolean = true,
    ) => {
        switch (language) {
            case "es": {
                const str = includeDate
                    ? `el ${date.day}/${MonthNumber[date.month]} `
                    : "";
                return `${str}a las ${date.hours}:${date.minutes}`;
            }
            case "en": {
                const str = includeDate
                    ? `on ${MonthNumber[date.month]}/${date.day} `
                    : "";
                return `${str}at ${date.hours}:${date.minutes}`;
            }
            case "pt": {
                const str = includeDate
                    ? `em ${date.day}/${MonthNumber[date.month]} `
                    : "";
                return `${str}às ${date.hours}:${date.minutes}`;
            }
        }
    };

    const parseSegmentToText = (segment: ItinFlight) => {
        switch (language) {
            case "es": {
                return `${segment.index} - ${segment.carrierCode} ${
                    segment.number
                } parte de ${
                    Airports[segment.origin] || segment.origin
                } ${parseDateTimeToText(segment.departureDateTime)} y llega a ${Airports[segment.destination] || segment.destination} ${parseDateTimeToText(
                    segment.arrivalDateTime,
                    segment.departureDateTime.day !==
                        segment.arrivalDateTime.day,
                )}`;
            }
            case "en": {
                return `${segment.index} - ${segment.carrierCode} ${segment.number} departs from ${
                    Airports[segment.origin] || segment.origin
                } ${parseDateTimeToText(segment.departureDateTime)} and arrives at ${
                    Airports[segment.destination] || segment.destination
                } ${parseDateTimeToText(
                    segment.arrivalDateTime,
                    segment.departureDateTime.day !==
                        segment.arrivalDateTime.day,
                )}`;
            }
            case "pt": {
                return `${segment.index} - ${segment.carrierCode} ${segment.number} parte de ${
                    Airports[segment.origin] || segment.origin
                } ${parseDateTimeToText(segment.departureDateTime)} e chega a ${
                    Airports[segment.destination] || segment.destination
                } ${parseDateTimeToText(
                    segment.arrivalDateTime,
                    segment.departureDateTime.day !==
                        segment.arrivalDateTime.day,
                )}`;
            }
        }
    };

    const handleCopyAll = (e: React.MouseEvent<HTMLButtonElement>) => {
        const text = segments.map((s) => parseSegmentToText(s)).join("\n");
        navigator.clipboard.writeText(text);
        mouseModal(e, "Copiado");
    };

    const getStatusColor = (seg: ItinFlight) => {
        if (seg.status === "HK") return "";
        if (seg.status === "KK") return "";
        if (seg.status === "SS") return "status-info";
        return "status-warning";
    };

    return (
        <ToolSection title="Itinerario a Texto">
            <textarea
                placeholder="Insertar itinerario ( *i )"
                onChange={handleInputChange}
            ></textarea>
            <div className="parse-result">
                {segments.length > 0 ? (
                    segments.map((s) => (
                        <p key={s.index} className={getStatusColor(s)}>
                            {parseSegmentToText(s)}
                        </p>
                    ))
                ) : (
                    <p>Sin datos</p>
                )}
            </div>
            <div className="parse-options">
                <button
                    type="button"
                    className="copy-all-btn choice-button"
                    disabled={segments.length === 0}
                    onClick={handleCopyAll}
                >
                    <FontAwesomeIcon icon={faCopy} /> Copiar
                </button>
                <div className="parse-options-separator" />
                <div
                    className="language-selector choice-button-group"
                    role="group"
                    aria-label="Idioma del itinerario"
                >
                    <button
                        type="button"
                        className={language === "es" ? "selected" : ""}
                        aria-pressed={language === "es"}
                        onClick={() => setLanguage("es")}
                    >
                        Español
                    </button>
                    <button
                        type="button"
                        className={language === "en" ? "selected" : ""}
                        aria-pressed={language === "en"}
                        onClick={() => setLanguage("en")}
                    >
                        Inglés
                    </button>
                    <button
                        type="button"
                        className={language === "pt" ? "selected" : ""}
                        aria-pressed={language === "pt"}
                        onClick={() => setLanguage("pt")}
                    >
                        Portugués
                    </button>
                </div>
            </div>
        </ToolSection>
    );
}
