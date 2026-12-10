import type { InvitationData, PhysicalGiftAddress } from "../types";

export function giftMethods(data: InvitationData) {
  const gift = data.weddingGift;
  if (!gift?.enabled || data.visible.weddingGift === false) return null;
  const accounts = gift.bankTransfer.enabled ? gift.bankTransfer.accounts.filter(
    account => account.bankName.trim() && account.accountHolder.trim() && account.accountNumber.trim()
  ) : [];
  const shipping = gift.physicalGift.shippingAddresses ??
    (gift.physicalGift.shippingAddress ? [gift.physicalGift.shippingAddress] : []);
  const addresses = gift.physicalGift.enabled ? shipping.filter(
    item => item.address.trim() && item.recipientName.trim()
  ) : [];
  // Preserve the legacy single-address API for existing templates.
  const address = addresses[0];
  return accounts.length || addresses.length ? { accounts, address, addresses } : null;
}

export function mailingLabel(address: PhysicalGiftAddress) {
  return [
    address.recipientName, address.address, address.district,
    [address.city, address.province, address.postalCode].filter(Boolean).join(", "),
    address.phone && `Tel. ${address.phone}`, address.notes,
  ].filter(Boolean).join("\n");
}
