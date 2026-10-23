export interface OrderInterfaceFull {
  _id: string;
  itemId: ItemIDFull;
  name: string;
  contact: string;
  className: string;
  note: string;
  status: string;
  qty: number;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ItemID {
  _id: string;
  vendorId: string;
  name: string;
  photo: string;
  price: number;
  description: string;
  type: string;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
}
export interface ItemIDFull {
  _id: string;
  vendorId: VendorInterface;
  name: string;
  photo: string;
  price: number;
  description: string;
  type: string;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface VendorInterface {
  _id: string;
  name: string;
  description: string;
  contact: string;
  uniqueId: string;
  password: string;
  __v: number;
  createdAt: Date;
  updatedAt: Date;
}

export const formatRupiah = (value: number | string): string => {
  const numberValue = typeof value === "string" ? parseFloat(value) : value;
  
  if (isNaN(numberValue)) return "0";

  return new Intl.NumberFormat("id-ID", {
    style: "decimal",
    maximumFractionDigits: 0,
  }).format(numberValue);
};
