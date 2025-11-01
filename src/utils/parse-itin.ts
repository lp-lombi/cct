import type { ItinFlight, Month } from "../types";

const segmentRegex = /(\d)\s+([a-zA-Z0-9]{2})\s?(\d+)([a-zA-Z])\s+(\d+)([a-zA-Z]{3})\s+([a-zA-Z])\s+([a-zA-Z]{3})([a-zA-Z]{3}).([a-zA-Z]{2})(\d+)\s+(\d{2})(\d{2})\s+(\d{2})(\d{2})\s+(?:(\d{2})([a-zA-Z]{3}))?/i;

export function parseItinerary(itinerary: string) {
    const segments: ItinFlight[] = [];

    let matches = itinerary.split("\n").map(line => line.match(segmentRegex)).filter(Boolean);

    if (matches) {
        matches.forEach((match) => {
            if (!match) return;
            const departureDateTime = {
                hours: match[12],
                minutes: match[13],
                day: match[5],
                month: match[6] as Month
            }
            const arrivalDateTime = {
                hours: match[14],
                minutes: match[15],
                day: match[16] || match[5],
                month: (match[17] || match[6]) as Month
            }
            const segment: ItinFlight = {
                index: parseInt(match[1]),
                carrierCode: match[2],
                number: match[3],
                class: match[4],
                origin: match[8],
                destination: match[9],
                departureDateTime,
                arrivalDateTime,
                seats: parseInt(match[11]),
                status: match[10]
            }
            segments.push(segment);
        });
    }
    return segments;
}