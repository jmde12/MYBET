export default function LivePage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Paris en Direct</h1>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Match en Direct 1 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-red-600 font-semibold">EN DIRECT</span>
            <span className="text-sm text-gray-500">45'</span>
          </div>
          <h2 className="text-xl font-semibold mb-2">PSG vs Real Madrid</h2>
          <div className="text-center mb-4">
            <span className="text-3xl font-bold">2 - 1</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
              1 (2.10)
            </button>
            <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
              N (3.20)
            </button>
            <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
              2 (3.50)
            </button>
          </div>
        </div>

        {/* Match en Direct 2 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-red-600 font-semibold">EN DIRECT</span>
            <span className="text-sm text-gray-500">32'</span>
          </div>
          <h2 className="text-xl font-semibold mb-2">Lakers vs Warriors</h2>
          <div className="text-center mb-4">
            <span className="text-3xl font-bold">78 - 82</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
              1 (1.90)
            </button>
            <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
              2 (1.85)
            </button>
          </div>
        </div>

        {/* Match en Direct 3 */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-red-600 font-semibold">EN DIRECT</span>
            <span className="text-sm text-gray-500">Set 2</span>
          </div>
          <h2 className="text-xl font-semibold mb-2">Nadal vs Djokovic</h2>
          <div className="text-center mb-4">
            <span className="text-3xl font-bold">6-4, 3-4</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
              1 (2.25)
            </button>
            <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700">
              2 (1.65)
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}