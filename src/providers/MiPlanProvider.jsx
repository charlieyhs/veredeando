import { useEffect, useMemo, useState } from "react";
import { MiPlanContext } from "../context/MiPlanContext";
import * as miPlan from "../utils/miPlan";
import { obtenerLugar } from "../utils/lugares";

// Leer `localStorage` puede fallar si el navegador bloquea los datos del sitio.
const almacen = () => {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

/** Estado de «Mi plan»: se guarda solo en el navegador y se sincroniza entre pestañas. */
export function MiPlanProvider({ children }) {
  const [plan, setPlan] = useState(() => miPlan.leerPlan(almacen()));
  const [guardado, setGuardado] = useState(true);
  // Aviso con "Deshacer": { texto, anterior, id }.
  const [aviso, setAviso] = useState(null);

  useEffect(() => {
    setGuardado(miPlan.guardarPlan(almacen(), plan));
  }, [plan]);

  useEffect(() => {
    const alCambiar = (e) => {
      if (!miPlan.esCambioDePlan(e)) return;
      setPlan(miPlan.leerPlan(almacen()));
      // Deshacer borraría lo que se hizo en la otra pestaña.
      setAviso(null);
    };
    window.addEventListener("storage", alCambiar);
    return () => window.removeEventListener("storage", alCambiar);
  }, []);

  const value = useMemo(() => {
    const cambiar = (nuevo) => {
      setPlan(nuevo);
      setAviso(null);
    };
    const cambiarConAviso = (nuevo, texto) => {
      setPlan(nuevo);
      setAviso({ texto, anterior: plan, id: Date.now() });
    };
    const nombre = (id) => obtenerLugar(id).nombre;

    return {
      plan,
      guardado,
      aviso,
      total: miPlan.contarSitios(plan),
      agregar: (id) => cambiarConAviso(
        miPlan.agregarSitio(plan, id),
        plan.dias.length > 1 ? `${nombre(id)} quedó en el día ${plan.dias.length}` : `${nombre(id)} quedó en tu plan`,
      ),
      quitar: (id) => cambiarConAviso(miPlan.quitarSitio(plan, id), `Quitaste ${nombre(id)}`),
      vaciar: () => cambiarConAviso(miPlan.PLAN_VACIO, "Vaciaste tu plan"),
      reemplazar: (nuevo) => cambiarConAviso(nuevo, "Guardaste este plan como tuyo"),
      mover: (id, paso) => cambiar(miPlan.moverSitio(plan, id, paso)),
      pasarADia: (id, dia) => cambiar(miPlan.pasarADia(plan, id, dia)),
      agregarDia: () => cambiar(miPlan.agregarDia(plan)),
      quitarDia: (dia) => cambiar(miPlan.quitarDia(plan, dia)),
      cambiarDatos: (datos) => cambiar({ ...plan, ...datos }),
      deshacer: () => aviso && cambiar(aviso.anterior),
      cerrarAviso: () => setAviso(null),
    };
  }, [plan, guardado, aviso]);

  return <MiPlanContext.Provider value={value}>{children}</MiPlanContext.Provider>;
}
