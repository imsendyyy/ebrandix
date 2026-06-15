import AdminLayout from "@/app/components/layout/AdminLayout";

export default function AdminDashboard() {
  return (
     <AdminLayout>

    <div className="space-y-6 p-4">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-gray-400 mt-1">
          Welcome back 👋 Here's what's happening in Ebrandix
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
          <p className="text-gray-400 text-sm">Total Users</p>
          <h2 className="text-2xl font-semibold mt-2">120</h2>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
          <p className="text-gray-400 text-sm">Templates</p>
          <h2 className="text-2xl font-semibold mt-2">45</h2>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
          <p className="text-gray-400 text-sm">Layouts</p>
          <h2 className="text-2xl font-semibold mt-2">18</h2>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
          <p className="text-gray-400 text-sm">Posts Generated</p>
          <h2 className="text-2xl font-semibold mt-2">2,340</h2>
        </div>

      </div>

      {/* RECENT ACTIVITY */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-5">
        <h3 className="text-lg font-medium mb-4">Recent Activity</h3>

        <ul className="space-y-3 text-sm text-gray-300">
          <li>🟢 New user registered</li>
          <li>🟣 Template uploaded</li>
          <li>🔵 Layout created</li>
          <li>🟡 Post generated</li>
        </ul>
      </div>

    </div>
     </AdminLayout>
  );
}