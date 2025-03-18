import Nav from '@/components/account/nav'
import Link from 'next/link'

export default async function Layout({ 
  children,
}: Readonly<{ 
  children: React.ReactNode,
}>) {
  
  return (
    <>
      <Nav />
      <div>
        {children}
      </div>
    </>
  )
}