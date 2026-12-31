import path from "path";
import type { GatsbyNode } from "gatsby";
import type { Configuration } from "webpack";

export const onCreateWebpackConfig: GatsbyNode["onCreateWebpackConfig"] = ({ stage, actions, getConfig }) => {
  if (stage !== "build-html" && stage !== "develop-html") return;

  const config: Configuration = getConfig();
  if (!config.context || !Array.isArray(config.externals) || !config.resolve?.alias || Array.isArray(config.resolve.alias)) {
    throw new Error("Unexpected Gatsby HTML webpack configuration");
  }
  // Preact 11 is ESM-only, so Gatsby's server bundle must not require it as an external.
  config.externals = config.externals.map(external => {
    if (typeof external !== "function") return external;
    return (context, callback) => {
      if (context.request === "react" || (context.request && /^react-dom\//.test(context.request))) {
        return callback();
      }
      return external(context, callback);
    };
  });
  delete config.resolve.alias.react;
  config.resolve.alias["react$"] = path.resolve(config.context, "preact-ssr.ts");
  actions.replaceWebpackConfig(config);
};
