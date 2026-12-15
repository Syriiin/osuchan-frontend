import React from "react";
import styled from "styled-components";

import { Tooltip } from "./Tooltip";
import { formatModName } from "../../utils/formatting";
import type { ModsJson } from "../../store/models/profiles/types";
import { modAcronymsFromJsonMods } from "../../utils/osu";
import { ModType, getModInfo } from "../../store/models/common/mods";

const MOD_TYPE_COLOURS: Record<ModType, { background: string; foreground: string }> = {
    [ModType.DifficultyReduction]: { background: "#b3ff66", foreground: "#3c591e" },
    [ModType.DifficultyIncrease]: { background: "#ff6666", foreground: "#591e1e" },
    [ModType.Conversion]: { background: "#8c66ff", foreground: "#2d1e59" },
    [ModType.Automation]: { background: "#66ccff", foreground: "#1e4659" },
    [ModType.Fun]: { background: "#ff66ab", foreground: "#591e39" },
    [ModType.System]: { background: "#ffcc22", foreground: "#594605" },
};

const ModBadge = styled.span<{
    $small?: boolean;
    $backgroundColor: string;
}>`
    position: relative;
    display: inline-block;
    flex-shrink: 0;
    width: ${(props) => (props.$small ? "45px" : "88px")};
    height: ${(props) => (props.$small ? "32px" : "62px")};

    &::before {
        content: "";
        position: absolute;
        inset: 0;
        background-color: ${(props) => props.$backgroundColor};
        mask-image: url("/static/images/mods/mod-icon.svg");
        mask-position: center;
        mask-repeat: no-repeat;
        mask-size: contain;
    }
`;

const ModGlyph = styled.span<{
    $foregroundColor: string;
    $glyph: string;
}>`
    position: absolute;
    inset: 0;
    background-color: ${(props) => props.$foregroundColor};
    mask-image: url("${(props) => props.$glyph}");
    mask-position: center;
    mask-repeat: no-repeat;
    mask-size: contain;
`;

const ModAcronymLabel = styled.span<{
    $small?: boolean;
    $foregroundColor: string;
}>`
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${(props) => props.$foregroundColor};
    font-weight: 900;
    line-height: 1;
    font-size: ${(props) => (props.$small ? "13px" : "25px")};
`;

const ModIcon = (props: ModIconProps) => {
    const acronym = props.acronym;
    const info = getModInfo(acronym);
    const type = info?.type ?? ModType.Fun;
    const colours = MOD_TYPE_COLOURS[type];

    return (
        <Tooltip content={formatModName(acronym)}>
            <ModBadge $small={props.small} $backgroundColor={colours.background}>
                {info !== null ? (
                    <ModGlyph
                        $foregroundColor={colours.foreground}
                        $glyph={`/static/images/mods/mod_${acronym}.svg`}
                    />
                ) : (
                    <ModAcronymLabel $small={props.small} $foregroundColor={colours.foreground}>
                        {acronym}
                    </ModAcronymLabel>
                )}
            </ModBadge>
        </Tooltip>
    );
};

interface ModIconProps {
    acronym: string;
    small?: boolean;
}

export const ModIcons = (props: ModIconsProps) => {
    const mods = modAcronymsFromJsonMods(props.mods);
    return (
        <>
            {mods.map((mod) => (
                <React.Fragment key={mod}>
                    <ModIcon acronym={mod} small={props.small} />
                </React.Fragment>
            ))}
        </>
    );
};

interface ModIconsProps {
    mods: ModsJson;
    small?: boolean;
}
