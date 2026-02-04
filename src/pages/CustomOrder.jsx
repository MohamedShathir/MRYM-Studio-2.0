import { useState } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';

export default function CustomOrder() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-black mb-4">CUSTOM 3D PRINT</h1>
        <p className="text-xl text-gray-600">Got a file? We'll print it. Upload your .STL or .OBJ here.</p>
      </div>

      <div className="bg-white border-2 border-black shadow-pop p-8 md:p-12">
        {!file ? (
          <label className="border-4 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center cursor-pointer hover:border-brand-cyan hover:bg-brand-light transition-all">
            <UploadCloud size={64} className="text-gray-400 mb-4" />
            <span className="text-xl font-bold text-gray-600">Click to Upload 3D Model</span>
            <span className="text-sm text-gray-400 mt-2">Supports .STL, .OBJ, .STEP (Max 50MB)</span>
            <input type="file" className="hidden" onChange={handleFileChange} />
          </label>
        ) : (
          <div className="bg-brand-light border-2 border-black p-6 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-brand-yellow p-3 rounded-lg border-2 border-black">
                <FileText size={32} />
              </div>
              <div>
                <p className="font-bold text-lg">{file.name}</p>
                <p className="text-sm text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
            <button onClick={() => setFile(null)} className="text-red-500 hover:bg-red-100 p-2 rounded-full">
              <X />
            </button>
          </div>
        )}

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          <div>
            <label className="block font-bold mb-2">Material</label>
            <select className="w-full border-2 border-black p-3 bg-white focus:outline-none focus:shadow-pop transition-all">
              <option>PLA (Standard)</option>
              <option>PETG (Strong)</option>
              <option>TPU (Flexible)</option>
              <option>Resin (High Detail)</option>
            </select>
          </div>
          <div>
            <label className="block font-bold mb-2">Color</label>
            <select className="w-full border-2 border-black p-3 bg-white focus:outline-none focus:shadow-pop transition-all">
              <option>White</option>
              <option>Black</option>
              <option>Grey</option>
              <option>Neon Cyan</option>
            </select>
          </div>
        </div>

        <button className="w-full mt-8 bg-brand-cyan text-black border-2 border-black py-4 font-black text-xl shadow-pop hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
          GET A QUOTE
        </button>
      </div>
    </div>
  );
}
