export function isValidIPv4(ip: string): boolean {
    const parts = ip.trim().split(".");
    if (parts.length !== 4) return false;

    return parts.every((part) => {
        if (!/^\d+$/.test(part)) return false; // must be all digits
        const num = Number(part);
        return num >= 0 && num <= 255;
    });
}