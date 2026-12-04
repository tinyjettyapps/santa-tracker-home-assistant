/* World map: Natural Earth land drawn three times for antimeridian wrap, trail, labels and markers. */
import { html, LitElement, nothing, svg, type TemplateResult } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { asset, loadLabels, loadLandPath } from "../assets";
import { visibleLabels, type Label } from "../core/labels";
import { project, toScreen, WORLD, type Camera, type Point } from "../core/projection";
import { trailSegments } from "../core/trail";
import { NORTH_POLE, type LatLng, type StopAttr } from "../core/types";
import { mapStyles } from "../styles/map-styles";
import { PIN_PATH } from "./icons";
import type { RecentStop } from "../view-model";

const CLOUD_MIN_Y = 64;
const COPIES = [-WORLD, 0, WORLD];

const at = (p: Point) => styleMap({ transform: `translate(${p.x}px, ${p.y}px)` });

/* The North Pole sits above the world view's top edge, so its cloud is clamped into view. */
export function cloudPoint(cam: Camera, w: number, h: number): Point {
  const p = toScreen(project(...NORTH_POLE), cam, w, h);
  return { x: p.x, y: Math.max(p.y, CLOUD_MIN_Y) };
}

export class SantaMap extends LitElement {
  static styles = mapStyles;
  static properties = {
    camera: { attribute: false },
    width: { type: Number },
    height: { type: Number },
    home: { attribute: false },
    trail: { attribute: false },
    recentStops: { attribute: false },
    nextStop: { attribute: false },
    showTrail: { type: Boolean },
    land: { state: true },
    labels: { state: true },
  };

  camera: Camera = { cx: WORLD / 2, cy: WORLD / 2, scale: 1 };
  width = 0;
  height = 0;
  home: LatLng | null = null;
  trail: LatLng[] = [];
  recentStops: RecentStop[] = [];
  nextStop: StopAttr | null = null;
  showTrail = false;
  land = "";
  labels: Label[] = [];

  connectedCallback(): void {
    super.connectedCallback();
    loadLandPath().then((d) => (this.land = d), console.error);
    loadLabels().then((l) => (this.labels = l), console.error);
  }

  private screen(lat: number, lng: number): Point {
    return toScreen(project(lat, lng), this.camera, this.width, this.height);
  }

  protected render(): TemplateResult {
    const { camera: cam, width: w, height: h } = this;
    const transform = `translate(${w / 2} ${h / 2}) scale(${cam.scale}) translate(${-cam.cx} ${-cam.cy})`;
    return html`
      <svg width=${w} height=${h} viewBox="0 0 ${w} ${h}">
        <defs>
          <path
            id="land"
            d=${this.land}
            fill="#ede7dc"
            stroke="#cecdc9"
            stroke-width="0.8"
            stroke-linejoin="round"
            vector-effect="non-scaling-stroke"
          ></path>
        </defs>
        <g transform=${transform}>${COPIES.map((x) => svg`<use href="#land" x=${x}></use>`)}</g>
        ${this.showTrail ? this.renderTrail() : nothing}
      </svg>
      ${visibleLabels(this.labels, cam, w, h).map(
        (l) => html`<span class="label ${l.kind}" style=${at(l)}>${l.name}</span>`,
      )}
      ${this.showTrail ? this.renderMarkers() : nothing}
      <img class="cloud" src=${asset("northpole.png")} style=${at(cloudPoint(cam, w, h))} alt="" />
      ${this.renderHome()}
    `;
  }

  private renderTrail() {
    return trailSegments(this.trail, this.camera, this.width, this.height).map(
      (s) => svg`<path class="trail" d=${s.d} opacity=${s.opacity}></path>`,
    );
  }

  private renderMarkers() {
    const next = this.nextStop;
    return html`${this.recentStops.map(
      (s) => html`<img class="marker" src=${asset("marker.png")} style=${at(this.screen(s.lat, s.lng))} alt="" />`,
    )}
    ${next ? html`<span class="next" style=${at(this.screen(next.lat, next.lng))}>${next.city}</span>` : nothing}`;
  }

  private renderHome() {
    if (!this.home) {
      return nothing;
    }
    return html`<svg class="pin" width="20" height="26" viewBox="0 0 8 9" style=${at(this.screen(...this.home))}>
      <path d=${PIN_PATH} fill="#db4437"></path>
    </svg>`;
  }
}

if (!customElements.get("santa-map")) {
  customElements.define("santa-map", SantaMap);
}
