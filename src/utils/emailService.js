import nodemailer from 'nodemailer'
import { env } from '../config/env.js'

let transporter = null

function getTransporter() {
  if (transporter) return transporter
  if (!env.smtp.host || !env.smtp.user || !env.smtp.pass) {
    return null
  }
  transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure,
    auth: {
      user: env.smtp.user,
      pass: env.smtp.pass,
    },
  })
  return transporter
}

export async function sendBookingInvoiceEmail({ booking, customer }) {
  const mailer = getTransporter()
  if (!mailer) {
    console.warn(
      `[Email Invoice Skipped] SMTP credentials not configured. Booking ${booking.bookingCode} created successfully.`
    )
    return { sent: false, reason: 'SMTP_NOT_CONFIGURED' }
  }

  const fullLocation = [
    booking.location.address,
    booking.location.area,
    booking.location.city,
    booking.location.district,
    booking.location.division,
  ]
    .filter(Boolean)
    .join(', ')

  const unitLabel = booking.durationType === 'days' ? 'day(s)' : 'hour(s)'

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;background:#FAF9F6;color:#1E293B;border:1px solid #E7E5E0;border-radius:16px;">
      <h1 style="margin:0 0 8px;color:#0F766E;font-size:22px;">Care.xyz Booking Invoice</h1>
      <p style="margin:0 0 20px;color:#475569;font-size:14px;">
        Thank you for booking with Care.xyz. Below are your booking details:
      </p>
      <table style="width:100%;border-collapse:collapse;background:#FFFFFF;border-radius:12px;overflow:hidden;border:1px solid #E7E5E0;">
        <tr><td style="padding:10px 14px;border-bottom:1px solid #E7E5E0;font-weight:600;">Booking ID</td><td style="padding:10px 14px;border-bottom:1px solid #E7E5E0;">${booking.bookingCode}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #E7E5E0;font-weight:600;">Customer</td><td style="padding:10px 14px;border-bottom:1px solid #E7E5E0;">${customer.name} (${customer.email})</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #E7E5E0;font-weight:600;">Service</td><td style="padding:10px 14px;border-bottom:1px solid #E7E5E0;">${booking.serviceTitle}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #E7E5E0;font-weight:600;">Duration</td><td style="padding:10px 14px;border-bottom:1px solid #E7E5E0;">${booking.durationValue} ${unitLabel}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #E7E5E0;font-weight:600;">Location</td><td style="padding:10px 14px;border-bottom:1px solid #E7E5E0;">${fullLocation}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #E7E5E0;font-weight:600;">Booking Date</td><td style="padding:10px 14px;border-bottom:1px solid #E7E5E0;">${booking.bookingDate}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #E7E5E0;font-weight:600;">Status</td><td style="padding:10px 14px;border-bottom:1px solid #E7E5E0;">${booking.status}</td></tr>
        <tr><td style="padding:12px 14px;font-weight:700;color:#0F766E;">Total Price</td><td style="padding:12px 14px;font-weight:700;color:#0F766E;">BDT ${Number(booking.totalPrice).toLocaleString('en-BD')}</td></tr>
      </table>
    </div>
  `

  try {
    await mailer.sendMail({
      from: env.smtp.from,
      to: customer.email,
      subject: `Care.xyz Booking Invoice — ${booking.bookingCode}`,
      html,
    })
    return { sent: true }
  } catch (err) {
    console.error(`[Email Invoice Error] Failed for ${booking.bookingCode}:`, err.message)
    return { sent: false, reason: err.message }
  }
}
