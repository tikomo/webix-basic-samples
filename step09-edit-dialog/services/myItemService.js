import { myGetItems, myGetItem, myUpdateQuantity } from "../repositories/myItemRepository.js";
import { myCalculateTotal, myValidateQuantity } from "../domain/myItemRules.js";

export async function myLoadItems() { return myGetItems(); }
export async function myLoadItemDetails(myId) {
    const myItem = await myGetItem(myId);
    return { ...myItem, total: myCalculateTotal(myItem.quantity, myItem.price) };
}
export async function mySaveQuantity(myId, myValue) {
    const myQuantity = myValidateQuantity(myValue);
    await myUpdateQuantity(myId, myQuantity);
    return myLoadItemDetails(myId);
}
