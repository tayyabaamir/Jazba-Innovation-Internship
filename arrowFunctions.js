//Arrow Functions


//method 1

const method1 = (num1, num2) => {
    return num1+num2
}

console.log(method1(5,3))

//method 2 Implicit Return 
//we can also write it in one line but its not a good practice

const method2 =(num1,num2) => num1+num2
console.log(method2(3,8))



//method3 using 1 parameter
const method3 =num1 => num1+2
console.log(method3(8))

// method4 using object with arrow functions
const method4 = (name, age) => ({name: name, age: age})
console.log(method4("tayyab", 21))
