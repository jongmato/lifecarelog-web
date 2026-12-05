'use client'

import { useState } from 'react'
import type { Product } from '@/lib/products'
import { NavigationHeader } from '@/widgets/navigation-header'
import { ContactProvider } from '@/widgets/contact-context'
import { Footer } from '@/features/landing/components/footer'
import { ContactDialog } from '@/features/landing/components/contact-dialog'

export function PageShell({ children, featured }: { children: React.ReactNode; featured?: Pick<Product, 'id' | 'href'> }) {
  const [contactOpen, setContactOpen] = useState(false)

  function openContact() {
    setContactOpen(true)
  }

  return (
    <ContactProvider onContact={openContact}>
      <NavigationHeader />
      {children}
      <Footer onContact={openContact} featured={featured} />
      <ContactDialog open={contactOpen} onClose={() => setContactOpen(false)} />
    </ContactProvider>
  )
}
