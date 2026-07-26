export function roundedPrice(num) { 
    const str = String(num)
    let result = "";
    for (let i = 0; i < 11; i++) {
        result += str[i]
    }
    return Number(result)
}

export function formattedNumber (num) {
    let rounded = Math.floor(num);
    const suffixes = ["", "K", "M", "B", "T", "Q"];
    let suffixIndex = 0;
    while (rounded > 1000) {
        suffixIndex += 1
        rounded /= 1000
    } 
    return `${parseFloat(rounded.toFixed(2))} ${suffixes[suffixIndex]}`
}