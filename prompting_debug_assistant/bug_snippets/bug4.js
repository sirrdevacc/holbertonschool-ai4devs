// Bug 4: Data type misuse

function getTotalPrice(prices) {
    let total = 0;

    for (const price of prices) {
        total += price;
    }

    return total;
}

console.log(getTotalPrice(["10", "20", "30"]));
