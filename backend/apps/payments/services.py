import uuid
from decimal import Decimal
from .models import PaymentTransaction
from apps.orders.models import Order


class PaymentProcessingError(Exception):
    """Custom exception for payment failures"""
    pass


class PaymentService:
    @staticmethod
    def process_payment(order: Order, provider: str, token: str) -> PaymentTransaction:
        """
        Process payment via Stripe or PayPal Tokenization.
        No raw credit card data touches application servers or database.
        """
        if not token or token == 'declined_test_token':
            transaction = PaymentTransaction.objects.create(
                order=order,
                provider=provider,
                transaction_id=f"tx_failed_{uuid.uuid4().hex[:12]}",
                amount=order.total_amount,
                status='FAILED',
                payload_response={'error': 'Thẻ bị từ chối hoặc token không hợp lệ'}
            )
            raise PaymentProcessingError("Thanh toán thất bại: Thẻ bị từ chối")

        # Simulate successful Stripe / PayPal token charge verification
        transaction_id = f"tx_{provider.lower()}_{uuid.uuid4().hex[:14]}"
        transaction = PaymentTransaction.objects.create(
            order=order,
            provider=provider,
            transaction_id=transaction_id,
            amount=order.total_amount,
            status='SUCCESS',
            payload_response={
                'token': token,
                'status': 'succeeded',
                'charge_id': transaction_id
            }
        )

        # Update order payment status
        order.payment_status = 'PAID'
        order.status = 'CONFIRMED'
        order.save(update_fields=['payment_status', 'status'])

        return transaction
