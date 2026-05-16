const persons =['rakib','nokib', 'akib']
const sortedPerson =persons.sort();
console.log(sortedPerson);

// sort -->
// const numbers = [4,7,2,3,8,6]

/*
ascending --- smaller to larger 
decending --- larger to smaller

*/
const numbers = [4,7,12,3,8,6,1];
// const numbers_asc = numbers.sort() not working
const numbers_asc = numbers.sort(function(a,b) { return a-b})

console.log(numbers_asc);

