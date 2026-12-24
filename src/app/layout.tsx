export const metadata = {
  title: 'peace',
  description: 'A platform for peace',
}

// <html> and <body> are rendered in [locale]/layout.tsx, so that lang and dir match the language
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
