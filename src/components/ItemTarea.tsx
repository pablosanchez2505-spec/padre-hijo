import { IonButton, IonCheckbox, IonIcon, IonItem, IonLabel } from '@ionic/react';
import { trashOutline } from 'ionicons/icons';
import type { Tarea } from '../types';

interface Props {
  tarea: Tarea;
  onAlternar: (id: number) => void;
  onEliminar: (id: number) => void;
}

export default function ItemTarea({ tarea, onAlternar, onEliminar }: Props) {
  return (
    <IonItem>
      <IonCheckbox slot="start" checked={tarea.completada} aria-label={`Marcar ${tarea.titulo}`}
        onIonChange={() => onAlternar(tarea.id)} />
      <IonLabel className={tarea.completada ? 'hecha' : ''}>{tarea.titulo}</IonLabel>
      <IonButton slot="end" fill="clear" color="danger" aria-label={`Eliminar ${tarea.titulo}`}
        onClick={() => onEliminar(tarea.id)}>
        <IonIcon slot="icon-only" icon={trashOutline} />
      </IonButton>
    </IonItem>
  );
}
