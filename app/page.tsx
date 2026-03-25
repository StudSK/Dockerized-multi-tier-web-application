'use client';

import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Docker Registration App</h1>
        <p className="text-lg text-gray-600 mb-8">Multi-tier application with Docker containers</p>
        
        <div className="flex gap-4 justify-center">
          <Link 
            href="/register" 
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Register
          </Link>
          <Link 
            href="/login" 
            className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition"
          >
            Login
          </Link>
        </div>

        <div className="mt-12 text-left text-gray-600 max-w-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-900">Architecture:</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Frontend: Next.js on port 3000</li>
            <li>Backend: Express API on port 4000</li>
            <li>Database: PostgreSQL on port 5432</li>
            <li>Networks: FE↔BE, BE↔DB</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
