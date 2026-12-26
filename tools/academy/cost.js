/* A and B have identical scope, all values in EUR. No inventory credit. */
globalThis.WorktopCost = function(quantity,price,yieldPerSheet,processing,freight){
 if(![quantity,yieldPerSheet].every(x=>Number.isSafeInteger(x)&&x>0&&x<=1000000)||
    ![price,processing,freight].every(x=>Number.isFinite(x)&&x>=0&&x<=10000000)||!price)return null
 const sheets=Math.ceil(quantity/yieldPerSheet), cost=sheets*Math.round(price*100)+Math.round(processing*100)+Math.round(freight*100)
 return {sheets,parts:quantity,total:cost/100,unit:cost/quantity/100,cents:cost}
}
