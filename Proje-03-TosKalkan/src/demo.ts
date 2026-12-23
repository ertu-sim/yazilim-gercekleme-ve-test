import { extract } from "./extract";
import { analyze } from "./analyze";
import { render } from "./render";
const page = document.getElementById("page");
if (page) analyze(extract(page)).then((r) => render(document.getElementById("out")!, r));
