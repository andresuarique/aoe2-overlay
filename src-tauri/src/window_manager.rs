use tauri::{LogicalSize, Manager, Size};

use crate::shortcuts;

#[tauri::command]
pub fn open_overlay_window(app: tauri::AppHandle) -> Result<(), String> {
    if let Some(win) = app.get_webview_window("overlay") {
        // Safety fallback: always ensure cursor events are restored when re-opening from Studio
        let _ = win.set_ignore_cursor_events(false);
        win.show().map_err(|e| e.to_string())?;
        win.set_always_on_top(true).map_err(|e| e.to_string())?;
        shortcuts::register_gameplay_shortcuts(&app);
    }
    Ok(())
}

#[tauri::command]
pub fn close_overlay_window(app: tauri::AppHandle) -> Result<(), String> {
    if let Some(win) = app.get_webview_window("overlay") {
        win.hide().map_err(|e| e.to_string())?;
        shortcuts::unregister_gameplay_shortcuts(&app);
    }
    Ok(())
}

#[tauri::command]
pub fn focus_studio_window(app: tauri::AppHandle) -> Result<(), String> {
    if let Some(win) = app.get_webview_window("main") {
        let _ = win.unminimize();
        win.show().map_err(|e| e.to_string())?;
        win.set_focus().map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
pub fn set_overlay_click_through(app: tauri::AppHandle, locked: bool) -> Result<(), String> {
    if let Some(win) = app.get_webview_window("overlay") {
        win.set_ignore_cursor_events(locked)
            .map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
pub fn resize_overlay_window(
    app: tauri::AppHandle,
    width: f64,
    height: f64,
) -> Result<(), String> {
    if let Some(win) = app.get_webview_window("overlay") {
        let clamped_w = width.clamp(220.0, 1400.0);
        let clamped_h = height.clamp(80.0, 960.0);
        win.set_size(Size::Logical(LogicalSize::new(clamped_w, clamped_h)))
            .map_err(|e| e.to_string())?;
    }
    Ok(())
}
