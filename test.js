const assert = require('assert');
const { longestCommonPrefix } = require('./index');

// Basic examples
assert.strictEqual(longestCommonPrefix(["flower","flow","flight"]), "fl");
assert.strictEqual(longestCommonPrefix(["dog","racecar","car"]), "");

// Additional coverage
assert.strictEqual(longestCommonPrefix(["interspecies","interstellar","interstate"]), "inters");
assert.strictEqual(longestCommonPrefix(["thana","thanayut","thanawat"]), "thana");
assert.strictEqual(longestCommonPrefix(["solo"]), "solo"); // single item
assert.strictEqual(longestCommonPrefix(["", "",""]), ""); // all empty
assert.strictEqual(longestCommonPrefix(["", "a","ab"]), ""); // some empty
assert.strictEqual(longestCommonPrefix(["ab","a"]), "a"); // 2 items, prefix is shortest
assert.strictEqual(longestCommonPrefix(["prefix","pre",""]), ""); // ends early

// Constraints boundary-ish
const twoHundred = "a".repeat(200);
assert.strictEqual(longestCommonPrefix([twoHundred, twoHundred, twoHundred.slice(0,150)]), "a".repeat(150));

console.log("All tests passed ✅");
