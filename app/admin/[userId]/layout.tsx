export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col w-full p-4">{children}</div>;
}
