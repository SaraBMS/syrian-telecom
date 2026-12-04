export type BillStatus = 'paid' | 'unpaid' | 'partially-paid';

export type Bill = {
  phone: string;
  periodLabel: string;
  amountSyp: number;
  dueDate?: string;
  status: BillStatus;
};
