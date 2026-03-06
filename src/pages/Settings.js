function Settings({ darkMode, setDarkMode }) {
    return (
      <div className="container">
        <h1>Paramètres</h1>
        <label>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
          Activer le thème sombre
        </label>
      </div>
    );
  }
  
  export default Settings;