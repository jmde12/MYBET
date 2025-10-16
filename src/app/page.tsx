import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8">Bienvenue sur MyBet</h1>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Featured Sports Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">Sports Populaires</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/sports/football" className="text-blue-600 hover:underline">
                  Football
                </Link>
              </li>
              <li>
                <Link href="/sports/basketball" className="text-blue-600 hover:underline">
                  Basketball
                </Link>
              </li>
              <li>
                <Link href="/sports/tennis" className="text-blue-600 hover:underline">
                  Tennis
                </Link>
              </li>
            </ul>
          </div>

          {/* Live Betting Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">Paris en Direct</h2>
            <p className="text-gray-600 mb-4">Suivez et pariez sur les matchs en direct !</p>
            <Link 
              href="/live"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Voir les Paris Live
            </Link>
          </div>

          {/* Promotions Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold mb-4">Promotions</h2>
            <div className="bg-yellow-100 rounded p-4 mb-4">
              <p className="text-yellow-800">100€ offerts pour votre premier dépôt !</p>
            </div>
            <Link 
              href="/register"
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              S'inscrire maintenant
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}