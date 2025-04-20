export default function Loading() {
  return (
    <div className="flex items-center fixed inset-0 bg-black opacity-50 justify-center h-screen">
      <div className="w-10 h-10 border-4 border-t-transparent border-accent rounded-full animate-spin"></div>
    </div>
  )
}
