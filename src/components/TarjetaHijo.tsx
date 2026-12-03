import { useState } from 'react';
import { IonBadge, IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonInput } from '@ionic/react';
import type { Prioridad } from '../types';

interface Props {
  mensaje: string;
  prioridad: Prioridad;
  contador: number;
  onResponder: (texto: string) => void;
  onCambiarContador: (valor: number) => void;
}

const COLOR: Record<Prioridad, string> = { baja: 'success', media: 'warning', alta: 'danger' };

export default function TarjetaHijo({ mensaje, prioridad, contador, onResponder, onCambiarContador }: Props) {
  const [respuesta, setRespuesta] = useState('');

  const enviar = () => {
    if (!respuesta.trim()) return;
    onResponder(respuesta.trim());
    setRespuesta('');
  };

  return (
    <IonCard className={`tarjeta hijo ${prioridad}`}>
      <IonCardHeader>
        <IonCardSubtitle>Componente hijo</IonCardSubtitle>
        <IonCardTitle>Lo que recibo por props</IonCardTitle>
      </IonCardHeader>
      <IonCardContent>
        <IonBadge color={COLOR[prioridad]}>Prioridad {prioridad}</IonBadge>
        <p className="bocadillo">{mensaje.trim() || 'El padre no ha escrito nada'}</p>
        <div className="marcador">{contador}</div>
        <div className="fila">
          <IonButton fill="outline" onClick={() => onCambiarContador(contador + 1)}>Sumar 1 al padre</IonButton>
          <IonButton fill="clear" color="medium" onClick={() => onCambiarContador(0)}>Reiniciar</IonButton>
        </div>
        <IonInput fill="outline" label="Respuesta al padre" labelPlacement="floating" value={respuesta}
          onIonInput={(e) => setRespuesta(e.detail.value ?? '')}
          onKeyDown={(e) => e.key === 'Enter' && enviar()} />
        <IonButton expand="block" disabled={!respuesta.trim()} onClick={enviar}>Enviar al padre</IonButton>
      </IonCardContent>
    </IonCard>
  );
}
