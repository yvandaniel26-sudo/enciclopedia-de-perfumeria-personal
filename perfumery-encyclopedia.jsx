import { useState } from "react";

const ingredients = [
  // SYNTHETICS
  {
    name: "Adoxal",
    concentracion: "1.82%",
    type: "synthetic",
    description: "Aldehído marino con facetas acuáticas y metálicas limpias. Evoca el mar abierto, brisa salada y conchas frescas.",
    uso: "Notas marinas, fougères modernos, frescos acuáticos. Aporta transparencia y limpieza.",
    fuerza: 3,
    posicion: "top",
    pares: ["Calone", "Dihydromyrcenol", "Hedione", "Linalool"]
  },
  {
    name: "Aldehyde C-12 MNA",
    concentracion: "0.78%",
    type: "synthetic",
    description: "Aldehído clásico con facetas jabonosas, florales y ligeramente metálicas. El sello distintivo de fragancias como Chanel Nº5.",
    uso: "Florales aldehídicos clásicos, da sofisticación y proyección. Muy característico de la perfumería vintage.",
    fuerza: 5,
    posicion: "top",
    pares: ["Aldehyde C-14", "Linalool", "Rose Absolute", "Hedione"]
  },
  {
    name: "Aldehyde C-14",
    concentracion: "2.33%",
    type: "synthetic",
    description: "Aldehído con carácter afrutado-melocotón, más dulce y cálido que el C-12. Recuerda a piel suave y frutas maduras.",
    uso: "Florales orientales, chypres frutales. Aporta calidez y sensualidad.",
    fuerza: 4,
    posicion: "top-middle",
    pares: ["Aldehyde C-12 MNA", "Jasmine Absolute", "Hedione", "Coumarin"]
  },
  {
    name: "Allyl Amyl Glycolate",
    concentracion: "1.04%",
    type: "synthetic",
    description: "Frutal verde con facetas de piña tropical, kiwi y hierbas frescas cortadas. Moderno y jugoso.",
    uso: "Frescos frutales, verdes tropicales. Aporta naturalidad y frescura moderna.",
    fuerza: 3,
    posicion: "top",
    pares: ["Calone", "Hedione", "Linalool", "Methyl Pamplemousse"]
  },
  {
    name: "Ambroxan",
    concentracion: "0.21%",
    type: "synthetic",
    description: "El material más icónico de la perfumería moderna. Ámbar seco, animal, cálido y ligeramente marino. Molecular, seductor, piel propia.",
    uso: "Base de casi cualquier perfume moderno. Fija y amplifica todos los demás ingredientes.",
    fuerza: 5,
    posicion: "base",
    pares: ["Iso E Super", "Vetiver", "Sandalwood", "Rose Absolute", "Hedione"]
  },
  {
    name: "Calone",
    concentracion: "1.04%",
    type: "synthetic",
    description: "El olor del mar tal como lo imaginamos. Fresco, acuático, casi salado con facetas de melón y pepino.",
    uso: "Fragancias acuáticas y marinas. Muy potente — usar con moderación.",
    fuerza: 5,
    posicion: "top",
    pares: ["Adoxal", "Dihydromyrcenol", "Hedione", "Bergamot"]
  },
  {
    name: "Cassis",
    concentracion: "1.58%",
    type: "synthetic",
    description: "Grosella negra. Frutal oscuro, ligeramente vegetal y sulfúrico. Complejo y reconocible.",
    uso: "Chypres, florales verdes, frescos con profundidad. Da carácter y modernidad.",
    fuerza: 4,
    posicion: "top-middle",
    pares: ["Rose Absolute", "Galbanum", "Frankincense", "Hedione"]
  },
  {
    name: "Civet",
    concentracion: "0.13%",
    type: "synthetic",
    description: "Animal, fecal en alta concentración, pero en dilución: cálido, cuero suave, piel humana. El animalic más clásico.",
    uso: "Orientales, cueros, base animalic. Aporta calidez corporal y sensualidad.",
    fuerza: 5,
    posicion: "base",
    pares: ["Coumarin", "Musk Ketone", "Tonalide", "Frankincense"]
  },
  {
    name: "Coumarin",
    concentracion: "2.42%",
    concentracion: "2.42%",
    type: "synthetic",
    description: "Heno recién cortado, almendra, vainilla suave, tabaco dulce. Cálido, familiar y envolvente.",
    uso: "Fougères, orientales, gourmands. El ingrediente clave del Jicky y Shalimar.",
    fuerza: 3,
    posicion: "middle-base",
    pares: ["Vetiver", "Tonalide", "Heliotropine", "Frankincense"]
  },
  {
    name: "Dihydromyrcenol",
    concentracion: "3.66%",
    type: "synthetic",
    description: "Fresco extremo, cítrico-limpio, con facetas verdes y ligeramente metálicas. El olor del agua pura.",
    uso: "Frescos masculinos, fougères, acuáticos. Base de muchísimos perfumes deportivos.",
    fuerza: 4,
    posicion: "top",
    pares: ["Calone", "Linalool", "Iso E Super", "Bergamot"]
  },
  {
    name: "Galaxolide 50%",
    concentracion: "14.80%",
    type: "synthetic",
    description: "Almizcle blanco suave, limpio, ligeramente polvoso. El almizcle más usado en la industria.",
    uso: "Base de prácticamente todo. Fija y suaviza. Da la sensación de 'limpio'.",
    fuerza: 2,
    posicion: "base",
    pares: ["Tonalide", "Hedione", "Linalool", "Rose Absolute"]
  },
  {
    name: "Habanolide",
    concentracion: "7.99%",
    type: "synthetic",
    description: "Almizcle cálido, cremoso y ligeramente afrutado. Más sensual que Galaxolide.",
    uso: "Orientales, florales sensuales. Aporta suavidad y profundidad a la base.",
    fuerza: 2,
    posicion: "base",
    pares: ["Galaxolide", "Tonalide", "Ambroxan", "Jasmine Absolute"]
  },
  {
    name: "Hedione",
    concentracion: "37.29%",
    type: "synthetic",
    description: "El material más transformador de la perfumería moderna. Jazmín etéreo, luminoso, con facetas cítricas y acuáticas. Abre y eleva todo.",
    uso: "Va en casi todo. Da transparencia, luminosidad y difusión. El secreto de Eau Sauvage.",
    fuerza: 2,
    posicion: "middle",
    pares: ["Rose Absolute", "Jasmine Absolute", "Ambroxan", "Linalool", "Bergamot"]
  },
  {
    name: "Helional",
    concentracion: "6.35%",
    type: "synthetic",
    description: "Fresco marino con facetas de melón, pepino y ozono. Más complejo y natural que Calone.",
    uso: "Acuáticos modernos, frescos verdes. Aporta sofisticación a las notas marinas.",
    fuerza: 3,
    posicion: "top-middle",
    pares: ["Calone", "Adoxal", "Hedione", "Linalool"]
  },
  {
    name: "Heliotropine",
    concentracion: "0.82%",
    type: "synthetic",
    description: "Almendra, vainilla suave, cereza de marrasquino, polvoso y cálido. Recuerda a la infancia.",
    uso: "Gourmands, orientales suaves, florales empolvados. Aporta dulzura sin ser empalagoso.",
    fuerza: 3,
    posicion: "middle-base",
    pares: ["Coumarin", "Rose Absolute", "Jasmine Absolute", "Tonalide"]
  },
  {
    name: "Ionone Alpha",
    concentracion: "4.15%",
    type: "synthetic",
    description: "Violeta fresca, ligeramente frutal y madera de cedro. Facetas casi metálicas en alta dosis.",
    uso: "Florales violetas, iris, chypres. Clásico de la perfumería francesa.",
    fuerza: 4,
    posicion: "middle",
    pares: ["Rose Absolute", "Linalool", "Hedione", "Frankincense"]
  },
  {
    name: "Isobutavan",
    concentracion: "11.36%",
    type: "synthetic",
    description: "Vainilla cremosa, caramelo suave, muy gourmand y cálido. Moderno y adictivo.",
    uso: "Gourmands, orientales dulces, bases cremosas. Muy popular en perfumería actual.",
    fuerza: 3,
    posicion: "base",
    pares: ["Coumarin", "Heliotropine", "Tonalide", "Habanolide"]
  },
  {
    name: "Iso E Super",
    concentracion: "5.94%",
    type: "synthetic",
    description: "El material más misterioso. Madera seca, cedro abstracto, facetas ahumadas y almizcladas. Amplifica la piel propia.",
    uso: "Va en todo — amplifica y da profundidad. El secreto de Fahrenheit y Terre d'Hermès.",
    fuerza: 3,
    posicion: "middle-base",
    pares: ["Ambroxan", "Vetiver", "Sandalwood", "Frankincense"]
  },
  {
    name: "Kephalis",
    concentracion: "3.07%",
    type: "synthetic",
    description: "Madera de cedro seco con facetas ahumadas y terrosas. Más oscuro que el cedro natural.",
    uso: "Maderas, fougères, orientales. Aporta profundidad seca a la base.",
    fuerza: 3,
    posicion: "base",
    pares: ["Iso E Super", "Vetiver", "Frankincense", "Coumarin"]
  },
  {
    name: "Leaf Alcohol",
    concentracion: "1.04%",
    type: "synthetic",
    description: "Verde cortado extremo — hierba recién cortada, hojas verdes aplastadas, naturaleza cruda. Muy intenso.",
    uso: "Verdes, chypres, acuáticos naturales. En dosis mínimas da naturalidad a cualquier mezcla.",
    fuerza: 5,
    posicion: "top",
    pares: ["Galbanum", "Hedione", "Bergamot", "Rose Absolute"]
  },
  {
    name: "Lilial",
    concentracion: "3.10%",
    type: "synthetic",
    description: "Lila, muguet, flores blancas suaves y polvosas. Fresco y femenino.",
    uso: "Florales blancos, muguets, frescos femeninos.",
    fuerza: 3,
    posicion: "middle",
    pares: ["Hedione", "Linalool", "Rose Absolute", "Galaxolide"]
  },
  {
    name: "Linalool",
    concentracion: "4.64%",
    type: "synthetic",
    description: "Lavanda dulce, floral suave, ligeramente especiado y limpio. Uno de los ingredientes más usados en el mundo.",
    uso: "Va en absolutamente todo. Da frescura, suavidad y limpieza.",
    fuerza: 2,
    posicion: "top-middle",
    pares: ["Hedione", "Bergamot", "Rose Absolute", "Coumarin"]
  },
  {
    name: "Lyral",
    concentracion: "6.72%",
    type: "synthetic",
    description: "Muguet limpio, fresco y ligeramente cítrico. Uno de los grandes clásicos del muguet sintético.",
    uso: "Florales blancos, frescos femeninos, muguets. Muy difusivo.",
    fuerza: 4,
    posicion: "middle",
    pares: ["Hedione", "Lilial", "Linalool", "Jasmine Absolute"]
  },
  {
    name: "Mandarine Aldehyde",
    concentracion: "1.55%",
    type: "synthetic",
    description: "Mandarina brillante, cítrico dulce y jugoso, ligeramente floral. Más persistente que la esencia natural.",
    uso: "Tops cítricos, frescos frutales. Aporta alegría y vivacidad.",
    fuerza: 4,
    posicion: "top",
    pares: ["Bergamot", "Methyl Pamplemousse", "Hedione", "Linalool"]
  },
  {
    name: "Melonal",
    concentracion: "2.08%",
    type: "synthetic",
    description: "Melón fresco, pepino, facetas acuáticas y tropicales. Jugoso y limpio.",
    uso: "Acuáticos, frescos frutales, verdes. Da naturalidad y frescura jugosa.",
    fuerza: 3,
    posicion: "top-middle",
    pares: ["Calone", "Helional", "Hedione", "Allyl Amyl Glycolate"]
  },
  {
    name: "Methyl Pamplemousse",
    concentracion: "2.08%",
    type: "synthetic",
    description: "Pomelo rosa brillante, cítrico con ligera amargor. Más duradero que el pomelo natural.",
    uso: "Frescos cítricos, fougères modernos, unisex.",
    fuerza: 3,
    posicion: "top",
    pares: ["Bergamot", "Mandarine Aldehyde", "Dihydromyrcenol", "Hedione"]
  },
  {
    name: "Muguet (Hydroxycitronellal)",
    concentracion: "21.75%",
    type: "synthetic",
    description: "Muguet o lirio del valle clásico — floral suave, fresco y ligeramente meloso. Un clásico absoluto.",
    uso: "Florales blancos, perfumería clásica femenina. Muy difusivo y elegante.",
    fuerza: 4,
    posicion: "middle",
    pares: ["Rose Absolute", "Jasmine Absolute", "Hedione", "Linalool"]
  },
  {
    name: "Musk Ketone",
    concentracion: "6.13%",
    type: "synthetic",
    description: "Almizcle clásico, polvoso, cálido y animal. Más vintage y opulento que los almizcles blancos modernos.",
    uso: "Orientales, florales clásicos, bases cálidas.",
    fuerza: 3,
    posicion: "base",
    pares: ["Galaxolide", "Tonalide", "Civet", "Coumarin"]
  },
  {
    name: "Pyralone",
    concentracion: "5.91%",
    type: "synthetic",
    description: "Floral verde con facetas de geranio, menta y hierba fresca. Moderno y masculino.",
    uso: "Fougères, frescos herbales, verdes masculinos.",
    fuerza: 3,
    posicion: "middle",
    pares: ["Linalool", "Black Pepper", "Vetiver", "Iso E Super"]
  },
  {
    name: "Tonalide",
    concentracion: "7.08%",
    type: "synthetic",
    description: "Almizcle blanco cálido, suave y cremoso. Más cálido que Galaxolide, muy fijador.",
    uso: "Base de florales, orientales y todo tipo de fragancias. Da suavidad y persistencia.",
    fuerza: 2,
    posicion: "base",
    pares: ["Galaxolide", "Habanolide", "Hedione", "Rose Absolute"]
  },
  {
    name: "Vertofix",
    concentracion: "8.16%",
    type: "synthetic",
    description: "Madera de vetiver seca y cálida, con facetas ahumadas y terrosas. Muy fijador.",
    uso: "Maderas, chypres, orientales. Aporta profundidad y terrosidad elegante.",
    fuerza: 3,
    posicion: "base",
    pares: ["Vetiver", "Iso E Super", "Kephalis", "Frankincense"]
  },
  // NATURALS
  {
    name: "Bergamot",
    concentracion: "1.06%",
    type: "natural",
    description: "Cítrico brillante, floral y ligeramente especiado. El cítrico más elegante y complejo de la perfumería.",
    uso: "Apertura de casi todo. El ingrediente más usado en perfumería junto a Linalool.",
    fuerza: 3,
    posicion: "top",
    pares: ["Hedione", "Linalool", "Neroli", "Vetiver", "Rose Absolute"]
  },
  {
    name: "Black Pepper",
    concentracion: "1.04%",
    type: "natural",
    description: "Picante seco, madera especiada, ligeramente floral y terroso. Complejo y energético.",
    uso: "Fougères, maderas especiadas, frescos masculinos. Aporta carácter y vitalidad.",
    fuerza: 4,
    posicion: "top-middle",
    pares: ["Vetiver", "Iso E Super", "Frankincense", "Bergamot"]
  },
  {
    name: "Frankincense (Olibanum)",
    concentracion: "0.78%",
    type: "natural",
    description: "Incienso sagrado — resinoso, balsámico, ligeramente cítrico y ahumado. Meditativo y atemporal.",
    uso: "Orientales, amaderados, espirituales. Aporta profundidad y misterio.",
    fuerza: 3,
    posicion: "middle-base",
    pares: ["Vetiver", "Sandalwood", "Ambroxan", "Iso E Super", "Rose Absolute"]
  },
  {
    name: "Galbanum",
    concentracion: "1.05%",
    type: "natural",
    description: "Verde extremo, gomoso, amargo y natural. El verde más poderoso de la perfumería.",
    uso: "Chypres verdes, florales verdes clásicos. La nota verde de No. 19 de Chanel.",
    fuerza: 5,
    posicion: "top",
    pares: ["Rose Absolute", "Frankincense", "Leaf Alcohol", "Jasmine Absolute"]
  },
  {
    name: "Immortelle (Helichrysum)",
    concentracion: "0.37%",
    type: "natural",
    description: "Curry, miel, paja seca, tabaco y flores secas. Único e inconfundible. Sorprendente.",
    uso: "Orientales, fougères, chypres. Da carácter único e irrepetible.",
    fuerza: 4,
    posicion: "middle-base",
    pares: ["Vetiver", "Rose Absolute", "Frankincense", "Coumarin"]
  },
  {
    name: "Jasmine Absolute",
    concentracion: "1.82%",
    type: "natural",
    description: "El rey de las flores. Indólico, cálido, animal y profundo. Complejo, sensual, imprescindible.",
    uso: "El corazón de la perfumería clásica. Va en casi todo — florales, orientales, chypres.",
    fuerza: 4,
    posicion: "middle",
    pares: ["Rose Absolute", "Hedione", "Ylang Ylang", "Sandalwood", "Ambroxan"]
  },
  {
    name: "Rose Absolute (Bulgaria)",
    concentracion: "2.09%",
    type: "natural",
    description: "La reina de las flores. Miel, damascena, notas de té, pétalos frescos y polvosos. La más compleja de todas.",
    uso: "El ingrediente más icónico de la perfumería. Florales, orientales, chypres.",
    fuerza: 4,
    posicion: "middle",
    pares: ["Jasmine Absolute", "Hedione", "Ambroxan", "Geranium", "Frankincense"]
  },
  {
    name: "Sandalwood (Amyris)",
    concentracion: "4.39%",
    type: "natural",
    description: "Madera cremosa, suave y ligeramente láctea. Más sutil que el sándalo Mysore pero muy versátil.",
    uso: "Base cremosa para casi todo. Suaviza y redondea las mezclas.",
    fuerza: 2,
    posicion: "base",
    pares: ["Rose Absolute", "Jasmine Absolute", "Ambroxan", "Frankincense", "Vetiver"]
  },
  {
    name: "Vetiver",
    concentracion: "1.30%",
    type: "natural",
    description: "Tierra mojada, raíces ahumadas, madera seca y terrosa. El más terroso de todos los ingredientes.",
    uso: "Base imprescindible. Da profundidad, anclaje y carácter único a cualquier mezcla.",
    fuerza: 4,
    posicion: "base",
    pares: ["Frankincense", "Iso E Super", "Ambroxan", "Sandalwood", "Black Pepper"]
  },
  {
    name: "Ylang Complete (Nosy Be)",
    concentracion: "5.91%",
    type: "natural",
    description: "Floral exótico tropical — jazmín intenso, bananero, especiado y ligeramente rubber. Opulento.",
    uso: "Orientales florales, chypres, perfumería exótica. Usar con moderación.",
    fuerza: 5,
    posicion: "middle",
    pares: ["Jasmine Absolute", "Rose Absolute", "Sandalwood", "Ambroxan"]
  }
];

const posicionColors = {
  "top": { bg: "#e8f4f8", text: "#1a6b8a", label: "Top" },
  "top-middle": { bg: "#e8f0f8", text: "#1a4a8a", label: "Top-Middle" },
  "middle": { bg: "#f0e8f8", text: "#5a1a8a", label: "Middle" },
  "middle-base": { bg: "#f8e8f0", text: "#8a1a5a", label: "Middle-Base" },
  "base": { bg: "#f8ede8", text: "#8a3a1a", label: "Base" }
};

const fuerzaLabel = (n) => {
  if (n <= 1) return "Muy suave";
  if (n === 2) return "Suave";
  if (n === 3) return "Moderada";
  if (n === 4) return "Fuerte";
  return "Muy fuerte";
};

const fuerzaColor = (n) => {
  const colors = ["#a8d5a2", "#c8dba2", "#e8d87a", "#e8a84a", "#e86a4a"];
  return colors[n - 1];
};

export default function PerfumeryEncyclopedia() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterPos, setFilterPos] = useState("all");
  const [selected, setSelected] = useState(null);

  const filtered = ingredients.filter(i => {
    const matchSearch = i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.description.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === "all" || i.type === filterType;
    const matchPos = filterPos === "all" || i.posicion === filterPos;
    return matchSearch && matchType && matchPos;
  });

  const posiciones = ["top", "top-middle", "middle", "middle-base", "base"];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0f0e0c",
      color: "#e8e2d6",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      padding: "0"
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a1508 0%, #2a1f0a 50%, #1a1508 100%)",
        borderBottom: "1px solid #3a2f1a",
        padding: "40px 24px 32px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(ellipse at 50% 0%, rgba(180,140,60,0.12) 0%, transparent 70%)"
        }} />
        <div style={{ fontSize: "11px", letterSpacing: "6px", color: "#8a7040", marginBottom: "12px", textTransform: "uppercase" }}>
          Colección Personal
        </div>
        <h1 style={{
          fontSize: "clamp(28px, 5vw, 48px)",
          fontWeight: "400",
          color: "#d4a84b",
          margin: "0 0 8px",
          letterSpacing: "2px"
        }}>
          Enciclopedia Olfativa
        </h1>
        <p style={{ color: "#6a5a3a", fontSize: "14px", margin: 0, fontStyle: "italic" }}>
          Perfumery Notes Kit · {ingredients.length} materiales
        </p>
      </div>

      {/* Filters */}
      <div style={{
        padding: "20px 24px",
        background: "#141210",
        borderBottom: "1px solid #2a2218",
        display: "flex",
        flexWrap: "wrap",
        gap: "12px",
        alignItems: "center"
      }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar ingrediente..."
          style={{
            background: "#1e1a12",
            border: "1px solid #3a3020",
            borderRadius: "6px",
            color: "#e8e2d6",
            padding: "8px 14px",
            fontSize: "14px",
            flex: "1",
            minWidth: "160px",
            outline: "none",
            fontFamily: "Georgia, serif"
          }}
        />
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {["all", "synthetic", "natural"].map(t => (
            <button key={t} onClick={() => setFilterType(t)} style={{
              background: filterType === t ? "#d4a84b" : "#1e1a12",
              color: filterType === t ? "#0f0e0c" : "#8a7040",
              border: `1px solid ${filterType === t ? "#d4a84b" : "#3a3020"}`,
              borderRadius: "20px",
              padding: "6px 14px",
              fontSize: "12px",
              cursor: "pointer",
              fontFamily: "Georgia, serif",
              letterSpacing: "0.5px"
            }}>
              {t === "all" ? "Todos" : t === "synthetic" ? "Sintéticos" : "Naturales"}
            </button>
          ))}
        </div>
        <select
          value={filterPos}
          onChange={e => setFilterPos(e.target.value)}
          style={{
            background: "#1e1a12",
            border: "1px solid #3a3020",
            borderRadius: "6px",
            color: "#8a7040",
            padding: "8px 12px",
            fontSize: "13px",
            outline: "none",
            fontFamily: "Georgia, serif"
          }}
        >
          <option value="all">Todas las posiciones</option>
          {posiciones.map(p => (
            <option key={p} value={p}>{posicionColors[p].label}</option>
          ))}
        </select>
      </div>

      {/* Pyramid guide */}
      <div style={{
        display: "flex",
        gap: "0",
        padding: "12px 24px",
        background: "#110f0d",
        borderBottom: "1px solid #2a2218",
        overflowX: "auto"
      }}>
        {posiciones.map(p => (
          <div key={p} onClick={() => setFilterPos(filterPos === p ? "all" : p)}
            style={{
              flex: 1,
              textAlign: "center",
              padding: "6px 4px",
              cursor: "pointer",
              borderRadius: "4px",
              background: filterPos === p ? posicionColors[p].bg + "22" : "transparent",
              border: filterPos === p ? `1px solid ${posicionColors[p].text}44` : "1px solid transparent",
              transition: "all 0.2s",
              minWidth: "70px"
            }}>
            <div style={{ fontSize: "10px", letterSpacing: "1px", color: posicionColors[p].text, textTransform: "uppercase" }}>
              {posicionColors[p].label}
            </div>
            <div style={{ fontSize: "11px", color: "#5a5040", marginTop: "2px" }}>
              {ingredients.filter(i => i.posicion === p).length} mat.
            </div>
          </div>
        ))}
      </div>

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "1px",
        background: "#2a2218",
        padding: "1px"
      }}>
        {filtered.map(ing => (
          <div key={ing.name}
            onClick={() => setSelected(selected?.name === ing.name ? null : ing)}
            style={{
              background: selected?.name === ing.name ? "#1e1a10" : "#141210",
              padding: "20px",
              cursor: "pointer",
              transition: "background 0.2s",
              borderLeft: `3px solid ${selected?.name === ing.name ? "#d4a84b" : "transparent"}`
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
              <div>
                <div style={{ fontSize: "16px", color: "#d4c49a", fontWeight: "400", marginBottom: "4px" }}>
                  {ing.name}
                </div>
                <div style={{ display: "flex", gap: "6px", alignItems: "center", flexWrap: "wrap" }}>
                  <span style={{
                    fontSize: "10px",
                    background: ing.type === "synthetic" ? "#1a2a3a" : "#1a2a1a",
                    color: ing.type === "synthetic" ? "#4a8ab0" : "#4ab06a",
                    padding: "2px 8px",
                    borderRadius: "10px",
                    letterSpacing: "0.5px"
                  }}>
                    {ing.type === "synthetic" ? "SINTÉTICO" : "NATURAL"}
                  </span>
                  {ing.concentracion && (
                    <span style={{
                      fontSize: "10px",
                      background: "#2a1f0a",
                      color: "#d4a84b",
                      padding: "2px 8px",
                      borderRadius: "10px",
                      letterSpacing: "0.5px",
                      border: "1px solid #3a2f1a"
                    }}>
                      {ing.concentracion}
                    </span>
                  )}
                </div>
              </div>
              <span style={{
                fontSize: "10px",
                background: posicionColors[ing.posicion].bg + "22",
                color: posicionColors[ing.posicion].text,
                padding: "3px 8px",
                borderRadius: "10px",
                letterSpacing: "0.5px",
                whiteSpace: "nowrap"
              }}>
                {posicionColors[ing.posicion].label}
              </span>
            </div>

            <p style={{ fontSize: "13px", color: "#7a6a50", lineHeight: "1.6", margin: "0 0 12px", fontStyle: "italic" }}>
              {ing.description}
            </p>

            {/* Fuerza */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "11px", color: "#4a4030" }}>Fuerza:</span>
              <div style={{ display: "flex", gap: "3px" }}>
                {[1,2,3,4,5].map(n => (
                  <div key={n} style={{
                    width: "12px", height: "12px", borderRadius: "50%",
                    background: n <= ing.fuerza ? fuerzaColor(ing.fuerza) : "#2a2218"
                  }} />
                ))}
              </div>
              <span style={{ fontSize: "11px", color: fuerzaColor(ing.fuerza) }}>{fuerzaLabel(ing.fuerza)}</span>
            </div>

            {/* Expanded */}
            {selected?.name === ing.name && (
              <div style={{
                marginTop: "16px",
                paddingTop: "16px",
                borderTop: "1px solid #2a2218"
              }}>
                <div style={{ marginBottom: "12px" }}>
                  <div style={{ fontSize: "10px", letterSpacing: "2px", color: "#5a4a30", marginBottom: "6px", textTransform: "uppercase" }}>
                    Uso en perfumería
                  </div>
                  <p style={{ fontSize: "13px", color: "#9a8a6a", lineHeight: "1.6", margin: 0 }}>{ing.uso}</p>
                </div>
                <div>
                  <div style={{ fontSize: "10px", letterSpacing: "2px", color: "#5a4a30", marginBottom: "8px", textTransform: "uppercase" }}>
                    Mejores combinaciones
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {ing.pares.map(p => (
                      <span key={p} style={{
                        fontSize: "11px",
                        background: "#1e1a12",
                        color: "#d4a84b",
                        border: "1px solid #3a2f1a",
                        padding: "3px 10px",
                        borderRadius: "12px"
                      }}>{p}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px", color: "#4a4030" }}>
          No se encontraron ingredientes
        </div>
      )}

      <div style={{ padding: "20px", textAlign: "center", color: "#3a3020", fontSize: "12px", borderTop: "1px solid #2a2218" }}>
        Toca cualquier ingrediente para ver detalles completos y combinaciones
      </div>
    </div>
  );
}
