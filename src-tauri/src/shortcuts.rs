use tauri::{AppHandle, Emitter, Manager};
use tauri_plugin_global_shortcut::{Code, GlobalShortcutExt, Modifiers, Shortcut, ShortcutState};

fn gameplay_bindings() -> Vec<(Shortcut, &'static str)> {
    vec![
        (Shortcut::new(Some(Modifiers::ALT), Code::Space), "toggleTimer"),
        (Shortcut::new(Some(Modifiers::ALT), Code::ArrowRight), "nextStep"),
        (Shortcut::new(Some(Modifiers::ALT), Code::ArrowLeft), "prevStep"),
        (Shortcut::new(Some(Modifiers::ALT), Code::ArrowUp), "nudgeForward"),
        (Shortcut::new(Some(Modifiers::ALT), Code::ArrowDown), "nudgeBackward"),
        (Shortcut::new(Some(Modifiers::ALT), Code::KeyL), "toggleLock"),
    ]
}

pub fn register_gameplay_shortcuts(app: &AppHandle) {
    for (shortcut, action_name) in gameplay_bindings() {
        let action = action_name.to_string();
        if let Err(err) = app
            .global_shortcut()
            .on_shortcut(shortcut, move |app_handle, _sc, event| {
                if event.state() != ShortcutState::Pressed {
                    return;
                }
                if let Some(win) = app_handle.get_webview_window("overlay") {
                    let _ = win.emit("overlay-hotkey", action.clone());
                }
            })
        {
            eprintln!("[aoe2-overlay] Could not register shortcut {action_name}: {err}");
        }
    }
}

pub fn unregister_gameplay_shortcuts(app: &AppHandle) {
    for (shortcut, _) in gameplay_bindings() {
        let _ = app.global_shortcut().unregister(shortcut);
    }
}

pub fn register_global_shortcuts(app: &AppHandle) {
    let toggle_visibility = Shortcut::new(Some(Modifiers::ALT), Code::KeyH);
    if let Err(err) = app
        .global_shortcut()
        .on_shortcut(toggle_visibility, move |app_handle, _sc, event| {
            if event.state() != ShortcutState::Pressed {
                return;
            }
            if let Some(win) = app_handle.get_webview_window("overlay") {
                if win.is_visible().unwrap_or(false) {
                    let _ = win.hide();
                    unregister_gameplay_shortcuts(app_handle);
                } else {
                    let _ = win.show();
                    let _ = win.set_always_on_top(true);
                    register_gameplay_shortcuts(app_handle);
                }
            }
        })
    {
        eprintln!("[aoe2-overlay] Could not register Alt+H shortcut: {err}");
    }
}
