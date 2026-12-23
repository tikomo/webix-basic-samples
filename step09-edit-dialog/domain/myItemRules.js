// 業務ルールの例です。画面やデータの取得方法を知らない関数です。
export function myCalculateTotal(myQuantity, myPrice) {
    return myQuantity * myPrice;
}

export function myValidateQuantity(myValue) {
    const myText = String(myValue).trim();
    if (!/^[0-9]+$/.test(myText)) throw new Error("数量は0以上の整数で入力してください");
    const myQuantity = Number(myText);
    if (!Number.isSafeInteger(myQuantity) || myQuantity > 9999) {
        throw new Error("数量は0から9999の整数で入力してください");
    }
    return myQuantity;
}
