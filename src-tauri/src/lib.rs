mod shortcuts;
mod window_manager;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .setup(|app| {
            shortcuts::register_global_shortcuts(app.handle());
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            window_manager::open_overlay_window,
            window_manager::close_overlay_window,
            window_manager::focus_studio_window,
            window_manager::set_overlay_click_through,
            window_manager::resize_overlay_window,
        ])
        .run(tauri::generate_context!())
        .expect("error while running AoE2 Overlay");
}
