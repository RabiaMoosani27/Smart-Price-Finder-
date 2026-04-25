import sgMail from '@sendgrid/mail';

let configured = false;

function ensureKey(): boolean {
  const key = process.env.SENDGRID_API_KEY;
  if (!key) return false;
  if (!configured) {
    sgMail.setApiKey(key);
    configured = true;
  }
  return true;
}

export async function sendPriceAlertCreatedEmail(params: {
  to: string;
  productName: string;
  targetPrice: number;
  currentPrice: number;
}): Promise<{ sent: boolean; reason?: string }> {
  if (!ensureKey()) {
    return { sent: false, reason: 'SENDGRID_API_KEY not set' };
  }
  const from =
    process.env.SENDGRID_FROM_EMAIL ?? 'alerts@pricehunt.pk';
  try {
    await sgMail.send({
      to: params.to,
      from,
      subject: `PriceHunt PK: Alert set for ${params.productName}`,
      text: `You will be notified when ${params.productName} drops to Rs. ${params.targetPrice.toLocaleString('en-PK')} (current: Rs. ${params.currentPrice.toLocaleString('en-PK')}).`,
      html: `<p>Assalam-o-Alaikum!</p><p>Your price alert for <strong>${params.productName}</strong> is active.</p><p>Target: <strong>Rs. ${params.targetPrice.toLocaleString('en-PK')}</strong><br/>Current: Rs. ${params.currentPrice.toLocaleString('en-PK')}</p><p>— PriceHunt PK</p>`,
    });
    return { sent: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'SendGrid error';
    return { sent: false, reason: msg };
  }
}
