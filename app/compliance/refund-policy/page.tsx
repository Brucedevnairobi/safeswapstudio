export default function RefundPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="font-poppins text-4xl font-bold mb-8">Refund and Cancellation Policy</h1>

      <div className="prose prose-invert max-w-none space-y-6">
        <section>
          <h2 className="text-2xl font-bold mt-8 mb-4">1. Transaction Cancellation</h2>
          <p className="text-muted-foreground">
            Transactions can be cancelled within 24 hours of creation if no payment has been processed. After this
            period, cancellation is only possible if both parties agree.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mt-8 mb-4">2. Payment Refunds</h2>
          <p className="text-muted-foreground">
            If a transaction is cancelled by the buyer, the full amount (including service fees) will be refunded to the
            original payment method within 5-7 business days.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mt-8 mb-4">3. Dispute Resolution</h2>
          <p className="text-muted-foreground">
            If a dispute arises, funds remain held in escrow during the mediation process. Based on the mediator's
            decision, funds may be refunded or released to the seller.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mt-8 mb-4">4. Service Fees</h2>
          <p className="text-muted-foreground">
            The 2% Safeswap service fee is non-refundable unless the transaction is cancelled within 24 hours or ruled
            in your favor during dispute mediation.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mt-8 mb-4">5. Withdrawal Fees</h2>
          <p className="text-muted-foreground">
            Withdrawals to bank accounts or M-Pesa may incur additional fees charged by payment providers. These fees
            will be clearly displayed before confirmation.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mt-8 mb-4">6. Contact for Refunds</h2>
          <p className="text-muted-foreground">
            For refund inquiries, contact support@safeswap.ke with your transaction ID and reason for the refund
            request.
          </p>
        </section>
      </div>
    </div>
  )
}
