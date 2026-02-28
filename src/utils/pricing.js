function calculateFinalPrice(basePrice, discountPercent, membershipTier) {
  if (basePrice < 0) throw new Error("Invalid base price");
  if (discountPercent < 0) throw new Error("Invalid discount percent");

  // Step 1: Apply product discount
  const discountAmount = (basePrice * discountPercent) / 100;
  const priceAfterDiscount = basePrice - discountAmount;

  // Step 2: Apply membership discount
  let membershipDiscountPercent = 0;

  switch (membershipTier) {
    case "gold":
      membershipDiscountPercent = 5;
      break;
    case "platinum":
      membershipDiscountPercent = 10;
      break;
    case "basic":
    default:
      membershipDiscountPercent = 0;
  }

  const membershipDiscountAmount =
    (priceAfterDiscount * membershipDiscountPercent) / 100;

  const finalPrice = priceAfterDiscount - membershipDiscountAmount;

  return {
    basePrice,
    discountPercent,
    discountAmount,
    priceAfterDiscount,
    membershipTier,
    membershipDiscountPercent,
    membershipDiscountAmount,
    finalPrice: Number(finalPrice.toFixed(2)),
  };
}

module.exports = calculateFinalPrice;