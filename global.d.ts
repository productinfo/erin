declare namespace NodeJS {
    interface Process {
        resourcesPath: string;
    }
}

declare interface Window {
    require: NodeRequire;
    process: NodeJS.Process;
}

declare module '*.svg' {
    const src: string;
    export default src;
}

declare module '*.png' {
    const value: any;
    export default value;
}

declare module '*.scss';
