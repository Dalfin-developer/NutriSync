import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">

      <h1 className="mb-6 text-center text-3xl font-bold text-green-600 sm:text-4xl">
        NutriSync
      </h1>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        <div className="rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold">Breakfast</h2>
          <p className="mt-2 text-gray-600">Healthy breakfast meals</p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold">Lunch</h2>
          <p className="mt-2 text-gray-600">Balanced lunch meals</p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-bold">Dinner</h2>
          <p className="mt-2 text-gray-600">Nutritious dinner meals</p>
        </div>

      </div>

    </div>
  )
}

export default App