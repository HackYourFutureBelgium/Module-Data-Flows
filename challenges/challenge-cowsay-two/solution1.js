// =================
// Stripped down cowsayer CLI,
// no libraries
// https://nodejs.dev/learn/nodejs-accept-arguments-from-the-command-line
// =================

// 1. Accept arguments

// how will you accept arguments?

const saying = process.argv.slice(2).join(" ") || "Hello World!";

// 2. Make supplies for our speech bubble

let topLine = "_";
let bottomLine = "-";
let saying = "";

// 3. Make a cow that takes a string

function cowsay(text) {

  // string length + 2 paddings for '< ' and ' >'
  const width = text.length + 2;

  // top of bubble
  console.log(` ${"_".repeat(width)}`);
  // text inside
  console.log(`< ${text} >`);
  // bottom of bubble
  console.log(` ${"-".repeat(width)}`);

  // cow (standard ASCII art)
  console.log(`        \\   ^__^`);
  console.log(`         \\  (oo)\\_______`);
  console.log(`            (__)\\       )\\/\\`);
  console.log(`                ||----w |`);
  console.log(`                ||     ||`);
}

//4. Pipe argument into cowsay function and return a cow

// how will you log this to the console?
