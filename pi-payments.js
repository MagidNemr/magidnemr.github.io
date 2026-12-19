function ensurePiReady() {
  if (typeof window.Pi !== 'undefined') {
    try { window.Pi.init({ version: "2.0" }); } catch (e) {}
    return true;
  }
  return false;
}

ensurePiReady();

function onIncompletePaymentFound(payment) {
  console.log("Incomplete payment:", payment);
}

function buyProductWithPi(itemName, itemPrice) {
  const isAr = (typeof curLang !== 'undefined' && curLang === 'ar');
  if (!ensurePiReady()) {
    alert(isAr
      ? '⚠️ جاري تحميل اتصال شبكة Pi، يرجى الانتظار ثانيتين والضغط على شراء مرة أخرى.'
      : '⚠️ Loading Pi Network connection, please wait 2 seconds and tap Buy again.');
    return;
  }

  const amountVal = parseFloat(itemPrice) || 1;
  const memoText = (isAr ? 'شراء من متجر Magid Shop: ' : 'Purchase from Magid Shop: ') + itemName;

  window.Pi.authenticate(['username', 'payments'], onIncompletePaymentFound)
    .then(function(auth) {
      window.Pi.createPayment({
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
            ? ('⚠️ تنبيه من شبكة Pi: ' + (error && error.message ? error.message : 'تعذر إتمام المعاملة حالياً'))
            : ('⚠️ Pi Network notice: ' + (error && error.message ? error.message : 'Payment error')));
        }
      });
    })
    .catch(function(err) {
      alert(isAr ? '⚠️ يرجى التأكد من فتح الرابط داخل متصفح Pi Browser والموافقة على الصلاحيات.' : '⚠️ Please open inside Pi Browser and grant permissions.');
    });
}
