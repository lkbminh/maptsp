let degree: number = 10;
let x: number = 1;

function factorial(n: number): number {
    if (n <= 1) {
        return 1;
    }
    return n * factorial(n - 1);
}

function approximate(degree: number, x: number): number {
    let curr: number = 0;

    for (let i: number = 0; i < degree; i++) {
        let temp: number = x ** i / factorial(i);
        curr += temp;
    }
    return curr;
}

let e: number = approximate(degree, x);
console.log(e);
