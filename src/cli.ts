import addComponent from './add-component';
import addPackage from './add-package';
import ask from './ask';

/* This is the main entrypoint for CLI scripts like `npm run add-package` */

(async () => {
  try {
    const cmd = process.argv[process.argv.indexOf('--') - 1];
    const args = process.argv.slice(process.argv.indexOf('--') + 1);

    switch (cmd) {
      /* npm run add-package {name-of-package} */
      case 'add-package': {
        const [packageName, description] = await addPackage(args[0]);
        const componentName = args[1] || packageName;
        if ((await ask(`Add component '${componentName}'?`, 'Y')).toLowerCase() !== 'n') {
          await addComponent(packageName, componentName, description);
        }
        break;
      }

      /* npm run add-package {name-of-package} {name-of-component} */
      case 'add-component': {
        await addComponent(args[0], args[1]);
        break;
      }
    }
  } catch (err) {
    process.stdout.write(`\u001b[31mError:\u001b[0m\n`, err);
  }
})();

export {};
