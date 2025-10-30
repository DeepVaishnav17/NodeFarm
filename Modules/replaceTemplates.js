module.exports = function (tempCard, el) {
  let output = tempCard;
  output = output.replace(/{%PRODUCTNAME%}/g, el.productName);
  output = output.replace(/{%IMAGE%}/g, el.image);
  output = output.replace(/{%PRICE%}/g, el.price);
  output = output.replace(/{%COUNTRYNAME%}/g, el.from);
  output = output.replace(/{%NUTRITION%}/g, el.nutrients);
  output = output.replace(/{%QUANTITY%}/g, el.quantity);
  output = output.replace(/{%DESCRIPTION%}/g, el.description);
  output = output.replace(/{%ID%}/g, el.id);

  if (!el.organic) {
    output = output.replace(/{%NotOrganic%}/g, "not-organic");
  }
  return output;
};