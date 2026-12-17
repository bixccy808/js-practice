const cartTotal = 2000;
const shippingCost = 50;
const coupon = "ABC";
const isMember = false;

if (cartTotal <= 0){
    console.log ("Cart is empty");
}

else{
    let discountPercent = 0;
    if (cartTotal>5000){
        discountPercent = 20;
    }
    else if (cartTotal>1000){
        discountPercent = 10;
    }

    const discountAmount = (cartTotal * discountPercent) / 100;

    let finalAmount = cartTotal - discountAmount;
    if (isMember){
        finalAmount = finalAmount -(finalAmount * 0.05);
    }

    if (coupon === "SAVE100"){
        finalAmount = finalAmount - 100;
    }

    finalAmount = Math.max(finalAmount, 0);

    if (finalAmount <= 2000){
        finalAmount = finalAmount + shippingCost;
    }


    console.log(`Total : ${cartTotal}`);
    console.log(`Discount: ${discountPercent}% (${discountAmount})`);
    console.log(`Coupon : ${coupon}`);
    console.log(`Amount Payable : ${finalAmount}`);
}