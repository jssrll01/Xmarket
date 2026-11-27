import { CardListSkeleton as LoadSk } from '../../components/Skeleton';
import React, { Suspense, lazy, useEffect, useState } from 'react';
import { loadHelpBody } from '../../lib/cfg';
import { useParams, useNavigate, Navigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const ARTICLES = {
  'what-is-xmarket': lazy(() => import('./articles/WhatIsXmarket')),
  'create-account': lazy(() => import('./articles/CreateAccount')),
  'search-products': lazy(() => import('./articles/SearchProducts')),
  'search-shop': lazy(() => import('./articles/SearchShop')),
  'view-product-details': lazy(() => import('./articles/ViewProductDetails')),
  'add-to-cart': lazy(() => import('./articles/AddToCart')),
  'place-order': lazy(() => import('./articles/PlaceOrder')),
  'buy-multiple': lazy(() => import('./articles/BuyMultiple')),
  'save-for-later': lazy(() => import('./articles/SaveForLater')),
  'favorite-shop': lazy(() => import('./articles/FavoriteShop')),
  'share-product': lazy(() => import('./articles/ShareProduct')),
  'contact-seller': lazy(() => import('./articles/ContactSeller')),
  'leave-review': lazy(() => import('./articles/LeaveReview')),
  'edit-review': lazy(() => import('./articles/EditReview')),
  'trusted-sellers': lazy(() => import('./articles/TrustedSellers')),
  'verified-seller': lazy(() => import('./articles/VerifiedSeller')),
  'change-password': lazy(() => import('./articles/ChangePassword')),
  'change-email': lazy(() => import('./articles/ChangeEmail')),
  'change-phone': lazy(() => import('./articles/ChangePhone')),
  'change-username': lazy(() => import('./articles/ChangeUsername')),
  'update-profile': lazy(() => import('./articles/UpdateProfile')),
  'delete-account': lazy(() => import('./articles/DeleteAccount')),
  'recover-account': lazy(() => import('./articles/RecoverAccount')),
  'secure-account': lazy(() => import('./articles/SecureAccount')),
  'account-accessed': lazy(() => import('./articles/AccountAccessed')),
  'unknown-code': lazy(() => import('./articles/UnknownCode')),
  'verify-identity': lazy(() => import('./articles/VerifyIdentity')),
  'orders-place': lazy(() => import('./articles/OrdersPlace')),
  'view-orders': lazy(() => import('./articles/ViewOrders')),
  'check-order-status': lazy(() => import('./articles/CheckOrderStatus')),
  'track-order': lazy(() => import('./articles/TrackOrder')),
  'cancel-order': lazy(() => import('./articles/CancelOrder')),
  'auto-cancelled': lazy(() => import('./articles/AutoCancelled')),
  'after-order': lazy(() => import('./articles/AfterOrder')),
  'change-order': lazy(() => import('./articles/ChangeOrder')),
  'change-address': lazy(() => import('./articles/ChangeAddress')),
  'wrong-product-order': lazy(() => import('./articles/WrongProductOrder')),
  'order-delayed': lazy(() => import('./articles/OrderDelayed')),
  'order-not-arrived': lazy(() => import('./articles/OrderNotArrived')),
  'marked-delivered': lazy(() => import('./articles/MarkedDelivered')),
  'received-wrong': lazy(() => import('./articles/ReceivedWrong')),
  'missing-item': lazy(() => import('./articles/MissingItem')),
  'delivery-options': lazy(() => import('./articles/DeliveryOptions')),
  'delivery-fee': lazy(() => import('./articles/DeliveryFee')),
  'delivery-time': lazy(() => import('./articles/DeliveryTime')),
  'eta': lazy(() => import('./articles/Eta')),
  'track-parcel': lazy(() => import('./articles/TrackParcel')),
  'tracking-status': lazy(() => import('./articles/TrackingStatus')),
  'tracking-not-updated': lazy(() => import('./articles/TrackingNotUpdated')),
  'courier-cannot-deliver': lazy(() => import('./articles/CourierCannotDeliver')),
  'someone-else-receive': lazy(() => import('./articles/SomeoneElseReceive')),
  'parcel-damaged': lazy(() => import('./articles/ParcelDamaged')),
  'parcel-lost': lazy(() => import('./articles/ParcelLost')),
  'parcel-returned': lazy(() => import('./articles/ParcelReturned')),
  'payment-methods': lazy(() => import('./articles/PaymentMethods')),
  'pay-order': lazy(() => import('./articles/PayOrder')),
  'payment-failed': lazy(() => import('./articles/PaymentFailed')),
  'payment-declined': lazy(() => import('./articles/PaymentDeclined')),
  'deducted-no-order': lazy(() => import('./articles/DeductedNoOrder')),
  'change-payment': lazy(() => import('./articles/ChangePayment')),
  'payment-history': lazy(() => import('./articles/PaymentHistory')),
  'payment-secure': lazy(() => import('./articles/PaymentSecure')),
  'charged-twice': lazy(() => import('./articles/ChargedTwice')),
  'payment-processing': lazy(() => import('./articles/PaymentProcessing')),
  'multiple-payments': lazy(() => import('./articles/MultiplePayments')),
  'voucher-what': lazy(() => import('./articles/VoucherWhat')),
  'voucher-claim': lazy(() => import('./articles/VoucherClaim')),
  'voucher-use': lazy(() => import('./articles/VoucherUse')),
  'voucher-cant-use': lazy(() => import('./articles/VoucherCantUse')),
  'voucher-expired': lazy(() => import('./articles/VoucherExpired')),
  'voucher-uses': lazy(() => import('./articles/VoucherUses')),
  'voucher-combine': lazy(() => import('./articles/VoucherCombine')),
  'voucher-transfer': lazy(() => import('./articles/VoucherTransfer')),
  'promos-find': lazy(() => import('./articles/PromosFind')),
  'flash-deals': lazy(() => import('./articles/FlashDeals')),
  'limited-time-deals': lazy(() => import('./articles/LimitedTimeDeals')),
  'exclusive-deals': lazy(() => import('./articles/ExclusiveDeals')),
  'promo-unavailable': lazy(() => import('./articles/PromoUnavailable')),
  'return-policy': lazy(() => import('./articles/ReturnPolicy')),
  'returnable-products': lazy(() => import('./articles/ReturnableProducts')),
  'non-returnable': lazy(() => import('./articles/NonReturnable')),
  'request-return': lazy(() => import('./articles/RequestReturn')),
  'request-refund': lazy(() => import('./articles/RequestRefund')),
  'return-reasons': lazy(() => import('./articles/ReturnReasons')),
  'return-evidence': lazy(() => import('./articles/ReturnEvidence')),
  'defective-product': lazy(() => import('./articles/DefectiveProduct')),
  'received-wrong-return': lazy(() => import('./articles/ReceivedWrongReturn')),
  'missing-item-return': lazy(() => import('./articles/MissingItemReturn')),
  'damaged-parcel': lazy(() => import('./articles/DamagedParcel')),
  'never-arrived': lazy(() => import('./articles/NeverArrived')),
  'check-refund-status': lazy(() => import('./articles/CheckRefundStatus')),
  'cancel-refund-request': lazy(() => import('./articles/CancelRefundRequest')),
  'refund-duration': lazy(() => import('./articles/RefundDuration')),
  'refund-destination': lazy(() => import('./articles/RefundDestination')),
  'refund-not-received': lazy(() => import('./articles/RefundNotReceived')),
  'chat-seller': lazy(() => import('./articles/ChatSeller')),
  'chat-photos': lazy(() => import('./articles/ChatPhotos')),
  'chat-videos': lazy(() => import('./articles/ChatVideos')),
  'seller-unresponsive': lazy(() => import('./articles/SellerUnresponsive')),
  'buyer-unresponsive': lazy(() => import('./articles/BuyerUnresponsive')),
  'report-messages': lazy(() => import('./articles/ReportMessages')),
  'block-user': lazy(() => import('./articles/BlockUser')),
  'cant-send-message': lazy(() => import('./articles/CantSendMessage')),
  'tech-not-loading': lazy(() => import('./articles/TechNotLoading')),
  'tech-blank-page': lazy(() => import('./articles/TechBlankPage')),
  'tech-crashing': lazy(() => import('./articles/TechCrashing')),
  'tech-cant-login': lazy(() => import('./articles/TechCantLogin')),
  'tech-cant-order': lazy(() => import('./articles/TechCantOrder')),
  'tech-cart': lazy(() => import('./articles/TechCart')),
  'tech-upload-image': lazy(() => import('./articles/TechUploadImage')),
  'tech-payment-page': lazy(() => import('./articles/TechPaymentPage')),
  'tech-report': lazy(() => import('./articles/TechReport')),
  'tech-info': lazy(() => import('./articles/TechInfo')),
  'general-what': lazy(() => import('./articles/GeneralWhat')),
  'general-area': lazy(() => import('./articles/GeneralArea')),
  'general-mobile': lazy(() => import('./articles/GeneralMobile')),
  'general-contact': lazy(() => import('./articles/GeneralContact')),
  'general-report-seller': lazy(() => import('./articles/GeneralReportSeller')),
  'general-report-product': lazy(() => import('./articles/GeneralReportProduct')),
  'general-report-suspicious': lazy(() => import('./articles/GeneralReportSuspicious')),
  'general-protect-buyers': lazy(() => import('./articles/GeneralProtectBuyers')),
  'general-protect-sellers': lazy(() => import('./articles/GeneralProtectSellers')),
  'general-feedback': lazy(() => import('./articles/GeneralFeedback')),
};

const HIDDEN_SLUGS = new Set(["general-what", "general-area", "general-mobile", "general-contact", "general-report-seller", "general-report-product", "general-report-suspicious", "general-protect-buyers", "general-protect-sellers", "general-feedback", "orders-place", "view-orders", "check-order-status", "track-order", "cancel-order", "auto-cancelled", "after-order", "change-order", "change-address", "wrong-product-order", "order-delayed", "order-not-arrived", "marked-delivered", "received-wrong", "missing-item", "payment-methods", "pay-order", "payment-failed", "payment-declined", "deducted-no-order", "change-payment", "payment-history", "payment-secure", "charged-twice", "payment-processing", "multiple-payments", "return-policy", "returnable-products", "non-returnable", "request-return", "request-refund", "return-reasons", "return-evidence", "defective-product", "received-wrong-return", "missing-item-return", "damaged-parcel", "never-arrived", "check-refund-status", "cancel-refund-request", "refund-duration", "refund-destination", "refund-not-received", "delivery-options", "delivery-fee", "delivery-time", "eta", "track-parcel", "tracking-status", "tracking-not-updated", "courier-cannot-deliver", "someone-else-receive", "parcel-damaged", "parcel-lost", "parcel-returned", "create-account", "search-products", "search-shop", "view-product-details", "add-to-cart", "place-order", "buy-multiple", "save-for-later", "favorite-shop", "share-product", "contact-seller", "leave-review", "edit-review", "trusted-sellers", "verified-seller", "voucher-what", "voucher-claim", "voucher-use", "voucher-cant-use", "voucher-expired", "voucher-uses", "voucher-combine", "voucher-transfer", "promos-find", "flash-deals", "limited-time-deals", "exclusive-deals", "promo-unavailable"]);

function NotFound() {
  const navigate = useNavigate();
  return (
    <div style={{ padding: 20, color: 'var(--text)', textAlign: 'center' }}>
      <h2 style={{ marginBottom: 8 }}>Article not available yet</h2>
      <p style={{ color: 'var(--text-dim)', fontSize: 13, marginBottom: 16 }}>
        This help article hasn't been written yet.
      </p>
      <button onClick={() => navigate(-1)} className="btn-primary" style={{ padding: '10px 20px' }}>
        Go Back
      </button>
    </div>
  );
}

export default function HelpArticle() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const Component = ARTICLES[slug];
  // an article written in the database (body text) wins over the built-in page
  const [db, setDb] = useState(null);
  useEffect(() => {
    let live = true;
    setDb(null);
    loadHelpBody(slug).then((v) => { if (live) setDb(v); }).catch(() => {});
    return () => { live = false; };
  }, [slug]);

  if (HIDDEN_SLUGS.has(slug)) return <Navigate to="/help" replace />;

  return (
    <div className="help-article" style={{ padding: '16px 20px 60px', color: 'var(--text)' }}>
      <button onClick={() => navigate(-1)} className="icon-btn" style={{ marginBottom: 20 }}>
        <ArrowLeft size={20} />
      </button>

      {db ? (
        <div>
          <h2 style={{ marginBottom: 12 }}>{db.title}</h2>
          {db.body.split(/\n\s*\n/).map((p, i) => (
            <p key={i} style={{ marginBottom: 10, fontSize: 13.5, lineHeight: 1.7, whiteSpace: 'pre-line' }}>{p}</p>
          ))}
        </div>
      ) : Component ? (
        <Suspense fallback={
          <div style={{
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            padding: 60, gap: 12
          }}>
            <LoadSk count={3} />
            <LoadSk count={3} />
          </div>
        }>
          <Component />
        </Suspense>
      ) : (
        <NotFound />
      )}
    </div>
  );
}
