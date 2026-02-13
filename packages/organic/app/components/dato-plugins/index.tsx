function interpolateGenesysId(data) {
  if (!data.some((plugin) => plugin.script.html.includes('%genesys_deployment_id%'))) return data;
  const genesysId = process.env.NEXT_PUBLIC_GENESYS_DEPLOYMENT_ID;

  const updatedScripts = data.map((plugin) => {
    const updatedHtml = plugin.script.html.replace('%genesys_deployment_id%', genesysId);
    return {
      ...plugin,
      script: {
        ...plugin.script,
        html: updatedHtml,
      },
    };
  });

  return updatedScripts;
}

function DatoPlugins({ data }) {
  if (!data) return null;
  const parsedData = interpolateGenesysId(data);

  return (
    <>
      {parsedData.map((plugin) => (
        <div
          dangerouslySetInnerHTML={{
            __html: plugin.script.html,
          }}
        />
      ))}
    </>
  );
}

export default DatoPlugins;
