export interface CreatePaymentRequest {
  orderId: string;
  orderNumber: string;
  amount: number;
  currency: string;
}

export interface PaymentSession {
  reference: string;
  checkoutUrl: string;
}

export interface PaymentGateway {
  createPayment(
    request: CreatePaymentRequest,
  ): Promise<PaymentSession>;
}