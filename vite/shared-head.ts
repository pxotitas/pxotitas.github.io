import type { HtmlTagDescriptor, Plugin } from "vite";

const meta = (attrs: Record<string, string>): HtmlTagDescriptor => ({ tag: "meta", attrs, injectTo: "head-prepend" });
const bootScript = `(function(){var d=document.documentElement;try{if(localStorage.getItem("pxotitas:theme")==="dark")d.dataset.theme="dark";if(sessionStorage.getItem("pxotitas:curtain")){d.classList.add("curtain-pending");sessionStorage.removeItem("pxotitas:curtain")}}catch(e){}})();`;

const link = (attrs: Record<string, string>): HtmlTagDescriptor => ({ tag: "link", attrs, injectTo: "head" });

export function sharedHead(): Plugin {
  return {
    name: "shared-head",
    transformIndexHtml() {
      return [
        meta({ charset: "UTF-8" }),
        meta({ name: "viewport", content: "width=device-width, initial-scale=1.0" }),
        meta({ name: "theme-color", content: "#fff8f2" }),
        meta({ name: "author", content: "Chloe (pxotitas)" }),
        meta({ name: "pronouns", content: "she/her" }),
        meta({ name: "robots", content: "index, follow" }),
        meta({ name: "google-site-verification", content: "y88Zn5kE9Eu9eoB1YiocpWElPinctfPplbSb_jkvD0E" }),
        meta({ property: "og:site_name", content: "pxotitas" }),
        meta({ property: "og:type", content: "website" }),
        meta({ property: "og:image", content: "https://pxotitas.github.io/assets/social-banner.png" }),
        meta({ property: "og:image:width", content: "1280" }),
        meta({ property: "og:image:height", content: "640" }),
        meta({ property: "og:image:alt", content: "hi, i'm chloe. Minecraft mods, Linux tools and little web things." }),
        meta({ name: "twitter:card", content: "summary_large_image" }),
        meta({ name: "twitter:image", content: "https://pxotitas.github.io/assets/social-banner.png" }),
        { tag: "script", children: bootScript, injectTo: "head-prepend" },
        link({ rel: "icon", type: "image/svg+xml", href: "/assets/favicon.svg" }),
        link({ rel: "icon", type: "image/png", sizes: "256x256", href: "/assets/favicon.png" }),
      ];
    },
  };
}
