export function subtractDateAndFormat(date1, date2) {
    const milliseconds = date1.getTime() - date2.getTime();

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
    return Math.round(milliseconds / simplified) + str
}
