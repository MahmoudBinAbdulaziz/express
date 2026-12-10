// Bonus - Longest Common Prefix (LeetCode 14)
// https://leetcode.com/problems/longest-common-prefix/
//
// Write a function to find the longest common prefix string amongst an array of strings.
// If there is no common prefix, return an empty string "".
//
// Input:  strs = ["flower","flow","flight"]
// Output: "fl"
//
// Input:  strs = ["dog","racecar","car"]
// Output: ""

// ---------- Solution 2: Trie (another approach) ----------
// class TrieNode {
//   constructor() {
//     this.children = new Map();
//     this.isEnd = false;
//   }
// }

// function longestCommonPrefix(strs) {
//   const root = new TrieNode();

//   // 1) build the trie
//   for (const word of strs) {
//     let node = root;
//     for (const ch of word) {
//       if (!node.children.has(ch)) {
//         node.children.set(ch, new TrieNode());
//       }
//       node = node.children.get(ch);
//     }
//     node.isEnd = true;
//   }

//   // 2) walk down while there is exactly one path
//   let prefix = "";
//   let node = root;
//   while (node.children.size === 1 && !node.isEnd) {
//     const [ch, next] = node.children.entries().next().value;
//     prefix += ch;
//     node = next;
//   }

//   return prefix;
// }

// ---------- Solution 1: compare with every word ----------
/**
 * @param {string[]} strs
 * @return {string}
 */
function longestCommonPrefix(strs) {

  let prefix = strs[0];
  const n = strs.length;

  for (let i = 1; i < n; i++) {
    const word = strs[i];
    if (word === "") return "";

    const m = word.length;
    const p = prefix.length;

    for (let j = 0; j < m && j < p; j++) {

      if (prefix[j] !== word[j]) {
        prefix = prefix.slice(0, j);
        if (prefix === "") return "";
        break;
      }
      if (j === m - 1) prefix = prefix.slice(0, m);
    }
  }

  return prefix;
}

//i know that trie is overkill for this problem but i want to represent my background in problem solvin competettiop like icpc

