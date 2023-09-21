/// <reference types="vite/client" />

declare module '*.webp' {
    const webpPath: string;
    export default webpPath;
}
declare module '*.jpeg' {
    const jpegPath: string;
    export default jpegPath;
}
declare module '*.svg' {
    const svgPath: string;
    export default svgPath;
}
declare module '*.png' {
    const pngPath: string;
    export default pngPath;
}

declare module '*.tsx' {
    const tsxPath: string;
    export default tsxPath;
}