const { labs } = require("../site/scripts/play-lab-models");

module.exports = function playLabPlugin(md) {
  const original = md.renderer.rules.fence;
  md.renderer.rules.fence = function(tokens, idx, options, env, self) {
    const token = tokens[idx];
    if (token.info.trim() !== "play-lab") return original(tokens, idx, options, env, self);
    const id = token.content.trim();
    if (!Object.prototype.hasOwnProperty.call(labs, id)) {
      throw new Error("Unknown play-lab identifier: " + id);
    }
    // Only registered IDs and titles can enter this HTML.
    return '<section class="cp-lab" data-play-lab="' + id + '" aria-label="' + labs[id] +
      '"><p class="cp-lab-title">' + labs[id] + '</p><p class="cp-lab-fallback">If the interactive tool does not load, use the written example in this section to explore the same rules.</p></section>\n';
  };
};
