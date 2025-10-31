export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
        <h1>aqui vai o layout de about</h1>
       {children}
    </div>
  );
}
