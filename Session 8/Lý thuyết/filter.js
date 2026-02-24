/*

FILTER: LỌC

1. ĐẦU VÀO: là hàm
2. ĐẦU RA.

*/
// let numbers = [3, 8, 4, 13, 42];

// let result = numbers.filter((value,index,arr)=>{
//     return value > 11;
// });
// console.log(result);
let numbers = [3, 8, 4, 13, 42];
let scores = [
    ["đức", "C++", 5],
    ["bình", "C++", 4],
    ["linh", "C++", 6],
];
// let scoresResult = scores.filter(score => score[2] >= 5);
// console.log(scoresResult);
let result = numbers.filter((value1,index,arr)=>{
    return value1 > 11;
});
// console.log(result);
let result1 = scores.filter((value)=>{
    return value2 >= 5;
});
console.log("result1",result1);