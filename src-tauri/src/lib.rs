mod window_manager;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .invoke_handler(tauri::generate_handler![
            window_manager::open_overlay_window,
            window_manager::close_overlay_window,
            window_manager::set_overlay_click_through,
        ])
        .run(tauri::generate_context!())
        .expect("error while running AoE2 Overlay");
}
