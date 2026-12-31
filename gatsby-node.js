const path = require("path");

exports.onCreateWebpackConfig = ({ stage, actions, getConfig }) => {
  if (stage !== "build-html" && stage !== "develop-html") return;

  const config = getConfig();
  // Preact 11 is ESM-only, so Gatsby's server bundle must not require it as an external.
  config.externals = config.externals.map(external => {
    if (typeof external !== "function") return external;
    return (context, callback) => {
      if (context.request === "react" || /^react-dom\//.test(context.request)) {
        return callback();
      }
      return external(context, callback);
    };
  });
  delete config.resolve.alias.react;
  config.resolve.alias["react$"] = path.resolve(__dirname, "preact-ssr.js");
  actions.replaceWebpackConfig(config);
};
