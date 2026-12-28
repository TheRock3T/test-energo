export const generateRandomPhone = (): string => {
    const codes = ['29', '33', '44', '25'];
    const code = codes[Math.floor(Math.random() * codes.length)];
    const number = Math.floor(1000000 + Math.random() * 9000000);
    return `375${code}${number}`;
}