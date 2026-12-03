import { useState } from 'react';
import {
  IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonContent, IonHeader,
  IonInput, IonLabel, IonList, IonPage, IonProgressBar, IonSegment, IonSegmentButton, IonTitle, IonToolbar,
} from '@ionic/react';
import TarjetaHijo from '../components/TarjetaHijo';
import ItemTarea from '../components/ItemTarea';
import type { Prioridad, Tarea } from '../types';

const INICIALES: Tarea[] = [
  { id: 1, titulo: 'Pasar datos del padre al hijo mediante props', completada: true },
  { id: 2, titulo: 'Enviar eventos del hijo al padre con callbacks', completada: false },
  { id: 3, titulo: 'Desplegar la aplicación en Vercel', completada: false },
];

export default function PadrePage() {
  const [mensaje, setMensaje] = useState('Hola hijo, revisa la prioridad actual');
  const [prioridad, setPrioridad] = useState<Prioridad>('media');
  const [contador, setContador] = useState(0);
  const [respuesta, setRespuesta] = useState('');
  const [registro, setRegistro] = useState<string[]>([]);
  const [tareas, setTareas] = useState<Tarea[]>(INICIALES);
  const [nueva, setNueva] = useState('');

  const anotar = (texto: string) => setRegistro((r) => [texto, ...r].slice(0, 4));

  const recibirRespuesta = (texto: string) => {
    setRespuesta(texto);
    anotar(`El hijo envió: "${texto}"`);
  };

  const cambiarContador = (valor: number) => {
    setContador(valor);
    anotar(`El hijo puso el contador a ${valor}`);
  };

  const anadir = () => {
    const titulo = nueva.trim();
    if (!titulo) return;
    setTareas((t) => [...t, { id: Date.now(), titulo, completada: false }]);
    setNueva('');
    anotar(`El padre añadió "${titulo}"`);
  };

  const alternar = (id: number) => {
    const tarea = tareas.find((t) => t.id === id);
    if (!tarea) return;
    setTareas((lista) => lista.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t)));
    anotar(`El hijo marcó "${tarea.titulo}" como ${tarea.completada ? 'pendiente' : 'completada'}`);
  };

  const eliminar = (id: number) => {
    const tarea = tareas.find((t) => t.id === id);
    if (!tarea) return;
    setTareas((lista) => lista.filter((t) => t.id !== id));
    anotar(`El hijo pidió eliminar "${tarea.titulo}"`);
  };

  const hechas = tareas.filter((t) => t.completada).length;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Padre ⇄ Hijo</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent>
        <div className="contenedor">
          <div className="columnas">
            <IonCard className="tarjeta padre">
              <IonCardHeader>
                <IonCardSubtitle>Componente padre</IonCardSubtitle>
                <IonCardTitle>Lo que envío al hijo</IonCardTitle>
              </IonCardHeader>
              <IonCardContent>
                <IonInput fill="outline" label="Mensaje para el hijo" labelPlacement="floating" value={mensaje}
                  onIonInput={(e) => setMensaje(e.detail.value ?? '')} />
                <IonSegment value={prioridad} onIonChange={(e) => setPrioridad(e.detail.value as Prioridad)}>
                  {(['baja', 'media', 'alta'] as const).map((p) => (
                    <IonSegmentButton key={p} value={p}><IonLabel>{p}</IonLabel></IonSegmentButton>
                  ))}
                </IonSegment>
                <div className="marcador">{contador}</div>
                <div className="fila">
                  <IonButton fill="outline" aria-label="Restar uno" onClick={() => setContador((c) => c - 1)}>−1</IonButton>
                  <IonButton fill="outline" aria-label="Sumar uno" onClick={() => setContador((c) => c + 1)}>+1</IonButton>
                </div>
                <p className="bocadillo">{respuesta || 'El hijo todavía no ha respondido'}</p>
              </IonCardContent>
            </IonCard>

            <TarjetaHijo mensaje={mensaje} prioridad={prioridad} contador={contador}
              onResponder={recibirRespuesta} onCambiarContador={cambiarContador} />
          </div>

          <IonCard className="tarjeta">
            <IonCardHeader>
              <IonCardSubtitle>{hechas} de {tareas.length} completadas</IonCardSubtitle>
              <IonCardTitle>Tareas</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonProgressBar value={tareas.length ? hechas / tareas.length : 0} />
              <div className="fila">
                <IonInput fill="outline" label="Nueva tarea" labelPlacement="floating" value={nueva}
                  onIonInput={(e) => setNueva(e.detail.value ?? '')}
                  onKeyDown={(e) => e.key === 'Enter' && anadir()} />
                <IonButton disabled={!nueva.trim()} onClick={anadir}>Añadir</IonButton>
              </div>
              {tareas.length === 0 ? <p>No quedan tareas.</p> : (
                <IonList>
                  {tareas.map((t) => <ItemTarea key={t.id} tarea={t} onAlternar={alternar} onEliminar={eliminar} />)}
                </IonList>
              )}
              {registro.length > 0 && (
                <ul className="registro">
                  {registro.map((linea, i) => <li key={i}>{linea}</li>)}
                </ul>
              )}
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
}
