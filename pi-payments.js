// pi-payments.js - نظام الدفع المعتمد بعملة Pi لمتجر Magid Shop
try {
  if (typeof Pi !== 'undefined') {
    Pi.init({ version: "2.0", sandbox: false });
  }
} catch (e) {}

function onIncompletePaymentFound(payment) {
  console.log("Incomplete Pi payment found:", payment);
}

function buyProductWithPi(itemName, itemPrice) {
  const isAr = (typeof curLang !== 'undefined' && curLang === 'ar');
  if (typeof Pi === 'undefined') {
    alert(isAr
      ? '⚠️ لإتمام الشراء والدفع بعملة Pi، يرجى فتح المتجر من داخل متصفح Pi Browser.'
      : '⚠️ To purchase and pay with Pi, please open Magid Shop inside Pi Browser.');
    return;
  }

  const amountVal = parseFloat(itemPrice) || 1;
  const memoText = (isAr ? 'شراء من متجر Magid Shop: ' : 'Purchase from Magid Shop: ') + itemName;

  Pi.authenticate(['username', 'payments'], onIncompletePaymentFound)
    .then(function(auth) {
      Pi.createPayment({
        amount: amountVal,
        memo: memoText,
        metadata: { product: itemName, buyer: auth.user.username, store: "Magid Shop" }
      }, {
        onReadyForServerApproval: function(paymentId) {
          console.log("Ready for server approval:", paymentId);
        },
        onReadyForServerCompletion: function(paymentId, txid) {
          alert(isAr
            ? ('✅ تم إتمام الدفع بنجاح عبر شبكة Pi!\nرقم المعاملة: ' + txid)
            : ('✅ Pi Payment completed successfully!\nTxID: ' + txid));
        },
        onCancel: function(paymentId) {
          console.log("Payment cancelled:", paymentId);
        },
        onError: function(error, payment) {
          alert(isAr
            ? '⚠️ تعذر إتمام المعاملة حالياً، تأكد من رصيد المحفظة أو إعدادات التطبيق.'
            : '⚠️ Payment could not be completed. Please check your wallet or app setup.');
        }
      });
    })
    .catch(function(err) {
      alert(isAr ? 'يرجى تسجيل الدخول بحساب Pi أولاً.' : 'Please sign in with Pi first.');
    });
}
