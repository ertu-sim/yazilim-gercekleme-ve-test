import { extract } from "./extract";
(globalThis as any).__tosExtract = () => extract(document.body);
