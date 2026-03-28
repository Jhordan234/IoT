import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';

export const useSensors = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Apuntamos a la nueva colección que creaste
    const colRef = collection(db, 'lecturas');

    const unsubscribe = onSnapshot(colRef, (snapshot) => {
      // Este log te confirmará en la consola que ya hay datos
      console.log("📡 Datos recibidos de 'lecturas':", snapshot.size);
      
      const readings = snapshot.docs.map(doc => {
        const raw = doc.data();
        return {
          id: doc.id,
          // Ajustado a los nombres exactos de tu nueva captura
          temp: raw.Temperatura ?? 0,
          hum: raw.Humedad ?? 0,
          co2: raw.CO2 ?? 0
        };
      });

      setData(readings);
      setLoading(false);
    }, (error) => {
      console.error("❌ Error de conexión:", error.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { data, loading };
};