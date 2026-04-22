export function computeLuhnCheckDigit(digitsWithoutCheck: string): string {
  let sum = 0;
  let doubleNext = true;
  for (let i = digitsWithoutCheck.length - 1; i >= 0; i--) {
    let d = digitsWithoutCheck.charCodeAt(i) - 48;
    if (doubleNext) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    doubleNext = !doubleNext;
  }
  return String((10 - (sum % 10)) % 10);
}
