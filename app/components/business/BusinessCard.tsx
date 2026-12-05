
type BusinessData = {
  businessName: string;
  logo: string;
  category: string;
  phone: string;
  address?: string;
};

export default function BusinessCard({
  data,
}: {
  data: BusinessData;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* CARD HEADER */}
      <div className="border-b border-slate-100 p-5 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
            {data.logo ? (
              <img
                src={data.logo}
                alt={`${data.businessName} logo`}
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-2xl font-bold text-indigo-600">
                {data.businessName?.charAt(0)?.toUpperCase() || "B"}
              </span>
            )}
          </div>

          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
              Your business
            </p>

            <h2 className="mt-1 break-words text-xl font-bold text-slate-900 sm:text-2xl">
              {data.businessName}
            </h2>

            <span className="mt-2 inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium capitalize text-indigo-700">
              {data.category}
            </span>
          </div>
        </div>
      </div>

      {/* BUSINESS DETAILS */}
      <div className="p-5 sm:p-7">
        <h3 className="mb-5 text-base font-semibold text-slate-900">
          Contact details
        </h3>

        <div className="grid gap-5 sm:grid-cols-2">

          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-slate-100 p-2.5 text-slate-600">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7a2 2 0 0 1 1.72 2.04Z" />
              </svg>
            </div>

            <div className="min-w-0">
              <p className="text-xs text-slate-400">Phone number</p>
              <p className="mt-1 break-words text-sm font-medium text-slate-800">
                {data.phone || "Not added"}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-slate-100 p-2.5 text-slate-600">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </div>

            <div className="min-w-0">
              <p className="text-xs text-slate-400">Business address</p>
              <p className="mt-1 break-words text-sm font-medium text-slate-800">
                {data.address || "No address added"}
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* INFO NOTE */}
      <div className="border-t border-slate-100 bg-indigo-50/60 px-5 py-4 sm:px-7">
        <p className="text-sm leading-relaxed text-indigo-800">
          <strong>Good to know:</strong> These details are automatically
          added to your posts, so you don't need to enter them every time.
        </p>
      </div>
    </div>
  );
}
