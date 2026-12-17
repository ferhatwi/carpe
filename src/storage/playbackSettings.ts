import { PLAYBACK_SETTINGS_KEY, type PlaybackSettings } from "../types"
import { readStorageRecord } from "./storageHelpers"

export const DEFAULT_PLAYBACK_SETTINGS: PlaybackSettings = {
    loopClips: false
}

export async function getPlaybackSettings(): Promise<PlaybackSettings> {
    const saved = await readStorageRecord<unknown>(PLAYBACK_SETTINGS_KEY)
    const candidate = saved as Partial<PlaybackSettings>
    return {
        loopClips: typeof candidate.loopClips === "boolean" ? candidate.loopClips : DEFAULT_PLAYBACK_SETTINGS.loopClips
    }
}

export async function savePlaybackSettings(settings: Partial<PlaybackSettings>): Promise<PlaybackSettings> {
    const current = await getPlaybackSettings()
    const updated: PlaybackSettings = {
        ...current,
        ...settings
    }
    await chrome.storage.local.set({ [PLAYBACK_SETTINGS_KEY]: updated })
    return updated
}
