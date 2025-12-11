import { useState } from 'react'
import './App.css'

function App() {

  return (
    <>
      <div class="max-w-sm bg-white rounded-lg shadow-md p-6">
        <h2 class="text-xl font-bold mb-2">Sample Card Title</h2>
        <p class="text-gray-600 mb-4">
          This is a simple card built with Tailwind CSS using only a div container.
        </p>
        <button class="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded">
          Action
        </button>
      </div>

    </>
  )
}

export default App
