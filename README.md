# Tactical Alarm Card

[![Release](https://img.shields.io/github/v/release/airox2001/tactical-alarm-card)](https://github.com/airox2001/tactical-alarm-card/releases)
[![License: MIT](https://img.shields.io/github/license/airox2001/tactical-alarm-card)](LICENSE)

A Home Assistant card that turns **the whole house-alarm page into one tactical console**, in a dark,
military-HUD style: arm and disarm, a **DEFCON 5 → 1** alert level, the people at home, your alarm modes,
every door, window, motion sensor and camera with its own **include / exclude switch**, live camera
snapshots, camera switches and a **24-hour event log**. A radar sweeps behind the shield while it watches.

![Tactical Alarm Card on a desktop: armed, entry delay running](images/desktop.png)

*Italiano più sotto ⬇️*

> **This card is a control panel, not an alarm system.** It shows the state of your alarm helpers and lets you
> switch them, but it does not sound a siren or send a notification by itself, and nothing in it runs while the
> dashboard is closed. The alarm logic lives in your automations: see [Helpers and automations](#helpers-and-automations).

## What it shows

- A **header** with the title, a clock, the date and, optionally, a chip that says whether your video recorder (NVR) is running
- **Status**:
  - a radar with a shield that is green and open when disarmed, red and locked when armed (amber when the alarm entity is unavailable), with a sweeping beam
  - **ARMED / DISARMED** in big letters and since when
  - the **DEFCON monitor** (see below) with a one-line explanation of why it is at that level
  - the **arm / disarm button**: tap, then tap again within 3 seconds to confirm, or keep it pressed for 1.5 seconds. If the alarm changes state in between, the confirmation is cancelled and nothing is sent
  - how many sensors are **in the alarm** (for example *12/15*), with one tick per sensor: green included, amber included but not responding, red triggered while armed, dark excluded
  - the **entry delay** with − / + buttons
  - a note about **auto arming** (*Arms itself when Alex and Sam are both away…*) and a warning when the **guests / sitter** mode is on
- **People**: one tile per person with *HOME*, *AWAY* or the zone, and since when
- **Modes**: your own switches and automations, each with a name, a short description and an ON / OFF button
- **Sectors** of sensors (doors and windows, motion, cameras): each row shows the state (*CLOSED / OPEN*, *CLEAR / DETECTED*, *CLEAR / PERSON*, *ONLINE*, *UNAVAILABLE*) and since when, and has an **INCLUDED / EXCLUDED** switch. While armed, an included sensor that triggers turns its row red and blinking
- New door and window sensors can **appear by themselves** in a sector (`auto:`), marked *NEW · NOT LINKED* until you create their include switch
- **Live video**: a grid of camera snapshots, refreshed every few seconds while the card is on screen, with a *NO SIGNAL* frame for cameras that are offline. Tap one for the live stream in Home Assistant
- **Camera functions**: switches such as record, push alerts or motion detection
- **Event log**: what happened in the last 24 hours (arming, people, doors, switches, automations), newest first
- Tap any name, sensor, person or camera to open its usual Home Assistant details

![Phone layout: status, sectors, cameras and log](images/phone.png)

## The DEFCON levels

| Level | Name | When |
|---|---|---|
| **5** | All quiet | Alarm disarmed, someone is home and nothing looks wrong |
| **4** | Caution | Alarm disarmed, but worth a look: an included door or window is open, an included sensor is not responding, nobody is home, or the alarm entity is unavailable |
| **3** | Active watch | Alarm armed and no included sensor has triggered since it was armed (or armed with the guests / sitter mode on: *no alerts*) |
| **2** | Alert | Armed, and an included sensor has triggered (or the intrusion automation is running): the entry delay counts down, *Disarm within 00:32* |
| **1** | Intrusion | The entry delay is over and the alarm is still armed: *alert sent*, or *no alert sent* when your intrusion automation is off |

![The five DEFCON levels, and the entry delay with Italian labels](images/defcon.png)

## Installation

Search for **Tactical Alarm Card** in HACS / Marketplace and install it:

- **Home Assistant Marketplace (2026.11 and newer):** Settings → Marketplace, search for *Tactical Alarm Card* and install it.
- **HACS (2026.10 and older):** open HACS, search for *Tactical Alarm Card* and download it.

**Manual:** copy `tactical-alarm-card.js` to `/config/www/` and add the resource `/local/tactical-alarm-card.js` (JavaScript module) in Settings → Dashboards → Resources.

## Configuration

The card is set up in YAML. It is made to fill a whole page, so it looks best in a view of type **panel**
(or in a full-width section). In a dashboard: Add card → Manual, then paste:

```yaml
type: custom:tactical-alarm-card
lang: en                                  # it (default) or en
alarm: input_boolean.alarm_armed          # the only required key
entry_delay: input_number.alarm_entry_delay
people:
  - person.alex
  - person.sam
sectors:
  - name: Doors and windows
    kind: door
    auto: true                            # add new door/window sensors by themselves
    items:
      - name: Front door
        sensor: binary_sensor.front_door
        include: input_boolean.alarm_front_door
```

### Card options

| Option | Default | Meaning |
|---|---|---|
| `alarm` | required | The master switch of the alarm: `on` means armed. Usually an `input_boolean`; a `switch` works too. The button calls `turn_on` / `turn_off` on it (any other domain uses `homeassistant.turn_on` / `turn_off`). If it is unavailable the card shows *UNKNOWN* and the button is greyed out; if the entity does not exist (a typo, a renamed helper) it also says *Entity not found: <id>*, until the entity appears |
| `lang` | `it` | Language of the labels: `it` or `en` |
| `name` | *Security system · Home* (`en`) / *Sistema di sicurezza · Casa* (`it`) | Title in the header |
| `entry_delay` | none | An `input_number` with the entry delay in seconds. Adds the − / + buttons (they use the entity's `step`, `min` and `max`, by default 15, 0 and 300) and the countdown at DEFCON 2 |
| `intrusion` | none | The automation that sends your intrusion alert. While it runs (its `current` attribute is above 0) the card is at DEFCON 2; its `last_triggered` counts as the moment of the intrusion. At DEFCON 1 the card says *alert sent* when this automation is on, *no alert sent* when it is off |
| `auto_arm` | none | The automation that arms and disarms by presence. The card shows a note while it is on (*Arms itself when Alex and Sam are both away*) and a warning when it is off |
| `mute` | none | A switch for **guests or a sitter at home**. While it is `on`, triggered sensors do not turn red, DEFCON stays at 3 with *no alerts*, and a warning is shown. Your intrusion automation should check it too |
| `nvr` | none | A `binary_sensor` that is `on` while your video recorder (NVR) is running. Adds a chip in the header |
| `nvr_name` | `NVR` | Text of that chip |
| `people` | none | List of `person` entities, or objects `{entity, name}`. Shown as tiles; the names are used in the auto-arm note. When all of them are away and the alarm is disarmed, the card goes to DEFCON 4 |
| `modes` | none | List of switches or automations, or objects with the keys in *Modes and camera switches* below |
| `sectors` | none | List of sensor sectors, see *Sectors* below |
| `cameras` | none | List of `camera` entities, or objects `{entity, name}`. With an odd number of cameras the first one takes the full width |
| `camera_refresh` | `5` | Seconds between two snapshots (at least 2). Snapshots load only while the cameras are on screen and the page is visible |
| `camera_switches` | none | List of switches or automations for your cameras, same keys as `modes` (they never turn amber) |
| `log_hours` | `24` | How many hours the event log looks back |
| `log_max` | `15` | How many events it shows at most (at least 3) |
| `log_entities` | see meaning | Entities read by the event log. By default: the alarm, the entry delay, `mute`, the people, the modes, the camera switches, every include switch and the door and window sensors |
| `show` | all blocks | List of blocks to show, in any order: `header`, `core`, `people`, `modes`, `sectors`, `feeds`, `camera_switches`, `log`. The card arranges them by itself |

### Modes and camera switches

| Option | Default | Meaning |
|---|---|---|
| `entity` | required | An `automation` (turned on / off), an `input_boolean`, `switch`, `light`, `fan` or `siren` (toggled), or any other entity (`homeassistant.toggle`) |
| `name` | the entity's name | Name of the row |
| `desc` | none | A short line under the name |
| `warn` | `off` | When the button turns **amber**: `off` = when the entity is off (good for things that should stay on, such as intrusion alerts), `on` = when it is on (good for the guests / sitter mode), `none` = never |

Turning off the `intrusion` or `auto_arm` automation asks for a second tap within 3 seconds. The second tap turns it off
(never a toggle), and the confirmation is cancelled if the entity changes state in between. The same holds for the
INCLUDED / EXCLUDED button of an included sensor while armed.

### Sectors

| Option | Default | Meaning |
|---|---|---|
| `kind` | `motion` | `door` (doors and windows: *CLOSED / OPEN*), `motion` (*CLEAR / DETECTED*) or `camera` (*CLEAR / PERSON*, or *ONLINE*) |
| `name` | *Doors and windows*, *Motion* or *Cameras* | Title of the sector |
| `items` | none | The sensors of the sector, see the next table |
| `auto` | off | `true`, or an object with the keys in *Automatic sensors* below. Adds the matching sensors that are not listed anywhere in the card (doors and windows in a `door` sector, motion and presence in a `motion` sector) |

Each item (inside `items`):

| Option | Default | Meaning |
|---|---|---|
| `sensor` | none | A `binary_sensor`: `on` means open, motion or person. Needed unless `include` or `online` is set |
| `include` | none | An `input_boolean` (or `switch`) that says whether this sensor is **part of the alarm**. The row's INCLUDED / EXCLUDED button switches it. Only included sensors count for DEFCON 2 and 1, and for the *sensors in the alarm* number. Excluding an included sensor while armed asks for a second tap |
| `online` | none | For a camera that has no sensor in Home Assistant: an entity that is `on` while the camera is reachable. The row shows *ONLINE* or *UNAVAILABLE* |
| `name` | the sensor's name | Name of the row |

Without `include`, a row shows the state only and never raises the alert level.

### Automatic sensors (`auto:`)

With `auto: true` (or an object), every `binary_sensor` whose device class matches and that is not listed in
any sector of the card appears at the end of the sector, sorted by name. Hidden entities and diagnostic or
configuration entities are skipped. If the switch `<include_prefix><object id of the sensor>` exists (with
the default prefix, `binary_sensor.shed_door` → `input_boolean.alarm_shed_door`), the row gets the INCLUDED /
EXCLUDED button and counts in the alarm. If it does not exist, the row shows the state and a
**NEW · NOT LINKED** tag, and never raises the alert level: create the switch to include it.

| Option | Default | Meaning |
|---|---|---|
| `device_classes` | `door`, `window`, `opening`, `garage_door` (`kind: door`); `motion`, `occupancy`, `presence` (`kind: motion`) | Which device classes to add |
| `exclude` | none | Entity ids to leave out; `*` and `?` work as wildcards, for example `binary_sensor.*_tamper` |
| `include_prefix` | `input_boolean.alarm_` | Start of the include switch's entity id |

![Automatic sensors: one new sensor to link and one already linked; an unlinked sensor that opens while armed does not raise the level](images/auto.png)

### Full example

```yaml
type: custom:tactical-alarm-card
lang: en
name: Security system · Home
alarm: input_boolean.alarm_armed
entry_delay: input_number.alarm_entry_delay
intrusion: automation.alarm_intrusion
auto_arm: automation.alarm_auto_arm
mute: input_boolean.guests_at_home
nvr: binary_sensor.nvr_running
camera_refresh: 5
log_hours: 24
log_max: 15
people:
  - entity: person.alex
    name: Alex
  - entity: person.sam
    name: Sam
modes:
  - entity: input_boolean.guests_at_home
    name: Guests or sitter at home
    desc: Intrusion alerts paused
    warn: "on"
  - entity: automation.alarm_auto_arm
    name: Auto arming
    desc: Arms when everyone is out
  - entity: automation.alarm_intrusion
    name: Intrusion alerts
    desc: Phone notification after the entry delay
  - entity: automation.alarm_photo_alerts
    name: Photo alerts
    desc: Camera snapshots when nobody is home
sectors:
  - name: Doors and windows
    kind: door
    auto:
      exclude:
        - "binary_sensor.*_tamper"
    items:
      - name: Front door
        sensor: binary_sensor.front_door
        include: input_boolean.alarm_front_door
      - name: Back door
        sensor: binary_sensor.back_door
        include: input_boolean.alarm_back_door
      - name: Garage door
        sensor: binary_sensor.garage_door
        include: input_boolean.alarm_garage_door
  - name: Motion
    kind: motion
    items:
      - name: Hallway
        sensor: binary_sensor.hallway_motion
        include: input_boolean.alarm_hallway_motion
      - name: Lounge
        sensor: binary_sensor.lounge_motion
        include: input_boolean.alarm_lounge_motion
  - name: Cameras
    kind: camera
    items:
      - name: Garden camera
        sensor: binary_sensor.garden_cam_person
        include: input_boolean.alarm_garden_cam
      - name: Porch camera
        online: binary_sensor.nvr_running
        include: input_boolean.alarm_porch_cam
cameras:
  - entity: camera.garden
    name: Garden
  - entity: camera.porch
    name: Porch
  - entity: camera.driveway
    name: Driveway
camera_switches:
  - entity: switch.garden_cam_record
    name: Garden camera · record
  - entity: switch.doorbell_motion
    name: Doorbell · motion
```

A whole view for the card:

```yaml
title: Alarm
path: alarm
icon: mdi:shield-home
type: panel
cards:
  - type: custom:tactical-alarm-card
    alarm: input_boolean.alarm_armed
    # ... the rest of the options
```

## Helpers and automations

The card needs a few helpers, which you create in Settings → Devices & services → Helpers:

| Helper | Example | Used for |
|---|---|---|
| Toggle | `input_boolean.alarm_armed` | The alarm itself (`alarm`) |
| Number, 0–300, step 15, unit `s` | `input_number.alarm_entry_delay` | The entry delay (`entry_delay`) |
| Toggle | `input_boolean.guests_at_home` | Guests or sitter at home (`mute`) |
| One toggle per sensor | `input_boolean.alarm_front_door` | Whether that sensor is part of the alarm (`include`). Name it `input_boolean.alarm_<object id of the sensor>` so that `auto:` finds it |

The alarm itself is an automation. This one waits for the entry delay after an included sensor triggers,
and sends a notification if nobody has disarmed in the meantime (change the sensors and the notify action
to yours):

```yaml
alias: Alarm - intrusion
mode: single
triggers:
  - trigger: state
    entity_id:
      - binary_sensor.front_door
      - binary_sensor.back_door
      - binary_sensor.garage_door
      - binary_sensor.hallway_motion
      - binary_sensor.lounge_motion
    to: "on"
conditions:
  - condition: state
    entity_id: input_boolean.alarm_armed
    state: "on"
  - condition: state
    entity_id: input_boolean.guests_at_home
    state: "off"
  - condition: template
    value_template: "{{ is_state('input_boolean.alarm_' ~ trigger.to_state.object_id, 'on') }}"
actions:
  - wait_template: "{{ is_state('input_boolean.alarm_armed', 'off') }}"
    timeout: "{{ states('input_number.alarm_entry_delay') | int(0) }}"
    continue_on_timeout: true
  - if:
      - condition: template
        value_template: "{{ not wait.completed }}"
    then:
      - action: notify.notify
        data:
          title: Alarm
          message: "Intrusion: {{ trigger.to_state.name }}"
```

Put it in the card as `intrusion: automation.alarm_intrusion`. And one that arms when everybody leaves and
disarms when someone is back (`auto_arm: automation.alarm_auto_arm`):

```yaml
alias: Alarm - auto arm
mode: single
triggers:
  - trigger: state
    entity_id: zone.home
    to: "0"
    id: away
  - trigger: numeric_state
    entity_id: zone.home
    above: 0
    id: back
actions:
  - if:
      - condition: trigger
        id: away
    then:
      - action: input_boolean.turn_on
        target:
          entity_id: input_boolean.alarm_armed
    else:
      - action: input_boolean.turn_off
        target:
          entity_id: input_boolean.alarm_armed
```

## Good to know

- **Anyone who can open the dashboard can disarm.** There is no PIN: the button only asks for a second tap or a long press. Put the card on a dashboard that only trusted users can see.
- The card works with an on / off **alarm helper**. It does not read or arm an `alarm_control_panel` entity (such as Alarmo or a security panel integration).
- A sensor counts in the alarm only when it has an `include` switch that is on.
- Without `entry_delay` there is no countdown: an included sensor that triggers while armed takes the card straight to DEFCON 1.
- At DEFCON 2 the countdown starts from the moment the first included sensor turned `on` after arming (its `last_changed`), or from the intrusion automation's `last_triggered` if that came first.
- The cameras show **snapshots** (`entity_picture`), refreshed every `camera_refresh` seconds while they are on screen; for the live stream, tap the camera.
- The event log reads the Home Assistant **logbook** (part of the default configuration). It refreshes a few seconds after something changes, and once a minute otherwise.
- Layout: one column under about 700 px, two columns from 700 px, three from about 1060 px. In the sections view the card takes the full width.
- Times are shown in 24-hour format.
- There is no visual editor: options are set in YAML.
- Works with [card-mod](https://github.com/thomasloven/lovelace-card-mod): your styles are kept when the card redraws.
- The buttons, the people tiles, the cameras and the radar can be reached with the keyboard (Tab, then Enter or Space).
- With *Reduce motion* turned on in the system, the radar and the blinking stop.
- The card uses the system's monospace fonts: nothing is downloaded.

*All the people, sensors, cameras and times in the screenshots are made up, and the camera pictures are drawings.*

---

## Italiano

Scheda per Home Assistant che trasforma **tutta la pagina dell'allarme di casa in una console tattica**, in stile
militare scuro e verde, con un radar che gira dietro lo scudo.

![Tactical Alarm Card con le scritte in italiano](images/desktop-it.png)

**Cosa mostra**

- Lo **stato** (ARMATO / DISARMATO), il pulsante **Inserisci / Disinserisci** (tocca e conferma entro 3 secondi, oppure tieni premuto; se l'allarme cambia stato nel frattempo la conferma si annulla) e il **ritardo di ingresso** con − / +
- Il **livello di allerta DEFCON**: 5 tutto tranquillo, 4 attenzione (una porta aperta, un sensore che non risponde, nessuno in casa), 3 allarme inserito e tutto quieto, 2 un sensore è scattato e corre il ritardo di ingresso, 1 ritardo scaduto
- Le **persone** (in casa, fuori, in quale zona) e le **modalità** (per esempio *Ospiti o baby sitter in casa*, inserimento automatico, avvisi di intrusione)
- I **settori** di sensori (porte e finestre, movimento, telecamere): ogni riga ha l'interruttore **INCLUSO / ESCLUSO**. Con `auto:` i sensori porta e finestra nuovi compaiono da soli
- Le **telecamere** (istantanee aggiornate ogni pochi secondi), le loro funzioni e il **registro eventi** delle ultime 24 ore

**Attenzione:** la scheda è un pannello di comando, non un allarme. Sirene e notifiche le fanno le tue automazioni
(ci sono due esempi più sopra, in *Helpers and automations*). Chi vede la plancia può disinserire: non c'è un PIN.

**Installazione:** cerca **Tactical Alarm Card** in HACS / Marketplace e installala
(Impostazioni → Marketplace da Home Assistant 2026.11; con HACS, nelle versioni precedenti, apri HACS e cercala).

**Configurazione:** meglio in una vista di tipo **panel**. Aggiungi scheda → Manuale, poi incolla:

```yaml
type: custom:tactical-alarm-card
alarm: input_boolean.antifurto_inserito
entry_delay: input_number.ritardo_allarme
mute: input_boolean.ospiti_in_casa
people:
  - person.alex
  - person.sam
sectors:
  - name: Porte e finestre
    kind: door
    auto:
      include_prefix: input_boolean.antifurto_
    items:
      - name: Porta principale
        sensor: binary_sensor.porta_principale
        include: input_boolean.antifurto_porta_principale
```

Le scritte sono in italiano; con `lang: en` diventano in inglese. Tutte le altre opzioni sono nelle tabelle più sopra.
Se l'entità `alarm` non esiste (errore di battitura o helper rinominato) la scheda scrive *Entità non trovata: <id>*.

## License

MIT
