import type { ItinFlight, Month } from "../types";

const segmentRegex = /(?<index>\d)\s+(?<carrierCode>[a-zA-Z0-9]{2})\s?(?<flightNumber>\d+)(?<class>[a-zA-Z])\s+(?<departureDay>\d+)(?<departureMonth>[a-zA-Z]{3})\s+(?<cabin>[a-zA-Z])\s+(?<origin>[a-zA-Z]{3})(?<destination>[a-zA-Z]{3}).(?<status>[a-zA-Z]{2})(?<seats>\d+)\s+(?<depHours>\d{2})(?<depMinutes>\d{2})\s+(?<arrHours>\d{2})(?<arrMinutes>\d{2})\s+(?:(?<arrDay>\d{2})(?<arrMonth>[a-zA-Z]{3}))?/i;

export function parseItinerary(itinerary: string) {
    const segments: ItinFlight[] = [];

    const matches = itinerary.split("\n").map(line => segmentRegex.exec(line)).filter(Boolean);

    matches.forEach((match) => {
        if (!match?.groups) return;
        const g = match.groups;

        const departureDateTime = {
            hours: g.depHours,
            minutes: g.depMinutes,
            day: g.departureDay,
            month: g.departureMonth as Month,
        };
        const arrivalDateTime = {
            hours: g.arrHours,
            minutes: g.arrMinutes,
            day: g.arrDay || g.departureDay,
            month: (g.arrMonth || g.departureMonth) as Month,
        };
        const segment: ItinFlight = {
            index: parseInt(g.index),
            carrierCode: g.carrierCode,
            number: g.flightNumber,
            class: g.class,
            origin: g.origin,
            destination: g.destination,
            departureDateTime,
            arrivalDateTime,
            seats: parseInt(g.seats),
            status: g.status,
        };
        segments.push(segment);
    });

    return segments;
}
