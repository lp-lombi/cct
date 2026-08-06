export interface PassengerName {
    ref: string;       // e.g. "1.1"
    lastName: string;  // e.g. "PEREZ RODRIGUEZ"
    firstName: string; // e.g. "JUAN CARLOS"
}

export interface SsrDocsEntry {
    passengerRef: string;
    docType: string;
    issuingCountry: string;
    docNumber: string;
    nationality: string;
    dob: string;
    gender: string;
    expiry: string;
    lastName: string;
    firstName: string;
}

// *n section: "1.1PEREZ RODRIGUEZ/JUAN CARLOS*ADT"
const nameRegex = /(\d+\.\d+)([^/]+)\/([^*]+)\*\w+/;

// *p4d line 1: "5.SSR DOCS AR HK1/P/BR/ABCDE12/  1.1 PEREZ.../JUAN..."
const ssrLine1Regex =
    /SSR\s+DOCS\s+\w+\s+\w+\/([A-Z])\/([A-Z]+)\/([A-Z0-9]+)\/\s+(\d+\.\d+)\s+([A-Z][^/]*)\/([A-Z].*)?/i;

// *p4d line 2: "BR/30SEP1979/F/05APR2028/..."
const ssrLine2Regex =
    /([A-Z]{2})\/(\d{2}[A-Z]{3}\d{4})\/([MF])\/(\d{2}[A-Z]{3}\d{4})\//i;

export function parseNames(input: string): PassengerName[] {
    return input
        .split("\n")
        .map((l) => nameRegex.exec(l))
        .filter(Boolean)
        .map((m) => ({
            ref: m![1],
            lastName: m![2].trim().toUpperCase(),
            firstName: m![3].trim().toUpperCase(),
        }));
}

export function parseSsrDocsEntries(
    input: string,
    names: PassengerName[],
): SsrDocsEntry[] {
    const lines = input.split("\n");
    const entries: SsrDocsEntry[] = [];

    for (let i = 0; i < lines.length; i++) {
        const m1 = ssrLine1Regex.exec(lines[i]);
        if (!m1) continue;

        // Find the next line matching the data pattern (within next 3 lines)
        let m2: RegExpExecArray | null = null;
        for (let j = i + 1; j < Math.min(i + 4, lines.length); j++) {
            m2 = ssrLine2Regex.exec(lines[j]);
            if (m2) break;
        }
        if (!m2) continue;

        const passengerRef = m1[4];

        // Prefer full name from *n list; fall back to (possibly truncated) SSR line
        const passenger = names.find((n) => n.ref === passengerRef);
        const lastName = passenger?.lastName ?? m1[5].trim().toUpperCase();
        const firstName =
            passenger?.firstName ?? (m1[6]?.trim().toUpperCase() ?? "");

        entries.push({
            docType: m1[1].toUpperCase(),
            issuingCountry: m1[2].toUpperCase(),
            docNumber: m1[3].toUpperCase(),
            passengerRef,
            nationality: m2[1].toUpperCase(),
            dob: m2[2].toUpperCase(),
            gender: m2[3].toUpperCase(),
            expiry: m2[4].toUpperCase(),
            lastName,
            firstName,
        });
    }

    return entries;
}

export function parseCombinedInput(input: string): SsrDocsEntry[] {
    const names = parseNames(input);
    return parseSsrDocsEntries(input, names);
}

export function buildDocsCommand(entry: SsrDocsEntry): string {
    return `4DOCS/${entry.docType}/${entry.issuingCountry}/${entry.docNumber}/ ${entry.nationality}/${entry.dob}/${entry.gender}/${entry.expiry}/${entry.lastName}/${entry.firstName}-${entry.passengerRef}`;
}
