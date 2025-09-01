/**
 * Longest Common Prefix — JavaScript (Node.js)
 * @param {string[]} strs
 * @return {string}
 */
function longestCommonPrefix(strs) {
  if (!strs || strs.length === 0) return "";

  let prefix = strs[0];

  for (let i = 1; i < strs.length; i++) {
    while (strs[i].indexOf(prefix) !== 0) {
      prefix = prefix.slice(0, -1);
      if (prefix === "") return "";
    }
  }

  return prefix;
}

// --- Test cases ---
const samples = [
  ["flower", "flow", "flight"],
  ["dog", "racecar", "car"],
  ["interspecies", "interstellar", "interstate"],
  ["thana", "thanayut", "thanawat"],
  ["", "b"],
  ["a"]
];
for (const strs of samples) {
  console.log(JSON.stringify(strs), "=>", JSON.stringify(longestCommonPrefix(strs)));
}

