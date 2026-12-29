module.exports = function(config) {
  config.addPassthroughCopy("src/css");
  config.addPassthroughCopy("src/img");
  config.addPassthroughCopy("src/vendor");
  config.addWatchTarget("src/css");
  config.addWatchTarget("src/vendor");
  return {dir:{input:"src",output:"_site"}};
};
