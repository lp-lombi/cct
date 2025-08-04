export type Month = "JAN" | "FEB" | "MAR" | "APR" | "MAY" | "JUN" | "JUL" | "AUG" | "SEP" | "OCT" | "NOV" | "DEC";

export interface FlightDateTime {
    hours: string;
    minutes: string;
    day: string;
    month: Month;
}

export interface Flight {
    carrierCode: string;
    number: string;
    class: string;
    origin: string;
    destination: string;
    departureDateTime: FlightDateTime;
    arrivalDateTime: FlightDateTime;
    seats: number;
    status: string;
}

export interface ItinHistoryFlight extends Flight {
    action: string;
    previousStatus: string;
}

export interface ItinFlight extends Flight {
    index: number;
}