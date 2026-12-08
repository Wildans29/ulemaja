import type { InvitationData, PhysicalGiftAddress } from "../types";

export function giftMethods(data: InvitationData) {
  const gift = data.weddingGift;
  if (!gift?.enabled || data.visible.weddingGift === false) return null;
  const accounts = gift.bankTransfer.enabled ? gift.bankTransfer.accounts.filter(
    account => account.bankName.trim() && account.accountHolder.trim() && account.accountNumber.trim()
  ) : [];
  const shipping = gift.physicalGift.shippingAddress;
  const address = gift.physicalGift.enabled && shipping?.address.trim() && shipping.recipientName.trim() ? shipping : undefined;
  return accounts.length || address ? { accounts, address } : null;
}

export function mailingLabel(address: PhysicalGiftAddress) {
  return [
    address.recipientName, address.address, address.district,
    [address.city, address.province, address.postalCode].filter(Boolean).join(", "),
    address.phone && `Tel. ${address.phone}`, address.notes,
  ].filter(Boolean).join("\n");
}
