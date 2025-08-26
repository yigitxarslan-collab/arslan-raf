import React, { useState } from "react";

const productList = [
  {
    name: "RONDO DİKME 57X1,5 MM",
    unit: "metre",
    prices: { boyalı: 245, gold: 310, krom: 350 },
  },
  {
    name: "50X50 YE GEÇME UB 1 / 101-120 CM ARASI",
    unit: "metre",
    prices: { boyalı: 380, gold: 440, krom: 490 },
  },
  {
    name: "3'lü Raf Bağlantı Aparatı",
    unit: "adet",
    prices: { boyalı: 12, gold: 16, krom: 20 },
  },
];

export default function Calculator() {
  const [selectedProduct, setSelectedProduct] = useState(productList[0]);
  const [kaplama, setKaplama] = useState("boyalı");
  const [amount, setAmount] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = productList.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const calculatePrice = () => {
    if (!selectedProduct || !kaplama) return 0;
    const unitPrice = selectedProduct.prices[kaplama];
    return unitPrice * parseFloat(amount || 0);
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block font-medium mb-1">Ürün Ara</label>
        <input
          type="text"
          className="w-full border p-2 rounded mb-2"
          placeholder="Ürün ismi yaz..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <label className="block font-medium mb-1">Ürün Seç</label>
        <select
          className="w-full border p-2 rounded"
          value={selectedProduct.name}
          onChange={(e) => {
            const found = productList.find((p) => p.name === e.target.value);
            setSelectedProduct(found);
          }}
        >
          {filteredProducts.map((product) => (
            <option key={product.name} value={product.name}>
              {product.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block font-medium mb-1">Kaplama Tipi</label>
        <div className="flex gap-4">
          {Object.keys(selectedProduct.prices).map((type) => (
            <label key={type} className="flex items-center gap-1">
              <input
                type="radio"
                name="kaplama"
                value={type}
                checked={kaplama === type}
                onChange={() => setKaplama(type)}
              />
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block font-medium mb-1">
          {selectedProduct.unit === "metre" ? "Uzunluk (metre)" : "Adet"}
        </label>
        <input
          type="number"
          min="0"
          step="0.01"
          className="w-full border p-2 rounded"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="text-xl font-bold text-center">
        Toplam Fiyat: {calculatePrice().toFixed(2)} TL
      </div>
    </div>
  );
}
