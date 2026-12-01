//! The few texts that Rust itself puts on screen (tray menus, notifications). The pages have their
//! own translation in scripts/i18n.js. The program is written in Spanish; `t` gives the English one
//! when `en` is true.

use windows_sys::Win32::Globalization::GetUserDefaultLocaleName;

/// Windows' own language is Spanish?
fn system_is_spanish() -> bool {
    let mut buf = [0u16; 85];
    // SAFETY: the buffer is 85 u16 (LOCALE_NAME_MAX_LENGTH) and its length is passed along.
    let n = unsafe { GetUserDefaultLocaleName(buf.as_mut_ptr(), buf.len() as i32) };
    n > 2 && buf[0] == b'e' as u16 && buf[1] == b's' as u16
}

/// Should the interface be English? `setting` is "auto", "es" or "en".
pub fn is_en(setting: &str) -> bool {
    match setting {
        "en" => true,
        "es" => false,
        _ => !system_is_spanish(),
    }
}

/// `es` in Spanish, or its English version.
pub fn t(en: bool, es: &'static str) -> &'static str {
    if !en {
        return es;
    }
    match es {
        "Nada en reproducción" => "Nothing playing",
        "Reproducir / Pausar" => "Play / Pause",
        "Reproducir" => "Play",
        "Pausar" => "Pause",
        "Siguiente" => "Next",
        "Mostrar PC Tube" => "Show PC Tube",
        "Cerrar" => "Quit",
        "Abrir el gestor" => "Open the manager",
        "Pausar todo" => "Pause all",
        "Reanudar todo" => "Resume all",
        "Abrir la carpeta de descargas" => "Open the downloads folder",
        "Salir" => "Quit",
        "Descarga completa" => "Download complete",
        "Abrir la carpeta" => "Open the folder",
        other => other,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn spanish_is_left_alone_and_known_texts_are_translated() {
        assert_eq!(t(false, "Siguiente"), "Siguiente");
        assert_eq!(t(true, "Siguiente"), "Next");
        assert_eq!(t(true, "algo sin traducción"), "algo sin traducción");
        assert!(is_en("en") && !is_en("es"));
        let _ = is_en("auto"); // depends on the machine; just must not crash
    }
}
