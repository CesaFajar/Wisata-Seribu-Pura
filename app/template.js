// Template dirender ulang setiap pindah halaman: memberi transisi fade halus.
export default function Template({ children }) {
  return <div className="animate-fade-in">{children}</div>;
}
