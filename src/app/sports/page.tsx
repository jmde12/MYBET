export default function SportsPage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Paris Sportifs</h1>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Section Football */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4">Football</h2>
          <div className="space-y-4">
            <div className="border-b pb-2">
              <p className="font-medium">Ligue 1</p>
              <div className="flex justify-between text-sm text-gray-600 mt-1">
                <span>PSG - Marseille</span>
                <span>Cote: 1.85</span>
              </div>
            </div>
            <div className="border-b pb-2">
              <p className="font-medium">Premier League</p>
              <div className="flex justify-between text-sm text-gray-600 mt-1">
                <span>Liverpool - Manchester United</span>
                <span>Cote: 2.10</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section Basketball */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4">Basketball</h2>
          <div className="space-y-4">
            <div className="border-b pb-2">
              <p className="font-medium">NBA</p>
              <div className="flex justify-between text-sm text-gray-600 mt-1">
                <span>Lakers - Warriors</span>
                <span>Cote: 1.95</span>
              </div>
            </div>
            <div className="border-b pb-2">
              <p className="font-medium">Euroleague</p>
              <div className="flex justify-between text-sm text-gray-600 mt-1">
                <span>Real Madrid - ASVEL</span>
                <span>Cote: 1.75</span>
              </div>
            </div>
          </div>
        </div>

        {/* Section Tennis */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4">Tennis</h2>
          <div className="space-y-4">
            <div className="border-b pb-2">
              <p className="font-medium">Roland Garros</p>
              <div className="flex justify-between text-sm text-gray-600 mt-1">
                <span>Nadal - Djokovic</span>
                <span>Cote: 2.25</span>
              </div>
            </div>
            <div className="border-b pb-2">
              <p className="font-medium">Wimbledon</p>
              <div className="flex justify-between text-sm text-gray-600 mt-1">
                <span>Federer - Murray</span>
                <span>Cote: 1.90</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}