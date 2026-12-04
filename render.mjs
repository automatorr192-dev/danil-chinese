import {renderToStaticMarkup} from "react-dom/server";
import {createElement} from "react";
import {readFile,writeFile} from "node:fs/promises";
import Page from "./.ssr/page.js";
const template = await readFile("dist/index.html","utf8");
await writeFile("dist/index.html",template.replace("<!--page-->", () => renderToStaticMarkup(createElement(Page))));
