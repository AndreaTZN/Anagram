// Shared by layout.tsx (server) and IntroLoader (client): a server component
// can't read plain constants out of a "use client" module.
export const INTRO_SEEN_KEY = "anagram:intro-seen";

// Inlined in <head> so it runs before first paint: a visitor who already saw
// the intro this session never gets a flash of it before hydration.
export const INTRO_SEEN_SCRIPT = `try{if(sessionStorage.getItem("${INTRO_SEEN_KEY}"))document.documentElement.dataset.intro="seen"}catch(e){}`;
