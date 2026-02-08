
import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Activity, TrendingUp, Apple, BookOpen, AlertCircle, Plus, Shield, X } from 'lucide-react';

const BIOMARKERS = {
  ferritin: { name: 'Ferritin', unit: 'ng/ml', min: 30, opt: 50, nutrient: 'iron' },
  vitaminD: { name: 'Vitamin D', unit: 'ng/ml', min: 20, opt: 40, nutrient: 'vitaminD' },
  vitaminB12: { name: 'Vitamin B12', unit: 'pg/ml', min: 200, opt: 400, nutrient: 'b12' },
  magnesium: { name: 'Magnesium', unit: 'mmol/l', min: 0.7, opt: 0.85, nutrient: 'magnesium' },
  hba1c: { name: 'HbA1c', unit: '%', min: 5.7, opt: 5.0, nutrient: 'fiber', reverse: true }
};

const FOODS = {
  iron: ['Rote Linsen (100g = 8mg)', 'Kürbiskerne (30g = 4mg)', 'Spinat (200g = 7mg)', 'Haferflocken (100g = 5mg)'],
  vitaminD: ['Lachs (150g = 20µg)', 'Hering (100g = 25µg)', 'Eier (2 Stk = 3µg)', 'Champignons (200g = 5µg)'],
  b12: ['Rindfleisch (150g = 5µg)', 'Thunfisch (100g = 9µg)', 'Emmentaler (50g = 2µg)', 'Eier (2 Stk = 2µg)'],
  magnesium: ['Cashewkerne (50g = 140mg)', 'Bananen (2 Stk = 80mg)', 'Haferflocken (100g = 130mg)', 'Mandeln (50g = 135mg)'],
  fiber: ['Linsen (150g = 12g)', 'Haferflocken (100g = 10g)', 'Vollkornbrot (100g = 8g)', 'Chiasamen (30g = 11g)']
};

const RECIPES = {
  iron: [
    { title: 'Power-Linsen-Bowl', time: '25 Min', info: 'Linsen + Spinat + Süßkartoffel + Kürbiskerne' },
    { title: 'Quinoa-Frühstück', time: '15 Min', info: 'Quinoa + Mandelmilch + Banane + Kürbiskerne' }
  ],
  vitaminD: [
    { title: 'Lachs mit Ofengemüse', time: '30 Min', info: 'Lachsfilet + Brokkoli + Champignons' },
    { title: 'Hering-Sandwich', time: '10 Min', info: 'Vollkornbrot + Matjes + Gurke + Frischkäse' }
  ],
  b12: [
    { title: 'Rindfleisch-Pfanne', time: '20 Min', info: 'Rindfleisch + buntes Gemüse + Sojasauce' },
    { title: 'Käse-Omelette', time: '12 Min', info: 'Eier + Emmentaler + Kräuter' }
  ],
  magnesium: [
    { title: 'Bananen-Cashew-Smoothie', time: '5 Min', info: 'Bananen + Cashews + Haferflocken + Kakao' },
    { title: 'Overnight Oats', time: '5 Min', info: 'Haferflocken + Mandeln + Banane + Chiasamen' }
  ],
  fiber: [
    { title: 'Ballaststoff-Bowl', time: '30 Min', info: 'Linsen + Quinoa + Brokkoli + Beeren' },
    { title: 'Vollkorn-Porridge', time: '15 Min', info: 'Haferflocken + Beeren + Leinsamen' }
  ]
};

export default function VitalMetrics() {
  const [tab, setTab] = useState('dashboard');
  const [data, setData] = useState([
    { id: 1, biomarker: 'ferritin', value: 35, date: '2024-11-06' },
    { id: 2, biomarker: 'ferritin', value: 42, date: '2024-12-06' },
    { id: 3, biomarker: 'vitaminD', value: 25, date: '2024-11-06' },
    { id: 4, biomarker: 'magnesium', value: 0.75, date: '2024-12-06' }
  ]);
  const [marker, setMarker] = useState('ferritin');
  const [value, setValue] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [modal, setModal] = useState(null);

  const addMeasurement = () => {
    if (!value) return;
    setData([...data, { id: Date.now(), biomarker: marker, value: parseFloat(value), date }]);
    setValue('');
    alert('Messwert gespeichert! ✅');
  };

  const getStatus = (m, val) => {
    const b = BIOMARKERS[m];
    if (!b) return 'ok';
    if (b.reverse) return val > b.min ? 'critical' : val > b.opt ? 'low' : 'ok';
    return val < b.min ? 'critical' : val < b.opt ? 'low' : 'ok';
  };

  const latestValues = Object.keys(BIOMARKERS).map(m => {
    const vals = data.filter(d => d.biomarker === m).sort((a, b) => new Date(b.date) - new Date(a.date));
    return { marker: m, value: vals[0]?.value, date: vals[0]?.date };
  });

  const chartData = data
    .filter(d => d.biomarker === marker)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map(d => ({ date: d.date, value: d.value }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Activity className="w-10 h-10 text-indigo-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-800">VitalMetrics</h1>
                <p className="text-sm text-gray-500">Deine Biomarker. Deine Ernährung. Dein Fortschritt.</p>
              </div>
            </div>
            <button
              onClick={() => setModal('disclaimer')}
              className="flex items-center gap-2 text-gray-600 hover:text-indigo-600"
            >
              <Shield className="w-5 h-5" />
              <span className="text-sm">Hinweise</span>
            </button>
          </div>
        </header>

        {/* Navigation */}
        <nav className="bg-white rounded-2xl shadow-lg p-2 mb-6 flex gap-2">
          {['dashboard', 'eingabe', 'verlauf', 'ernährung'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition ${
                tab === t
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </nav>

        {/* Dashboard */}
        {tab === 'dashboard' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-indigo-600" />
                Aktuelle Werte
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {latestValues.map(({ marker: m, value: v, date: d }) => {
                  const b = BIOMARKERS[m];
                  const status = v ? getStatus(m, v) : null;
                  return (
                    <div
                      key={m}
                      className={`p-4 rounded-xl border-2 ${
                        !v
                          ? 'border-gray-200 bg-gray-50'
                          : status === 'critical'
                          ? 'border-red-300 bg-red-50'
                          : status === 'low'
                          ? 'border-yellow-300 bg-yellow-50'
                          : 'border-green-300 bg-green-50'
                      }`}
                    >
                      <h3 className="font-semibold text-gray-800">{b.name}</h3>
                      {v ? (
                        <>
                          <p className="text-2xl font-bold my-2">
                            {v} <span className="text-sm text-gray-600">{b.unit}</span>
                          </p>
                          <p className="text-xs text-gray-500">Zuletzt: {d}</p>
                          <p className="text-xs mt-1">
                            Optimal: {b.reverse ? `< ${b.opt}` : `> ${b.opt}`} {b.unit}
                          </p>
                        </>
                      ) : (
                        <p className="text-gray-500 text-sm mt-2">Noch keine Messung</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Alerts */}
            {latestValues.filter(v => v.value && getStatus(v.marker, v.value) !== 'ok').length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                  Handlungsbedarf
                </h3>
                <div className="space-y-3">
                  {latestValues
                    .filter(v => v.value && getStatus(v.marker, v.value) !== 'ok')
                    .map(({ marker: m, value: v }) => {
                      const b = BIOMARKERS[m];
                      const status = getStatus(m, v);
                      return (
                        <div
                          key={m}
                          className={`p-4 rounded-lg ${
                            status === 'critical' ? 'bg-red-100' : 'bg-yellow-100'
                          }`}
                        >
                          <p className="font-semibold">
                            {b.name}: {v} {b.unit}
                          </p>
                          <p className="text-sm mt-1">
                            {status === 'critical'
                              ? '⚠️ Kritischer Bereich - bitte Arzt konsultieren'
                              : '💡 Empfehlung: Ernährung optimieren'}
                          </p>
                          <button
                            onClick={() => {
                              setTab('ernährung');
                              setMarker(m);
                            }}
                            className="mt-2 text-sm text-indigo-600 hover:underline"
                          >
                            → Passende Lebensmittel anzeigen
                          </button>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Eingabe */}
        {tab === 'eingabe' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <Plus className="w-6 h-6 text-indigo-600" />
              Neuer Messwert
            </h2>
            <div className="max-w-md space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Biomarker</label>
                <select
                  value={marker}
                  onChange={e => setMarker(e.target.value)}
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 outline-none"
                >
                  {Object.entries(BIOMARKERS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Wert ({BIOMARKERS[marker].unit})
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={value}
                  onChange={e => setValue(e.target.value)}
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 outline-none"
                  placeholder="z.B. 42"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Datum</label>
                <input
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 outline-none"
                />
              </div>
              <button
                onClick={addMeasurement}
                className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Messwert speichern
              </button>
              <p className="text-xs text-gray-500 text-center mt-4">
                Referenzwerte: {BIOMARKERS[marker].reverse ? 'Niedriger' : 'Höher'} als{' '}
                {BIOMARKERS[marker].opt} {BIOMARKERS[marker].unit} ist optimal
              </p>
            </div>
          </div>
        )}

        {/* Verlauf */}
        {tab === 'verlauf' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Verlaufs-Analyse</h2>
            <div className="mb-4">
              <select
                value={marker}
                onChange={e => setMarker(e.target.value)}
                className="p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 outline-none"
              >
                {Object.entries(BIOMARKERS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.name}
                  </option>
                ))}
              </select>
            </div>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <ReferenceLine
                    y={BIOMARKERS[marker].opt}
                    stroke="green"
                    strokeDasharray="3 3"
                    label="Optimal"
                  />
                  <ReferenceLine
                    y={BIOMARKERS[marker].min}
                    stroke="orange"
                    strokeDasharray="3 3"
                    label="Minimum"
                  />
                  <Line type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-12">
                Noch keine Messwerte für {BIOMARKERS[marker].name}
              </p>
            )}
          </div>
        )}

        {/* Ernährung */}
        {tab === 'ernährung' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Apple className="w-6 h-6 text-indigo-600" />
                Lebensmittel-Empfehlungen
              </h2>
              <div className="mb-4">
                <select
                  value={marker}
                  onChange={e => setMarker(e.target.value)}
                  className="p-3 border-2 border-gray-300 rounded-lg focus:border-indigo-500 outline-none"
                >
                  {Object.entries(BIOMARKERS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {FOODS[BIOMARKERS[marker].nutrient]?.map((food, i) => (
                  <div key={i} className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                    <p className="font-semibold text-gray-800">✓ {food}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-indigo-600" />
                Passende Rezepte
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {RECIPES[BIOMARKERS[marker].nutrient]?.map((recipe, i) => (
                  <div key={i} className="p-5 bg-indigo-50 rounded-lg border-2 border-indigo-200">
                    <h3 className="font-bold text-lg mb-2">{recipe.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">⏱️ {recipe.time}</p>
                    <p className="text-sm text-gray-700">{recipe.info}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-yellow-50 rounded-lg border-2 border-yellow-200">
                <p className="text-sm font-semibold">🔒 Premium-Feature</p>
                <p className="text-sm mt-1">
                  Vollständige Rezepte mit Zubereitungsschritten und Nährwertangaben in der Premium-Version
                </p>
                <button
                  onClick={() => setModal('premium')}
                  className="mt-3 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Jetzt upgraden
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modals */}
        {modal === 'disclaimer' && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-8 max-w-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold">Wichtige Hinweise</h3>
                <button onClick={() => setModal(null)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="space-y-4 text-sm text-gray-700">
                <div className="p-4 bg-red-50 rounded-lg border-2 border-red-200">
                  <h4 className="font-bold mb-2">⚠️ Medizinischer Disclaimer</h4>
                  <p>
                    Diese App ersetzt <strong>keine ärztliche Beratung oder Diagnose</strong>. Die
                    angezeigten Referenzwerte dienen ausschließlich zu Informationszwecken und basieren
                    auf allgemein zugänglichen Quellen (DGE, WHO).
                  </p>
                  <p className="mt-2">
                    Die Lebensmittelempfehlungen sind keine medizinischen Therapievorschläge. Bei
                    gesundheitlichen Beschwerden oder auffälligen Laborwerten konsultieren Sie bitte
                    einen Arzt.
                  </p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
                  <h4 className="font-bold mb-2">🔒 Datenschutz</h4>
                  <p>
                    Ihre Gesundheitsdaten werden lokal in Ihrem Browser gespeichert und nicht an Server
                    übertragen. Sie haben jederzeit die Kontrolle über Ihre Daten.
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                  <h4 className="font-bold mb-2">✅ Zweck der App</h4>
                  <p>
                    VitalMetrics hilft Ihnen, Ihre Biomarker-Verläufe zu dokumentieren und bietet
                    Informationen über nährstoffreiche Lebensmittel basierend auf dem
                    Bundeslebensmittelschlüssel (BLS 4.0).
                  </p>
                </div>
              </div>
              <button
                onClick={() => setModal(null)}
                className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold"
              >
                Verstanden
              </button>
            </div>
          </div>
        )}

        {modal === 'premium' && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-8 max-w-lg">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold">VitalMetrics Premium</h3>
                <button onClick={() => setModal(null)}>
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg">
                  <p className="text-3xl font-bold text-center">6,99€</p>
                  <p className="text-center text-gray-600">pro Monat</p>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Unbegrenzte Biomarker tracken</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Vollständige Rezepte mit Zubereitungsschritten</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>PDF-Export deiner Verläufe</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Erweiterte Trend-Analysen</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>Erinnerungen für Blutbild-Termine</span>
                  </li>
                </ul>
                <button className="w-full bg-indigo-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-indigo-700">
                  Jetzt Premium werden
                </button>
                <p className="text-xs text-center text-gray-500">
                  14 Tage Geld-zurück-Garantie • Jederzeit kündbar
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}