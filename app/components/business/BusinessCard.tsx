export default function BusinessCard({ data }: { data: any }) {
  return (
    <div className="max-w-xl bg-white/5 border border-white/10 rounded-xl p-6">
      
      <div className="flex items-center gap-4 mb-6">
        <img
          src={data.logo}
          alt="logo"
          className="w-16 h-16 rounded-lg object-cover"
        />

        <div>
          <h2 className="text-xl font-semibold">
            {data.businessName}
          </h2>
          <p className="text-white/60 text-sm">
            {data.category}
          </p>
        </div>
      </div>

      <div className="space-y-2 text-sm text-white/80">
        <p>📞 {data.phone}</p>
        {data.address && <p>📍 {data.address}</p>}
      </div>

      <button className="mt-6 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm">
        Edit (coming soon)
      </button>
    </div>
  );
}