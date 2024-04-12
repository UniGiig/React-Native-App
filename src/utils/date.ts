export function subtractDateAndFormat(date1, date2) {
    const originalMilliseconds = date1.getTime() - date2.getTime();
    // Enable negative time without breaking functionality
    const multiplier = originalMilliseconds < 0 ? -1 : 1
    const milliseconds = Math.abs(originalMilliseconds);
    let simplified: number, str: string;

    if (milliseconds < (1000 * 60 * 50)) {
        simplified = 1000 * 60
        str = " minute(s)"
    } else if (milliseconds < (1000 * 60 * 60 * 24)) {
        simplified = 1000 * 60 * 60
        str = " hour(s)"
    } else {
        simplified = 1000 * 60 * 60 * 24
        str = " day(s)"
    } 
    return (multiplier * Math.round(milliseconds / simplified)) + str
}

export function subtractDateAndFormatNoNegative(date1, date2) {
    const milliseconds = date1.getTime() - date2.getTime();
    let simplified: number, str: string;

    if (milliseconds < 0) {
        return false;
    } else if (milliseconds < (1000 * 60 * 50)) {
        simplified = 1000 * 60
        str = " minute(s)"
    } else if (milliseconds < (1000 * 60 * 60 * 24)) {
        simplified = 1000 * 60 * 60
        str = " hour(s)"
    } else {
        simplified = 1000 * 60 * 60 * 24
        str = " day(s)"
    } 
    return (Math.round(milliseconds / simplified)) + str
}

export function subtractDateAndFormatOriginal(date1, date2) {
    const originalMilliseconds = date1.getTime() - date2.getTime();
    // Enable negative time without breaking functionality
    const multiplier = originalMilliseconds < 0 ? -1 : 1
    const milliseconds = Math.abs(originalMilliseconds);
    let simplified: number, str: string;

    if (milliseconds < 1000) {
        simplified = 1
        str = " millisecond(s)"
    } else if (milliseconds < (1000 * 60)) {
        simplified = 1000
        str = " second(s)"
    } else if (milliseconds < (1000 * 60 * 60)) {
        simplified = 1000 * 60
        str = " minute(s)"
    } else if (milliseconds < (1000 * 60 * 60 * 24)) {
        simplified = 1000 * 60 * 60
        str = " hour(s)"
    } else if (milliseconds < (1000 * 60 * 60 * 24 * 30)) {
        simplified = 1000 * 60 * 60 * 24
        str = " day(s)"
    } else if (milliseconds < (1000 * 60 * 60 * 24 * 30 * 12)) {
        simplified = 1000 * 60 * 60 * 24 * 30
        str = " month(s)"
    } else {
        simplified = 1000 * 60 * 60 * 24 * 30 * 12
        str = " year(s)"
    }

    return (multiplier * Math.round(milliseconds / simplified)) + str
}
