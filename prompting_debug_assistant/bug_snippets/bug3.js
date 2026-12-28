// Bug 3: Logical error

function calculateDiscount(price, discountPercent) {
    const discount = price * discountPercent;
    return price + discount;
}

console.log(calculateDiscount(100, 20));
