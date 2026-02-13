/* istanbul ignore file */

const fs = require('fs');
const path = require('path');
const { camelCase, snakeCase, upperFirst } = require('@s-libs/micro-dash');

// This method will go through all components and create the necessary storybook files for them.
// If you want to skip over any component, just add `// disable auto-story` to its file.

/**
 * Like `fs.readdirSync` but recurses through subfolders
 */
function deepReadDir(dirPath) {
  return fs
    .readdirSync(dirPath)
    .map((entity) => {
      const entityPath = path.join(dirPath, entity);
      return fs.lstatSync(entityPath).isDirectory() ? deepReadDir(entityPath) : entityPath;
    })
    .flat();
}

/**
 * Reads all source files of stories, so that we only auto-generate stories for
 * components that are not being referenced in any existing stories
 */
const allStoriesSource = deepReadDir(path.join(__dirname, 'stories'))
  .filter((f) => f.endsWith('.stories.tsx'))
  .map((f) => fs.readFileSync(f))
  .join();

/**
 * Loops through all components source files and auto-generate stories
 */
const dirs = {
  components: path.join(__dirname, '../components/src'),
};

Object.entries(dirs).forEach(([_, dir]) => {
  fs.readdirSync(dir)
    .filter((f) => f.endsWith('.tsx'))
    .forEach((filename) => {
      const source = fs.readFileSync(path.join(dir, filename)).toString();

      if (!source.includes('disable auto-story')) {
        const snakeName = snakeCase(filename.replace(/\.tsx$/, ''));
        const componentName = upperFirst(camelCase(snakeName));
        const storyFilename = componentName + '.stories.tsx';
        if (
          !allStoriesSource.includes(componentName) &&
          !fs.existsSync(path.join(__dirname, 'stories', storyFilename))
        ) {
          const content = `import ${componentName} from '@nrdy-marketing-engine/components/src/${snakeName}';
import { Meta, StoryObj } from '@storybook/react';
export default { component: ${componentName} } as Meta;

export const Default: StoryObj<typeof ${componentName}> = {
  args: {
    /* TODO: add any required component props here, or delete this line */
  },
};
`;

          fs.writeFileSync(path.join(__dirname, 'stories', storyFilename), content);
        }

        if (source.includes(`export default function ${componentName}`)) {
          const regex = new RegExp(`export default function ${componentName}`);
          fs.writeFileSync(
            path.join(__dirname, 'components', filename),
            `${source.replace(
              regex,
              `function ${componentName}`
            )}\nexport default ${componentName};\n`
          );
        }
      }
    });
});
