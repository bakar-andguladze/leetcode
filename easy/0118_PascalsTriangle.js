/*
118. Pascal's Triangle
Given an integer numRows, return the first numRows of Pascal's triangle.
In Pascal's triangle, each number is the sum of the two numbers directly above it and the first and last number on each row must be equal to 1.

Example 1:
Input: numRows = 5
Output: [[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]

Example 2:
Input: numRows = 1
Output: [[1]]

Constraints:
1 <= numRows <= 30

Link: https://leetcode.com/problems/pascals-triangle/description/
*/

/**
 * @param {number} numRows
 * @return {number[][]}
 */
const generate = function(numRows) {
    let arr = [];
    arr.push([1]);
    if(numRows >= 2) {
        arr.push([1, 1]);
    }    
    
    for(let i=2; i<numRows; i++) {
        arr.push(getPrevSum(arr[i-1]));
    }
    
    return arr;
};

const getPrevSum = function(arr) {
    const resultArr = [];
    resultArr.push(1);
    for(let i=0; i<arr.length - 1; i++) {
        resultArr.push(arr[i] + arr[i+1]);
    }
    resultArr.push(1);

    return resultArr;
}