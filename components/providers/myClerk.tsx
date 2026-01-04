import {
  ClerkProvider,
} from '@clerk/nextjs'
import { UserSync } from './userSync'

export default function MyClerkProvider({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
      <UserSync>
        {children}
      </UserSync>
    </ClerkProvider>
  )
}