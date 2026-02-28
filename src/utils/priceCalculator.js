function calculateFinalPrice({ basePrice, discountPercent = 0, membershipTier = 'basic', bundleCount = 1 }) {
  let price = basePrice * bundleCount;
  // Diskon persentase
  price -= price * (discountPercent / 100);

  // Diskon membership
  let membershipDiscount = 0;
  if (membershipTier === 'gold') membershipDiscount = 0.05;
  if (membershipTier === 'platinum') membershipDiscount = 0.10;
  price -= price * membershipDiscount;

  return Math.round(price);
}

module.exports = { calculateFinalPrice };
