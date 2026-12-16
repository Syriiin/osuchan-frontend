import { ModAcronym } from "./enums";

// Mirrors osu!lazer's ModType enum order, which is used as the primary display sort key.
export enum ModType {
    DifficultyReduction,
    DifficultyIncrease,
    Conversion,
    Automation,
    Fun,
    System,
}

export interface ModInfo {
    name: string;
    type: ModType;
}

export const modInfo: Record<ModAcronym, ModInfo> = {
    // DifficultyReduction
    [ModAcronym.Daycore]: { name: "Daycore", type: ModType.DifficultyReduction },
    [ModAcronym.Easy]: { name: "Easy", type: ModType.DifficultyReduction },
    [ModAcronym.HalfTime]: { name: "Half Time", type: ModType.DifficultyReduction },
    [ModAcronym.NoFail]: { name: "No Fail", type: ModType.DifficultyReduction },

    // DifficultyIncrease
    [ModAcronym.AccuracyChallenge]: {
        name: "Accuracy Challenge",
        type: ModType.DifficultyIncrease,
    },
    [ModAcronym.Blinds]: { name: "Blinds", type: ModType.DifficultyIncrease },
    [ModAcronym.Cover]: { name: "Cover", type: ModType.DifficultyIncrease },
    [ModAcronym.DoubleTime]: { name: "Double Time", type: ModType.DifficultyIncrease },
    [ModAcronym.FadeIn]: { name: "Fade In", type: ModType.DifficultyIncrease },
    [ModAcronym.Flashlight]: { name: "Flashlight", type: ModType.DifficultyIncrease },
    [ModAcronym.Hidden]: { name: "Hidden", type: ModType.DifficultyIncrease },
    [ModAcronym.HardRock]: { name: "Hard Rock", type: ModType.DifficultyIncrease },
    [ModAcronym.Nightcore]: { name: "Nightcore", type: ModType.DifficultyIncrease },
    [ModAcronym.Perfect]: { name: "Perfect", type: ModType.DifficultyIncrease },
    [ModAcronym.SuddenDeath]: { name: "Sudden Death", type: ModType.DifficultyIncrease },
    [ModAcronym.Traceable]: { name: "Traceable", type: ModType.DifficultyIncrease },

    // Conversion
    [ModAcronym.Key1]: { name: "1 Key", type: ModType.Conversion },
    [ModAcronym.Key2]: { name: "2 Key", type: ModType.Conversion },
    [ModAcronym.Key3]: { name: "3 Key", type: ModType.Conversion },
    [ModAcronym.Key4]: { name: "4 Key", type: ModType.Conversion },
    [ModAcronym.Key5]: { name: "5 Key", type: ModType.Conversion },
    [ModAcronym.Key6]: { name: "6 Key", type: ModType.Conversion },
    [ModAcronym.Key7]: { name: "7 Key", type: ModType.Conversion },
    [ModAcronym.Key8]: { name: "8 Key", type: ModType.Conversion },
    [ModAcronym.Key9]: { name: "9 Key", type: ModType.Conversion },
    [ModAcronym.Alternate]: { name: "Alternate", type: ModType.Conversion },
    [ModAcronym.Classic]: { name: "Classic", type: ModType.Conversion },
    [ModAcronym.Key10]: { name: "Ten Keys", type: ModType.Conversion },
    [ModAcronym.Mirror]: { name: "Mirror", type: ModType.Conversion },
    [ModAcronym.Random]: { name: "Random", type: ModType.Conversion },
    [ModAcronym.SingleTap]: { name: "Single Tap", type: ModType.Conversion },
    [ModAcronym.Swap]: { name: "Swap", type: ModType.Conversion },
    [ModAcronym.TargetPractice]: { name: "Target Practice", type: ModType.Conversion },

    // Automation
    [ModAcronym.Autopilot]: { name: "Autopilot", type: ModType.Automation },
    [ModAcronym.Autoplay]: { name: "Autoplay", type: ModType.Automation },
    [ModAcronym.Cinema]: { name: "Cinema", type: ModType.Automation },
    [ModAcronym.Relax]: { name: "Relax", type: ModType.Automation },
    [ModAcronym.SpunOut]: { name: "Spun Out", type: ModType.Automation },

    // Fun
    [ModAcronym.Muted]: { name: "Muted", type: ModType.Fun },
    [ModAcronym.NoScope]: { name: "No Scope", type: ModType.Fun },

    // System
    [ModAcronym.ScoreV2]: { name: "Score V2", type: ModType.System },
    [ModAcronym.TouchDevice]: { name: "Touch Device", type: ModType.System },
};

export function getModInfo(acronym: string): ModInfo | null {
    return modInfo[acronym as ModAcronym] ?? null;
}
