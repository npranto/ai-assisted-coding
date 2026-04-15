// create a function to find prime numbers in a given range
function findPrimeNumbers(start, end) {
    if (start > end || end < 2) return [];

    const limit = Math.max(end, 2);
    const isComposite = new Array(limit + 1).fill(false);
    const primeNumbers = [];

    for (let num = 2; num * num <= limit; num++) {
        if (!isComposite[num]) {
            for (let multiple = num * num; multiple <= limit; multiple += num) {
                isComposite[multiple] = true;
            }
        }
    }

    for (let num = Math.max(start, 2); num <= end; num++) {
        if (!isComposite[num]) primeNumbers.push(num);
    }

    return primeNumbers;
}

// example usage
const primes = findPrimeNumbers(10, 50);
console.log(primes); // Output: [11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]