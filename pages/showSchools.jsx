import useSWR from "swr";
import Link from "next/link";

const fetcher = (url) => fetch(url).then((r) => r.json());

export default function ShowSchools() {
  const { data, error, isLoading } = useSWR("/api/schools", fetcher, {
    refreshInterval: 0,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-600">Failed to load.</p>;

  const schools = Array.isArray(data) ? data : data?.schools || [];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-10 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Schools</h1>
          <Link href="/addSchool" className="text-blue-600 hover:underline">
            Add School
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {isLoading && <p>Loading...</p>}
        {error && <p className="text-red-600">Failed to load.</p>}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {schools.map((school) => (
            <article
              key={school.id}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition p-3"
            >
              <div className="aspect-[16/10] bg-gray-100 rounded-xl overflow-hidden">
                {school.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={school.image}
                    alt={school.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                )}
              </div>
              <div className="p-3">
                <h2 className="text-lg font-semibold leading-tight">
                  {school.name}
                </h2>
                <p className="text-sm text-gray-600 mt-1">{school.address}</p>
                <p className="text-sm text-gray-500">{school.city}</p>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
