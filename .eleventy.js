module.exports = function(eleventyConfig) {
    // This tells Eleventy to copy the 'js' folder to the output folder
    eleventyConfig.addPassthroughCopy("js");
  
    return {
      dir: {
        input: ".",
        includes: "_includes",
        output: "_site",
      },
    };
};