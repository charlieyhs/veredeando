import styles from './mapa.module.css';
import { colorSitio, textoExperiencias } from '../../utils/experiencias';
import { truncar } from '../../utils/texto';
import BotonMiPlan from '../miplan/BotonMiPlan';

const PopupCard = ({ sitio, onOpenInfo }) => {
  return (
    <div className={styles.popupCard}>
      {sitio.imagen && (
        <img src={sitio.imagen} alt={sitio.nombre}
          height={150}
          style={{ borderRadius: "12px 12px 0 0", objectFit: 'cover', }}/>
      )}
      <div style={{padding: '15px'}}>

        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <p style={{margin: 0, color: colorSitio(sitio) }}>
            {textoExperiencias(sitio)}{sitio.demo ? ' · Ejemplo' : ''}
          </p>
        </div>
        <h3 className={styles.popupTitle}>{sitio.nombre}</h3>
        <p className={styles.popupDescription}>
          {truncar(sitio.descripcion, 100)}
        </p>
        <BotonMiPlan sitio={sitio} fullWidth sx={{ my: 1 }} />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenInfo();
          }}
          className={styles.popup_button}
        >
          Ver más información →
        </button>
      </div>
    </div>
  );
};


export default PopupCard;