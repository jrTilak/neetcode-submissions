class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        //[val:count]

        let hash = {}

        //[val, count]
        let maj = [0, 0]
        for(let i = 0; i < nums.length; i++){
            if(!hash[nums[i]]){
                hash[nums[i]] = 0
            }

            let count = hash[nums[i]]
            count++

            hash[nums[i]] = count

            if(count > maj[1]){
                maj = [nums[i], count]
            }
        }

        return maj[0]
    }
}
