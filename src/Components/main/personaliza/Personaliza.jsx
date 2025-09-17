import "./Personaliza.css"; 

export default function Personaliza() {
  return (
    <div id="personaliza" className="personaliza-container">
      <h2 className="personaliza-title">
        Personaliza <span>tu Vestido</span>
      </h2>
      <p className="personaliza-subtitle">
        Crea el vestido perfecto para tu princesa con nuestro diseñador personalizado
      </p>

      <div className="form-card">
        <h3 className="form-title">Datos de Personalización</h3>
        
        <form className="form-content">
          <div className="form-group">
            <label>Nombre de la niña</label>
            <input type="text" placeholder="Ej: Sofía" />
          </div>

          <div className="form-group">
            <label>Edad</label>
            <input type="text" placeholder="Ej: 6 años" />
          </div>

          <div className="form-group">
            <label>Número de contacto</label>
            <input type="tel" placeholder="Ej: 999999999" />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Pecho (cm)</label>
              <input type="number" placeholder="65" />
            </div>
            <div className="form-group">
              <label>Cintura (cm)</label>
              <input type="number" placeholder="60" />
            </div>
            <div className="form-group">
              <label>Largo (cm)</label>
              <input type="number" placeholder="80" />
            </div>
          </div>

          <div className="form-group">
            <label>Ocasión</label>
            <select>
              <option value="">Selecciona la ocasión</option>
              <option value="promoción">Promoción</option>
              <option value="bautizo">Bautizo</option>
              <option value="primera comunión">Primera Comunión</option>
              <option value="otro">Otro</option>
            </select>
          </div>

          <div className="form-group">
            <label>Colores preferidos</label>
            <input type="text" placeholder="Ej: Rosa coral, lavanda, dorado" />
          </div>

          <div className="form-group">
            <label>Detalles especiales</label>
            <textarea placeholder="Describe cualquier detalle especial que te gustaría incluir: bordados, lazos, pedrería, etc."></textarea>
          </div>

          <button type="submit" className="submit-btn">
            Solicitar Presupuesto
          </button>
        </form>
      </div>
    </div>
  );
}
