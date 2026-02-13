import fs from 'fs';
import { camelCase, kebabCase, upperFirst } from 'lodash';
import path from 'path';
import addFile from './add-file';
import ask from './ask';

const packagesRoot = path.join(__dirname, '..', 'packages');

function addComponentFile(packageFilename, componentFilename, description) {
  const componentName = upperFirst(camelCase(componentFilename));

  addFile(
    `${packageFilename}/src/${componentFilename}.tsx`,
    `interface ${componentName}Props {
  /** Adds the given classes to the component. */
  className?: string;
}
${description ? `\n/**\n * ${description}\n **/` : ''}
function ${componentName}({ className }: ${componentName}Props) {
  return (
    <div className={className}>
      ${componentName}
    </div>
  );
};\n\nexport default ${componentName};\n`
  );
}

function addTest(packageFilename, componentFilename) {
  const componentName = upperFirst(camelCase(componentFilename));

  addFile(
    `${packageFilename}/src/${componentFilename}.test.tsx`,
    `import { render } from '@testing-library/react';
import ${componentName} from './${componentFilename}';

describe('${componentName}', () => {
  it('works', async () => {
    const { container } = render(<${componentName}/>);
    expect(container).toMatchSnapshot();
    throw 'Add more explicit expectations';
  });
});\n`
  );
}

function addStory(packageFilename, componentFilename) {
  const packageName = upperFirst(camelCase(packageFilename));
  const componentName = upperFirst(camelCase(componentFilename));

  addFile(
    `${packageFilename}/src/${componentFilename}.stories.tsx`,
    `import ${componentName} from './${componentFilename}';
import { Meta, StoryObj } from '@storybook/react';
export default { component: ${componentName}, title: '${packageName}/${componentName}' } as Meta;

export const Default: StoryObj<typeof ${componentName}> = {
  args: {},
};\n`
  );
}

function updateIndex(packageFilename, componentFilename) {
  const componentName = upperFirst(camelCase(componentFilename));

  const indexFile = fs
    .readFileSync(path.join(packagesRoot, packageFilename, 'index.ts'))
    .toString()
    .replace(/\/\/ export[^\n]+\n/g, '');

  addFile(
    `${packageFilename}/index.ts`,
    `${indexFile.trimEnd()}\nexport { default as ${componentName} } from './src/${componentFilename}';\n`.trimStart()
  );
}

/**
 * Adds a new component to the given package along with a test file and storybook file.
 * Also updates the package index file to export the component.
 * @returns A promise containing a tuplet of the component name and description.
 */
export default async function addComponent(
  /** The package to add the component name. */
  packageName?: string,
  /** The component name. */
  name?: string,
  /** The description of the component for documentation. */
  description?: string
): Promise<[string, string]> {
  if (!packageName) packageName = await ask('Package name:');
  if (!packageName) throw 'Package name is required.';
  if (!fs.existsSync(path.join(packagesRoot, packageName))) throw 'Package does not exist.';

  if (!name) name = await ask('Component name:', upperFirst(camelCase(packageName)));
  if (!name) throw 'Component name is required.';

  if (!description) description = await ask('Description:');

  const packageFilename = kebabCase(packageName);
  const componentFilename = kebabCase(name);

  addComponentFile(packageFilename, componentFilename, description);
  addTest(packageFilename, componentFilename);
  addStory(packageFilename, componentFilename);
  updateIndex(packageFilename, componentFilename);

  return [componentFilename, description];
}
