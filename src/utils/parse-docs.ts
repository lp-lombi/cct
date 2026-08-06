export interface SsrDocsEntry {
    passengerRef: string;   // e.g. "1.1"
    docType: string;        // e.g. "I"
    issuingCountry: string; // e.g. "AR"
    docNumber: string;      // e.g. "A12345678"
    nationality: string;    // e.g. "AR"
    dob: string;            // e.g. "01JAN1970"
    gender: string;         // e.g. "M"
    expiry: string;         // e.g. "09AUG2030"
    lastName: string;       // correct last name from the PNR name field
    firstName: string;      // correct first name from the PNR name field
}

// Line 1: ...SSR DOCS XX HKn/docType/issuingCountry/docNumber/  passengerRef LASTNAME/FIRSTNAME
const line1Regex =
    /SSR\s+DOCS\s+\w+\s+\w+\/([A-Z])\/([A-Z]+)\/([A-Z0-9]+)\/\s+(\d+\.\d+)\s+([A-Z]+)\/(.+)/i;

// Line 2: nationality/DOB/gender/expiry/...
const line2Regex =
    /([A-Z]{2})\/(\d{2}[A-Z]{3}\d{4})\/([MF])\/(\d{2}[A-Z]{3}\d{4})\//i;

export function parseSsrDocs(input: string): SsrDocsEntry | null {
    const lines = input
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);

    const line1 = lines.find((l) => line1Regex.test(l));
    const line2 = lines.find((l) => line2Regex.test(l));

    if (!line1 || !line2) return null;

    const m1 = line1Regex.exec(line1);
    const m2 = line2Regex.exec(line2);

    if (!m1 || !m2) return null;

    return {
        docType: m1[1].toUpperCase(),
        issuingCountry: m1[2].toUpperCase(),
        docNumber: m1[3].toUpperCase(),
        passengerRef: m1[4],
        lastName: m1[5].toUpperCase().trim(),
        firstName: m1[6].toUpperCase().trim(),
        nationality: m2[1].toUpperCase(),
        dob: m2[2].toUpperCase(),
        gender: m2[3].toUpperCase(),
        expiry: m2[4].toUpperCase(),
    };
}

export function buildDocsCommand(entry: SsrDocsEntry): string {
    // 4DOCS/docType/issuingCountry/docNumber/ nationality/DOB/gender/expiry/lastName/firstName-passengerRef
    return `4DOCS/${entry.docType}/${entry.issuingCountry}/${entry.docNumber}/ ${entry.nationality}/${entry.dob}/${entry.gender}/${entry.expiry}/${entry.lastName}/${entry.firstName}-${entry.passengerRef}`;
}
