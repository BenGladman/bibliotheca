export function cssEscape(s: string): string {
  const BS = "\\";
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const c = s.charCodeAt(i);
    if (c === 0) out += String.fromCharCode(0xfffd);
    else if (
      c <= 0x1f ||
      c === 0x7f ||
      (i === 0 && ch >= "0" && ch <= "9") ||
      (i === 1 && ch >= "0" && ch <= "9" && s[0] === "-")
    )
      out += BS + c.toString(16).toUpperCase() + " ";
    else if (i === 0 && ch === "-" && s.length === 1) out += BS + "-";
    else if (c >= 0x80 || ch === "-" || ch === "_" || /[0-9A-Za-z]/.test(ch)) out += ch;
    else out += BS + ch;
  }
  return out;
}
