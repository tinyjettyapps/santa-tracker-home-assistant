/*
 * custom:santa-tracker-card. State comes from the santa_tracker sensors; position, presents and
 * countdowns are recomputed per frame from the stop attributes and the clock attribute.
 */
import { html, LitElement, type TemplateResult } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import "./components/santa-map";
import "./components/santa-panel";
import "./components/santa-sleigh";
import { cloudPoint } from "./components/santa-map";
import { followCamera, lerpCamera, project, toScreen, worldCamera, type Camera } from "./core/projection";
import { findSantaEntities, type Hass, type SantaEntityIds } from "./entities";
import { cardStyles } from "./styles/card-styles";
import { frameView, readSnapshot, type CameraMode, type FrameView, type Snapshot } from "./view-model";

const TWEEN_MS = 1200;
const SLOW_TICK_MS = 1000;
const PARKED_LIFT = 22;

type Tween = { from: Camera; start: number };

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

export class SantaTrackerCard extends LitElement {
  static styles = cardStyles;

  private ids: SantaEntityIds | null = null;
  private snap?: Snapshot;
  private view?: FrameView;
  private camera?: Camera;
  private mode?: CameraMode;
  private tween?: Tween;
  private size = { w: 0, h: 0 };
  private timer?: number;
  private frame?: number;
  private resize = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    this.size = { w: Math.round(width), h: Math.round(height) };
    this.requestUpdate();
  });

  set hass(hass: Hass) {
    this.ids = findSantaEntities(hass);
    this.snap = readSnapshot(hass, this.ids);
    this.requestUpdate();
  }

  setConfig(): void {}

  getCardSize(): number {
    return 6;
  }

  getGridOptions() {
    return { columns: 12, rows: 6, min_columns: 6, min_rows: 4 };
  }

  static getStubConfig() {
    return {};
  }

  connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this.onVisibility);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener("visibilitychange", this.onVisibility);
    this.resize.disconnect();
    this.cancelTick();
  }

  private onVisibility = () => this.requestUpdate();

  private cancelTick(): void {
    window.clearTimeout(this.timer);
    if (this.frame !== undefined) {
      cancelAnimationFrame(this.frame);
    }
    this.timer = this.frame = undefined;
  }

  /* Follow view and camera tweens need every frame; the static world view only needs its countdown. */
  private scheduleTick(): void {
    this.cancelTick();
    if (document.hidden || !this.isConnected || !this.view) {
      return;
    }
    const tick = () => this.requestUpdate();
    if (this.mode === "follow" || this.tween) {
      this.frame = requestAnimationFrame(tick);
    } else {
      this.timer = window.setTimeout(tick, SLOW_TICK_MS);
    }
  }

  protected willUpdate(): void {
    if (!this.snap || !this.ids) {
      this.view = undefined;
      return;
    }
    const now = Date.now();
    const view = frameView(this.snap, now);
    this.view = view;
    const { w, h } = this.size;
    if (!w || !h) {
      this.camera = undefined;
      return;
    }
    const target =
      view.camera === "follow"
        ? followCamera(w, h, view.leg.lat, view.leg.lng)
        : worldCamera(w, h, this.snap.home?.[1] ?? 0);
    if (this.mode && this.mode !== view.camera && this.camera && !reducedMotion()) {
      this.tween = { from: this.camera, start: now };
    }
    this.mode = view.camera;
    const progress = this.tween ? (now - this.tween.start) / TWEEN_MS : 1;
    if (progress >= 1) {
      this.tween = undefined;
    }
    this.camera = this.tween ? lerpCamera(this.tween.from, target, ease(progress)) : target;
  }

  protected firstUpdated(): void {
    const root = this.renderRoot.querySelector(".root");
    if (root) {
      this.resize.observe(root);
    }
  }

  protected updated(): void {
    this.scheduleTick();
  }

  private openMoreInfo(): void {
    if (!this.ids) {
      return;
    }
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: { entityId: this.ids.location },
        bubbles: true,
        composed: true,
      }),
    );
  }

  protected render(): TemplateResult {
    return html`<ha-card @click=${this.openMoreInfo}>
      <div class="root">${this.renderContent()}</div>
    </ha-card>`;
  }

  private renderContent(): TemplateResult {
    const { view, camera, snap } = this;
    if (!this.ids || !snap) {
      return html`<div class="hint">Add the Santa Tracker integration to start tracking Santa.</div>`;
    }
    if (!view || !camera || !this.size.w) {
      return html``;
    }
    const { w, h } = this.size;
    const live = view.camera === "follow";
    const santa = live
      ? toScreen(project(view.leg.lat, view.leg.lng), camera, w, h)
      : cloudPoint(camera, w, h);
    const parked = live ? santa : { x: santa.x, y: santa.y - PARKED_LIFT };
    return html`
      <santa-map
        .camera=${camera}
        .width=${w}
        .height=${h}
        .home=${snap.home}
        .trail=${view.trail}
        .recentStops=${live ? snap.recent : []}
        .nextStop=${live ? snap.to : null}
        .showTrail=${live}
      ></santa-map>
      ${view.status === "unavailable"
        ? html``
        : html`<santa-sleigh
            .heading=${view.leg.heading}
            .status=${view.leg.status}
            style=${styleMap({ transform: `translate(${parked.x}px, ${parked.y}px)` })}
          ></santa-sleigh>`}
      <santa-panel .model=${view.panel}></santa-panel>
    `;
  }
}

declare global {
  interface Window {
    customCards?: { type: string; name: string; description: string; preview?: boolean }[];
  }
}

if (!customElements.get("santa-tracker-card")) {
  customElements.define("santa-tracker-card", SantaTrackerCard);
  window.customCards ??= [];
  window.customCards.push({
    type: "santa-tracker-card",
    name: "Santa Tracker",
    description: "Follow Santa's sleigh around the world on Christmas Eve.",
    preview: true,
  });
}
