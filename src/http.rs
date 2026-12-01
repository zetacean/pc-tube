//! Small HTTP helpers shared by the tool installer (yt-dlp, ffmpeg) and the app updater.

use sha2::{Digest, Sha256};
use std::{
    fs::File,
    io::{Read, Write},
    path::Path,
    sync::Mutex,
    time::{Duration, Instant},
};

static PROXY: Mutex<Option<ureq::Proxy>> = Mutex::new(None);

/// A proxy address as the settings accept it: http://, https://, socks4://, socks5:// or socks5h://
/// followed by host[:port] (and optionally user:password@). Empty means "no proxy of our own".
pub fn valid_proxy(url: &str) -> bool {
    let rest = ["http://", "https://", "socks4://", "socks5://", "socks5h://"].iter().find_map(|p| url.strip_prefix(p));
    rest.is_some_and(|r| {
        !r.is_empty() && r.len() <= 200 && r.bytes().all(|b| b.is_ascii_graphic() && !matches!(b, b'"' | b'\'' | b'<' | b'>' | b'\\' | b'`'))
    })
}

/// Sets (or, with an empty string, clears) the proxy used by every request this program makes.
/// Without one, ureq still honours the system's HTTP(S)_PROXY variables.
pub fn set_proxy(url: &str) -> Result<(), String> {
    let proxy = if url.trim().is_empty() {
        None
    } else {
        if !valid_proxy(url.trim()) {
            return Err("el proxy debe ser como http://host:puerto o socks5://host:puerto".into());
        }
        Some(ureq::Proxy::new(url.trim()).map_err(|e| e.to_string())?)
    };
    *PROXY.lock().unwrap() = proxy;
    Ok(())
}

/// An agent that follows the proxy setting. `status_as_error` false lets callers read 4xx/5xx bodies.
pub fn agent(timeout: Duration, status_as_error: bool) -> ureq::Agent {
    let b = ureq::Agent::config_builder().timeout_global(Some(timeout)).http_status_as_error(status_as_error);
    match PROXY.lock().unwrap().clone() {
        Some(p) => b.proxy(Some(p)).build().into(),
        None => b.build().into(),
    }
}

pub fn http_agent() -> ureq::Agent {
    agent(Duration::from_secs(30 * 60), true)
}

pub fn get_text(agent: &ureq::Agent, url: &str) -> Result<String, String> {
    agent
        .get(url)
        .call()
        .map_err(|e| e.to_string())?
        .body_mut()
        .read_to_string()
        .map_err(|e| e.to_string())
}

/// Streams `url` into `dest`, returns the SHA-256 (hex). `on_pct` gets 0..=100 when known.
pub fn download_to(
    agent: &ureq::Agent,
    url: &str,
    dest: &Path,
    limit: u64,
    mut on_pct: impl FnMut(u32),
) -> Result<String, String> {
    let resp = agent.get(url).call().map_err(|e| e.to_string())?;
    let total = resp.body().content_length();
    let mut reader = resp.into_body().into_with_config().limit(limit).reader();
    let mut out = File::create(dest).map_err(|e| e.to_string())?;
    let mut hasher = Sha256::new();
    let mut buf = vec![0u8; 64 * 1024];
    let (mut done, mut last_pct, mut last_t) = (0u64, u32::MAX, Instant::now());
    loop {
        let n = reader.read(&mut buf).map_err(|e| e.to_string())?;
        if n == 0 {
            break;
        }
        hasher.update(&buf[..n]);
        out.write_all(&buf[..n]).map_err(|e| e.to_string())?;
        done += n as u64;
        if let Some(t) = total.filter(|t| *t > 0) {
            let pct = (done * 100 / t).min(100) as u32;
            if pct != last_pct && last_t.elapsed() > Duration::from_millis(200) {
                last_pct = pct;
                last_t = Instant::now();
                on_pct(pct);
            }
        }
    }
    Ok(hasher.finalize().iter().map(|b| format!("{b:02x}")).collect())
}

/// The hash listed for `file` in a SHA256SUMS-style text.
pub fn expected_hash(sums: &str, file: &str) -> Option<String> {
    sums.lines().find_map(|l| {
        let mut p = l.split_whitespace();
        let hash = p.next()?;
        let name = p.next()?.trim_start_matches('*');
        (name == file).then(|| hash.to_lowercase())
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn proxy_addresses_are_checked() {
        for ok in ["http://127.0.0.1:8080", "socks5://user:pw@host:1080", "https://proxy.example.com", "socks5h://localhost:9050"] {
            assert!(valid_proxy(ok), "{ok}");
        }
        for bad in ["", "127.0.0.1:8080", "ftp://host", "http://", "http://ho st", "http://h\"x", "javascript:alert(1)", "http://a<b"] {
            assert!(!valid_proxy(bad), "{bad}");
        }
        assert!(set_proxy("ftp://nope").is_err());
        assert!(set_proxy("").is_ok());
    }
}
