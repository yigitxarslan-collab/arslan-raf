import React from "react";
import Calculator from "./Calculator";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-3xl">
        <h1 className="text-2xl font-bold mb-4 text-center">Arslan Raf Fiyat Hesaplayıcı</h1>
        <Calculator />
      </div>
    </div>
  );
}
