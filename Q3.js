//3. Print the Fibonacci series using recursion

function fib(n){
    if(n<=1){
        return 1
    }else{
        return fib(n-1)+fib(n-2)
    }
}

let k = 7 // no of terms needed upto\
let series = ""
for(i=0;i<=k;i++){
    series+=fib(i)+" "
}
console.log(series);

