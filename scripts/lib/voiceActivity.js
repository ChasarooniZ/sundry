import { MODULE_ID } from "../module.js";

export function setupVoiceActivityChecker() {
  // Source - https://stackoverflow.com/a/52952907
  // Posted by Morphasis, modified by community. See post 'Timeline' for change history
  // Retrieved 2026-11-14, License - CC BY-SA 4.0
  const debug = false; //true;

  if (!game.settings.get(MODULE_ID, "display.voice-activity.notification")) {
    game.settings.set(MODULE_ID, "display.voice-activity.notification", true);
    foundry.applications.api.DialogV2.confirm({
      window: {
        title: `Sundry. ${game.i18n.localize(`${MODULE_ID}.module-settings.display.voice-activity.enabled.name`)}`,
      },
      content: game.i18n.localize("sundry.notification.voice-activity.notice"),
      rejectClose: false,
      modal: false,
    });
  }

  Hooks.on("renderSettingsConfig", (_, html) => {
    window.sundryVoiceSettingsOpen = true;
  });
  Hooks.on("closeSettingsConfig", () => {
    window.sundryVoiceSettingsOpen = false;
  });

  navigator.mediaDevices
    .getUserMedia({
      audio: true,
      video: true,
    })
    .then(function (stream) {
      const audioContext = new AudioContext();
      const analyser = audioContext.createAnalyser();
      const microphone = audioContext.createMediaStreamSource(stream);
      const scriptProcessor = audioContext.createScriptProcessor(2048, 1, 1);

      analyser.smoothingTimeConstant = 0.8;
      analyser.fftSize = 1024;

      microphone.connect(analyser);
      analyser.connect(scriptProcessor);
      scriptProcessor.connect(audioContext.destination);
      let passed = false;
      let lastUpdate = new Date();
      scriptProcessor.onaudioprocess = function () {
        const array = new Float32Array(analyser.frequencyBinCount);
        analyser.getFloatTimeDomainData(array);

        // Source - https://stackoverflow.com/a/13735541
        // Posted by Jason Olson, modified by community. See post 'Timeline' for change history
        // Retrieved 2026-11-14, License - CC BY-SA 3.0

        const rms = calculateRMS(array);
        const decibel = window.sundryMuteVoice ? -1000 : 20 * Math.log10(rms);

        if (window.sundryVoiceSettingsOpen && new Date() - lastUpdate > 500) {
          lastUpdate = new Date();
          const moduleTab = document.querySelector(
            `.tab[data-tab=${MODULE_ID}]`,
          );
          const setting = moduleTab.querySelector(
            `div.form-group:has(range-picker[name^="${MODULE_ID}.display.voice-activity.threshold"])`,
          );
          if (setting) {
            const existingDB = setting.querySelector("span#db");
            if (existingDB) {
              existingDB.innerText = ` ${Math.round(decibel)}DB`;
            } else {
              setting
                .querySelector("label")
                .insertAdjacentHTML(
                  "beforeend",
                  `<span id="db" data-tooltip="Current Decibels"> ${Math.round(decibel)} DB</span>`,
                );
            }
          }
        }

        if (decibel > window.sundryVoiceActivityThreshold) {
          if (!passed) {
            passed = true;
            const t =
              game?.user?.character?.getActiveTokens()?.[0] ??
              canvas.tokens.controlled?.[0];
            if (t) {
              new Sequence()
                .effect()
                .file("modules/sundry/assets/border/default.png")
                .name(`voice-activity-${game.user.id}`)
                .fadeIn(200)
                .fadeOut(200)
                .extraEndDuration(200)
                .attachTo(t)
                .scaleToObject(1.5)
                .persist()
                .play();
            }
          }
        } else if (passed) {
          Sequencer.EffectManager.endEffects({
            name: `voice-activity-${game.user.id}`,
          });
        }
        passed = decibel >= window.sundryVoiceActivityThreshold;
      };
    });
}

// From Geeks for Geeks
function calculateRMS(arr) {
  // Calculate the square of each element
  let squares = arr.map((val) => val * val);

  // Calculate the sum of squared values
  let sum = squares.reduce((acc, val) => acc + val, 0);

  // Calculate and return RMS
  let mean = sum / arr.length;
  return Math.sqrt(mean);
}

setupVoiceActivityChecker();
