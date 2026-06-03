// src/data.js

import { Plug, Lightbulb, Network, Flame, Box, Fan, Building2 } from 'lucide-react';

export const categories = [
  { id: 1, titlu: "Plan prize și forță suprateran", icon: Plug },
  { id: 2, titlu: "Plan iluminat corp a_ro1", icon: Lightbulb },
  { id: 3, titlu: "Scheme monofilare spații comune corp A", icon: Network },
  { id: 4, titlu: "Schema monofilară centrală termică corp A", icon: Flame },
  { id: 5, titlu: "Schema monofilară tablou apartament tip 1", icon: Box },
  { id: 6, titlu: "Schema monofilară tablou apartament tip 2", icon: Box },
  { id: 7, titlu: "Schema monofilară tablou apartament tip 3", icon: Box },
  { id: 8, titlu: "Scheme monofilară ventilatoare hote corp A", icon: Fan },
  { id: 9, titlu: "Scheme monofilare spații comune corp A", icon: Building2 }, // Nume preluat exact din lista ta
];

// Aici vei adăuga viitoarele link-uri
export const files = [
  { id: 101, categoryId: 1, nume: "Plan forță Parter - Revizia 2", link: "#" },
  { id: 102, categoryId: 1, nume: "Detalii execuție prize exterioare", link: "#" },
  { id: 103, categoryId: 2, nume: "Amplasament corpuri iluminat Hol principal", link: "#" },
  { id: 104, categoryId: 4, nume: "Schemă electrică pompe CT", link: "#" },
  { id: 105, categoryId: 5, nume: "Tablou General Apartament 2 Camere", link: "#" },
  { id: 106, categoryId: 8, nume: "Conexiuni desfumare și ventilație", link: "#" },
  // Momentan sunt doar de test. Când ai link-urile de la Drive, înlocuiești "#" cu link-ul real.
];