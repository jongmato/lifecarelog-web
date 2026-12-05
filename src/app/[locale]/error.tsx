'use client'

import { StateScreen } from '@/shared/components/states/state-screen'

export default function ErrorBoundary({ retry }: { error: unknown; retry: () => void }) {
  return <StateScreen state="error" retry={retry} />
}
