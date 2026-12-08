const price=document.getElementById("price");
const profit=document.getElementById("profit");
const marketing=document.getElementById("marketing");
const discount=document.getElementById("discount");
const profitValue = document.getElementById("profitValue");
const discountValue = document.getElementById("discountValue");
const form=document.querySelector(".calculator-form")
const resultPrice = document.getElementById("resultPrice");
const resultProfit = document.getElementById("resultProfit");
const resultMarketing = document.getElementById("resultMarketing");
const resultDiscount = document.getElementById("resultDiscount");
const finalPriceElement = document.getElementById("finalPrice");
form.addEventListener("submit" , (e)=>{
    e.preventDefault();
const productPrice=Number(price.value);
const productProfit=Number(profit.value);
const productMarketing=Number(marketing.value);
const productDiscount=Number(discount.value);
if (productPrice <= 0) {
    document.getElementById("errorMessage").textContent = "Product price must be greater than 0";
    return;
}
if(productProfit < 0 || productProfit > 100){
    document.getElementById("errorMessage").textContent= "Profit percentage must be between 0 and 100";
    return;
}
if(productMarketing < 0){
    document.getElementById("errorMessage").textContent="Marketing cost cannot be negative";
    return;
}
if(productDiscount < 10 || productDiscount > 100){
    document.getElementById("errorMessage").textContent="Discount percentage must be between 10 and 100";
    return;
}
document.getElementById("errorMessage").textContent = "";
const baseCost = productPrice + productMarketing;
const profitAmount = baseCost * (productProfit / 100);
const priceBeforeDiscount = baseCost + profitAmount;
const productDiscountAmount = priceBeforeDiscount * (productDiscount / 100);
const finalPrice = priceBeforeDiscount - productDiscountAmount;
console.log("Submit işləyir");
resultPrice.textContent = productPrice.toFixed(2) + "$";
resultProfit.textContent = profitAmount.toFixed(2) + "%";
resultMarketing.textContent = productMarketing.toFixed(2) + "$";
resultDiscount.textContent = productDiscountAmount.toFixed(2) + "%";
finalPriceElement.textContent = finalPrice.toFixed(2) + "$";
})


profit.addEventListener("input",()=>{
    profitValue.textContent=profit.value + "%";
})
discount.addEventListener("input",()=>{
    discountValue.textContent=discount.value + "%";
})