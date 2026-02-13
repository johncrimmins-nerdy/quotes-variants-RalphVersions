import fs from 'fs';
import { camelCase, capitalize, kebabCase, upperFirst } from 'lodash';
import path from 'path';
import addFile from './add-file';
import addFolder from './add-folder';
import ask from './ask';

const packagesRoot = path.join(__dirname, '..', 'packages');

function addReadme(packageName, description) {
  addFile(
    `${packageName}/README.md`,
    `# ${packageName.split('-').map(capitalize).join(' ')}\n\n${description}`
  );
}

function addPackageJson(packageName, description) {
  const config = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json')).toString());

  addFile(
    `${packageName}/package.json`,
    `{
  "name": "@nrdy-marketing-engine/${packageName}",
  "version": "${config.version}",
  "description": "${description}",
  "exports": {
    ".": "./index.ts"
  },
  "license": "UNLICENSED",
  "private": true,
  "scripts": {
    "test": "jest"
  },
  "peerDependencies": {
    "react": "${config.dependencies.react}",
    "react-dom": "${config.dependencies.react}"
  }
}
`
  );
}

function addJestConfig(packageName) {
  addFile(`${packageName}/jest.config.js`, `module.exports = require('../../jest.config.js');\n`);
}

function addIndex(packageName, componentName) {
  addFile(
    `${packageName}/index.ts`,
    `// export { default as ${componentName} } from './src/${packageName}';\n`
  );
}

/**
 * Adds a new package to the repository along with a package.json, index file and README.
 * @returns A promise containing a tuplet of the package name and description.
 */
export default async function addPackage(
  /** The name of the package. */
  name?: string
): Promise<[string, string]> {
  if (!name) name = kebabCase(await ask('Package name:'));
  if (!name) throw 'Package name is required.';
  const componentName = upperFirst(camelCase(name));

  if (fs.existsSync(path.join(packagesRoot, name))) {
    throw 'Directory already exists.';
  }

  const description = await ask('Description:');
  if (!description) throw 'Package description is required.';

  addFolder(name);
  addPackageJson(name, description);
  addFolder(name, 'src');
  addFolder(name, '@types');
  addReadme(name, description);
  addJestConfig(name);
  addIndex(name, componentName);

  return [name, description];
}
