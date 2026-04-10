import { redirect } from 'next/navigation'

// Redirect to payments page which handles earnings for professionals
export default function EarningsPage() {
  redirect('/professional/payments')
}
