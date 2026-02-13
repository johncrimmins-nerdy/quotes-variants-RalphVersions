import { render } from '@testing-library/react';
import DatoPlugins from './index';

const testPlugins = [
  {
    _modelApiKey: 'scriptplugin',
    script: {
      title: 'Genesys',
      html: '<script type="text/javascript">\nvar genesysDeploymentId = \'%genesys_deployment_id%\';\nif (genesysDeploymentId) {\n\t(function (g, e, n, es, ys) {\n\t\tg["_genesysJs"] = e;\n\t\tg[e] =\n\t\t\tg[e] ||\n\t\t\tfunction () {\n\t\t\t\t(g[e].q = g[e].q || []).push(arguments);\n\t\t\t};\n\t\tg[e].t = 1 * new Date();\n\t\tg[e].c = es;\n\t\tys = document.createElement("script");\n\t\tys.async = 1;\n\t\tys.src = n;\n\t\tys.charset = "utf-8";\n\t\tdocument.head.appendChild(ys);\n\t})(\n\t\twindow,\n\t\t"Genesys",\n\t\t"https://apps.mypurecloud.com/genesys-bootstrap/genesys.min.js",\n\t\t{\n\t\t\tenvironment: "use1",\n\t\t\tdeploymentId: genesysDeploymentId,\n\t\t}\n\t);\n}\n</script>\n',
    },
  },
  {
    _modelApiKey: 'scriptplugin',
    script: {
      title: 'Genesys: Show launcher after 3 seconds',
      html: "<script type=\"text/javascript\">\n\tvar gInterval = setInterval(function() {\n\t  if (window.Genesys) {\n\t    clearInterval(gInterval);\n\t    Genesys('command', 'Launcher.show');\n\t  }\n\t}, 3000);\n</script>\n",
    },
  },
];

process.env.NEXT_PUBLIC_GENESYS_DEPLOYMENT_ID = '12345';
const genesysId = process.env.NEXT_PUBLIC_GENESYS_DEPLOYMENT_ID;

describe('DatoPlugins', () => {
  it('does nothing if no data supplied', () => {
    const { container } = render(<DatoPlugins data={[]} />);
    expect(container).toMatchSnapshot();
  });

  it('renders the plugins and interpolates the deployment id', () => {
    const { container } = render(<DatoPlugins data={testPlugins} />);
    expect(container.innerHTML).toContain(`genesysDeploymentId = '${genesysId}'`);
    expect(container.innerHTML).toContain('var gInterval = setInterval(function()');
  });
});
