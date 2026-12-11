const nonBreakingSpace = '\u00a0';
const shortWords = /(^|[\s(«„"'—–-])([a-zа-яё]{1,2}|для|при|без|над|под|про|что|как|или|его|её|она|они|это|где|чем|все|всё|уже|ещё|так|кто|вне|обо|изо|ото|тем|том|там|мне|нам|вам|ему|ней|нет|еще|них|чтобы|если|когда|даже)[ \t]+(?=\S)/giu;

export function formatText(text: string): string {
    const formatted = text
        .replace(/\.\.\./g, '…')
        .replace(/([\p{L}\d])-(?=[\p{L}\d])/gu, '$1-\u2060')
        .replace(/(^|[\s(\[])"(?=\S)/g, '$1«')
        .replace(/"/g, '»')
        .replace(/(\S)[ \u00a0]+([-–—]) /g, '$1' + nonBreakingSpace + '$2 ')
        .replace(/^([-–—]) /, '$1' + nonBreakingSpace)
        .replace(/(\d) (?=\d{3}(?!\d)|[^\s\d—–-])/g, '$1' + nonBreakingSpace)
        .replace(/([A-Za-z]{2,}) (?=\d{1,2}(?!\d))/g, '$1' + nonBreakingSpace)
        .replace(/ +(?=(?:же|ли|бы|б|ж)(?=[\s.,!?:;…»)]|$))/giu, nonBreakingSpace);

    return formatted
        .replace(shortWords, '$1$2' + nonBreakingSpace)
        .replace(shortWords, '$1$2' + nonBreakingSpace);
}
