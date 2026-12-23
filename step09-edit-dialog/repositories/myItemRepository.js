// 仮のデータ置き場です。APIやデータベースには接続していません。
const myItems = [
    { id: 1, name: "ノート", quantity: 2, price: 300 },
    { id: 2, name: "ペン", quantity: 3, price: 120 },
    { id: 3, name: "ファイル", quantity: 1, price: 450 }
];

// asyncにすることで、後からAPIから取得する例と同じ形で呼び出せます。
export async function myGetItems() {
    return myItems.map(myItem => ({ ...myItem }));
}

export async function myGetItem(myId) {
    const myItem = myItems.find(item => item.id === Number(myId));
    if (!myItem) throw new Error("項目が見つかりません");
    return { ...myItem };
}

export async function myUpdateQuantity(myId, myQuantity) {
    const myItem = myItems.find(item => item.id === Number(myId));
    if (!myItem) throw new Error("項目が見つかりません");
    myItem.quantity = myQuantity;
    return { ...myItem };
}
