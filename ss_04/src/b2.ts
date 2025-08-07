let arr: number[] = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];

let total: number = arr.reduce((sum, current) => sum + current, 0);
//@ts-ignore
let average: number = (total / arr.length).toFixed(2);

console.log(average);   
