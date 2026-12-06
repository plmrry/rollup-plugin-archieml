import vm from "node:vm";
import { rollup } from "rollup";
import archieml from "rollup-plugin-archieml";

const __dirname = import.meta.dirname;

test("converts an aml file", async () => {
  const bundle = await rollup({
    input: `${__dirname}/fixtures/basic/index.js`,
    plugins: [archieml()],
  });
  const {
    output: [{ code }],
  } = await bundle.generate({
    exports: "default",
    format: "esm",
  });
  const mod = new vm.SourceTextModule(code);
  await mod.link((specifier) => {
    throw new Error("Unexpected import " + specifier);
  });
  await mod.evaluate();
  expect(Reflect.get(mod.namespace, "default")).toMatchSnapshot();
});

test("converts a dynamically imported aml file", async () => {
  const bundle = await rollup({
    input: `${__dirname}/fixtures/dynamic-import/index.js`,
    plugins: [archieml()],
  });
  await bundle.write({
    dir: `${__dirname}/.output`,
    format: "esm",
  });
  const { default: getOutput } = await import(`${__dirname}/.output/index.js`);
  const output = await getOutput();
  expect(output).toMatchSnapshot();
});
