import { createRoot } from "react-dom/client";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "@fontsource/noto-serif-kr/600.css"; // 첫 화면 타이틀에만 써요
import "@fontsource/montserrat/latin-400.css";
import "@fontsource/montserrat/latin-700.css";
import { flushSync } from "react-dom";
import App from "./App";
import { restoreScroll } from "./lib/scroll";
import { boot } from "./lib/boot";

const root = createRoot(document.getElementById("root")!);
flushSync(() => root.render(<App />));
restoreScroll();
boot();
