module.exports = async function(eleventyConfig) {
  eleventyConfig.setInputDirectory("pages");
  eleventyConfig.setQuietMode(true);
	eleventyConfig.setServerPassthroughCopyBehavior("passthrough");
  eleventyConfig.addPassthroughCopy("resources");
};