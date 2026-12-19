use tauri::{AppHandle, Emitter, Manager};
use tauri_plugin_global_shortcut::{Code, GlobalShortcutExt, Modifiers, Shortcut, ShortcutState};

pub fn register_global_shortcuts(app: &AppHandle) {
    let bindings: &[(Shortcut, &str)] = &[
        (Shortcut::new(Some(Modifiers::ALT), Code::Space), "toggleTimer"),
        (Shortcut::new(Some(Modifiers::ALT), Code::ArrowRight), "nextStep"),
        (Shortcut::new(Some(Modifiers::ALT), Code::ArrowLeft), "prevStep"),
        (Shortcut::new(Some(Modifiers::ALT), Code::ArrowUp), "nudgeForward"),
        (Shortcut::new(Some(Modifiers::ALT), Code::ArrowDown), "nudgeBackward"),
        (Shortcut::new(Some(Modifiers::ALT), Code::KeyL), "toggleLock"),
        (Shortcut::new(Some(Modifiers::ALT), Code::KeyH), "toggleVisibility"),
    ];

    for (shortcut, action_name) in bindings {
        let action = (*action_name).to_string();
        let _ = app
            .global_shortcut()
            .on_shortcut(*shortcut, move |app_handle, _sc, event| {
                if event.state() != ShortcutState::Pressed {
                    return;
                }
                if action == "toggleVisibility" {
                    if let Some(win) = app_handle.get_webview_window("overlay") {
                        if win.is_visible().unwrap_or(false) {
                            let _ = win.hide();
                        } else {
                            let _ = win.show();
                            let _ = win.set_always_on_top(true);
                        }
                    }
                    return;
                }
                if let Some(win) = app_handle.get_webview_window("overlay") {
                    let _ = win.emit("overlay-hotkey", action.clone());
                }
            });
    }
}
