let discountInput = document.getElementById('Percentage');
let priceInput = document.getElementById('Price');
let resultOutput = document.getElementById('result-box');

let getDiscountedPrice = function (discount, price) {
    return price - price * (discount / 100);
};

function calculate() {
    let discount = Number(discountInput.value);
    let price = Number(priceInput.value);

    if (!discountInput.value || !priceInput.value) {
        resultOutput.textContent = "Please fill in both fields";
        return;
    }

    if (price <= 0) {
        resultOutput.textContent = "Price must be greater than 0";
        return;
    }

    if (discount < 0 || discount > 100) {
        resultOutput.textContent = "Discount must be between 0% and 100%";
        return;
    }

    let discountPrice = getDiscountedPrice(discount, price);
    resultOutput.textContent = `₹${discountPrice.toFixed(2)}`;
}