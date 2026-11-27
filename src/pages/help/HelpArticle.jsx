import { CardListSkeleton as LoadSk } from '../../components/Skeleton';
import React, { Suspense, lazy, useEffect, useState } from 'react';
import { loadHelpBody } from '../../lib/cfg';
import { useParams, useNavigate, Navigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const ARTICLES = {
  'what-is-xmarket': lazy(() => import('./articles/WhatIsXmarket')),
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
