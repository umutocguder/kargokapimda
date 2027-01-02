/**
 * Created by 11Hopem
 */
const share = (value) => Math.min(100, Math.max(0, Number(value) || 0)) / 100;
const amount = (value) => Math.max(0, Number(value) || 0);

// An order tried at the door has no return parcel, the shop pays for the waiting courier instead.
export function monthlyCost({ orders, returnRate, returnCost, trialShare, waitCost }) {
  const shipped = amount(orders) * share(returnRate) * amount(returnCost);
  const tried = share(trialShare);
  const withTrial = shipped * (1 - tried) + amount(orders) * tried * amount(waitCost);
  return { today: shipped, withTrial, saved: shipped - withTrial };
}
