// Gatsby temporarily replaces createElement while rendering page heads.
const preactCompat: typeof import("preact/compat") = require("preact/compat");
module.exports = { ...preactCompat };
