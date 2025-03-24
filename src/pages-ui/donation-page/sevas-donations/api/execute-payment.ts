import { api } from "./axios";

enum CurrencyCode {
    USD = "usd",
    INR = "inr",
}

type ExecutePaymentResponse = {
    amount: number;
    currency: CurrencyCode;
};

export const executePayment = async (
    paymentId: string,
    payerId: string
): Promise<ExecutePaymentResponse> => {
    const { data } = await api.post<ExecutePaymentResponse>(
        "/paypal/execute-payment",
        {
            paymentId,
            payerId,
        }
    );

    return data;
};
