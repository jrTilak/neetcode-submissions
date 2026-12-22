class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    longestCommonPrefix(strs) {
        let prefix = ""

        let shortestCharCount = Math.min(...strs.map(s=>s.length))

        for(let charC = 0;charC<shortestCharCount; charC++){
            let currChar = strs[0][charC]
            for(let arrC = 0; arrC < strs.length; arrC++){
                if(strs[arrC][charC] !== currChar){
                    currChar = null
                    break
                }
            }

            if(currChar === null){
                break
            }else {
                prefix += currChar
            }
        }

        return prefix
    }
}
