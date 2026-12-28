export type CheckoutItem = {
  kind: "report" | "session";
  title: string;
  subtitle: string;
  amount: number;
  meta: { label: string; value: string }[];
  reportId?: string;
  proSlug?: string;
  date?: string;
  time?: string;
};
