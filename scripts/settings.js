import { TEMPLATES } from "./lib/const.js";
import { setupFlourishTracker } from "./lib/flourishTracker.js";
import { isF2eSystem } from "./lib/helpers.js";
import { setupHideHeaderButtonText } from "./lib/hideHeaderButtonText.js";
import { setupPlayerListToggleButton } from "./lib/hidePlayerList.js";
import { setupHighlightExplorationActivities } from "./lib/highlightExplorationActivities.js";
import {
  setupActorSheetDisplayPropertyRunes,
  setupDisplayItemPropertyRunes,
} from "./lib/itemPropertyRunes.js";
import { setuplanguageHandling } from "./lib/languageHandling.js";
import { setupMessageUserColor } from "./lib/messageUserColor.js";
import { setupMystificationHelper } from "./lib/mystifyHelper.js";
import { setupNotifySpellstrikeRecharge } from "./lib/notify.js";
import { openPlayerNotes } from "./lib/openNotes.js";
import { setupPanToCombatant } from "./lib/panToCurrentCombatant.js";
import { setupColorizePersistentPF2eHUD } from "./lib/pf2eHUD.js";
import {
  setupColorizeToolbeltMessageSaves,
  setupHighlightToolbeltRollSaves,
} from "./lib/pf2eToolbelt.js";
import { getRandomPoint } from "./lib/randomPoint.js";
import { setupReactionTracker } from "./lib/reactionTracker.js";
import {
  isPauseReplacementActive,
  setupPauseReplacement,
} from "./lib/replacePauseInfo.js";
import { setupRotateProneTokens } from "./lib/rotateProneTokens.js";
import {
  hideDefaultCraftChecks,
  hideSellAllTreasure,
} from "./lib/sheetTweaks.js";
import { setupDisplayWeaponDamage } from "./lib/showBaseDamage.js";
import { setupDisplayActionComparison } from "./lib/showPlayerActionEquivalance.js";
import { minifySimpleRequests } from "./lib/simpleRequests.js";
import { setupSkyrimLoadingTips } from "./lib/skyrimLoading.js";
import { setupStartOfSession } from "./lib/startOfSession.js";
import { toggleDispositionStates } from "./lib/toggleDisposition.js";
import { setupHideTokenEffects } from "./lib/tokenEffectHider.js";
import { MODULE_ID } from "./module.js";

export function setupSettings() {
  Hooks.on("renderSettingsConfig", renderSettingsConfig);

  game.settings.register(MODULE_ID, "colorize.pf2e-hud.persistent", {
    name: `${MODULE_ID}.module-settings.colorize.pf2e-hud.persistent.name`,
    hint: `${MODULE_ID}.module-settings.colorize.pf2e-hud.persistent.hint`,
    scope: "world",
    config: isF2eSystem(),
    default: false,
    type: Boolean,
    onChange: (value) => {
      setupColorizePersistentPF2eHUD(value);
    },
  });

  game.settings.register(
    MODULE_ID,
    "colorize.pf2e-toolbelt.target-helper.roll",
    {
      name: `${MODULE_ID}.module-settings.colorize.pf2e-toolbelt.target-helper.roll.name`,
      hint: `${MODULE_ID}.module-settings.colorize.pf2e-toolbelt.target-helper.roll.hint`,
      scope: "world",
      config: isF2eSystem(),
      default: false,
      type: Boolean,
      onChange: (value) => {
        setupColorizeToolbeltMessageSaves(value);
      },
    },
  );

  game.settings.register(MODULE_ID, "colorize.message", {
    name: `${MODULE_ID}.module-settings.colorize.message.name`,
    hint: `${MODULE_ID}.module-settings.colorize.message.hint`,
    scope: "world",
    config: true,
    default: "off",
    type: String,
    onChange: (value) => {
      setupMessageUserColor(value);
    },
    choices: {
      off: `${MODULE_ID}.module-settings.colorize.message.choices.off`,
      "20-percent": `${MODULE_ID}.module-settings.colorize.message.choices.20-percent`,
      "set-length": `${MODULE_ID}.module-settings.colorize.message.choices.set-length`,
      "top-border": `${MODULE_ID}.module-settings.colorize.message.choices.top-border`,
    },
  });

  game.settings.register(MODULE_ID, "display.item-property-runes", {
    name: `${MODULE_ID}.module-settings.display.item-property-runes.name`,
    hint: `${MODULE_ID}.module-settings.display.item-property-runes.hint`,
    scope: "world",
    config: true,
    default: false,
    type: Boolean,
    onChange: (value) => {
      setupDisplayItemPropertyRunes(value);
    },
  });

  game.settings.register(MODULE_ID, "display.item-property-runes-actor", {
    name: `${MODULE_ID}.module-settings.display.item-property-runes-actor.name`,
    hint: `${MODULE_ID}.module-settings.display.item-property-runes-actor.hint`,
    scope: "world",
    config: true,
    default: false,
    type: Boolean,
    onChange: (value) => {
      setupActorSheetDisplayPropertyRunes(value);
    },
  });

  game.settings.register(MODULE_ID, "display.weapon.base-damage", {
    name: `${MODULE_ID}.module-settings.display.weapon.base-damage.name`,
    hint: `${MODULE_ID}.module-settings.display.weapon.base-damage.hint`,
    scope: "world",
    config: true,
    default: false,
    type: Boolean,
    onChange: (value) => {
      setupDisplayWeaponDamage(value);
    },
  });

  game.settings.register(MODULE_ID, "display.action-comparison", {
    name: `${MODULE_ID}.module-settings.display.action-comparison.name`,
    hint: `${MODULE_ID}.module-settings.display.action-comparison.hint`,
    scope: "world",
    config: isF2eSystem(),
    default: "off",
    type: String,
    onChange: (value) => {
      setupDisplayActionComparison(value);
    },
    choices: {
      off: `${MODULE_ID}.module-settings.colorize.message.choices.off`,
      xp: `${MODULE_ID}.module-settings.display.action-comparison.choices.xp`,
      "no-xp": `${MODULE_ID}.module-settings.display.action-comparison.choices.no-xp`,
    },
  });

  game.settings.register(MODULE_ID, "display.voice-activity.enabled", {
    name: `${MODULE_ID}.module-settings.display.voice-activity.enabled.name`,
    hint: `${MODULE_ID}.module-settings.display.voice-activity.enabled.hint`,
    scope: "world",
    config: true,
    default: false,
    type: Boolean,
    requiresReload: true,
  });

  game.settings.register(MODULE_ID, "display.voice-activity.notification", {
    name: "",
    hint: "",
    scope: "user",
    config: false,
    default: false,
    type: Boolean,
  });

  game.settings.register(MODULE_ID, "display.voice-activity.threshold", {
    name: `${MODULE_ID}.module-settings.display.voice-activity.threshold.name`,
    hint: `${MODULE_ID}.module-settings.display.voice-activity.threshold.hint`,
    scope: "user",
    config: true,
    default: -50,
    type: Number,
    range: {
      min: -100,
      step: 5,
      max: 0,
    },
    onChange: (value) => {
      window.sundryVoiceActivityThreshold = value;
    },
  });

  game.settings.register(MODULE_ID, "hide.default-craft-checks", {
    name: `${MODULE_ID}.module-settings.hide.default-craft-checks.name`,
    hint: `${MODULE_ID}.module-settings.hide.default-craft-checks.hint`,
    scope: "world",
    config: isF2eSystem(),
    default: false,
    type: Boolean,
  });

  game.settings.register(MODULE_ID, "hide.effects.token.enabled-for", {
    name: `${MODULE_ID}.module-settings.hide.effects.token.enabled-for.name`,
    hint: `${MODULE_ID}.module-settings.hide.effects.token.enabled-for.hint`,
    scope: "world",
    config: isF2eSystem(),
    default: "none",
    type: String,
    choices: {
      none: `${MODULE_ID}.module-settings.hide.effects.token.enabled-for.choices.none`,
      all: `${MODULE_ID}.module-settings.hide.effects.token.enabled-for.choices.all`,
      pcs: `${MODULE_ID}.module-settings.hide.effects.token.enabled-for.choices.pcs`,
      npcs: `${MODULE_ID}.module-settings.hide.effects.token.enabled-for.choices.npcs`,
    },
    onChange: (value) => {
      setupHideTokenEffects(value !== "none");
    },
  });

  game.settings.register(MODULE_ID, "hide.effects.token.surface", {
    name: `${MODULE_ID}.module-settings.hide.effects.token.surface.name`,
    hint: `${MODULE_ID}.module-settings.hide.effects.token.surface.hint`,
    scope: "world",
    config: isF2eSystem(),
    default: "relevant-under-1-hour",
    type: String,
    choices: {
      nothing: `${MODULE_ID}.module-settings.hide.effects.token.surface.choices.nothing`,
      "relevant-under-1-hour": `${MODULE_ID}.module-settings.hide.effects.token.surface.choices.relevant-under-1-hour`,
      relevant: `${MODULE_ID}.module-settings.hide.effects.token.surface.choices.relevant`,
      "under-1-hour": `${MODULE_ID}.module-settings.hide.effects.token.surface.choices.under-1-hour`,
      "under-10-min": `${MODULE_ID}.module-settings.hide.effects.token.surface.choices.under-10-min`,
      "under-1-min": `${MODULE_ID}.module-settings.hide.effects.token.surface.choices.under-1-min`,
      "relevant-under-10-min": `${MODULE_ID}.module-settings.hide.effects.token.surface.choices.relevant-under-10-min`,
      "relevant-under-1-min": `${MODULE_ID}.module-settings.hide.effects.token.surface.choices.relevant-under-1-min`,
    },
  });

  // game.settings.register(MODULE_ID, "hide.effects.token.when", {
  //   name: `${MODULE_ID}.module-settings.hide.effects.token.when.name`,
  //   hint: `${MODULE_ID}.module-settings.hide.effects.token.when.hint`,
  //   scope: "world",
  //   config: true,
  //   default: "always-hover",
  //   type: String,
  //   choices: {
  //     "always-hover": `${MODULE_ID}.module-settings.hide.effects.token.when.choices.always-hover`,
  //     "always-no-hover": `${MODULE_ID}.module-settings.hide.effects.token.when.choices.always-no-hover`,
  //     // "non-combat-hover": `${MODULE_ID}.module-settings.hide.effects.token.when.choices.non-combat-hover`,
  //   },
  // });

  game.settings.register(MODULE_ID, "hide.header.button-text", {
    name: `${MODULE_ID}.module-settings.hide.header.button-text.name`,
    hint: `${MODULE_ID}.module-settings.hide.header.button-text.hint`,
    scope: "world",
    config: true,
    default: false,
    type: Boolean,
    onChange: (value) => {
      setupHideHeaderButtonText(value);
    },
  });

  game.settings.register(MODULE_ID, "hide.item-mystification-helper", {
    name: `${MODULE_ID}.module-settings.hide.item-mystification-helper.name`,
    hint: `${MODULE_ID}.module-settings.hide.item-mystification-helper.hint`,
    scope: "world",
    config: isF2eSystem(),
    default: false,
    type: Boolean,
    onChange: (value) => {
      setupMystificationHelper(value);
    },
  });

  game.settings.register(MODULE_ID, "hide.hud.player-list", {
    name: `${MODULE_ID}.module-settings.hide.hud.player-list.name`,
    hint: `${MODULE_ID}.module-settings.hide.hud.player-list.hint`,
    scope: "world",
    config: true,
    default: "off",
    type: String,

    choices: {
      off: `${MODULE_ID}.module-settings.hide.hud.player-list.choices.off`,
      hidden: `${MODULE_ID}.module-settings.hide.hud.player-list.choices.hidden`,
      visible: `${MODULE_ID}.module-settings.hide.hud.player-list.choices.visible`,
    },
    onChange: (value) => {
      setupPlayerListToggleButton(value);
    },
  });

  game.settings.register(MODULE_ID, "hide.sell-all-treasure", {
    name: `${MODULE_ID}.module-settings.hide.sell-all-treasure.name`,
    hint: `${MODULE_ID}.module-settings.hide.sell-all-treasure.hint`,
    scope: "world",
    config: isF2eSystem(),
    default: false,
    type: Boolean,
    onChange: (value) => {
      hideSellAllTreasure(value);
    },
  });

  game.settings.register(MODULE_ID, "highlight.languages-known", {
    name: `${MODULE_ID}.module-settings.highlight.languages-known.name`,
    hint: `${MODULE_ID}.module-settings.highlight.languages-known.hint`,
    scope: "world",
    config: isF2eSystem(),
    default: false,
    type: Boolean,
    onChange: (value) => {
      setuplanguageHandling(value);
    },
  });

  game.settings.register(MODULE_ID, "highlight.pan-current-combatant.enabled", {
    name: `${MODULE_ID}.module-settings.highlight.pan-current-combatant.enabled.name`,
    hint: `${MODULE_ID}.module-settings.highlight.pan-current-combatant.enabled.hint`,
    scope: "world",
    config: true,
    default: false,
    type: Boolean,
    onChange: (value) => {
      setupPanToCombatant(value);
    },
  });

  game.settings.register(
    MODULE_ID,
    "highlight.pan-current-combatant.enabled-gm",
    {
      name: `${MODULE_ID}.module-settings.highlight.pan-current-combatant.enabled-gm.name`,
      hint: `${MODULE_ID}.module-settings.highlight.pan-current-combatant.enabled-gm.hint`,
      scope: "world",
      config: true,
      default: false,
      type: Boolean,
    },
  );

  game.settings.register(MODULE_ID, "highlight.exploration-activities", {
    name: `${MODULE_ID}.module-settings.highlight.exploration-activities.name`,
    hint: `${MODULE_ID}.module-settings.highlight.exploration-activities.hint`,
    scope: "world",
    config: true,
    default: false,
    type: Boolean,
    onChange: (value) => {
      setupHighlightExplorationActivities(value);
    },
  });

  game.settings.register(MODULE_ID, "highlight.prone-tokens.rotate", {
    name: `${MODULE_ID}.module-settings.highlight.prone-tokens.rotate.name`,
    hint: `${MODULE_ID}.module-settings.highlight.prone-tokens.rotate.hint`,
    scope: "world",
    config: isF2eSystem(),
    default: false,
    type: Boolean,
    onChange: (value) => {
      setupRotateProneTokens(value);
    },
  });

  game.settings.register(MODULE_ID, "highlight.random-location.first-use", {
    name: "",
    hint: "",
    scope: "user",
    config: false,
    default: true,
    type: Boolean,
  });

  game.settings.register(MODULE_ID, "highlight.loading-tips.items", {
    name: `${MODULE_ID}.module-settings.highlight.loading-tips.items.name`,
    hint: `${MODULE_ID}.module-settings.highlight.loading-tips.items.hint`,
    scope: "world",
    config: true,
    default: "",
    type: String,
    onChange: (value) => {
      setupSkyrimLoadingTips(!!value);
    },
  });

  game.settings.register(MODULE_ID, "highlight.loading-tips.duration", {
    name: `${MODULE_ID}.module-settings.highlight.loading-tips.duration.name`,
    hint: `${MODULE_ID}.module-settings.highlight.loading-tips.duration.hint`,
    scope: "world",
    config: true,
    default: 5,
    range: {
      min: 0,
      step: 0.5,
      max: 30,
    },
    type: Number,
  });

  game.settings.register(MODULE_ID, "highlight.loading-tips.global-last", {
    name: `${MODULE_ID}.module-settings.highlight.loading-tips.global-last.name`,
    hint: `${MODULE_ID}.module-settings.highlight.loading-tips.global-last.hint`,
    scope: "world",
    config: false,
    default: -1,
    type: Number,
  });

  game.settings.register(MODULE_ID, "highlight.loading-tips.local-last", {
    name: `${MODULE_ID}.module-settings.highlight.loading-tips.local-last.name`,
    hint: `${MODULE_ID}.module-settings.highlight.loading-tips.local-last.hint`,
    scope: "user",
    config: false,
    default: -1,
    type: Number,
  });

  game.settings.register(
    MODULE_ID,
    "highlight.pf2e-toolbelt.target-helper.roll",
    {
      name: `${MODULE_ID}.module-settings.highlight.pf2e-toolbelt.target-helper.roll.name`,
      hint: `${MODULE_ID}.module-settings.highlight.pf2e-toolbelt.target-helper.roll.hint`,
      scope: "world",
      config: isF2eSystem(),
      default: false,
      type: Boolean,
      onChange: (value) => {
        setupHighlightToolbeltRollSaves(value);
      },
    },
  );

  ["player-notes", "random-location", "toggle-disposition"]
    .sort()
    .forEach((controlID) => {
      game.settings.register(MODULE_ID, `hotkey.${controlID}.enabled`, {
        name: game.i18n.format(`${MODULE_ID}.controls.${controlID}.name`),
        hint: game.i18n.format(`${MODULE_ID}.controls.${controlID}.hint`),
        scope: "world",
        config: true,
        default: "off",
        type: String,
        choices: {
          off: "sundry.module-settings.hotkey.choices.off",
          all: "sundry.module-settings.hotkey.choices.all",
          gm: "sundry.module-settings.hotkey.choices.gm",
        },
      });
    });

  game.settings.register(MODULE_ID, "minify.simple-requests", {
    name: `${MODULE_ID}.module-settings.minify.simple-requests.name`,
    hint: `${MODULE_ID}.module-settings.minify.simple-requests.hint`,
    scope: "world",
    config: true,
    default: false,
    type: Boolean,
    onChange: (value) => {
      minifySimpleRequests(value);
    },
  });

  game.settings.register(MODULE_ID, "notify.spellstrike.recharge", {
    name: `${MODULE_ID}.module-settings.notify.spellstrike.recharge.name`,
    hint: `${MODULE_ID}.module-settings.notify.spellstrike.recharge.hint`,
    scope: "world",
    config: isF2eSystem(),
    default: false,
    type: Boolean,
    onChange: (value) => {
      setupNotifySpellstrikeRecharge(value);
    },
  });

  game.settings.register(MODULE_ID, "notify.start-session.players-needed", {
    name: `${MODULE_ID}.module-settings.notify.start-session.players-needed.name`,
    hint: `${MODULE_ID}.module-settings.notify.start-session.players-needed.hint`,
    scope: "world",
    config: true,
    default: 4,
    range: {
      min: 0,
      step: 1,
      max: 10,
    },
    type: Number,
  });

  game.settings.register(MODULE_ID, "notify.start-session.journal", {
    name: `${MODULE_ID}.module-settings.notify.start-session.journal.name`,
    hint: `${MODULE_ID}.module-settings.notify.start-session.journal.hint`,
    scope: "world",
    config: true,
    default: "",
    type: String,
    onChange: (value) => {
      setupStartOfSession(value);
    },
  });

  game.settings.register(MODULE_ID, "notify.start-session.journal-players", {
    name: `${MODULE_ID}.module-settings.notify.start-session.journal-players.name`,
    hint: `${MODULE_ID}.module-settings.notify.start-session.journal-players.hint`,
    scope: "world",
    config: true,
    default: "",
    type: String,
    onChange: (value) => {
      setupStartOfSession(value);
    },
  });

  game.settings.register(MODULE_ID, "track.reaction-usage", {
    name: `${MODULE_ID}.module-settings.track.reaction-usage.name`,
    hint: `${MODULE_ID}.module-settings.track.reaction-usage.hint`,
    scope: "world",
    config: isF2eSystem(),
    default: "off",
    type: String,
    onChange: (value) => {
      setupReactionTracker(value);
    },
    choices: {
      all: `${MODULE_ID}.module-settings.track.reaction-usage.choices.all`,
      "reaction-only": `${MODULE_ID}.module-settings.track.reaction-usage.choices.reaction-only`,
      off: `${MODULE_ID}.module-settings.track.reaction-usage.choices.off`,
    },
  });

  game.settings.register(MODULE_ID, "track.reaction-usage.reactive-strike", {
    name: `${MODULE_ID}.module-settings.track.reaction-usage.reactive-strike.name`,
    hint: `${MODULE_ID}.module-settings.track.reaction-usage.reactive-strike.hint`,
    scope: "world",
    config: isF2eSystem(),
    default: false,
    type: Boolean,
  });

  game.settings.register(MODULE_ID, "track.flourish-usage", {
    name: `${MODULE_ID}.module-settings.track.flourish-usage.name`,
    hint: `${MODULE_ID}.module-settings.track.flourish-usage.hint`,
    scope: "world",
    config: isF2eSystem(),
    default: false,
    type: Boolean,
    onChange: (value) => {
      setupFlourishTracker(value);
    },
  });

  game.settings.register(MODULE_ID, "replace.pause-text", {
    name: `${MODULE_ID}.module-settings.replace.pause-text.name`,
    hint: `${MODULE_ID}.module-settings.replace.pause-text.hint`,
    scope: "world",
    config: true,
    default: "",
    type: String,
    onChange: () => {
      setupPauseReplacement(isPauseReplacementActive());
    },
  });

  game.settings.register(MODULE_ID, "replace.pause-img", {
    name: `${MODULE_ID}.module-settings.replace.pause-img.name`,
    hint: `${MODULE_ID}.module-settings.replace.pause-img.hint`,
    scope: "world",
    config: true,
    default: "ui/pause.svg",
    filePicker: "imagevideo",
    type: String,
    onChange: () => {
      setupPauseReplacement(isPauseReplacementActive());
    },
  });

  game.settings.register(MODULE_ID, "replace.pause-img-class", {
    name: `${MODULE_ID}.module-settings.replace.pause-img-class.name`,
    hint: `${MODULE_ID}.module-settings.replace.pause-img-class.hint`,
    scope: "world",
    config: true,
    default: "fa-spin",
    type: String,
    onChange: () => {
      setupPauseReplacement(isPauseReplacementActive());
    },
  });

  // game.settings.register(MODULE_ID, "replace.pause-size", {
  //   name: `${MODULE_ID}.module-settings.replace.pause-size.name`,
  //   hint: `${MODULE_ID}.module-settings.replace.pause-size.hint`,
  //   scope: "world",
  //   config: true,
  //   default: 0,
  //   type: Number,
  // });

  game.settings.register(MODULE_ID, "version", {
    scope: "world",
    config: false,
    type: String,
    default: "0.0.0",
  });
}

export function registerKeybindings() {
  game.keybindings.register(MODULE_ID, "player-notes", {
    name: game.i18n.localize(`${MODULE_ID}.controls.player-notes.name`),
    hint: game.i18n.localize(`${MODULE_ID}.controls.player-notes.hint`),
    editable: [
      {
        key: "KeyN",
      },
    ],
    onDown: (context) => {
      if (getAndHandleControlsEnabled("player-notes")) {
        if (context.isShift) {
          //   game.objection.api.objection({ type: "objection", flipped: true });
        } else {
          openPlayerNotes({ open: true, edit: true });
        }
      }
    },
    onUp: () => {},
    restricted: false, // Restrict this Keybinding to gamemaster only?
    //   reservedModifiers: ["Shift"], // On ALT, the notification is permanent instead of temporary
    precedence: CONST.KEYBINDING_PRECEDENCE.NORMAL,
  });

  game.keybindings.register(MODULE_ID, "random-location", {
    name: game.i18n.localize(`${MODULE_ID}.controls.random-location.name`),
    hint: game.i18n.localize(`${MODULE_ID}.controls.random-location.hint`),
    editable: [],
    onDown: (context) => {
      if (getAndHandleControlsEnabled("random-location")) {
        getRandomPoint();
      }
    },
    onUp: () => {},
    restricted: false, // Restrict this Keybinding to gamemaster only?
    precedence: CONST.KEYBINDING_PRECEDENCE.NORMAL,
  });

  game.keybindings.register(MODULE_ID, "mute-voice-activity", {
    name: game.i18n.localize(`${MODULE_ID}.controls.mute-voice-activity.name`),
    hint: game.i18n.localize(`${MODULE_ID}.controls.mute-voice-activity.hint`),
    editable: [],
    onDown: (context) => {
      window.sundryMuteVoice = !window?.sundryMuteVoice;
      ui.notifications.info(
        window.sundryMuteVoice
          ? game.i18n.localize(
              `${MODULE_ID}.controls.mute-voice-activity.notification.muted`,
            )
          : game.i18n.localize(
              `${MODULE_ID}.controls.mute-voice-activity.notification.unmuted`,
            ),
      );
    },
    onUp: () => {},
    precedence: CONST.KEYBINDING_PRECEDENCE.NORMAL,
  });

  game.keybindings.register(MODULE_ID, "toggle-disposition", {
    name: game.i18n.localize(`${MODULE_ID}.controls.toggle-disposition.name`),
    hint: game.i18n.localize(`${MODULE_ID}.controls.toggle-disposition.hint`),
    editable: [
      {
        key: "KeyI",
      },
    ],
    onDown: (context) => {
      if (getAndHandleControlsEnabled("toggle-disposition")) {
        if (context.isAlt) {
          toggleDispositionStates(false);
        } else {
          toggleDispositionStates(true);
        }
      }
    },
    onUp: () => {},
    restricted: true, // Restrict this Keybinding to gamemaster only?
    reservedModifiers: ["Alt"],
    precedence: CONST.KEYBINDING_PRECEDENCE.NORMAL,
  });
}

export function loadAllTemplates() {
  loadTemplates([TEMPLATES.RUNES_ON_ITEM, TEMPLATES.BASE_DAMAGE]);
}

function getAndHandleControlsEnabled(controlID) {
  const enableMode = game.settings.get(
    MODULE_ID,
    `hotkey.${controlID}.enabled`,
  );
  if (enableMode === "off") {
    if (game.user.isGM && window?.sundry?.[controlID] !== true) {
      if (!window?.sundry) {
        window.sundry = {};
      }
      window.sundry[controlID] = true;

      ui.notifications.warn(
        game.i18n.format("sundry.notification.controls.disabled", {
          name: `<b>${game.i18n.localize(`${MODULE_ID}.controls.${controlID}.name`)}</b>`,
        }),
      );
    }
    return false;
  } else if (enableMode === "gm") {
    return game.user.isGM;
  } else if (enableMode === "all") {
    return true;
  }
}

const SETTINGS_HEADERS = [
  "colorize",
  "display",
  "hide",
  "highlight",
  "hotkey",
  "minify",
  "notify",
  "track",
  "replace",
];

function renderSettingsConfig(_, html) {
  const moduleTab = html.querySelector(`.tab[data-tab=${MODULE_ID}]`);

  function addSettingsGroup(settingID, elementType = "h3") {
    const name = game.i18n.localize(
      `${MODULE_ID}.module-settings.headers.${settingID}.title`,
    );

    const hint = game.i18n.localize(
      `${MODULE_ID}.module-settings.headers.${settingID}.hint`,
    );
    const finalizedHint =
      hint === `${MODULE_ID}.module-settings.headers.${settingID}.hint`
        ? ""
        : hint;

    const setting = moduleTab.querySelector(
      `div.form-group input[name^="${MODULE_ID}.${settingID}"]`,
    );

    if (setting) {
      setting
        .closest(".form-group")
        .insertAdjacentHTML(
          "beforebegin",
          `<${elementType} data-tooltip="${finalizedHint}">${name}</${elementType}>`,
        );
    }
  }

  SETTINGS_HEADERS.forEach((item) => {
    if (typeof item === "string") {
      addSettingsGroup(item);
    } else {
      const { id, type } = item;
      addSettingsGroup(id, type);
    }
  });
}
