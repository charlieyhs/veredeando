import styles from './mapa.module.css'
import { colorSitio, textoExperiencias } from '../../utils/experiencias';
import { truncar } from '../../utils/texto';
import BotonMiPlan from '../miplan/BotonMiPlan';
import { Chip } from '@mui/material';
import { Landscape, PushPin, Warning } from '@mui/icons-material';

const CartasLugares = ({openFilters, sitiosFiltrados, handleOpenInfoSitio}) => {

    return (
      <div className={`${styles.listView} ${openFilters ? styles.shifted : ''}`}>
        {sitiosFiltrados.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}><Warning /></div>
            <h3>No se encontraron sitios</h3>
            <p>Intenta con otra búsqueda o filtro diferente</p>
          </div>
        ) : (
          sitiosFiltrados.map((sitio) => (
            <div key={sitio.id} className={styles.listCard}>
              <button
                type="button"
                className={styles.listCardArea}
                onClick={() => handleOpenInfoSitio(sitio)}
              >
                {sitio.imagen ? (
                  <img
                    src={sitio.imagen}
                    alt={sitio.nombre}
                    className={styles.listCardImage}
                    loading="lazy" // Mejorar performance en móviles
                  />
                ) : (
                  <div
                    className={styles.listCardImage}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: colorSitio(sitio), color: '#fff',
                    }}
                  >
                    <Landscape sx={{ fontSize: 40 }} />
                  </div>
                )}
                <div className={styles.listCardContent}>
                  <div className={styles.listCardHeader}>
                    <span 
                      className={styles.listCardCategory}
                      style={{ background: colorSitio(sitio) }}
                    >
                      {textoExperiencias(sitio)}
                    </span>
                    {sitio.demo && <Chip size="small" color="warning" label="Ejemplo" />}
                  </div>
                  <h3 className={styles.listCardTitle}>{sitio.nombre}</h3>
                  <p className={styles.listCardLocation}>
                    <PushPin sx={{color: '#f43d72', fontSize: '1rem'}}/> 
                    {sitio.ubicacion}
                  </p>
                  <p className={styles.listCardDescription}>
                    {truncar(sitio.descripcion, 120)}
                  </p>
                </div>
              </button>
              <div className={styles.listCardAcciones}>
                <BotonMiPlan sitio={sitio} fullWidth />
              </div>
            </div>
          ))
        )}
      </div>
    );
};


export default CartasLugares;