class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        //[val, count]
        let maj = [nums[0], 1]
        for(let i = 1; i < nums.length; i++){
            if(nums[i]===maj[0]){
                maj[1]++
            }else{
                if(maj[1]===0){
                    maj=[nums[i], 1]
                }else {
                    maj[1]--
                }
            }
        }

        return maj[0]
    }
}
