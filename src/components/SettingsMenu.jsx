const buildDate = import.meta.env.VITE_BUILD_DATE;

const formattedBuildDate = buildDate
  ? new Intl.DateTimeFormat("de-DE", {
      timeZone: "Europe/Berlin",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(new Date(buildDate)) + " Uhr"
  : "Entwicklungsmodus";

function SettingsMenu({
  totalBeerCount,
  categories,
  isOpen,
  onClearHistory,
  onShowHistory,
  onToggleCategory,
  onUpdateSetting,
  settings,
}) {
  return (
    <div
      id="burger-menu-panel"
      className={`overlay${isOpen ? "" : " hidden"}`}
      aria-label="Einstellungen"
    >
      {Number.isSafeInteger(totalBeerCount) && totalBeerCount > 0 && (
        <div className="menu-section beer-count">
          {totalBeerCount} Biere
        </div>
      )}
      <div className="menu-section">
        <h2>Kategorien</h2>
        <div id="category-checkboxes">
          {categories.map((category) => (
            <label className="category-option" key={category}>
              <input
                type="checkbox"
                checked={settings.selectedCategories.has(category)}
                onChange={() => onToggleCategory(category)}
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="menu-section">
        <h2>Einschränkungen</h2>
        <SettingCheckbox
          id="alcohol-only"
          label="Nur alkoholisch"
          checked={settings.alcoholOnly}
          onChange={(value) => onUpdateSetting("alcoholOnly", value)}
        />
        <SettingCheckbox
          id="alcohol-free-only"
          label="Nur alkoholfrei"
          checked={settings.alcoholFreeOnly}
          onChange={(value) => onUpdateSetting("alcoholFreeOnly", value)}
        />
        <SettingCheckbox
          id="gluten-free-only"
          label="Nur glutenfrei"
          checked={settings.glutenFreeOnly}
          onChange={(value) => onUpdateSetting("glutenFreeOnly", value)}
        />
      </div>
      <div className="menu-section">
        <h2>Verlauf</h2>
        <button type="button" onClick={onShowHistory}>
          Verlauf anzeigen
        </button>
        <button type="button" onClick={onClearHistory}>
          Verlauf löschen
        </button>
        <SettingCheckbox
          id="avoid-duplicates"
          label="Wiederholungen vermeiden"
          checked={settings.avoidDuplicates}
          onChange={(value) => onUpdateSetting("avoidDuplicates", value)}
        />
      </div>
      <div className="menu-section build-info">
        <span>Build-Datum</span>
        {buildDate ? (
          <time dateTime={buildDate}>
            {formattedBuildDate}
          </time>
        ) : (
          <span>{formattedBuildDate}</span>
        )}
      </div>
    </div>
  );
}

function SettingCheckbox({ id, label, checked, onChange }) {
  return (
    <label className="category-option" htmlFor={id}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}

export default SettingsMenu;
