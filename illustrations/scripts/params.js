import yargs from "yargs";

export function parseParams() {
  const argv = yargs(process.argv.slice(2))
    .options({
      from: { type: "string", demandOption: true },
      to: { type: "string", demandOption: true },
    })
    .parserConfiguration({ "camel-case-expansion": true })
    .parseSync();

  return { from: argv.from, to: argv.to };
}
