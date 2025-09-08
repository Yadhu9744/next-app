'use client'
import { useRouter } from 'next/navigation'

export default function GotoCartButton() {
  const router = useRouter()

  return (
    <button
      onClick={() => router.push('/cart')}
      style={{
        backgroundColor: '#0070f3',
        color: 'white',
        padding: '8px 16px',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer'
      }}
    >
      🛒 Cart
    </button>
  )
}
