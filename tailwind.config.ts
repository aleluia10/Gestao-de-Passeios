import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],
 theme:{extend:{colors:{navy:{DEFAULT:"#0B2545",700:"#13315C",600:"#1B4079"},sea:"#1F6FEB",palm:"#16A34A",mist:"#F4F7FB"},
 fontFamily:{sans:["var(--font-sans)","system-ui","sans-serif"]}}}} satisfies Config;
