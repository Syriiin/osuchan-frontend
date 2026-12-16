export enum BitMods {
    None = 0,
    NoFail = 1,
    Easy = 2,
    TouchDevice = 4,
    Hidden = 8,
    HardRock = 16,
    SuddenDeath = 32,
    DoubleTime = 64,
    Relax = 128,
    HalfTime = 256,
    Nightcore = 512,
    Flashlight = 1024,
    Auto = 2048,
    SpunOut = 4096,
    Autopilot = 8192,
    Perfect = 16384,
    Key4 = 32768,
    Key5 = 65536,
    Key6 = 131072,
    Key7 = 262144,
    Key8 = 524288,
    FadeIn = 1048576,
    Random = 2097152,
    Cinema = 4194304,
    TargetPractice = 8388608,
    Key9 = 16777216,
    KeyCoop = 33554432,
    Key1 = 67108864,
    Key2 = 134217728,
    Key3 = 268435456,
    ScoreV2 = 536870912,
    Mirror = 1073741824,
}

export enum ModAcronym {
    // DifficultyReduction
    Daycore = "DC",
    Easy = "EZ",
    HalfTime = "HT",
    NoFail = "NF",

    // DifficultyIncrease
    AccuracyChallenge = "AC",
    Blinds = "BL",
    Cover = "CO",
    DoubleTime = "DT",
    FadeIn = "FI",
    Flashlight = "FL",
    Hidden = "HD",
    HardRock = "HR",
    Nightcore = "NC",
    Perfect = "PF",
    SuddenDeath = "SD",
    Traceable = "TC",

    // Conversion
    Key1 = "1K",
    Key2 = "2K",
    Key3 = "3K",
    Key4 = "4K",
    Key5 = "5K",
    Key6 = "6K",
    Key7 = "7K",
    Key8 = "8K",
    Key9 = "9K",
    Alternate = "AL",
    Classic = "CL",
    Key10 = "10K",
    Mirror = "MR",
    Random = "RD",
    SingleTap = "SG",
    Swap = "SW",
    TargetPractice = "TP",

    // Automation
    Autopilot = "AP",
    Autoplay = "AT",
    Cinema = "CN",
    Relax = "RX",
    SpunOut = "SO",

    // Fun
    Muted = "MU",
    NoScope = "NS",

    // System
    ScoreV2 = "SV2",
    TouchDevice = "TD",
}

export enum Gamemode {
    Standard = 0,
    Taiko = 1,
    Catch = 2,
    Mania = 3,
}

export enum BeatmapStatus {
    Graveyard = -2,
    WorkInProgress = -1,
    Pending = 0,
    Ranked = 1,
    Approved = 2,
    Qualified = 3,
    Loved = 4,
}
