/* Create pathDemo.js:

✔ Print absolute path
✔ Print file extension
✔ Parse path object */
import path from "path";
const FilePath=path.join("folder","pathDemon.js",)
const AbsoluePath=path.resolve(FilePath);
const Extension=path.extname(FilePath);
const Parse=path.parse(FilePath);
console.log(`Absolute Path Of the File: ${AbsoluePath}, Extension Of the File${Extension}, Parse Path Object: ${Parse}`);