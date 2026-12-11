import type { StateStorage } from 'zustand/middleware'
import { Capacitor } from '@capacitor/core'
import { Preferences } from '@capacitor/preferences'

/**
 * Stockage de la progression, indépendant de la plateforme.
 * - Android (Capacitor) : plugin Preferences (SharedPreferences natives, non effacées avec le cache WebView)
 * - Windows (Tauri) : localStorage de WebView2 (dossier %LOCALAPPDATA%/com.wollein.anglais)
 * - Tests : mémoire
 */
const native = Capacitor.isNativePlatform()
const memory = new Map<string, string>()
const hasLocal = typeof localStorage !== 'undefined'

export const appStorage: StateStorage = {
  async getItem(name) {
    if (native) return (await Preferences.get({ key: name })).value
    return hasLocal ? localStorage.getItem(name) : (memory.get(name) ?? null)
  },
  async setItem(name, value) {
    if (native) return Preferences.set({ key: name, value })
    if (hasLocal) localStorage.setItem(name, value)
    else memory.set(name, value)
  },
  async removeItem(name) {
    if (native) return Preferences.remove({ key: name })
    if (hasLocal) localStorage.removeItem(name)
    else memory.delete(name)
  },
}
