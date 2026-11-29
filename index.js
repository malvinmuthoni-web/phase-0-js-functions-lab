function calculateTax (amount) {
    let taxValue = 0.1 * amount;
    return taxValue;
}

function convertToUpperCase (text) {
    let uppercaseText = text.toUpperCase();
    return uppercaseText;
}

function findMaximum (num1, num2) {
    if (num1 > num2) {
        return num1
    } else {
        return num2
    } 
}

function isPalindrome (word) {
    let normalWord = word.toLowerCase();
    let reversedWord = normalWord.split("").reverse().join("");
        if (normalWord === reversedWord) {
            return true;
        } else {
            return false;
        }
}

function calculateDiscountedPrice (originalPrice, discountPercentage) {
    let discountAmount = originalPrice * (discountPercentage / 100);
    return finalPrice = originalPrice - discountAmount;
}


// This is required for the test to function properly  
module.exports = { calculateTax, convertToUpperCase, findMaximum, isPalindrome, calculateDiscountedPrice };