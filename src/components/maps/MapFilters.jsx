import { CleaningServices, ExpandMore, Search } from "@mui/icons-material"; 
import { 
  Accordion, 
  AccordionDetails, 
  AccordionSummary, 
  Button, 
  Checkbox, 
  FormControlLabel, 
  FormGroup,
  InputAdornment,
  MenuItem,
  TextField,
  Typography,
  useTheme,
  useMediaQuery
} from "@mui/material";
import { useMapFilters } from "../../hooks/useMapFilters";
import styles from "./mapa.module.css";
import { ESMERALDA_OSCURO } from "../../constants";
import { useState } from "react";
import { EXPERIENCIAS } from "../../utils/experiencias";
import { listarMunicipios } from "../../utils/lugares";

const municipiosOrdenados = [...listarMunicipios()].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

const MapFilters = ({ open, onClose }) => {

  const {aplicarFiltros, limpiarFiltros, filtroMunicipio} = useMapFilters();
  const [textoBusqueda, setTextoBusqueda] = useState('');
  const [experiencias, setExperiencias] = useState([]);
  const [municipio, setMunicipio] = useState(filtroMunicipio);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleChangeExperiencia = (id) => {
    setExperiencias((prev) => 
      prev.includes(id) 
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  const handleAplicarFiltros = () => {
    const filtros = {
      textoBusqueda,
      experiencias,
      municipio,
    };
    aplicarFiltros(filtros);
    if (isMobile) {
      onClose();
    }
  };

  const handleLimpiarFiltros = () => {
    setTextoBusqueda('');
    setExperiencias([]);
    setMunicipio('');
    limpiarFiltros();
  };

  return (
    <aside className={`${styles.sidebar} ${open ? '' : styles.close}`}>
      <h4 style={{marginBottom: '5px'}}>Filtros</h4>
      <div className={styles.searchContainer}>
        {/* Buscador */}
        <TextField
          className={styles.searchInput}
          placeholder="Buscar sitios..."
          value={textoBusqueda}
          color="success"
          onChange={(e) => setTextoBusqueda(e.target.value)}
          sx={{
            mb: '8px',
            "& .MuiInputBase-input": {
              padding: '5px',
            }
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            },
          }}
        />

        {/* Municipio */}
        <TextField
          select
          fullWidth
          label="Municipio"
          size="small"
          color="success"
          value={municipio}
          onChange={(e) => setMunicipio(e.target.value)}
          sx={{ mb: '8px' }}
        >
          <MenuItem value="">Todos los municipios</MenuItem>
          {municipiosOrdenados.map((m) => (
            <MenuItem key={m.slug} value={m.slug}>{m.nombre}</MenuItem>
          ))}
        </TextField>

        {/* Experiencias */}
        <Accordion
          elevation={0}
          square
          disableGutters
          sx={{ 
            m: 0,
            boxShadow: 'none',
            '&:before': { display: 'none' },
            borderTop: '0.5px solid #dbe0e6'
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMore/>}
            aria-controls="panel1-content"
            id="panel1-header"
            sx={{
    		      minHeight: 0,
		          padding: '4px 0',
		          '& .MuiAccordionSummary-content': {
		          margin: 0,
		        },
	        }}>
              <Typography component="span">Experiencias</Typography>
          </AccordionSummary>
          <AccordionDetails
            sx={{
              pt: 0,
            }}
          >
            <div className={styles.filter_container}>
              <FormGroup className={styles.wraper_checkbox}>
                {EXPERIENCIAS.map((exp) => {
                  return (
                    <FormControlLabel 
                      sx={{
                          margin: 0,
                          padding: 0,
                      }}
                      key={exp.id}
                      control={<Checkbox
                          checked={experiencias.includes(exp.id)}
                          onChange={() => handleChangeExperiencia(exp.id)}
                          sx={{
                            borderColor: exp.color,
                            color: exp.color,
                            padding: '2px',
                          }}
                        />}
                      label={exp.label}
                    />
                  );
                })}
              </FormGroup>
            </div>
          </AccordionDetails>
        </Accordion>
        
      </div>
      
      <div className={styles.footer_filtros}>
        <Button
          onClick={handleAplicarFiltros}
          color="success"
          aria-label="Buscando resultados"
          startIcon={<Search />}
          variant="contained">
            Aplicar
        </Button>

        <Button
          onClick={handleLimpiarFiltros}
          aria-label="Limpiar filtros"
          startIcon={<CleaningServices />}
          variant="outlined"
          sx={{borderColor: ESMERALDA_OSCURO, color: ESMERALDA_OSCURO}}>
            Limpiar
        </Button>
      </div>
    </aside>
  );
};


export default MapFilters;