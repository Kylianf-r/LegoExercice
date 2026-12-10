import './ThemeButton.css'

export default function ThemeButton( {sombre, onToggle} ) {
    return(
        <button id="boutonDark" type="button" aria-pressed={sombre} onClick={onToggle}>
            {sombre ? "☀ Mode clair" : "☾ Mode sombre"}
        </button>
    )
}