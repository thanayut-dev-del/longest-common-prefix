# Longest Common Prefix

Write a function to find the **longest common prefix string** amongst an array of strings.  
If there is no common prefix, return an empty string `""`.

**Examples**
- `["flower","flow","flight"]` → `"fl"`  
- `["dog","racecar","car"]` → `""`

**Constraints**
- `1 <= strs.length <= 200`
- `0 <= strs[i].length <= 200`
- `strs[i]` consists of only lower-case English letters.

## Run
```bash
npm start       # run the demo in index.js
node index.js   # equivalent to npm start
```

## Notes
- Handles edge-cases per constraints: empty strings, single element arrays, long inputs (200 chars).
