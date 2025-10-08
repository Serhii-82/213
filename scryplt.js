
 function staro(n) {
    const fib =[0,1]
for (let i = 2; i<n; i++){
 fib[i] = fib[i - 1] + fib[i - 2]
}
return fib

}


console.log(staro(0))
console.log(staro(1))
console.log(staro(2))
console.log(staro(3))
console.log(staro(6))
console.log(staro(7))

