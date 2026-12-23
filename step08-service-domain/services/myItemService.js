import { myGetItems, myGetItem } from "../repositories/myItemRepository.js";
import { myCalculateTotal } from "../domain/myItemRules.js";

// ServiceはRepositoryのデータ取得とDomainの計算をつなぎます。
export async function myLoadItems() {
    return myGetItems();
}

export async function myLoadItemDetails(myId) {
    const myItem = await myGetItem(myId);
    return { ...myItem, total: myCalculateTotal(myItem.quantity, myItem.price) };
}
