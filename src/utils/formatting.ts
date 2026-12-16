import { Gamemode } from "../store/models/common/enums";
import { getModInfo } from "../store/models/common/mods";
import { ScoreResult } from "../store/models/profiles/enums";

export function formatTime(seconds: number) {
    // convert seconds to MM:SS format
    seconds = Math.round(seconds);
    const minutesString = String(Math.floor(seconds / 60));
    const secondsString = String(seconds % 60);
    return `${minutesString}:${("00" + secondsString).substring(secondsString.length)}`;
}

export function formatPlayTime(seconds: number) {
    // convert seconds to a human-readable duration like "4h 20m" or "2m 15s"
    seconds = Math.round(seconds);
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    if (hours > 0) {
        return `${hours}h ${minutes}m`;
    }
    if (minutes > 0) {
        return `${minutes}m ${remainingSeconds}s`;
    }
    return `${remainingSeconds}s`;
}

export function formatModName(modAcronym: string) {
    return getModInfo(modAcronym)?.name ?? modAcronym;
}

export function formatScoreResult(result: ScoreResult) {
    // convert score result id to string representation
    switch (result) {
        case ScoreResult.Perfect:
        case ScoreResult.NoBreak:
            return "Full Combo";
        case ScoreResult.SliderBreak:
        case ScoreResult.OneMiss:
        case ScoreResult.EndChoke:
            return "Choke";
        case ScoreResult.Clear:
            return "Clear";
    }
}

export function formatGamemodeName(gamemodeId: Gamemode) {
    switch (gamemodeId) {
        case Gamemode.Standard:
            return "osu!";
        case Gamemode.Taiko:
            return "osu!taiko";
        case Gamemode.Catch:
            return "osu!catch";
        case Gamemode.Mania:
            return "osu!mania";
        default:
            return "Unknown";
    }
}

export function formatGamemodeNameShort(gamemodeId: Gamemode) {
    switch (gamemodeId) {
        case Gamemode.Standard:
            return "osu";
        case Gamemode.Taiko:
            return "taiko";
        case Gamemode.Catch:
            return "catch";
        case Gamemode.Mania:
            return "mania";
        default:
            return "Unknown";
    }
}

export function gamemodeIcon(gamemode: Gamemode): string {
    switch (gamemode) {
        case Gamemode.Standard:
            return "/static/images/gamemodes/mode-osu.svg";
        case Gamemode.Taiko:
            return "/static/images/gamemodes/mode-taiko.svg";
        case Gamemode.Catch:
            return "/static/images/gamemodes/mode-catch.svg";
        case Gamemode.Mania:
            return "/static/images/gamemodes/mode-mania.svg";
    }
}

export function formatCalculatorEngine(calculatorEngine: string) {
    switch (calculatorEngine) {
        case "osu.Game.Rulesets.Osu":
        case "osu.Game.Rulesets.Taiko":
        case "osu.Game.Rulesets.Catch":
        case "osu.Game.Rulesets.Mania":
            return "ppv2";
        case "https://github.com/Syriiin/osu/tree/performanceplus":
            return "PP+";
        default:
            return calculatorEngine;
    }
}

export function formatDiffcalcValueName(name: string) {
    // convert `camelCase` diffcalc value names to `Title Case With Spaces`
    return name // flowAim
        .replace(/([A-Z])/g, " $1") // flow Aim
        .replace(/^./, (str) => str.toUpperCase()); // Flow Aim
}
