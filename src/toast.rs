//! Windows notifications ("toasts") of PC Tube Descargas: "download finished", with the file one
//! click away. An unpackaged app needs an AppUserModelID registered under HKCU for its toasts to carry
//! its own name and icon; that is done once, at the first notification. Clicking a toast opens a
//! `file:` address through the shell (protocol activation), so no COM activator is needed.

use std::{
    path::{Path, PathBuf},
    sync::Once,
};
use windows::{
    core::HSTRING,
    Data::Xml::Dom::XmlDocument,
    UI::Notifications::{ToastNotification, ToastNotificationManager},
};

const AUMID: &str = "PcTube.Downloads";
static REGISTER: Once = Once::new();

fn register_aumid() {
    REGISTER.call_once(|| {
        let icon: PathBuf = crate::config::data_dir().join("toast-icon-dm.png");
        let _ = std::fs::write(&icon, include_bytes!("../assets/icon.png"));
        if let Ok((key, _)) = winreg::RegKey::predef(winreg::enums::HKEY_CURRENT_USER)
            .create_subkey(format!(r"Software\Classes\AppUserModelId\{AUMID}"))
        {
            let _ = key.set_value("DisplayName", &"PC Tube Descargas");
            let _ = key.set_value("IconUri", &icon.to_string_lossy().to_string());
        }
    });
}

fn xml_escape(s: &str) -> String {
    s.chars()
        .filter(|c| !c.is_control())
        .take(200)
        .flat_map(|c| match c {
            '&' => "&amp;".chars().collect::<Vec<_>>(),
            '<' => "&lt;".chars().collect(),
            '>' => "&gt;".chars().collect(),
            '"' => "&quot;".chars().collect(),
            '\'' => "&apos;".chars().collect(),
            c => vec![c],
        })
        .collect()
}

/// `C:\Users\Me\Videos\a b.mp4` -> `file:///C:/Users/Me/Videos/a%20b.mp4`
pub fn file_uri(path: &Path) -> String {
    let mut out = String::from("file:///");
    for b in path.to_string_lossy().replace('\\', "/").bytes() {
        if b.is_ascii_alphanumeric() || matches!(b, b'/' | b':' | b'-' | b'_' | b'.' | b'~') {
            out.push(b as char);
        } else {
            out.push_str(&format!("%{b:02X}"));
        }
    }
    out
}

/// The toast for a finished download: clicking it opens the file, the button its folder.
pub fn done_xml(title: &str, body: &str, file: &Path, open_folder_label: &str) -> String {
    let folder = file.parent().map(file_uri).unwrap_or_default();
    format!(
        r#"<toast activationType="protocol" launch="{}"><visual><binding template="ToastGeneric"><text>{}</text><text>{}</text></binding></visual><actions><action content="{}" arguments="{}" activationType="protocol"/></actions><audio silent="true"/></toast>"#,
        xml_escape(&file_uri(file)),
        xml_escape(title),
        xml_escape(body),
        xml_escape(open_folder_label),
        xml_escape(&folder),
    )
}

/// Shows the "finished" notification. Blocking only for the few milliseconds the shell takes.
pub fn show_done(title: &str, body: &str, file: &Path, open_folder_label: &str) -> windows::core::Result<()> {
    register_aumid();
    let doc = XmlDocument::new()?;
    doc.LoadXml(&HSTRING::from(done_xml(title, body, file, open_folder_label)))?;
    let toast = ToastNotification::CreateToastNotification(&doc)?;
    ToastNotificationManager::CreateToastNotifierWithId(&HSTRING::from(AUMID))?.Show(&toast)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn file_addresses_are_escaped_for_the_shell() {
        assert_eq!(file_uri(Path::new(r"C:\Users\Ana\Mis vídeos\a&b.mp4")), "file:///C:/Users/Ana/Mis%20v%C3%ADdeos/a%26b.mp4");
    }

    #[test]
    fn a_title_cannot_inject_toast_xml() {
        let x = done_xml("A <b>&\"'</b>", "x", Path::new(r"C:\v\a.mp4"), "Abrir carpeta");
        assert!(x.contains("A &lt;b&gt;&amp;&quot;&apos;&lt;/b&gt;"));
        assert!(!x.contains("<b>"));
        assert!(x.contains(r#"launch="file:///C:/v/a.mp4""#) && x.contains(r#"arguments="file:///C:/v""#));
    }

    /// Manual check (shows a real notification): cargo test toast_real -- --ignored --nocapture
    #[test]
    #[ignore]
    fn toast_real() {
        let r = show_done("Descarga completa", "Prueba del gestor", Path::new(r"C:\Windows\notepad.exe"), "Abrir carpeta");
        println!("show -> {r:?}");
        r.unwrap();
        std::thread::sleep(std::time::Duration::from_secs(8));
    }
}
