export type BookingDetail = {
  label: string;
  value: string;
  valueVariant?: "default" | "code" | "price";
};

export const bookingDetails: BookingDetail[] = [
  {
    label: "Confirmation Code",
    value: "HB-82A7-19Q",
    valueVariant: "code",
  },
  {
    label: "Check-In",
    value: "Tue, 12 Nov 2026",
    valueVariant: "default",
  },
  {
    label: "Guests",
    value: "2 adults",
    valueVariant: "default",
  },
  {
    label: "Total Paid",
    value: "$742",
    valueVariant: "price",
  },
];