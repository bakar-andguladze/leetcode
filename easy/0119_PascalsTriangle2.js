/*
119. Pascal's Triangle II
Given an integer rowIndex, return the rowIndexth (0-indexed) row of the Pascal's triangle.
In Pascal's triangle, each number is the sum of the two numbers directly above it.

Example 1:
Input: rowIndex = 3
Output: [1,3,3,1]

Example 2:
Input: rowIndex = 0
Output: [1]

Example 3:
Input: rowIndex = 1
Output: [1,1]

Constraints:
0 <= rowIndex <= 33

Follow up: Could you optimize your algorithm to use only O(rowIndex) extra space?

Link: https://leetcode.com/problems/pascals-triangle-ii/description/
*/

/**
 * @param {number} rowIndex
 * @return {number[]}
 */
var getRow = function(rowIndex) {
    let arr = [1];

    if(rowIndex >= 1) {
        arr = [1, 1];
    }

    for(let i=2; i<=rowIndex; i++) {
        arr = getArrFromPrev(arr);   
    }

    return arr;
};

const getArrFromPrev = function(arr) {
    const result = [];
    result.push(1);
    for(let i=0; i<arr.length-1; i++) {
        result.push(arr[i] + arr[i+1]);
    }
    result.push(1);

    return result;
}


console.log(getRow(6));