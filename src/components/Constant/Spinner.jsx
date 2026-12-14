export default function Spinner() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100vh] bg-white">
      <div className="size-12 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
    </div>
  );
}
