import { useState } from "react";
import "./ItinToText.css";
import { parseItinerary } from "../../utils/parse-itin";
import type { FlightDateTime, ItinFlight } from "../../types";
import { Airports } from "../../utils/airports";

export default function ItinToText() {
  const [segments, setSegments] = useState<ItinFlight[]>([]);
  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const textarea = event.target;
    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight}px`;
    setSegments(parseItinerary(textarea.value));
  };

  const parseDateTimeToText = (
    date: FlightDateTime,
    includeDate: boolean = true
  ) => {
    const MonthNumber: { [key: string]: string } = {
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
    let str = includeDate ? `el ${date.day}/${MonthNumber[date.month]} ` : "";
    return `${str}a las ${date.hours}:${date.minutes}`;
  };

  const parseSegmentToText = (segment: ItinFlight) => {
    return `${segment.index} - ${segment.carrierCode} ${
      segment.number
    } parte ${parseDateTimeToText(segment.departureDateTime)} desde ${
      Airports[segment.origin] || segment.origin
    } y llega ${parseDateTimeToText(
      segment.arrivalDateTime,
      segment.departureDateTime.day !== segment.arrivalDateTime.day
    )} a ${Airports[segment.destination] || segment.destination}\n\n`;
  };

  return (
    <section>
      <h3>Itinerario a Texto</h3>
      <textarea
        placeholder="Insertar itinerario ( *i )"
        onChange={handleInputChange}
      ></textarea>
      <div className="parse-result">
        {segments.length > 0 ? (
          segments.map((s) => <p key={s.index}>{parseSegmentToText(s)}</p>)
        ) : (
          <p>Sin datos</p>
        )}
      </div>
    </section>
  );
}
